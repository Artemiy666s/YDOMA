export interface Promotion {
  id: string;
  name: string;
  image: string;
  discount: number;
  oldPrice: number;
  newPrice: number;
  unit: string;
  tag?: 'hit' | 'new' | 'eco' | 'super';
  category: 'fruits' | 'dairy' | 'bakery';
}

export const promotionsData: Promotion[] = [
  {
    id: '1',
    name: 'Зелёные яблоки',
    image: 'apples.png',
    discount: 30,
    oldPrice: 6.50,
    newPrice: 4.55,
    unit: 'за 1 кг',
    tag: 'hit',
    category: 'fruits',
  },
  {
    id: '2',
    name: 'Свежие огурцы',
    image: 'cucumber.png',
    discount: 25,
    oldPrice: 5.20,
    newPrice: 3.90,
    unit: 'за 1 кг',
    tag: 'new',
    category: 'fruits',
  },
  {
    id: '3',
    name: 'Молоко фермерское',
    image: 'milk.png',
    discount: 20,
    oldPrice: 3.30,
    newPrice: 2.64,
    unit: 'за 1 л',
    tag: 'eco',
    category: 'dairy',
  },
  {
    id: '4',
    name: 'Салат айсберг',
    image: '🥬',
    discount: 35,
    oldPrice: 4.50,
    newPrice: 2.93,
    unit: 'за 1 кг',
    tag: 'super',
    category: 'fruits',
  },
  {
    id: '5',
    name: 'Свежие помидоры',
    image: '🍅',
    discount: 28,
    oldPrice: 7.00,
    newPrice: 5.04,
    unit: 'за 1 кг',
    tag: 'hit',
    category: 'fruits',
  },
  {
    id: '6',
    name: 'Йогурт натуральный',
    image: '🥛',
    discount: 15,
    oldPrice: 2.80,
    newPrice: 2.38,
    unit: 'за 1 шт',
    tag: 'eco',
    category: 'dairy',
  },
  {
    id: '7',
    name: 'Хлеб белый',
    image: '🍞',
    discount: 20,
    oldPrice: 1.50,
    newPrice: 1.20,
    unit: 'за 1 шт',
    tag: 'new',
    category: 'bakery',
  },
  {
    id: '8',
    name: 'Булочки сдобные',
    image: '🥐',
    discount: 25,
    oldPrice: 2.00,
    newPrice: 1.50,
    unit: 'за 1 шт',
    category: 'bakery',
  },
];
