import { getCollection } from 'astro:content'

/** Newest first. Drafts are included only by the dev server. */
export const getPosts = async () => {
    const posts = await getCollection(
        'posts',
        ({ data }) => import.meta.env.DEV || !data.draft,
    )
    return posts.sort(
        (a, b) =>
            b.data.date.getTime() - a.data.date.getTime() ||
            a.id.localeCompare(b.id),
    )
}
