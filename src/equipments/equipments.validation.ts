import { BadRequestException } from '@nestjs/common';
import {
  asObject,
  checkEnum,
  checkInt,
  checkString,
} from '../common/validate.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from './equipments.data.js';

/** POST: ต้องส่งครบทุกเขตข้อมูล และหยิบเฉพาะเขตข้อมูลที่รู้จัก (ทิ้ง id หรือค่าแปลกปลอม) */
export function validateCreateEquipment(body: unknown): CreateEquipmentDto {
  const b = asObject(body);
  return {
    name: checkString(b.name, 'name', 1, 120),
    type: checkEnum(b.type, 'type', EQUIPMENT_TYPES),
    status: checkEnum(b.status, 'status', EQUIPMENT_STATUSES),
    pricePerDay: checkInt(b.pricePerDay, 'pricePerDay', 0, 5000),
    year: checkInt(b.year, 'year', 2550, 2569),
  };
}

/** PATCH: ตรวจเฉพาะเขตข้อมูลที่ส่งมา แต่ต้องมีอย่างน้อยหนึ่งเขตข้อมูล */
export function validateUpdateEquipment(body: unknown): UpdateEquipmentDto {
  const b = asObject(body);
  const out: UpdateEquipmentDto = {};
  if (b.name !== undefined) out.name = checkString(b.name, 'name', 1, 120);
  if (b.type !== undefined) out.type = checkEnum(b.type, 'type', EQUIPMENT_TYPES);
  if (b.status !== undefined) out.status = checkEnum(b.status, 'status', EQUIPMENT_STATUSES);
  if (b.pricePerDay !== undefined) out.pricePerDay = checkInt(b.pricePerDay, 'pricePerDay', 0, 5000);
  if (b.year !== undefined) out.year = checkInt(b.year, 'year', 2550, 2569);
  if (Object.keys(out).length === 0) {
    throw new BadRequestException('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่ต้องการแก้');
  }
  return out;
}
