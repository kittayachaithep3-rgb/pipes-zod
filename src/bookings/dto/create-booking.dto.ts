import type { Room } from '../bookings.data.js';

// ไม่มี id เพราะระบบเป็นผู้กำหนดเอง
export class CreateBookingDto {
  room: Room;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}
