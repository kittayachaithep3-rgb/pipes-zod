import type { MenuCategory } from '../menus.data.js';

// ทุกเขตข้อมูลเป็นตัวเลือก (?) เพราะ PATCH ส่งมาเฉพาะส่วนที่ต้องการแก้
export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: MenuCategory;
  price?: number;
  spicyLevel?: number;
}
