/**
 * Types and interfaces for Gościniec pod Kłosem
 */

export interface NavItem {
  label: string;
  id: string;
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  iconName: 'Home' | 'Bed' | 'Wheat' | 'Waves';
}

export interface GalleryItem {
  url: string;
  alt: string;
  category: 'all' | 'rooms' | 'bakery' | 'surroundings';
}

export interface GuestReview {
  id: string;
  author: string;
  rating: number; // 1-5 scale
  text: string;
  date?: string;
  stayType?: string;
}
