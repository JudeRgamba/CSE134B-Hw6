(() => {
    const preferenceKey = "project-commit-timeline-view";
    const dateFormatter = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    });

    function parseCommits(payload) {
        if (!Array.isArray(payload)) {
            throw new Error("GitHub returned an unexpected response.");
        }

        return payload.slice(0, 5).map(commit => {
            const date = commit?.commit?.author?.date
                ?? commit?.commit?.committer?.date;
            const message = commit?.commit?.message
                ?.split(/\r?\n/, 1)[0]
                ?.trim();
            let url;

            try {
                url = new URL(commit?.html_url);
            } catch {
                throw new Error("GitHub returned a commit with an invalid URL.");
            }

            if (
                typeof commit?.sha !== "string"
                || commit.sha.length === 0
                || !message
                || typeof date !== "string"
                || !Number.isFinite(Date.parse(date))
                || url.protocol !== "https:"
                || url.hostname !== "github.com"
            ) {
                throw new Error("GitHub returned incomplete commit data.");
            }

            return {
                sha: commit.sha,
                date,
                message: message.length > 180
                    ? `${message.slice(0, 177)}...`
                    : message,
                url: url.href
            };
        });
    }

    class ProjectCommitTimeline extends HTMLElement {
        static observedAttributes = ["compact"];

        connectedCallback() {
            if (this.initialized) {
                return;
            }

            this.status = this.querySelector(".commit-status");
            this.fetchButton = this.querySelector(".commit-fetch-button");

            if (!(this.status instanceof HTMLElement)
                || !(this.fetchButton instanceof HTMLButtonElement)) {
                throw new Error("Project commit timeline markup is incomplete.");
            }

            this.initialized = true;
            this.seenShas = new Set(
                [...this.querySelectorAll(".commit-timeline li[data-sha]")]
                    .map(item => item.dataset.sha)
            );
            this.fetchButton.addEventListener("click", () => {
                this.refresh();
            });

            this.applyCompactView();
            this.status.hidden = false;
            this.fetchButton.disabled = false;
            this.refresh();
        }

        attributeChangedCallback() {
            this.applyCompactView();
        }

        applyCompactView() {
            this.classList.toggle("compact", this.hasAttribute("compact"));
        }

        setStatus(message, state) {
            this.status.textContent = message;
            this.status.dataset.state = state;
        }

        renderCommits(commits) {
            let list = this.querySelector(".commit-timeline");

            if (!list) {
                list = document.createElement("ol");
                list.className = "commit-timeline";
                this.querySelector("section").appendChild(list);
            }

            const items = commits.map(commit => {
                const item = document.createElement("li");
                item.dataset.sha = commit.sha;

                const time = document.createElement("time");
                time.dateTime = commit.date;
                time.textContent = dateFormatter.format(new Date(commit.date));

                const link = document.createElement("a");
                link.href = commit.url;
                link.textContent = commit.message;

                item.append(time, link);
                return item;
            });

            list.replaceChildren(...items);
        }

        async refresh() {
            const apiUrl = this.dataset.apiUrl;
            if (!apiUrl) {
                this.setStatus(
                    "Could not refresh commit history. The build-time history is still available.",
                    "error"
                );
                return;
            }

            this.fetchButton.disabled = true;
            this.fetchButton.setAttribute("aria-busy", "true");
            this.setStatus("Checking GitHub for new commits...", "loading");

            try {
                const response = await fetch(apiUrl, {
                    headers: {
                        Accept: "application/vnd.github+json",
                        "X-GitHub-Api-Version": "2026-03-10"
                    },
                    signal: AbortSignal.timeout(10_000)
                });

                if (!response.ok) {
                    throw new Error(`GitHub returned HTTP ${response.status}.`);
                }

                const commits = parseCommits(await response.json());
                const newCommits = commits.filter(
                    commit => !this.seenShas.has(commit.sha)
                );

                if (newCommits.length > 0) {
                    this.renderCommits(commits);
                    const count = newCommits.length;
                    this.setStatus(
                        `Successfully updated with ${count} new commit${count === 1 ? "" : "s"}.`,
                        "success"
                    );
                } else {
                    this.setStatus("No new commits found.", "success");
                }

                commits.forEach(commit => this.seenShas.add(commit.sha));
            } catch (error) {
                console.error("Could not refresh project commit history.", error);
                this.setStatus(
                    "Could not refresh commit history. Showing the build-time history.",
                    "error"
                );
            } finally {
                this.fetchButton.disabled = false;
                this.fetchButton.removeAttribute("aria-busy");
            }
        }
    }

    if (!customElements.get("project-commit-timeline")) {
        customElements.define("project-commit-timeline", ProjectCommitTimeline);
    }

    const timeline = document.querySelector("project-commit-timeline");
    const viewToggle = document.querySelector(".commit-view-toggle");

    if (
        timeline instanceof ProjectCommitTimeline
        && viewToggle instanceof HTMLButtonElement
    ) {
        let isCompact = false;

        try {
            isCompact = localStorage.getItem(preferenceKey) === "compact";
        } catch (error) {
            console.warn("Could not restore the commit timeline preference.", error);
        }

        timeline.toggleAttribute("compact", isCompact);
        const updateViewToggle = () => {
            const isExpanded = !timeline.hasAttribute("compact");
            viewToggle.setAttribute("aria-expanded", String(isExpanded));
            viewToggle.textContent = isExpanded ? "Show less" : "Show more";
        };

        updateViewToggle();
        viewToggle.disabled = false;

        viewToggle.addEventListener("click", () => {
            isCompact = !timeline.hasAttribute("compact");
            timeline.toggleAttribute("compact", isCompact);
            updateViewToggle();

            try {
                localStorage.setItem(
                    preferenceKey,
                    isCompact ? "compact" : "expanded"
                );
            } catch (error) {
                console.warn("Could not save the commit timeline preference.", error);
            }
        });
    }
})();
