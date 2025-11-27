import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Instagrizzle" },
    { name: "the instagram remake", content: "give it a go lets see what you got to show!" },
  ];
}

export default function Home() {
  return <Welcome />;
}