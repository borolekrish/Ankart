export const COLORS = {
  primary: '#1B4332',
  primaryLight: '#2D6A4F',
  accent: '#52B788',
  background: '#F9FAF8',
  surface: '#FFFFFF',
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  badgeGreen: '#D8F3DC',
  badgeText: '#1B4332',
  border: '#E2E8F0',
  goldStar: '#F59E0B',
} as const;

export interface Product {
  id: string;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  customizable: boolean;
  image: string;
}

export interface Category {
  id: string;
  title: string;
  icon: string;
}