import { defineConfig } from 'astro/config'

export default defineConfig({
    site: 'https://zach.lysobey.com',
    trailingSlash: 'always',
    markdown: { shikiConfig: { theme: 'monokai' } },
})
