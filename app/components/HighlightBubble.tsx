import { Link } from "react-router-dom";

type HighlightBubbleProps = {
  id: number;
  title: string;
  coverImage: string;
};

export function HighlightBubble({ id, title, coverImage }: HighlightBubbleProps) {
  return (
    <Link to={`/profile/highlights/${id}`} style={{ margin: "10px", display: "inline-block" }}>
      <img src={coverImage} alt={title} style={{ width: "80px", height: "80px", borderRadius: "50%" }} />
      <div style={{ textAlign: "center" }}>{title}</div>
    </Link>
  );
}
