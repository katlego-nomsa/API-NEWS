
export interface NewsSource {
  id: string | null;
  name: string;
}


export interface Article {
  source: NewsSource;
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}


export interface NewsApiResponse {
  status: "ok" | "error";
  totalResults?: number;
  articles?: Article[];
  code?: string;
  message?: string;
}

export type NewsCategory =
  | "general"
  | "business"
  | "technology"
  | "sports"
  | "entertainment"
  | "health"
  | "science";
