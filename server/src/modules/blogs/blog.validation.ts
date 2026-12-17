import { z } from 'zod';

export const blogMetadataSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  day: z.number().int().min(1).max(57),
  tags: z.array(z.string().min(1)).min(1),
  author: z.object({ name: z.string().min(1), role: z.string().min(1) }),
  publishedAt: z.iso.date(),
  readingMinutes: z.number().int().positive(),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  toc: z.array(z.object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    label: z.string().min(1),
  })).min(1),
}).superRefine((blog, ctx) => {
  if (new Set(blog.toc.map((item) => item.id)).size !== blog.toc.length) {
    ctx.addIssue({ code: 'custom', message: 'Table of contents IDs must be unique', path: ['toc'] });
  }
});

export const blogQuerySchema = z.strictObject({
  q: z.string().trim().max(200).optional(),
  category: z.string().trim().max(100).optional(),
  day: z.coerce.number().int().min(1).max(57).optional(),
  page: z.coerce.number().int().positive().max(100000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
});

export const blogSearchSchema = blogQuerySchema.extend({ q: z.string().trim().min(1).max(200) });
export const slugSchema = blogMetadataSchema.shape.slug;
export type BlogMetadata = z.infer<typeof blogMetadataSchema>;
export type BlogQuery = z.infer<typeof blogQuerySchema>;
