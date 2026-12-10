import { BadRequestException } from '@nestjs/common';

// ---------- ตัวช่วยสำหรับ Query String ----------

export const MAX_LIMIT = 50;

/** แปลง page และ limit จาก Query String (เป็นข้อความเสมอ) เป็นจำนวนเต็ม พร้อมตรวจขอบเขต */
export function parsePagination(page: string, limit: string) {
  const pageNumber = Number(page);
  const limitNumber = Number(limit);
  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
  }
  if (
    !Number.isInteger(limitNumber) ||
    limitNumber < 1 ||
    limitNumber > MAX_LIMIT
  ) {
    throw new BadRequestException(
      `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
    );
  }
  return { pageNumber, limitNumber };
}

/** ตรวจว่าค่าใน Query String เป็นหนึ่งในรายการที่กำหนด (ถ้าไม่ส่งมา คืน undefined) */
export function optionalEnumQuery<T extends string>(
  value: unknown,
  name: string,
  allowed: readonly T[],
): T | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !allowed.includes(value as T)) {
    throw new BadRequestException(
      `${name} ต้องเป็นหนึ่งใน ${allowed.join(', ')}`,
    );
  }
  return value as T;
}

/** ค่าข้อความใน Query String ที่ไม่บังคับ (ถ้าส่งซ้ำจนเป็นอาเรย์ ให้ตอบ 400) */
export function optionalStringQuery(
  value: unknown,
  name: string,
): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string') {
    throw new BadRequestException(`${name} ต้องเป็นข้อความเพียงค่าเดียว`);
  }
  return value;
}

/** ตรวจคำค้น q ว่าต้องมีและไม่ว่าง */
export function requireSearchTerm(q: unknown): string {
  // ถ้าส่ง q ซ้ำหลายครั้ง Express จะให้เป็นอาเรย์ ซึ่งไม่ใช่ข้อความ
  if (typeof q !== 'string' || q.trim() === '') {
    throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
  }
  return q.trim();
}

// ---------- ตัวช่วยสำหรับ Body ----------

/** Body ต้องเป็นอ็อบเจกต์ JSON (ไม่ใช่ว่าง อาเรย์ หรือข้อความ) */
export function asObject(body: unknown): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new BadRequestException('Body ต้องเป็นอ็อบเจกต์ JSON');
  }
  return body as Record<string, unknown>;
}

export function checkString(
  value: unknown,
  name: string,
  min: number,
  max: number,
): string {
  if (typeof value !== 'string') {
    throw new BadRequestException(`${name} ต้องเป็นข้อความ`);
  }
  const length = value.trim().length;
  if (length < min || length > max) {
    throw new BadRequestException(
      `${name} ต้องมีความยาว ${min} ถึง ${max} อักขระ`,
    );
  }
  return value.trim();
}

export function checkInt(
  value: unknown,
  name: string,
  min: number,
  max: number,
): number {
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    throw new BadRequestException(`${name} ต้องเป็นจำนวนเต็ม`);
  }
  if (value < min || value > max) {
    throw new BadRequestException(
      `${name} ต้องอยู่ระหว่าง ${min} ถึง ${max}`,
    );
  }
  return value;
}

export function checkEnum<T extends string>(
  value: unknown,
  name: string,
  allowed: readonly T[],
): T {
  if (typeof value !== 'string' || !allowed.includes(value as T)) {
    throw new BadRequestException(
      `${name} ต้องเป็นหนึ่งใน ${allowed.join(', ')}`,
    );
  }
  return value as T;
}

/** รูปแบบ YYYY-MM-DD และต้องเป็นวันที่มีอยู่จริง (เช่น 2026-02-30 ไม่ผ่าน) */
export function checkDate(value: unknown, name: string): string {
  const message = `${name} ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่มีอยู่จริง`;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new BadRequestException(message);
  }
  const d = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== value) {
    throw new BadRequestException(message);
  }
  return value;
}
