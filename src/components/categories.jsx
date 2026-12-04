import './categories.css';

const CATEGORY_LIST = [
  "general",
  "business",
  "technology",
  "sports",
  "entertainment",
  "health",
  "science",
];

function Categories({ selectedCategory, onSelectCategory }) {
  return (
    <nav className="categories">
      {CATEGORY_LIST.map((cat) => (
        <button
          key={cat}
          className={selectedCategory === cat ? "cat-btn active" : "cat-btn"}
          onClick={() => onSelectCategory(cat)}
        >
          {cat.toUpperCase()}
        </button>
      ))}
    </nav>
  );
}

export default Categories;
