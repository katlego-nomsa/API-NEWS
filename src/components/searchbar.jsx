import "./searchbar.css";
import { useState } from "react";
import { Search } from "reicon-react";

const VALID_CATEGORIES = [
  "general",
  "business",
  "technology",
  "sports",
  "entertainment",
  "health",
  "science",
];

function Searchbar({ onSearch, onSelectCategory }) {
  const [searchQuery, setSearchQuery] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleaned = searchQuery.trim().toLowerCase();
    if (!cleaned) return;

    const matchedCategory =
      cleaned === "sport"
        ? "sports"
        : VALID_CATEGORIES.find((cat) => cat === cleaned);

    if (matchedCategory) {
      onSelectCategory?.(matchedCategory);
    } else {
      onSearch?.(searchQuery.trim());
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
  
        type="text"
        name="search"
        placeholder="Search..."
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      /> 
      
    </form>
  );
}

export default Searchbar;
