import { BadRequestException } from '@nestjs/common';
import {
  asObject,
  checkDate,
  checkEnum,
  checkInt,
  checkString,
} from '../common/validate.js';
import { ROOMS } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

/** POST: ต้องส่งครบทุกเขตข้อมูล และหยิบเฉพาะเขตข้อมูลที่รู้จัก */
export function validateCreateBooking(body: unknown): CreateBookingDto {
  const b = asObject(body);
  return {
    room: checkEnum(b.room, 'room', ROOMS),
    bookedBy: checkString(b.bookedBy, 'bookedBy', 1, 80),
    date: checkDate(b.date, 'date'),
    startHour: checkInt(b.startHour, 'startHour', 8, 18),
    hours: checkInt(b.hours, 'hours', 1, 4),
  };
}

/** PATCH: ตรวจเฉพาะเขตข้อมูลที่ส่งมา แต่ต้องมีอย่างน้อยหนึ่งเขตข้อมูล */
export function validateUpdateBooking(body: unknown): UpdateBookingDto {
  const b = asObject(body);
  const out: UpdateBookingDto = {};
  if (b.room !== undefined) out.room = checkEnum(b.room, 'room', ROOMS);
  if (b.bookedBy !== undefined) out.bookedBy = checkString(b.bookedBy, 'bookedBy', 1, 80);
  if (b.date !== undefined) out.date = checkDate(b.date, 'date');
  if (b.startHour !== undefined) out.startHour = checkInt(b.startHour, 'startHour', 8, 18);
  if (b.hours !== undefined) out.hours = checkInt(b.hours, 'hours', 1, 4);
  if (Object.keys(out).length === 0) {
    throw new BadRequestException('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่ต้องการแก้');
  }
  return out;
}
