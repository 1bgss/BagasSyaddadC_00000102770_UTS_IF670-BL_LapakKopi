// tipe kopi

export type CoffeeProduct = {
  id: string;
  name: string;
  type: 'Biji Kopi' | 'Bubuk Kopi';
  origin: string;
  roastLevel: 'Light' | 'Medium' | 'Dark';
  price: number;
  image: string;
  rating: number;
  stock: number;
  description: string;
};