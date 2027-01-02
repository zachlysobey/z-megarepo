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

const loadHtml = (file) => {
    document.documentElement.innerHTML = fs.readFileSync(
        path.join(publicDir, file),
        'utf8',
    )
    return document
}

const loadPage = (route) => loadHtml(path.join(route, 'index.html'))

const findHtmlFiles = (dir = '') =>
    fs
        .readdirSync(path.join(publicDir, dir), { withFileTypes: true })
        .flatMap((entry) => {
            const file = path.join(dir, entry.name)
            if (entry.isDirectory()) return findHtmlFiles(file)
            return file.endsWith('.html') ? [file] : []
        })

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

    describe('analytics', () => {
        const measurementId = 'G-79M67WPV7S'
        const disableFlag = `ga-disable-${measurementId}`

        const runConfigScript = (doNotTrack) => {
            Object.defineProperty(navigator, 'doNotTrack', {
                value: doNotTrack,
                configurable: true,
            })
            const script = [
                ...loadPage('/').querySelectorAll('script:not([src])'),
            ].find(({ textContent }) => textContent.includes(measurementId))
            window.eval(script.textContent)
        }

        afterEach(() => {
            delete window.dataLayer
            delete window[disableFlag]
            delete navigator.doNotTrack
        })

        it.each(findHtmlFiles())('loads once on %s', (file) => {
            const loaders = loadHtml(file).querySelectorAll(
                `script[src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"]`,
            )
            expect(loaders).toHaveLength(1)
        })

        it('configures the measurement ID', () => {
            runConfigScript(null)
            const commands = window.dataLayer.map((args) => [...args])
            expect(commands).toContainEqual(['config', measurementId])
            expect(window[disableFlag]).toBe(false)
        })

        it('is disabled when the visitor asks not to be tracked', () => {
            runConfigScript('1')
            expect(window[disableFlag]).toBe(true)
        })
    })
})
