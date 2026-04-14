export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  readTime: number;
  tags: string[];
  location: string;
}

export interface Tag {
  name: string;
  count: number;
  color: string;
}
