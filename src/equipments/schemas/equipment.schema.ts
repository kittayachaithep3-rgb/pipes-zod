import { z } from 'zod';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from '../equipments.data.js';

export const EquipmentTypeSchema = z.enum(EQUIPMENT_TYPES);
export const EquipmentStatusSchema = z.enum(EQUIPMENT_STATUSES);

const EquipmentBase = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่ออุปกรณ์').max(120, 'ชื่ออุปกรณ์ยาวเกิน 120 อักขระ'),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number().int('ราคาต้องเป็นจำนวนเต็ม')
    .min(0, 'ราคาต้องไม่ติดลบ').max(5000, 'ราคาต้องไม่เกิน 5000'),
  year: z.number().int('ปีต้องเป็นจำนวนเต็ม')
    .min(2550, 'ปี พ.ศ. ต้องตั้งแต่ 2550 ขึ้นไป').max(2569, 'ปี พ.ศ. ต้องไม่เกิน 2569'),
});

const repairMsg = 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องมี pricePerDay เป็น 0';

export const CreateEquipmentSchema = EquipmentBase.refine(
  (d) => d.status !== 'repair' || d.pricePerDay === 0,
  { message: repairMsg, path: ['pricePerDay'] },
);

export const UpdateEquipmentSchema = EquipmentBase
  .partial()
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (d) => d.status !== 'repair' || d.pricePerDay === undefined || d.pricePerDay === 0,
    { message: repairMsg, path: ['pricePerDay'] },
  );

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce.number().int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').default(1),
  limit: z.coerce.number().int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50').default(10),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;