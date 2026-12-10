import type { MenuCategory } from '../menus.data.js';

// ไม่มี id เพราะระบบเป็นผู้กำหนดเอง
export class CreateMenuDto {
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}
