import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings, Room } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((b) => ({ ...b }));
  private nextId = 11;

  findAll(
    room: Room | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    // กรองทั้ง room และ date ตัวที่ไม่ส่งมาจะไม่ถูกนำมากรอง
    const filtered = this.items.filter(
      (b) => (!room || b.room === room) && (!date || b.date === date),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  // ค้นจากชื่อผู้จอง
  search(keyword: string): Booking[] {
    const k = keyword.toLowerCase();
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const item = this.items.find((b) => b.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return item;
  }

  create(input: CreateBookingDto): Booking {
    const item: Booking = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: UpdateBookingDto): Booking {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
