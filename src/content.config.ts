import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			year: z.number(),
			projectType: z.string(),
			// Short summary, used for the meta description. The long text is the file body.
			description: z.string(),
			order: z.number(),
			images: z
				.array(
					z.object({
						src: image(),
						alt: z.string().min(1),
						caption: z.string().optional(),
					}),
				)
				.min(3)
				.max(10),
		}),
});

export const collections = { projects };
