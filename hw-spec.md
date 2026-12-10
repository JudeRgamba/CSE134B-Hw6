## Overview

Let’s recap what you’ve done so far.

- **Homework 1:** You explored how websites work, published a simple site, and considered how people with different needs use the web.
- **Homework 2:** You built the foundation of your portfolio with semantic HTML and experimented with custom elements.
- **Homework 3:** You styled your portfolio with CSS, making choices about typography, color, spacing, and responsive layout.
- **Homework 4:** You used JavaScript to enhance a contact form, add theme switching, and explore view transitions.

- **Homework 5:** You built a Web Component that fetched live data, fit your portfolio’s theme, and remembered a visitor’s preference. You also used a static site generator to build two portfolio pages that shared a section.

In your final (!) assignment - Homework 6 - you’ll bring those pieces together. 

You’ll use a static site generator to build your portfolio with shared layouts and generate a section such as projects or writing from a single source of content. When you add a new entry, rebuilding the site can update the index and create a page for that entry.

We've allowed some disparate pieces to remain in your prior versions (i.e. a cat-fact widget on a personal demo website) but this was to get you familiar with the actual technology and implementation. This final homework is going to ask you to be consistent. 

Think about who visits your site, what they came to find, and how your pages help them get there. Reuse, adapt, or replace your HW5 component so it helps a visitor do something useful where it appears. For example, a widget on a software project page could show the latest release and link to its release notes. If you've been developing a guide to introducing people to Pokémon, your widget should be redesigned to provide some kind of on-theme information (i.e. Charizard Facts, etc.)

A widget you built to try out an API can still have a home on a clearly labeled Experiments page, but it shouldn't get top billing on your front page as some kind of random afterthought. 

**Consistency matters for this assignment.**

