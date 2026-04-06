// data-data produk yang saya pake di app

import { CoffeeProduct } from '../types/coffee';

export const coffeeProducts: CoffeeProduct[] = [
  {
    id: '1',
    name: 'Arabica Gayo Premium',
    type: 'Biji Kopi',
    origin: 'Aceh Gayo',
    roastLevel: 'Medium',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800',
    rating: 4.8,
    stock: 20,
    description:
      'Biji kopi Arabica premium dari dataran tinggi Gayo dengan aroma floral dan aftertaste manis.',
  },
  {
    id: '2',
    name: 'Robusta Lampung Strong',
    type: 'Biji Kopi',
    origin: 'Lampung',
    roastLevel: 'Dark',
    price: 70000,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
    rating: 4.6,
    stock: 15,
    description:
      'Robusta khas Lampung dengan body tebal, karakter bold, dan tingkat kepahitan yang kuat.',
  },
  {
    id: '3',
    name: 'Toraja Smooth Grind',
    type: 'Bubuk Kopi',
    origin: 'Toraja',
    roastLevel: 'Medium',
    price: 78000,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800',
    rating: 4.9,
    stock: 18,
    description:
      'Bubuk kopi Toraja dengan cita rasa earthy, body seimbang, dan aroma khas yang elegan.',
  },
  {
    id: '4',
    name: 'Kintamani Citrus Blend',
    type: 'Bubuk Kopi',
    origin: 'Bali Kintamani',
    roastLevel: 'Light',
    price: 92000,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800',
    rating: 4.7,
    stock: 12,
    description:
      'Kopi Bali Kintamani dengan notes citrus segar, acidity ringan, dan rasa clean.',
  },
  {
    id: '5',
    name: 'Java Preanger Classic',
    type: 'Biji Kopi',
    origin: 'Jawa Barat',
    roastLevel: 'Medium',
    price: 80000,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800',
    rating: 4.5,
    stock: 25,
    description:
      'Kopi klasik dari Java Preanger dengan profil rasa lembut, nutty, dan sedikit caramel.',
  },
  {
    id: '6',
    name: 'Flores Bajawa House Blend',
    type: 'Bubuk Kopi',
    origin: 'Flores Bajawa',
    roastLevel: 'Dark',
    price: 88000,
    image: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=800',
    rating: 4.8,
    stock: 10,
    description:
      'Bubuk kopi khas Flores dengan body creamy, aroma cokelat, dan aftertaste panjang.',
  },
];