import { useState, useEffect } from "react";
import "./App.css";

import Footer from "./components/footer";
import NewsList from "./components/newsList";
import Navbar from "./components/navbar";

function App() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getUsers() {
    const queryParam = searchQuery
      ? `&q=${encodeURIComponent(searchQuery)}`
      : "";

    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://newsapi.org/v2/top-headlines?category=${category}&pageSize=10&apiKey=00ea68a745564a7da53f5de3e6bb4865${queryParam}`,
      );
      const data = await response.json();
      if (!response.ok || data.status === "error") {
        throw new Error(data.message || "Failed to fetch news articles.");
      }

      setArticles(data.articles.slice(0, 10));
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUsers();
  }, [category]);
  return (
    <>
      <Navbar
        selectedCategory={category}
        onSelectCategory={setCategory}
        onSearch={setSearchQuery}
      />
      <main className="app-wrapper">
        {loading && (
          <div className="status-box">
            <p>Loading latest headlines...</p>
          </div>
        )}

        {!loading && error && (
          <div className="status-box error-box">
            <p>Unable to load news: {error}</p>
            <button className="retry-btn" onClick={getUsers}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && articles.length === 0 && (
          <div className="status-box">
            <p>
              No articles found{searchQuery ? ` for "${searchQuery}"` : ""}. Try
              another search or category.
            </p>
          </div>
        )}

        {!loading && !error && articles.length > 0 && (
          <NewsList articles={articles} />
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
