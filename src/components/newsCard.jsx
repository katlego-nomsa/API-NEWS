import './newsCard.css'
import { Share, Bookmark } from "reicon-react";
function NewsCard({ article }) {
  return (
    <div className="container">
      <div className="image-container">
        <img className="image" src={article.urlToImage} alt={article.title} />
      </div>
      <div className="content">
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <p>{new Date(article.publishedAt).toLocaleDateString()}</p>
        <a
          className="read-more"
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read more
        </a>

        <a
          className="share-button"
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Share className="share-icon" />
        </a>
        <a
          className="share-button"
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Bookmark className="bookmark-icon" />
        </a>
      </div>
    </div>
  );
}

export default NewsCard;
