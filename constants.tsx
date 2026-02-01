import { Category, AppSettings, Product, BeforeAfterSet } from './types';

export const INITIAL_SETTINGS: AppSettings = {
  whatsappNumber: '+263773299534',
  callNumber: '0773299534',
  adminPassword: 'boss',
  businessLocation: '9 Kaye Eddie Drive, Masasa Park',
};

export const FURNITURE_TYPES = [
  'Sofa (Set)',
  'Sofa (Single)',
  'Dining Chairs',
  'Bed / Headboard',
  'Armchair',
  'Office Furniture',
  'Other'
];

export const INITIAL_TRANSFORMATIONS: BeforeAfterSet[] = [
  {
    id: 't1',
    label: 'Sofa Transformation',
    beforeUrl: 'https://i.postimg.cc/BnCd4NJ6/gallery-before-after-11.jpg', 
    afterUrl: 'https://i.postimg.cc/bNcMn4Jh/l.jpg',
    encouragement: "Why buy new when you can restore the comfort you already love? Let's bring your old sofa back to life."
  },
  {
    id: 't2',
    label: 'Chair Transformation',
    beforeUrl: 'https://i.postimg.cc/9XSFZX5X/before-chair.jpg',
    afterUrl: 'https://i.postimg.cc/K4S2Vzxr/m.jpg',
    encouragement: "Antique quality meets modern luxury. Your dining chairs deserve the Vellas touch."
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Luxury L-Shape Sofa',
    category: Category.SOFAS,
    price: '$850',
    description: 'Modern L-shape sofa with premium fabric upholstery and high-density foam.',
    imageUrls: ['https://picsum.photos/seed/sofa1/800/600']
  },
  {
    id: '2',
    name: 'Queen Bed Frame',
    category: Category.BEDS,
    price: '$450',
    description: 'Solid wood bed frame with velvet tufted headboard.',
    imageUrls: ['https://picsum.photos/seed/bed1/800/600']
  },
  {
    id: '3',
    name: 'Wingback Armchair',
    category: Category.CHAIRS,
    price: '$280',
    description: 'Elegant wingback chair perfect for living rooms or bedrooms.',
    imageUrls: ['https://picsum.photos/seed/chair1/800/600']
  }
];