// import OrederForm from "../OraderForm/OrderForm";

import { useState } from "react";
import ArticleList from "../ArticleList/ArticleList";
import SearchForm from "../SearchForm/SearchForm";
import type { Article } from "../../types/articles";
import { getArticles } from "../../services/articleServise";

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsloading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSearch = async (topic: string) => {
    try {
      setIsError(false);
      setIsloading(true);
      const newArticles = await getArticles(topic);
      setArticles(newArticles);
    } catch {
      setIsError(true);
    } finally {
      setIsloading(false);
    }
  };
  return (
    <>
      <h1>Foms and HTTP request</h1>
      {/* <OrederForm /> */}
      <SearchForm onSearch={handleSearch} />
      {isLoading && <h1>Loading...</h1>}
      {isError && <h1>Error...</h1>}
      {articles.length > 0 && <ArticleList items={articles} />}
    </>
  );
}
