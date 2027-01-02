import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const posts = defineCollection({
    loader: glob({
        pattern: '**/*.md',
        base: './src/content/posts',
        generateId: ({ data }) => String(data.path).replace(/^\//, ''),
    }),
    schema: z.object({
        path: z.string().regex(/^\/[^/]+$/),
        title: z.string().min(1),
        date: z.coerce.date(),
        tags: z.array(z.string()).default([]),
        youtube: z.string().optional(),
        draft: z.boolean().default(false),
    }),
})

export const collections = { posts }
