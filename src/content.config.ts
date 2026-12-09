import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { createClient } from 'microcms-js-sdk'
import { mockBlogs } from './fixtures/blogs'
import { blogSchema } from './schemas/blog'

export type Tag = {
  name: string
}

export type Categories = {
  title: string
}

const microCMSLoader = (endpoint: string) => {
  const client = createClient({
    serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN,
    apiKey: import.meta.env.MICROCMS_API_KEY,
  })

  return async () => {
    try {
      const res = await client.getAllContents({
        endpoint,
      })

      return res
    } catch (err) {
      console.log(err)
      return []
    }
  }
}

const blogs = defineCollection({
  loader: import.meta.env.BLOG_SOURCE === 'mock'
    ? async () => mockBlogs
    : microCMSLoader('blogs'),
  schema: blogSchema
})

export const collections = {
  blogs,
}
