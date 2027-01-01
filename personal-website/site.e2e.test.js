const fs = require('fs')
const path = require('path')

const publicDir = path.join(__dirname, 'public')
const postsDir = path.join(__dirname, 'src/pages')

const readFrontmatter = (file) => {
    const [, block] = fs.readFileSync(file, 'utf8').split(/^---$/m)
    const field = (name) => {
        const match = block.match(new RegExp(`^${name}: *"?(.*?)"? *$`, 'm'))
        return match ? match[1] : undefined
    }
    return {
        path: field('path'),
        title: field('title'),
        draft: field('draft') === 'true',
    }
}

const posts = fs
    .readdirSync(postsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap(({ name }) =>
        fs
            .readdirSync(path.join(postsDir, name))
            .map((file) => readFrontmatter(path.join(postsDir, name, file))),
    )

const loadPage = (route) => {
    document.documentElement.innerHTML = fs.readFileSync(
        path.join(publicDir, route, 'index.html'),
        'utf8',
    )
    return document
}

const linkedPaths = (route) =>
    [
        ...loadPage(route).querySelectorAll('.blog-post.preview h2 a'),
    ].map((link) => link.getAttribute('href'))

describe('built site', () => {
    it('has posts to check', () => {
        expect(posts.length).toBeGreaterThan(0)
    })

    it.each(posts.map((post) => [post.path, post.title]))(
        'publishes %s with its title',
        (route, title) => {
            const heading = loadPage(route).querySelector('.blog-post h2')
            expect(heading.textContent).toContain(title)
        },
    )

    it('lists every titled, published post on the home page', () => {
        const expected = posts
            .filter(({ draft, title }) => !draft && title)
            .map((post) => post.path)
        expect(linkedPaths('/').sort()).toEqual(expected.sort())
    })

    it('lists only drafts on the drafts page', () => {
        const expected = posts
            .filter(({ draft }) => draft)
            .map((post) => post.path)
        expect(linkedPaths('/drafts').sort()).toEqual(expected.sort())
    })

    it.each(['/music', '/programming'])('lists posts on %s', (route) => {
        expect(linkedPaths(route).length).toBeGreaterThan(0)
    })

    it('has a not found page', () => {
        expect(fs.existsSync(path.join(publicDir, '404.html'))).toBe(true)
    })
})
