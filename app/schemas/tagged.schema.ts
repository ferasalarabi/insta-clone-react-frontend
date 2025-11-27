 import { z } from "zod";

 const taggedSchema = z.object({
    id: z.number(),
    post_id: z.number(),
    tag_id: z.number(),
    created_at: z.string(),
 });

 const tagsSchema = z.array(taggedSchema);

 type Tag = z.infer<typeof taggedSchema>;

 export { taggedSchema, tagsSchema };
 export type { Tag };