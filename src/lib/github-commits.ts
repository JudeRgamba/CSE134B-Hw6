import { z } from 'astro/zod';

export interface ProjectCommit {
    sha: string;
    date: string;
    message: string;
    url: string;
}

const commitDateSchema = z.object({
    date: z.string(),
}).nullable();

const githubCommitSchema = z.object({
    sha: z.string().min(1),
    html_url: z.string().url(),
    commit: z.object({
        message: z.string().min(1),
        author: commitDateSchema,
        committer: commitDateSchema,
    }),
});

const githubCommitsSchema = z.array(githubCommitSchema);

export function getGitHubCommitsApiUrl(repositoryUrl: string): string {
    const repository = new URL(repositoryUrl);

    if (repository.protocol !== 'https:' || repository.hostname !== 'github.com') {
        throw new Error(`Unsupported GitHub repository URL: ${repositoryUrl}`);
    }

    const [owner, repositoryName, ...extraPath] = repository.pathname
        .split('/')
        .filter(Boolean);

    if (!owner || !repositoryName || extraPath.length > 0) {
        throw new Error(`Invalid GitHub repository URL: ${repositoryUrl}`);
    }

    const normalizedRepositoryName = repositoryName.replace(/\.git$/, '');
    const apiUrl = new URL(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(normalizedRepositoryName)}/commits`
    );
    apiUrl.searchParams.set('per_page', '5');

    return apiUrl.toString();
}

export async function fetchRecentCommits(
    repositoryUrl: string
): Promise<ProjectCommit[]> {
    const apiUrl = getGitHubCommitsApiUrl(repositoryUrl);
    const response = await fetch(apiUrl, {
        headers: {
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2026-03-10',
        },
        signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
        throw new Error(
            `GitHub returned ${response.status} ${response.statusText} for ${repositoryUrl}`
        );
    }

    const commits = githubCommitsSchema.parse(await response.json());

    return commits.map(commit => {
        const date = commit.commit.author?.date
            ?? commit.commit.committer?.date;

        if (!date || !Number.isFinite(Date.parse(date))) {
            throw new Error(
                `GitHub returned a commit without a valid date for ${repositoryUrl}`
            );
        }

        const message = commit.commit.message
            .split(/\r?\n/, 1)[0]
            .trim();

        if (!message) {
            throw new Error(
                `GitHub returned a commit without a message for ${repositoryUrl}`
            );
        }

        return {
            sha: commit.sha,
            date,
            message,
            url: commit.html_url,
        };
    });
}
