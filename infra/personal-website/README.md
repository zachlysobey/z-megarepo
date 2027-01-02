# personal-website

Terraform root module for the public Cloud Storage bucket that serves
[`personal-website/`](../../personal-website/). Cloudflare sits in front of it
for DNS, HTTPS and caching, and is set up by hand.

Applied automatically on pushes to `master` via
[`terraform-personal-website.yml`](../../.github/workflows/terraform-personal-website.yml).

## Domain ownership

Google only lets a verified owner of `lysobey.com` create a bucket named
after it. The `terraform-ci` service account must be an **Owner** of the
domain in [Search Console](https://search.google.com/search-console), or the
apply fails. See
[domain-named bucket verification](https://docs.cloud.google.com/storage/docs/domain-name-verification).

## Cloudflare

- **DNS:** `zach` is a proxied CNAME to `c.storage.googleapis.com`.
- **TLS:** Cloud Storage serves custom domains over HTTP only, so a
  Configuration Rule for `zach.lysobey.com` sets SSL to **Flexible**. Visitors
  still get HTTPS.

To check the bucket without going through Cloudflare:

```bash
curl -H 'Host: zach.lysobey.com' http://c.storage.googleapis.com/
```
