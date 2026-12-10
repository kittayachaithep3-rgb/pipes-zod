import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { Menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((m) => ({ ...m }));
  private nextId = 11;

  findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    // กรองทั้ง shop และ maxPrice ตัวที่ไม่ส่งมาจะไม่ถูกนำมากรอง
    const filtered = this.items.filter(
      (m) =>
        (shop === undefined || m.shop.toLowerCase() === shop.toLowerCase()) &&
        (maxPrice === undefined || m.price <= maxPrice),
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

  // ค้นจากชื่ออาหารและชื่อร้าน
  search(keyword: string): Menu[] {
    const k = keyword.toLowerCase();
    return this.items.filter((m) =>
      `${m.name} ${m.shop}`.toLowerCase().includes(k),
    );
  }

  findOne(id: number): Menu {
    const item = this.items.find((m) => m.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    return item;
  }

  create(input: CreateMenuDto): Menu {
    const item: Menu = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: UpdateMenuDto): Menu {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
