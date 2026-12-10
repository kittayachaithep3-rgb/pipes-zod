import { BadRequestException } from '@nestjs/common';
import {
  asObject,
  checkEnum,
  checkInt,
  checkString,
} from '../common/validate.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MENU_CATEGORIES } from './menus.data.js';

/** POST: ต้องส่งครบทุกเขตข้อมูล และหยิบเฉพาะเขตข้อมูลที่รู้จัก */
export function validateCreateMenu(body: unknown): CreateMenuDto {
  const b = asObject(body);
  return {
    name: checkString(b.name, 'name', 1, 120),
    shop: checkString(b.shop, 'shop', 1, 60),
    category: checkEnum(b.category, 'category', MENU_CATEGORIES),
    price: checkInt(b.price, 'price', 10, 500),
    spicyLevel: checkInt(b.spicyLevel, 'spicyLevel', 0, 5),
  };
}

/** PATCH: ตรวจเฉพาะเขตข้อมูลที่ส่งมา แต่ต้องมีอย่างน้อยหนึ่งเขตข้อมูล */
export function validateUpdateMenu(body: unknown): UpdateMenuDto {
  const b = asObject(body);
  const out: UpdateMenuDto = {};
  if (b.name !== undefined) out.name = checkString(b.name, 'name', 1, 120);
  if (b.shop !== undefined) out.shop = checkString(b.shop, 'shop', 1, 60);
  if (b.category !== undefined) out.category = checkEnum(b.category, 'category', MENU_CATEGORIES);
  if (b.price !== undefined) out.price = checkInt(b.price, 'price', 10, 500);
  if (b.spicyLevel !== undefined) out.spicyLevel = checkInt(b.spicyLevel, 'spicyLevel', 0, 5);
  if (Object.keys(out).length === 0) {
    throw new BadRequestException('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่ต้องการแก้');
  }
  return out;
}
