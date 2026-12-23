import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const photos = defineCollection({
  loader: file('src/content/photos.yaml'),
  schema: ({ image }) =>
    z.object({
      /** Relative to `photos.yaml`. */
      src: image(),
      alt: z.string().min(1),
      /** One line under the photograph in the viewer. */
      caption: z.string().optional(),
      /** Kept out of the wall without deleting the entry. */
      hidden: z.boolean().default(false),
    }),
});

export const collections = { photos };
