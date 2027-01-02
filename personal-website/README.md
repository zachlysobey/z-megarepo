# personal-website

Zach's personal site and blog, an [Astro](https://docs.astro.build) site
served at <https://zach.lysobey.com>.

## Development

```bash
nvm use && npm install
npm run dev     # dev server with live reload, drafts included
npm run check   # type check
npm run format
npm test        # unit tests, then build the site and check its pages
```

## Posts

Posts are Markdown files in `src/content/posts/<year>/`. Their frontmatter is
validated against the schema in
[`src/content.config.ts`](./src/content.config.ts), and `path` sets the URL.
Posts with `draft: true` show up in the dev server but are never published.

Link to pages with a trailing slash (`/music/`). Without it, the bucket
redirects to `/music/index.html`.

## Deployment

Merging to `master` publishes the site to a Cloud Storage bucket through the
[Personal Website workflow](../.github/workflows/personal-website.yml).
Cloudflare serves the bucket at the site's domain. See
[`infra/personal-website/`](../infra/personal-website/).

## Analytics

Production builds load Google Analytics from
[`Analytics.astro`](./src/components/Analytics.astro), except for visitors who
send Do Not Track.

## License

[MIT](./LICENSE)
