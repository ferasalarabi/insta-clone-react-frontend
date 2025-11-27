import { useLoaderData } from "react-router";
import { api } from "~/services/api";
import { tagsSchema, type Tag } from "~/schemas/tagged.schema";
import { PostCard } from "~/components/PostCard";


export async function loader() {
  try {
    const response = await api.get("/tagged/grid");
    return tagsSchema.parse(response.data);
  } catch (error) {
    console.error("Failed to load tags:", error);
    throw new Response("Could not load tags.", { status: 500 });
  }
}

export default function TagsGrid() {
  const tags = useLoaderData() as Tag[];
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-1'>
      {tags.map((tag) => (
        <PostCard key={tag.id} post={tag} />
      ))}
    </div>
  );
}