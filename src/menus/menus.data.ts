export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวผัดกะเพราหมูสับ', shop: 'ร้านป้าแดง', category: 'rice', price: 50, spicyLevel: 3 },
  { id: 2, name: 'ข้าวมันไก่', shop: 'ร้านป้าแดง', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 3, name: 'ก๋วยเตี๋ยวเรือหมู', shop: 'ร้านลุงสม', category: 'noodle', price: 40, spicyLevel: 2 },
  { id: 4, name: 'ผัดไทยกุ้งสด', shop: 'ร้านลุงสม', category: 'noodle', price: 60, spicyLevel: 1 },
  { id: 5, name: 'ต้มยำก๋วยเตี๋ยว', shop: 'ร้านลุงสม', category: 'noodle', price: 55, spicyLevel: 5 },
  { id: 6, name: 'ชาเย็น', shop: 'ร้านน้ำใจ', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 7, name: 'กาแฟเย็น', shop: 'ร้านน้ำใจ', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 8, name: 'น้ำมะนาวโซดา', shop: 'ร้านน้ำใจ', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 9, name: 'บัวลอยไข่หวาน', shop: 'ร้านหวานเย็น', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 10, name: 'ข้าวเหนียวมะม่วง', shop: 'ร้านหวานเย็น', category: 'dessert', price: 70, spicyLevel: 0 },
];
