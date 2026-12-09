export type MenuCategoryId = 'cafes' | 'gelados' | 'comidinhas';

export interface MenuCategory {
  id: 'todos' | MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  image: string;
  imageAlt: string;
  tag: string;
  name: string;
  description: string;
  sensoryNotes: string;
  ingredients: string[];
  milkOptions?: string[];
  price: number;
}

export interface CartItem extends Pick<MenuItem, 'id' | 'name' | 'image' | 'price'> {
  lineId: string;
  quantity: number;
  option?: string;
  note?: string;
}

export interface ItemCustomization {
  option?: string;
  note?: string;
}