import type { MenuItemData } from './types';

export const menuItems: MenuItemData[] = [
  {
    id: "fataya-simple",
    name: "Fataya",
    description: "Chausson frit et croustillant, servi chaud.",
    price: 600,
  },
  {
    id: 'fataya-hot-dog',
    name: 'Fataya + Hot-dog',
    description: "Un fataya classique accompagné d'un hot-dog savoureux.",
    price: 800,
    isVariant: true,
  },
  {
    id: 'fataya-complet',
    name: 'Fataya Complet',
    description: "Le fataya garni d'un hot-dog et de fromage Gruyère fondant.",
    price: 1000,
    isVariant: true,
  },
  {
    id: "hamburger",
    name: "Hamburger",
    description: "Un steak juteux, de la salade fraîche et des tomates dans un pain moelleux.",
    price: 1500,
  },
  {
    id: "sandwich-viande",
    name: "Sandwich à la Viande",
    description: "Tranches de viande tendre et grillée dans une baguette croustillante.",
    price: 1000,
  },
  {
    id: "sandwich-foie",
    name: "Sandwich au Foie",
    description: "Foie de volaille sauté et savoureux dans une baguette fraîche.",
    price: 1000,
  },
  {
    id: "tacos",
    name: "Tacos",
    description: "Un délice généreux avec viande, frites et sauce fromagère, le tout dans une galette.",
    price: 2000,
  },
];
