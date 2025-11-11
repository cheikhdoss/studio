export type MenuItemData = {
  id: string;
  name: string;
  description: string;
  price: number;
  isVariant?: boolean;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type FullMenuItem = MenuItemData & {
  image: string;
  imageHint: string;
}
