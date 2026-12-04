import { useState, useEffect } from "react";
import "./App.css";

import Footer from "./components/footer";
import NewsList from "./components/newsList";
import Navbar from "./components/navbar";

function App() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");

  async function getUsers() {
    const queryParam = searchQuery
      ? `&q=${encodeURIComponent(searchQuery)}`
      : "";

    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?category=${category}&pageSize=10&apiKey=00ea68a745564a7da53f5de3e6bb4865${queryParam}`,
    );
    const data = await response.json();
    setArticles(data.articles.slice(0, 10));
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
      <NewsList articles={articles} />
      <Footer />
    </>
  );
}

export default App;
