export interface Promotion {
  id: string;
  name: string;
  image: string;
  discount: number;
  oldPrice: number;
  newPrice: number;
  unit: string;
  tag?: 'hit' | 'new' | 'eco' | 'super';
  category: string;
}
