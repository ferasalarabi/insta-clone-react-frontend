import {z} from "zod";

const highlightSchema = z.object({
    id: z.number(),
    cover_image_url: z.string().url(),
    title: z.string().nullable(),
    created_at: z.string(),
});

const highlightsSchema = z.array(highlightSchema);

type Highlight = z.infer<typeof highlightSchema>;


export {highlightsSchema, highlightSchema};
export type {Highlight};