
import { Product, Category } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'CAMISETA OVERSIZED IRON CORE',
    category: 'Camisetas',
    description: 'Camiseta corte oversized com tecido premium de alta gramatura. Ideal para treinos intensos e visual lifestyle.',
    price: 159.90,
    promoPrice: 139.90,
    // Fix: Adding required property hasSizes
    hasSizes: true,
    sizes: ['P', 'M', 'G', 'GG'],
    // Fix: Adding required property hasColors
    hasColors: false,
    // Fix: Adding required property colors
    colors: [],
    stock: { P: 10, M: 15, G: 8, GG: 5 },
    images: ['https://picsum.photos/seed/iron1/600/800', 'https://picsum.photos/seed/iron1-2/600/800'],
    active: true
  },
  {
    id: '2',
    name: 'BERMUDA COMPRESSÃO PULSE',
    category: 'Shorts',
    description: 'Alta compressão para melhor performance muscular e suporte durante o treino.',
    price: 119.90,
    // Fix: Adding required property hasSizes
    hasSizes: true,
    sizes: ['M', 'G', 'GG'],
    // Fix: Adding required property hasColors
    hasColors: false,
    // Fix: Adding required property colors
    colors: [],
    stock: { M: 12, G: 10, GG: 7 },
    images: ['https://picsum.photos/seed/iron2/600/800'],
    active: true
  },
  {
    id: '3',
    name: 'REGATA MACHO ALPHA METALLIC',
    category: 'Camisetas',
    description: 'Corte cavado para máxima liberdade de movimento e ventilação.',
    price: 89.90,
    // Fix: Adding required property hasSizes
    hasSizes: true,
    sizes: ['P', 'M', 'G', 'GG'],
    // Fix: Adding required property hasColors
    hasColors: false,
    // Fix: Adding required property colors
    colors: [],
    stock: { P: 5, M: 8, G: 12, GG: 4 },
    images: ['https://picsum.photos/seed/iron3/600/800'],
    active: true
  },
  {
    id: '4',
    name: 'STRAPS DE COURO PROFISSIONAL',
    category: 'Acessórios',
    description: 'Par de straps em couro legítimo para pegada pesada no levantamento de terra.',
    price: 79.90,
    // Fix: Adding required property hasSizes
    hasSizes: true,
    sizes: ['Único'],
    // Fix: Adding required property hasColors
    hasColors: false,
    // Fix: Adding required property colors
    colors: [],
    stock: { 'Único': 50 },
    images: ['https://picsum.photos/seed/iron4/600/800'],
    active: true
  }
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Camisetas', order: 1 },
  { id: '2', name: 'Shorts', order: 2 },
  { id: '3', name: 'Acessórios', order: 3 }
];
