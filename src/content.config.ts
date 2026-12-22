import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 프로젝트 상세 글입니다. 파일명이 /projects/ 뒤의 주소가 됩니다.
const articles = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.string().optional(),
    category: z.string().optional(),
    period: z.string().optional(),
    demo: z.string().optional(),
    repository: z.string().optional(),
  }),
});

export const collections = { articles };
