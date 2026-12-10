import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

// ทุกเขตข้อมูลเป็นตัวเลือก (?) เพราะ PATCH ส่งมาเฉพาะส่วนที่ต้องการแก้
export class UpdateEquipmentDto {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;
}
