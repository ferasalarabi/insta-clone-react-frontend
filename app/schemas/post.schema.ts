import { z } from "zod";

// First, we declare a zod schema
const postSchema = z.object({
  id: z.number(),
  img_url: z.union([z.string().url(), z.string()]),
  caption: z.string().nullable(),
  created_at: z.string(),
});

export const createPostInputSchema = z
  .object({
    caption: z.string().min(1, "Caption is required.").max(255).optional(),
    image: z.instanceof(File).optional(), // For file input
  })
  .refine((data) => data.caption || data.image, {
    message: "Either an image or a caption is required.",
    path: ["image"],
  });

export type CreatePostInput = z.infer<typeof createPostInputSchema>;

const postsSchema = z.array(postSchema);

// Then, we infer the TypeScript type from the Zod schema.
type Post = z.infer<typeof postSchema>;

export { postSchema, postsSchema };
export type { Post };