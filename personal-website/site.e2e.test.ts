import fs from 'node:fs'
import path from 'node:path'

const siteDir = path.join(__dirname, 'dist')
const postsDir = path.join(__dirname, 'src/content/posts')
const origin = 'https://zach.lysobey.com'

const findFiles = (dir: string, extension: string) =>
    fs
        .readdirSync(dir, { recursive: true, encoding: 'utf8' })
        .filter((file) => file.endsWith(extension))

const readPost = (file: string) => {
    const source = fs.readFileSync(path.join(postsDir, file), 'utf8')
    const [, frontmatter = ''] = source.split(/^---$/m)
    const field = (name: string) =>
        frontmatter.match(new RegExp(`^${name}: *"?(.*?)"? *$`, 'm'))?.[1] ?? ''
    return {
        route: `${field('path')}/`,
        title: field('title'),
        date: field('date'),
        isDraft: field('draft') === 'true',
        tags: field('tags'),
    }
}

const posts = findFiles(postsDir, '.md').map(readPost)
const published = posts.filter(({ isDraft }) => !isDraft)
const drafts = posts.filter(({ isDraft }) => isDraft)
const htmlFiles = findFiles(siteDir, '.html')

const loadHtml = (file: string) => {
    document.documentElement.innerHTML = fs.readFileSync(
        path.join(siteDir, file),
        'utf8',
    )
    return document
}

const loadPage = (route: string) => loadHtml(path.join(route, 'index.html'))

const listedRoutes = (route: string) =>
    [...loadPage(route).querySelectorAll('article h2 a')].map((link) =>
        link.getAttribute('href'),
    )

const routesTagged = (tag: string) =>
    published
        .filter(({ tags }) => tags.includes(`"${tag}"`))
        .map(({ route }) => route)

const findBrokenLinks = (file: string) => {
    const pageUrl = new URL(file.replace(/index\.html$/, ''), origin)
    return [...loadHtml(file).querySelectorAll('[href], [src]')]
        .map((el) => el.getAttribute('href') ?? el.getAttribute('src') ?? '')
        .map((link) => new URL(link, pageUrl))
        .filter((url) => url.origin === origin)
        .map(({ pathname }) => pathname.replace(/\/$/, '/index.html'))
        .filter(
            (target) =>
                !fs
                    .statSync(path.join(siteDir, target), {
                        throwIfNoEntry: false,
                    })
                    ?.isFile(),
        )
}

describe('built site', () => {
    it.each(published)('publishes $route with its title', (post) => {
        const heading = loadPage(post.route).querySelector('article h2')
        expect(heading?.textContent).toContain(post.title)
    })

    it.each(drafts)('does not publish the draft $route', ({ route }) => {
        expect(fs.existsSync(path.join(siteDir, route))).toBe(false)
    })

    it('lists every published post on the home page', () => {
        expect(listedRoutes('/').sort()).toEqual(
            published.map(({ route }) => route).sort(),
        )
    })

    it('lists the newest posts first', () => {
        const dates = listedRoutes('/').map((listed) =>
            Date.parse(posts.find(({ route }) => route === listed)?.date ?? ''),
        )
        expect(dates).toEqual(dates.toSorted((a, b) => b - a))
    })

    it.each(['music', 'programming'])('lists posts tagged %s', (tag) => {
        expect(listedRoutes(`/${tag}/`).sort()).toEqual(
            routesTagged(tag).sort(),
        )
    })

    it('has a not found page', () => {
        expect(htmlFiles).toContain('404.html')
    })

    it.each(htmlFiles)('has no broken internal links on %s', (file) => {
        expect(findBrokenLinks(file)).toEqual([])
    })

    describe('analytics', () => {
        const measurementId = 'G-79M67WPV7S'
        const disableFlag = `ga-disable-${measurementId}`

        const runConfigScript = (doNotTrack: string | null) => {
            Object.defineProperty(navigator, 'doNotTrack', {
                value: doNotTrack,
                configurable: true,
            })
            const script = [
                ...loadPage('/').querySelectorAll('script:not([src])'),
            ].find(({ textContent }) => textContent?.includes(measurementId))
            window.eval(script?.textContent ?? '')
        }

        afterEach(() => {
            Reflect.deleteProperty(window, 'dataLayer')
            Reflect.deleteProperty(window, disableFlag)
            Reflect.deleteProperty(navigator, 'doNotTrack')
        })

        it.each(htmlFiles)('loads once on %s', (file) => {
            const loaders = loadHtml(file).querySelectorAll(
                `script[src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"]`,
            )
            expect(loaders).toHaveLength(1)
        })

        it('configures the measurement ID', () => {
            runConfigScript(null)
            const commands = Reflect.get(window, 'dataLayer').map(
                (args: ArrayLike<unknown>) => Array.from(args),
            )
            expect(commands).toContainEqual(['config', measurementId])
        })

        it.each([
            [null, false],
            ['1', true],
        ])('with Do Not Track %s, is disabled: %s', (doNotTrack, disabled) => {
            runConfigScript(doNotTrack)
            expect(Reflect.get(window, disableFlag)).toBe(disabled)
        })
    })
})
