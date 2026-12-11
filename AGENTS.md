## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project Commit History

Project detail pages include the latest commits captured during the static build.
In the browser, the commit timeline checks GitHub for newer commits and updates
without reloading. If the build-time request or browser refresh is unavailable,
the page keeps its existing history (or shows an empty-history message), and a
failed browser refresh can be retried. The browser request uses GitHub's public
API without a token, so it may be subject to GitHub's unauthenticated rate
limits.