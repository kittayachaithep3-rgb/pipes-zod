export const ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;

export type Room = (typeof ROOMS)[number];

export type Booking = {
  id: number;
  room: Room;
  bookedBy: string;
  date: string; // YYYY-MM-DD
  startHour: number; // 8 - 18
  hours: number; // 1 - 4
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-09', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'วิภา สุขสวัสดิ์', date: '2026-12-09', startHour: 13, hours: 3 },
  { id: 3, room: 'R302', bookedBy: 'สมชาย ใจดี', date: '2026-12-09', startHour: 10, hours: 1 },
  { id: 4, room: 'R401', bookedBy: 'ณัฐพล แก้วกล้า', date: '2026-12-10', startHour: 8, hours: 4 },
  { id: 5, room: 'R402', bookedBy: 'ปิยะนุช มั่นคง', date: '2026-12-10', startHour: 14, hours: 2 },
  { id: 6, room: 'R301', bookedBy: 'ณัฐพล แก้วกล้า', date: '2026-12-10', startHour: 9, hours: 2 },
  { id: 7, room: 'R302', bookedBy: 'วิภา สุขสวัสดิ์', date: '2026-12-11', startHour: 15, hours: 2 },
  { id: 8, room: 'R401', bookedBy: 'ปิยะนุช มั่นคง', date: '2026-12-11', startHour: 10, hours: 3 },
  { id: 9, room: 'R402', bookedBy: 'สมชาย ใจดี', date: '2026-12-12', startHour: 16, hours: 2 },
  { id: 10, room: 'R301', bookedBy: 'กมลชนก ศรีสุข', date: '2026-12-12', startHour: 11, hours: 1 },
];
