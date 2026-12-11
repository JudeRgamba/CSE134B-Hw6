# HW-6 Capstone Project


## Running Project Locally

Requirements:
- Node version 24.23.0

Commands:

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

Generated Output Folder: dist/

## Rebuild Checks: Parts 1 and 2

**Part 1 — Shared include:** `src/components/Navbar.astro` is included across
the portfolio pages and the generated project detail pages. After changing it
and rebuilding, check the deployed [Home](https://cse134b-capstone.netlify.app/),
[About](https://cse134b-capstone.netlify.app/about/),
[Work](https://cse134b-capstone.netlify.app/work/),
[Connect](https://cse134b-capstone.netlify.app/connect/),
[Experiments](https://cse134b-capstone.netlify.app/experiments/),
[Project Explorer](https://cse134b-capstone.netlify.app/project-explorer/),
and [RealTalk project detail](https://cse134b-capstone.netlify.app/work/case-study/)
pages to confirm the shared change appears consistently.

**Part 2 — Projects collection:** `src/content.config.ts` defines the
collection and loads Markdown entries from `src/content/projects/`.
`src/pages/project-explorer.astro` renders the collection index, while
`src/pages/work/[slug].astro` generates a detail page for each entry. After
adding an entry and rebuilding, check the deployed [Project Explorer index](https://cse134b-capstone.netlify.app/project-explorer/)
and the [RealTalk detail page](https://cse134b-capstone.netlify.app/work/case-study/),
generated from `src/content/projects/case-study.md`. The Work page is a curated
featured-project selection; the Project Explorer lists the full collection.

## Portfolio Walkthrough

Question 1:

The website is for anyone who is interested in learning more about what I do for fun and also
for any recruiter who is trying to guage if I am the right candidate for them. It leans more towards
the non-professional side of my life, but all my career updates are available for those who want to seek
them out within the web page. The visitor would most likely go to the about me section first to understand the
type of person I am and what I am interested in. They would also browse through work tab to view any fun
projects I may have made based on my interests. I placed the web component within my individual projects tab because
it shows up to date information on whether I am actively working on a project or not. The shared layout is stored in the
src/components folder. There is a footer, a sidebar, and a navigation bar. The page contents are within the src/pages folder.
The generator produces static HTML web pages for all of the main views of the webpage including, home, about, work, connect, and
experiments. It also statically generates the individual web pages for my projects using the shared template. When the user
uses the component, they are able to fetch the most recent commits to see if the project has been recently updated. It sends
an api request to fetch the commit history from the public repository and parses it to lay out a diagram of recent commits
in order.

Question 2:

To first navigate to the web component, the user must click on work in the navigation bar, then click on an individual project to view
the project details page. A successful request shows either "No new commits found" or "Successfully updated with new commits". A blocked
request shows "Could not refresh commit history. Showing the build time history." The history does not remain visible and the refresh button
has a quick loading animation. When a user clicks the "Fetch latest commits" again, the loading state and commit history will change without
a page reload. With javascript disabled, the most recent commit is shown but the navigation button and the fetch button do not work. There is
also a enable javascript message. The handler for the request, status, and retry behavior are inside project-commit-timeline.js. The static fallback
is located in ProjectCommitTimeLine.astro and the build time data and page inclusion is inside the [slug].astro file. 

Question 3:

Progressive enhancement works from the markup and then down to the javascript and graceful degredation starts at the javascript for interactivity
and then works to the markup. Since my webpage is mostly a static site, I chose to follow progressive enhancement with most of my webpage not changing
at all with javascript disabled. For example, the only components on my website that need javascript is the animated mobile navigation bar and the web
components with live api requests.

Question 4:

If the API is frequently unavailable, then I would want to attempt to cache the most recent API fetch on the server first so it can be displayed at build time,
only when the API works and I request a fetch does the fallback get replaced by the new information. For example in my web component I would propose to change
project-commit-timeline.js so that it would initially request from the API, save the data as a JSON and then use this JSON for the initial build of the page. Whether or
not the API works, the information that was most recently available can still be shown. 

Question 5: 

![Image of AI response to code feedback](ai-response.png)

The AI suggested that I move parseCommits into an importable module and add focused unit tests for valid and malformed Github responses. Looking at the parseCommits function
in the project-commit-timeline.js, I can tell that the improvements it is suggesting is valid. The parseCommits function does check for errors in the API fetch and submits a message,
however, there are no unit tests within my repo yet to test this API without having to rely on github API availability or rate limits. This could allow a future developer to instantly
validate the function and eliminate any doubt at the cause of a future page error that is related to that web component. 

## Extra Credit: Project Explorer SPA

**Deployed SPA URL:** [Projects-Explorer](https://cse134b-capstone.netlify.app/project-explorer/)

The project explorer is generated from the existing project collection in
`src/pages/project-explorer.astro`. Its form submit handler is in
`public/project-explorer.js`. The handler calls `preventDefault()`, sends a
`POST` request to `https://api.oq-134b.site/validate-inputs`, sets the
`Content-Type: application/json` header, and sends
`JSON.stringify({ inputs: { topic } })` as the request body. It checks the HTTP
status and uses the returned `inputs.topic` value to filter the project data.
The results, detail view, and selected topic are represented in the URL so
they can be opened directly and restored with "Back" and "Forward". Failed
requests show an error and a retry button, and searches with no matches show
a separate message. The search form remains available while results or project
details are displayed.

Without `preventDefault()`, the submit handler would still run, but the
browser would also perform the form's normal GET navigation to
`/project-explorer/?topic=...`. That full-page navigation can interrupt the
POST and replace the SPA view transition with a page reload.


