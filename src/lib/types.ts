export type MenuItemData = {
  id: string;
  name: string;
  description: string;
  price: number;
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
