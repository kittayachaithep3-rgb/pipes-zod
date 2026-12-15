import { z } from 'zod';
import { ROOMS } from '../bookings.data.js';

export const RoomSchema = z.enum(ROOMS);

export const DateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine((value) => {
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y
      && dt.getUTCMonth() === m - 1
      && dt.getUTCDate() === d;
  }, 'ไม่มีวันที่นี้อยู่จริงในปฏิทิน');

const BookingBase = z.object({
  room: RoomSchema,
  bookedBy: z.string().trim().min(1, 'ต้องระบุชื่อผู้จอง').max(80, 'ชื่อผู้จองยาวเกิน 80 อักขระ'),
  date: DateStringSchema,
  startHour: z.number().int('startHour ต้องเป็นจำนวนเต็ม')
    .min(8, 'startHour ต้องตั้งแต่ 8 ขึ้นไป').max(18, 'startHour ต้องไม่เกิน 18'),
  hours: z.number().int('hours ต้องเป็นจำนวนเต็ม')
    .min(1, 'hours ต้องตั้งแต่ 1 ขึ้นไป').max(4, 'hours ต้องไม่เกิน 4'),
});

const endMsg = 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา';

export const CreateBookingSchema = BookingBase.refine(
  (d) => d.startHour + d.hours <= 20,
  { message: endMsg, path: ['hours'] },
);

export const UpdateBookingSchema = BookingBase
  .partial()
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (d) => d.startHour === undefined || d.hours === undefined || d.startHour + d.hours <= 20,
    { message: endMsg, path: ['hours'] },
  );

export const QueryBookingsSchema = z.object({
  room: RoomSchema.optional(),
  date: DateStringSchema.optional(),
  page: z.coerce.number().int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป').default(1),
  limit: z.coerce.number().int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50').default(10),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;