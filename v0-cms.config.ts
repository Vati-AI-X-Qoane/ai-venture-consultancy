import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Profile & contact',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        role: z.string(),
        intro: fields.textarea(),
        about: fields.textarea(),
        bio: fields.markdown().meta({ title: 'Full bio' }).optional(),
        email: fields.email().optional(),
        portrait: fields.image().optional(),
        youtube: fields.url().optional(),
        x: fields.url().optional(),
        linkedin: fields.url().optional(),
        facebook: fields.url().optional(),
        instagram: fields.url().optional(),
        medium: fields.url().optional(),
        newsletter: fields.url().optional(),
      }),
    }),
    services: defineCollection({
      label: 'Services',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        description: fields.textarea(),
        category: z.string(),
        order: z.number(),
      }),
    }),
    insights: defineCollection({
      label: 'Newsletters & social content',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        description: fields.textarea().optional(),
        type: z.string(),
        url: fields.url().optional(),
        order: z.number(),
      }),
    }),
  },
})
