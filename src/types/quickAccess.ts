export interface RecentSearch {
  id: string;
  query: string;
  timestamp: Date;
}

export interface FavoriteBook {
  id: string;
  bookId: string;
  addedAt: Date;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  notifications: boolean;
  autoRenew: boolean;
  language: 'en' | 'es' | 'fr';
}
