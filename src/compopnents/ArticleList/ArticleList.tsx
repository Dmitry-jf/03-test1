import type { Article } from "../../types/articles";

interface ArticleListProps {
  items: Article[]; 
}

export default function ArticleList({ items }: ArticleListProps) {
  return (
    <ul className="">
      {items.map((item) => (
        <li key={item.objectID}>
          <a href={item.url}>{item.title}</a>
        </li>
      ))}
    </ul>
  );
}
