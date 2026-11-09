import { ProvinceSpace } from "@/types/heritage";
import { TAY_NGUYEN_PROVINCES } from "./provinces-taynguyen";
import { TRUNG_BO_PROVINCES } from "./provinces-trungbo";

/**
 * Danh sách đầy đủ 11 địa phương theo phạm vi đề tài KHKT.
 * Dễ dàng mở rộng: chỉ cần thêm địa phương mới vào mảng tương ứng.
 */
export const PROVINCES: ProvinceSpace[] = [
  ...TAY_NGUYEN_PROVINCES,
  ...TRUNG_BO_PROVINCES,
];

export function getProvinceById(id: string): ProvinceSpace {
  return PROVINCES.find((p) => p.id === id) || PROVINCES[0];
}
