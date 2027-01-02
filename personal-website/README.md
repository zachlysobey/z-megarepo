# personal-website

Zach's personal site and blog, a Gatsby 2 site served at
<https://zach.lysobey.com>.

## Development

```bash
nvm use && npm install
npm start     # dev server with live reload
npm test      # build the site, then check the built pages
```

Posts are Markdown files in `src/pages/<year>/`. The `path` in a post's
frontmatter is its URL, and `draft: true` keeps it off the post lists,
though its page and `/drafts` are still public.

## Deployment

Merging to `master` publishes the site to a Cloud Storage bucket through the
[Personal Website workflow](../.github/workflows/personal-website.yml).
Cloudflare serves the bucket at the site's domain. See
[`infra/personal-website/`](../infra/personal-website/).

## Pinned toolchain

Gatsby 2 needs Node 14, so this project stays off the repo-wide LTS
version, and [Renovate](../renovate.json) skips it. Both exceptions end when
the site is rebuilt on a current framework.

## License

[MIT](./LICENSE)
