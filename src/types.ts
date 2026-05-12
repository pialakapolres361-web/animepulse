export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  cover_url: string;
  category: string;
  author_id: string;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  username: string;
  avatar_url: string;
}

export type Category = 'News' | 'Review' | 'Discussion' | 'Recommendation' | 'Industry';

export const CATEGORIES: Category[] = ['News', 'Review', 'Discussion', 'Recommendation', 'Industry'];
