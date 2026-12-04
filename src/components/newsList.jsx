import NewsCard from "./newsCard";

function NewsList({ articles }) {
  if (!articles || articles.length === 0) {
    return <p>No articles found.</p>;
  }

  return (
    <div>
      {articles.map((article, index) => (
        <NewsCard key={`${article.url}-${index}`} article={article} />
      ))}
    </div>
  );
}

export default NewsList;
