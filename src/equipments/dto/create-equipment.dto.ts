import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

// ไม่มี id เพราะระบบเป็นผู้กำหนดเอง
export class CreateEquipmentDto {
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}
