import type { Room } from '../bookings.data.js';

// ทุกเขตข้อมูลเป็นตัวเลือก (?) เพราะ PATCH ส่งมาเฉพาะส่วนที่ต้องการแก้
export class UpdateBookingDto {
  room?: Room;
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}
