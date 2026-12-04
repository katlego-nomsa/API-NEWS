import Searchbar from "./searchbar";
import "./navbar.css";
import Categories from "./categories";
function Navbar({ selectedCategory, onSelectCategory, onSearch }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">N.E.W.S</div>
      <div className="topnav">
        <ul className="navbar-links">
          <Categories className="categories"
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
          />
          <Searchbar onSearch={onSearch} onSelectCategory={onSelectCategory} />
        </ul>
      </div>
    </nav>
  );
}
export default Navbar;