By the end, you’ll have a site you can keep updating. You’ll deploy your finished site for review. After grading, you can keep it online or move it to another host (and you'll learn quite a lot about deployment in CSE 135 in Winter Quarter!).

## Learning Outcomes

- Students will organize their portfolio around a clear audience and purpose, with navigation that helps visitors find relevant content.
- Students will use a static site generator and shared layouts to build a portfolio with consistent navigation, styling, and page structure.
- Students will generate a collection index and individual detail pages from a single source of structured content. They will verify that adding an entry updates the index and creates a new page after rebuilding.
- Students will integrate a Web Component that helps an intended visitor accomplish a specific task and explain why the component belongs where they placed it.
- Students will verify that the component works with a keyboard, recovers from a failed API request, and leaves the portfolio’s main content and navigation usable without JavaScript.
- Students will explain which parts of their site are generated at build time, which run in the browser, and which depend on a network request.
- Students will document and verify how to build and preview their finished site from a fresh checkout.

## Setup

Review your HW6 repository as if an interviewer were reading your code. 

Keep the work that serves your portfolio and remove unused files, abandoned experiments, and unrelated exercises such as the HW1 practice site, HW2 page replication and AI comparison, and HW3 cheese styling. 

Clearly label any experiments you keep and explain what they demonstrate. Use the HW5 SSG exercise as the starting point for your main site, then remove the separate copy once you have moved what you need.

- **Create a new repository for Homework 6.** Start with a copy of your HW5 work. If you clone your HW5 repository, check that your local copy points to the new HW6 repository before pushing.
- **Make the static site generator your main project.** Use Astro or Eleventy. Move the generator’s configuration and `package.json` to the repository root, then bring your portfolio pages, styles, images, and Web Component into that project. One build should produce the complete site.
- **Make your build reproducible.** Commit your source files, generator configuration, and dependency lockfile. Verify that you can build and preview the site from a fresh checkout using the README instructions listed under Deliverables.
- **Preview the finished build locally.** Serve the generated output through a local web server and follow the checks in Part 1.
- **Deploy your HW6 site for review.** Choose a static hosting service and submit the deployed URL. Make sure course staff can open it without signing in, and keep it available through grading. Check the deployed site against your local preview. If a nested page loses its styles, images, or scripts after deployment, check your asset paths and the site’s base path.
- **Keep the site easy to move.** The generated output should contain all the site files needed for hosting. Use links and asset paths that work on your deployment and avoid hard-coding your current host’s domain into them. To move the site, rebuild and upload the contents of the output folder to another static host, or configure that host to build from your repository using the command and output folder in your README.

## Part 1 - Move Your Portfolio into a Static Site Generator (25 pts)

You’ve spent the quarter building your portfolio. In Homework 5, you took two pages from that site and used Astro or Eleventy to generate them with a shared section. Now you’ll extend that exercise so the generator builds your main portfolio. Bring over the content, design, and features you’ve already built, and use shared layouts to make the site easier to maintain.

### Move your existing pages into the generator

Start with your Homework 5 Astro or Eleventy project. Bring over your existing homepage and at least two other pages, along with the styles, images, and scripts they use. If you already adapted a page for the HW5 exercise, start with that version and bring it up to date with your portfolio. Your Part 2 collection index can count as one of the two other migrated pages if it replaces an existing portfolio page.

As you move the pages over, think about who will visit and what they’re likely to look for. A recruiter might want to see your work and find a way to contact you. A reader of a hobby site might want a clear place to start and a way to find more specific topics. Use your homepage and navigation to help visitors find the relevant pages.

### Share the layout across your pages

Look for markup you’ve repeated across your existing pages, such as the navigation and footer. Move those sections into a shared layout, component, or include so you can update them in one place. Keep each page’s main content in its own source and carry over your shared styles, responsive layout, visible keyboard focus, and theme.

Use the templating approach that fits your generator. For example, Astro pages can use a shared layout that includes the navigation and footer. In Eleventy, a layout can pull in shared sections through includes.

### Build and check the result

1. Run your build command and preview the generated output through a local web server. Confirm that the homepage and the other portfolio pages appear in the same build.
2. Start at the homepage and follow the navigation to the pages you moved. Open each page directly by its URL and check that its styles and images still load.
3. Edit one shared section, rebuild, and check that the change appears on every page that uses it.
4. Check that your pages remain readable at a narrow viewport and that you can navigate by keyboard with visible focus.

| Requirement | Details | Points |
| --- | --- | ---: |
| Portfolio migration | One static build produces the existing homepage and at least two other migrated portfolio pages, each with distinct main content. | 8 |
| Shared layout and styles | The pages share navigation, footer markup, and site-wide styles. Editing one shared section updates the pages that use it after rebuilding. | 8 |
| Site coherence | The homepage establishes the site’s purpose, and the pages and navigation help intended visitors find relevant content. | 5 |
| Usability of the generated site | Direct links and assets work in the build preview. Pages remain readable at a narrow width, and keyboard navigation has visible focus. | 4 |
| **Total** | | **25** |

## Part 2 - Generate a Collection from Structured Content (25 pts)

In Part 1, you moved your existing pages into a static site generator and gave them a shared layout. Now you’ll use the generator to create pages from your content. When you add a project, article, or guide, one new entry should be enough to update the collection index and create its detail page.

### Choose a collection that fits your site

Start with a group of related items from your portfolio. A software portfolio might have a collection of projects, a photography site might have a collection of photo essays, and a hobby site might have a collection of guides. Choose something your visitors would want to browse.

Give each entry a title, a short summary for the index, and enough content for a useful detail page. Keep the entries in one source of content, such as a JSON file or a folder of Markdown files with front matter. Use the format that fits your Astro or Eleventy project.

### Generate the index and detail pages

Build an index that lists the entries with their titles, summaries, and links. Make it easy to reach from your site navigation. Use one shared template to generate a detail page for each entry. Each detail page should have its own URL and a clear way back to the index.

Use the same entries for both views. For example, changing a project’s title in its source should update the title on both the index and the detail page after you rebuild.

### Add an entry and check the result

1. Start with at least two entries. Build and preview the site, then follow the links from the index to both detail pages.
2. Add a third entry to your content source and rebuild. Check that the new entry appears on the index and has its own detail page. Make this addition through the content source alone.
3. Open the new detail page directly by its URL. Verify that you can browse the index and follow its links with JavaScript disabled. Include at least three entries in your final collection.

| Requirement | Details | Points |
| --- | --- | ---: |
| Structured content | At least three related entries fit the site’s purpose and supply the content for both the index and detail pages. | 5 |
| Generated index | The build creates a browsable index with titles, summaries, and working links to each entry. | 6 |
| Generated detail pages | One shared template generates a distinct page for each entry at its own URL. Visitors can return to the index using an ordinary link. | 8 |
| Rebuild and verification | Adding an entry to the content source alone updates the index and creates its detail page after rebuilding. The generated pages and links work without JavaScript. | 6 |
| **Total** | | **25** |

## Part 3 - Integrate a Web Component That Helps Visitors (30 pts)

In Homework 5, you built a Web Component that fetched live data, fit your portfolio’s theme, and remembered a visitor’s preference. Now decide what a component can do for someone visiting your finished site. You can reuse your HW5 component, adapt it to a new purpose, or build a replacement using the same techniques.

### Start with a visitor task

Think of one thing a visitor would come to your site to find out or do. Choose a component that helps them with that task, and put it on the page where they would need it. Give it a clear heading or label so visitors know what it offers.

For example, someone reading about a software project might want to know what changed in the latest release. A component on that project’s detail page could fetch the latest release and link to its notes. A Pokémon guide could let readers compare starter Pokémon as they decide which one to choose.

You can keep unrelated demos on a clearly labeled Experiments page. For the component you submit for this part, show what an intended visitor gains from using it. A working API request earns technical credit. Placement and usefulness earn their own points.

### Bring the component into your generated site

Include the custom element on the relevant page and make sure its script is part of the generated site. Use an API response to update the component without reloading the page. Carry over the HW5 techniques for checking the response, displaying data safely, and communicating loading, success, and failure.

Keep the HW5 pattern of a control on the surrounding page that changes an observed attribute. Choose a setting that makes sense for your component, and use `localStorage` to restore a preference after reload. Use CSS custom properties to fit the component into your site’s theme.

### Check the experience on your finished site

1. Start at your homepage and follow the route a visitor would take to the component. Check that its purpose is clear on the page where it appears.
2. Use the component with a keyboard. Verify that the live data appears, the surrounding page control changes the component, and the saved preference is restored after a reload.
3. Simulate a failed request after the page loads. Check that the component explains what happened and lets the visitor try again. Restore the connection and verify that the retry works without reloading the page.
4. Check the component in both site themes. With JavaScript disabled, confirm that the page’s main content and navigation still work and that visitors have a clear fallback for the component.

| Requirement | Details | Points |
| --- | --- | ---: |
| Technical behavior | The Web Component checks and displays live API data safely, responds to a surrounding page control, restores a saved preference, and fits the site’s theme. Keyboard operation, request feedback, retry, and the fallback work as described. | 15 |
| Widget placement and context | The component appears where the intended visitor would need it, and the surrounding content makes its purpose clear. | 5 |
| Visitor value | The component helps an intended visitor complete a specific task. Its data and controls provide a benefit the grader can see in the working site. | 10 |
| **Total** | | **30** |

## Part 4 - Answer Technical Interview Questions About Your Site (20 pts)

Congratulations you've passed the first round of a front-end developer interview! 

The interviewer has your deployed portfolio and source code open and sends you the questions below.

Write your answers in your root `README.md` under **Portfolio Walkthrough**. Answer Questions 1, 2, and 5, and choose one option each for Questions 3 and 4. Number your answers and refer to specific URLs, source files, or browser observations. The source notes distinguish published interview prompts from HW6 follow-ups. The experience levels are for this assignment.

These questions draw on published hiring exercises and public interview question banks. Some prompts are quoted directly, and others are adapted for this assignment. Follow the source links to see the original context.

### Question 1 — Visitor Task and Design Decisions

**Expected Experience Level:** Junior front-end developer (0–1 year) — explain how your code works and show how you verified it.

- Who is your site for, and what is one task a visitor comes to do?
- Starting at your deployed homepage, which links and controls would the visitor use?
- Why did you place the Web Component where you did? How does it help with that task?
- Which files define the shared layout, page content, and component?
- What does the generator produce at build time? What happens in the browser when the visitor uses the component?

*These questions draw on Kong’s request that candidates document their design considerations, assumptions, and tradeoffs.* [Kong — Frontend Take-Home Exercise](https://github.com/Kong/konnect-team-interview-frontend-exercise)

### Question 2 — Testing and Failure Recovery

**Expected Experience Level:** Junior front-end developer (0–1 year) — explain how your code works and show how you verified it.

Use your Part 3 checks to answer this question. Part 3 grades how the component works on your site. Part 4 grades how you explain that behavior and support it with evidence. On your deployed site, what did the visitor see when the request succeeded, when you blocked it, and when you unblocked it and retried? What could the visitor still read or navigate to with JavaScript disabled? Point to the code or markup that handles those cases. [Inspired by Guidebook’s frontend hiring exercise](https://github.com/Guidebook/code-challenges/blob/master/web-team/front-end-challenges.md#what-were-evaluating)

### Question 3 — Technical Explanation

Choose one option.

#### A. Static Rendering

**Expected Experience Level:** Junior front-end developer (0–1 year) — explain how your code works and show how you verified it.

Choose one of your collection detail pages. When is its HTML generated, and what can a visitor read before JavaScript runs? [Adapted from Front-end Developer Interview Questions](https://h5bp.org/Front-end-Developer-Interview-Questions/questions/general-questions/)

#### B. Fetch and Error Handling

**Expected Experience Level:** Junior front-end developer (0–1 year) — explain how your code works and show how you verified it.

“Why didn't `fetch()` go to `catch` on 404?” Show where your component checks for an HTTP error and explain what the visitor would see. [GreatFrontEnd — published REST API interview prompts](https://www.greatfrontend.com/blog/rest-api-interview-questions-for-frontend-devs)

#### C. Progressive Enhancement

**Expected Experience Level:** Junior front-end developer (0–1 year) — explain how your code works and show how you verified it.

How do progressive enhancement and graceful degradation differ? Where does your site illustrate either approach? [Adapted from Front-end Developer Interview Questions — public question bank](https://h5bp.org/Front-end-Developer-Interview-Questions/questions/general-questions/)

#### D. Performance

**Expected Experience Level:** Front-end developer (1–2 years) — propose a technical change, explain the tradeoffs, and describe how you’d test it.

“How would you optimize the loading time for this page?” Pick a page on your site. What would you measure first? What change might the result lead you to make, and how would you check whether it helped? [EVA — Front-End Developer Recruitment Test](https://github.com/eva-gg/frontend-developer-recruitment-test#technical-questions)

### Question 4 — Respond to a Changed Requirement

**Expected Experience Level:** Front-end developer (1–2 years) — propose a technical change, explain the tradeoffs, and describe how you’d test it.

“What would you add/change to your solution if you had more time?” [EVA — Front-End Developer Recruitment Test](https://github.com/eva-gg/frontend-developer-recruitment-test#technical-questions)

Choose one scenario. Explain both the **design decision** and the **technical approach**. What would change for the visitor or maintainer, and why? Which source files would you change, and what would the code, template, or data do differently? What tradeoff would the change introduce, and how would you test it? A written proposal is enough.

- **A. The API Is Frequently Unavailable.** How would you keep the page useful and make clear whether any displayed data is current? How would your component decide what to show when a request fails?
- **B. A Teammate Who Knows Markdown Needs to Add Entries.** How would you make that process easier? Where would you define the required fields, and how would you catch missing information?
- **C. Visitors Have Trouble Finding the Right Entry.** How would you improve the collection index or navigation? What would you change in the template, data, or browser code to make that happen?

### Question 5 — Evaluate an AI Code Review

**Expected Experience Level:** Junior front-end developer (0–1 year) — explain how your code works and show how you verified it.

“What actions have you personally taken on recent projects to increase maintainability of your code?” [Front-end Developer Interview Questions — public question bank](https://h5bp.org/Front-end-Developer-Interview-Questions/questions/general-questions/)

Choose a short excerpt from your shared layout, collection template, or Web Component. Use an excerpt you’re comfortable sharing with the AI assistant and including in your submission. Give the assistant the excerpt and use this prompt:

> Review this code from my portfolio for maintainability. Suppose another developer needs to change or extend it next month. Identify one thing that already makes it easy to maintain and suggest one specific improvement. Explain the benefit, one tradeoff, and how I could verify that the behavior still works. Base your review on the code I shared, and tell me if you need more context.

**Take a readable screenshot of the AI’s response and include it in your README.** Use more than one screenshot if needed to show the full response. Check that the screenshots contain only material you’re comfortable including in your submission. Then answer:

- What did the AI recommend? Point to the code in your repository that supports or contradicts its reasoning.
- Would you adopt, revise, or reject the suggestion? Why? What would you test before making the change?

A written evaluation is enough. Your score reflects how well you check the recommendation against your code and explain your decision.

| Requirement | Details | Points |
| --- | --- | ---: |
| Visitor task and design decisions | Describes a concrete task on the deployed site, explains the component’s value and placement, and identifies the source and behavior at build time and in the browser. | 5 |
| Testing and failure recovery | Reports normal use, API failure and retry, and what works with JavaScript disabled. Identifies the relevant code or fallback. | 5 |
| Technical explanation | Answers one technical question accurately and supports the answer with evidence from the site. | 3 |
| Response to a changed requirement | Explains the design rationale and technical implementation, identifies a tradeoff, and describes how to verify the change. | 4 |
| AI code review evaluation | Includes a readable screenshot of the response, checks the recommendation against the code, and justifies a decision with a concrete verification step. | 3 |
| **Total** | | **20** |

## Extra Credit/Final Exam Practice - Build a Small Single-Page App

*The value for this will be set later. It will be approximately equivalent to a smaller question on the final exam. Our intention is to have this allow you to makeup a question you may bomb and give you some practice for the upcoming test.*

Build an optional feature that helps a visitor complete a task on your site.

We strongly recommend practicing this JavaScript by hand. You’ll likely be tested on JavaScript syntax and may see a similar question about handling an HTTP request and response on the final.

For example, a project explorer can filter projects by topic, a recipe scaler can adjust ingredients for a serving count, and a Pokémon team builder can check a visitor’s picks for duplicates. Choose form inputs that make sense for your task.

Use JavaScript to move between at least two meaningful views without a full page reload. Give visitors a shareable URL for a detail or result view. Check that the view opens correctly when pasted into a new tab or refreshed, and that Back and Forward restore the expected view. You can link directly to a detail view or keep simple, non-sensitive inputs in the URL so the app can reconstruct a result. Send the POST when the visitor submits the form. If you build a collection explorer, show a clear message when no items match and restore the selected filter when the visitor returns to the list. Keep the core portfolio pages available through ordinary links.

### Submit a form and display a result

1. Listen for the form’s `submit` event and prevent the default page navigation.
2. Read the submitted values and show a loading message.
3. Use `fetch()` to send a POST request to the course endpoint. Set `Content-Type: application/json` and use `JSON.stringify()` to send the form inputs as JSON.
4. Check the HTTP status and read the JSON response. Use at least one value returned by the endpoint to produce the result view without reloading the page.
5. If the request fails, show a clear error message and let the visitor retry.

### Request and Response

**Course endpoint:** Send your JSON POST to `https://api.oq-134b.site/validate-inputs`.

Send a JSON object with an `inputs` object containing at least one named field. Choose field names that describe what the visitor submits. Here are three possible request bodies.

| App | Example request body |
| --- | --- |
| Project explorer | `{"inputs":{"topic":"games"}}` |
| Recipe scaler | `{"inputs":{"recipe":"pancakes","servings":4}}` |
| Pokémon team builder | `{"inputs":{"team":["Pikachu","Bulbasaur"]}}` |

The endpoint checks that `inputs` is a nonempty object and that its values are nonblank strings, finite numbers, booleans, or nonempty lists of those values. For a valid request, it returns HTTP `200` with the validated inputs. For example, a project explorer might receive:

```json
{
  "inputs": {
    "topic": "games"
  }
}
```

An invalid request returns HTTP `400` with a JSON `error` message. For example, sending `{"inputs":{}}` returns `{"error":"Send at least one named input with a supported value."}`. Repeated values in a valid list are returned as submitted. 

Your app handles rules specific to its task, such as requiring a positive serving count. For example, a recipe scaler can use the returned serving count to adjust its ingredients. If your app needs content such as a recipe list, you can load it separately from a static JSON file. Run the numbered checks above from your deployed portfolio.

In your README, point to your form’s submit handler, the method, headers, and body you pass to `fetch()`, and the code that updates the result. Explain what would happen if you removed `preventDefault()`.

## Deliverables

Upload one plain-text file named `links.txt` to Gradescope. Put one complete HTTPS URL on each line in the order shown below. Use plain URLs without labels or Markdown formatting. In this example, the Web Component is on the About page.

```text
https://github.com/your-username/your-hw6-repo
https://your-hw6-site.example/
https://your-hw6-site.example/projects/
https://your-hw6-site.example/about/
```

1. **Repository URL.** Link to the root of your HW6 repository. Include the source files, assets, generator configuration, dependency lockfile, and `README.md`.
2. **Deployed portfolio URL.** Link to the homepage of your finished HW6 site.
3. **Collection index URL.** Link directly to the deployed index you generated in Part 2.
4. **Web Component page URL.** Link directly to the deployed page containing the component you want graded in Part 3. If it shares a page with another link above, repeat that URL on line 4.

Make sure course staff can access the repository and open the deployed pages without signing in. Keep both available through grading and confirm that the deployment reflects the submitted source.

In your repository’s root `README.md`, include:

- **Build and preview instructions.** Give the Node version you tested, the commands to install dependencies, build, and preview the site, and the name of the generated output folder.
- **Rebuild checks for Parts 1 and 2.** Briefly identify the shared layout or include and the collection source. Link to the deployed pages affected by a shared layout edit and to the index and new detail page affected by adding an entry, so graders can reproduce both checks.
- **Portfolio Walkthrough.** Include your numbered Part 4 answers and embed the screenshot of the AI’s response. Commit the screenshot to the repository so it displays for reviewers.
- **Extra credit, if completed.** Link directly to your deployed SPA and include the implementation notes requested in the extra-credit section. Keep this link in the README so `links.txt` has the same four lines for everyone.

## Conclusion

Congratulations! You’ve brought your work from across the quarter together in a portfolio you can keep using. 

In this assignment you: 

- Moved your existing portfolio into a static site generator and reused layouts, navigation, and styles across pages.
- Generated a collection index and detail pages from one source of content.
- Integrated an API-powered Web Component that helps visitors complete a task, and checked how your site behaves when the request fails or JavaScript is disabled.
- Deployed the finished site, documented how to build it, and explained your design and technical decisions in a written interview walkthrough.

You’ve worked with a wide range of web technologies, from semantic HTML, responsive CSS, and JavaScript to Web Components, HTTP APIs, static site generation, and deployment, and you’ve seen how they fit together in a site people can use.
