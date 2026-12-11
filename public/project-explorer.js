(() => {
    const app = document.querySelector("#project-explorer");
    if (!(app instanceof HTMLElement)) {
        return;
    }

    const projects = JSON.parse(app.dataset.projects || "[]");
    if (!Array.isArray(projects)) {
        throw new Error("Project explorer data must be an array.");
    }

    const browseView = app.querySelector("#project-browse-view");
    const resultsView = app.querySelector("#project-results-view");
    const detailView = app.querySelector("#project-detail-view");
    const form = app.querySelector("#project-search-form");
    const topicInput = app.querySelector("#project-topic");
    const submitButton = app.querySelector("#project-search-submit");
    const resultsHeading = app.querySelector("#project-results-heading");
    const resultsEmpty = app.querySelector("#project-results-empty");
    const resultsList = app.querySelector("#project-results-list");
    const detailBackButton = app.querySelector("#project-detail-back");
    const detailContent = app.querySelector("#project-detail-content");
    const status = app.querySelector("#project-explorer-status");
    const retryButton = app.querySelector("#retry-project-search");

    if (
        !(browseView instanceof HTMLElement)
        || !(resultsView instanceof HTMLElement)
        || !(detailView instanceof HTMLElement)
        || !(form instanceof HTMLFormElement)
        || !(topicInput instanceof HTMLInputElement)
        || !(submitButton instanceof HTMLButtonElement)
        || !(resultsHeading instanceof HTMLHeadingElement)
        || !(resultsEmpty instanceof HTMLParagraphElement)
        || !(resultsList instanceof HTMLUListElement)
        || !(detailBackButton instanceof HTMLButtonElement)
        || !(detailContent instanceof HTMLElement)
        || !(status instanceof HTMLParagraphElement)
        || !(retryButton instanceof HTMLButtonElement)
    ) {
        throw new Error("Project explorer markup is incomplete.");
    }

    const projectsById = new Map(projects.map(project => [project.id, project]));
    const defaultTitle = document.title;
    let activeTopic = "";
    let requestSequence = 0;

    function setStatus(message, state) {
        status.textContent = message;
        status.hidden = message.length === 0;

        if (state) {
            status.dataset.state = state;
        } else {
            delete status.dataset.state;
        }
    }

    function buildUrl(topic, projectId) {
        const url = new URL(window.location.href);
        url.search = "";

        if (topic) {
            url.searchParams.set("topic", topic);
        }

        if (projectId) {
            url.searchParams.set("project", projectId);
        }

        return `${url.pathname}${url.search}`;
    }

    function showView(name) {
        browseView.hidden = name !== "browse";
        resultsView.hidden = name !== "results";
        detailView.hidden = name !== "detail";
    }

    function cancelPendingSearch() {
        requestSequence += 1;
        submitButton.disabled = false;
        retryButton.disabled = false;
    }

    function showBrowse(topic) {
        cancelPendingSearch();
        activeTopic = topic;
        topicInput.value = topic;
        showView("browse");
        retryButton.hidden = true;
        setStatus("", "");
        document.title = defaultTitle;
    }

    function matchesTopic(project, topic) {
        const normalizedTopic = topic.toLocaleLowerCase();
        const searchableText = [
            project.title,
            project.summary,
            ...project.technologies
        ].join(" ").toLocaleLowerCase();

        return searchableText.includes(normalizedTopic);
    }

    function createProjectCard(project) {
        const item = document.createElement("li");
        const card = document.createElement("article");
        const content = document.createElement("div");
        const heading = document.createElement("h4");
        const titleLink = document.createElement("a");

        card.className = "project-explorer-card";
        content.className = "project-explorer-card-content";
        const detailUrl = `/work/${encodeURIComponent(project.id)}/`;
        titleLink.href = detailUrl;
        titleLink.dataset.projectDetail = project.id;
        titleLink.textContent = project.title;
        heading.appendChild(titleLink);

        if (project.image) {
            const imageLink = document.createElement("a");
            imageLink.href = detailUrl;
            imageLink.dataset.projectDetail = project.id;

            const image = document.createElement("img");
            image.src = project.image;
            image.alt = `${project.title} project preview`;
            image.width = 600;
            image.height = 400;
            image.loading = "lazy";
            imageLink.appendChild(image);
            card.appendChild(imageLink);
        }

        const summary = document.createElement("p");
        summary.textContent = project.summary;

        const technologies = document.createElement("p");
        const technologyLabel = document.createElement("strong");
        technologyLabel.textContent = "Technologies: ";
        technologies.append(technologyLabel, document.createTextNode(
            project.technologies.join(", ")
        ));

        content.append(heading, summary, technologies);
        card.appendChild(content);
        item.appendChild(card);
        return item;
    }

    function renderDetail(project) {
        cancelPendingSearch();
        showView("detail");
        retryButton.hidden = true;
        setStatus("", "");
        detailContent.replaceChildren();

        const heading = document.createElement("h2");
        heading.id = "project-detail-heading";
        heading.tabIndex = -1;
        heading.textContent = project.title;

        if (project.image) {
            const image = document.createElement("img");
            image.src = project.image;
            image.alt = `${project.title} project preview`;
            image.width = 600;
            image.height = 400;
            image.loading = "lazy";
            detailContent.appendChild(heading);
            detailContent.appendChild(image);
        } else {
            detailContent.appendChild(heading);
        }

        const summary = document.createElement("p");
        summary.textContent = project.summary;

        const technologies = document.createElement("p");
        const technologyLabel = document.createElement("strong");
        technologyLabel.textContent = "Technologies: ";
        technologies.append(technologyLabel, document.createTextNode(
            project.technologies.join(", ")
        ));

        const repositoryLink = document.createElement("a");
        repositoryLink.href = project.repo;
        repositoryLink.textContent = "View project repository";

        const fullPageLink = document.createElement("a");
        fullPageLink.href = `/work/${encodeURIComponent(project.id)}/`;
        fullPageLink.textContent = "Open the full project page";

        detailContent.append(
            summary,
            technologies,
            repositoryLink,
            fullPageLink
        );
        detailView.setAttribute("aria-labelledby", heading.id);
        detailBackButton.textContent = activeTopic
            ? "Back to matching projects"
            : "Back to all projects";
        document.title = `${project.title} | Project Explorer`;
        heading.focus();
    }

    function renderResults(returnedTopic) {
        activeTopic = returnedTopic;
        topicInput.value = returnedTopic;
        resultsHeading.textContent = `Showing results for "${returnedTopic}"`;
        resultsList.replaceChildren();

        const matches = projects.filter(project =>
            matchesTopic(project, returnedTopic)
        );

        resultsEmpty.hidden = matches.length > 0;
        if (matches.length === 0) {
            resultsEmpty.textContent =
                `No projects match "${returnedTopic}". Try another topic.`;
        } else {
            resultsList.append(...matches.map(createProjectCard));
        }

        setStatus(
            matches.length === 0
                ? "Search complete. No matching projects."
                : `Showing ${matches.length} project${matches.length === 1 ? "" : "s"}.`,
            "success"
        );
        retryButton.hidden = true;
        document.title = `Projects matching ${returnedTopic} | Project Explorer`;
        resultsHeading.focus();
    }

    async function searchProjects(topic) {
        const requestId = ++requestSequence;
        activeTopic = topic;
        topicInput.value = topic;
        showView("results");
        resultsHeading.textContent = `Results for "${topic}"`;
        resultsList.replaceChildren();
        resultsEmpty.hidden = true;
        retryButton.hidden = true;
        retryButton.disabled = true;
        submitButton.disabled = true;
        setStatus("Searching projects...", "loading");

        try {
            const response = await fetch(
                "https://api.oq-134b.site/validate-inputs",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        inputs: {
                            topic
                        }
                    })
                }
            );
            const responseData = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(
                    typeof responseData?.error === "string"
                        ? responseData.error
                        : `The search request failed with status ${response.status}.`
                );
            }

            const returnedTopic = responseData?.inputs?.topic;
            if (typeof returnedTopic !== "string" || returnedTopic.trim() === "") {
                throw new Error("The search response did not include a valid topic.");
            }

            if (requestId !== requestSequence) {
                return;
            }

            renderResults(returnedTopic.trim());
        } catch (error) {
            if (requestId !== requestSequence) {
                return;
            }

            console.error("Could not search portfolio projects.", error);
            const message = error instanceof Error
                ? error.message
                : "An unexpected error occurred.";
            setStatus(`Could not search projects: ${message}`, "error");
            retryButton.hidden = false;
            retryButton.disabled = false;
        } finally {
            if (requestId === requestSequence) {
                submitButton.disabled = false;
            }
        }
    }

    function restoreFromUrl() {
        const url = new URL(window.location.href);
        const topic = url.searchParams.get("topic")?.trim() || "";
        const projectId = url.searchParams.get("project");

        if (projectId) {
            const project = projectsById.get(projectId);
            activeTopic = topic;
            topicInput.value = topic;

            if (project) {
                renderDetail(project);
            } else {
                showBrowse(topic);
                setStatus("That project could not be found.", "error");
            }
            return;
        }

        if (topic && url.searchParams.get("view") !== "browse") {
            topicInput.value = topic;
            searchProjects(topic);
            return;
        }

        showBrowse(topic);
    }

    form.addEventListener("submit", event => {
        event.preventDefault();
        const topic = topicInput.value.trim();

        if (!topic) {
            setStatus("Enter a topic or technology to search.", "error");
            topicInput.focus();
            return;
        }

        history.pushState(
            { app: "project-explorer", view: "results", topic },
            "",
            buildUrl(topic)
        );
        searchProjects(topic);
    });

    retryButton.addEventListener("click", () => {
        searchProjects(activeTopic);
    });

    detailBackButton.addEventListener("click", () => {
        const state = history.state;

        if (
            state?.app === "project-explorer"
            && state.view === "detail"
            && state.returnUrl
        ) {
            history.back();
            return;
        }

        const url = buildUrl(activeTopic);
        history.replaceState(
            {
                app: "project-explorer",
                view: activeTopic ? "results" : "browse",
                topic: activeTopic
            },
            "",
            url
        );

        if (activeTopic) {
            searchProjects(activeTopic);
        } else {
            showBrowse("");
        }
    });

    app.addEventListener("click", event => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const link = event.target.closest("[data-project-detail]");
        if (!(link instanceof HTMLAnchorElement) || event.defaultPrevented) {
            return;
        }

        if (
            event instanceof MouseEvent
            && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        ) {
            return;
        }

        const projectId = link.dataset.projectDetail;
        const project = projectsById.get(projectId);
        if (!project) {
            return;
        }

        event.preventDefault();
        history.pushState(
            {
                app: "project-explorer",
                view: "detail",
                topic: activeTopic,
                project: projectId,
                returnUrl: `${window.location.pathname}${window.location.search}`
            },
            "",
            buildUrl(activeTopic, projectId)
        );
        renderDetail(project);
    });

    window.addEventListener("popstate", restoreFromUrl);

    submitButton.disabled = false;
    const currentUrl = new URL(window.location.href);
    if (currentUrl.searchParams.has("project")) {
        history.replaceState(
            {
                app: "project-explorer",
                view: "detail",
                topic: currentUrl.searchParams.get("topic") || "",
                project: currentUrl.searchParams.get("project")
            },
            "",
            currentUrl
        );
    }
    restoreFromUrl();
})();
