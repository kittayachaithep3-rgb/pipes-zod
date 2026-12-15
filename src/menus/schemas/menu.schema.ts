import { z } from 'zod';
import { MENU_CATEGORIES } from '../menus.data.js'; // ตรวจชื่อ constant ให้ตรงกับไฟล์ menus.data.ts ของคุณ

export const MenuCategorySchema = z.enum(MENU_CATEGORIES);

const MenuBase = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่อเมนู').max(120, 'ชื่อเมนูยาวเกิน 120 อักขระ'),
  shop: z.string().trim().min(1, 'ต้องระบุชื่อร้าน').max(60, 'ชื่อร้านยาวเกิน 60 อักขระ'),
  category: MenuCategorySchema,
  price: z.number().int('ราคาต้องเป็นจำนวนเต็ม')
    .min(10, 'ราคาต้องตั้งแต่ 10 บาทขึ้นไป').max(500, 'ราคาต้องไม่เกิน 500 บาท'),
  spicyLevel: z.number().int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม')
    .min(0, 'ระดับความเผ็ดต้องตั้งแต่ 0 ขึ้นไป').max(5, 'ระดับความเผ็ดต้องไม่เกิน 5'),
});

const noSpicyMsg = 'เครื่องดื่ม (drink) และของหวาน (dessert) ต้องมี spicyLevel เป็น 0';
const isNoSpicy = (c?: string) => c === 'drink' || c === 'dessert';

export const CreateMenuSchema = MenuBase.refine(
  (d) => !isNoSpicy(d.category) || d.spicyLevel === 0,
  { message: noSpicyMsg, path: ['spicyLevel'] },
);

export const UpdateMenuSchema = MenuBase
  .partial()
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (d) => !isNoSpicy(d.category) || d.spicyLevel === undefined || d.spicyLevel === 0,
    { message: noSpicyMsg, path: ['spicyLevel'] },
  );

export const QueryMenusSchema = z.object({
  shop: z.string().trim()
    .min(1, 'shop ต้องไม่เป็นค่าว่าง').max(60, 'shop ยาวเกิน 60 อักขระ').optional(),
  // กัน ?maxPrice= กลายเป็น 0
  maxPrice: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.coerce.number()
      .int('maxPrice ต้องเป็นจำนวนเต็ม')
      .min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
      .optional(),
  ),
  page: z.coerce.number().int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').default(1),
  limit: z.coerce.number().int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50').default(10),
});

export const SearchMenusSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;