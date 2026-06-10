export const DEFAULT_CHECKLIST_CATEGORIES = [
  'Lều & trại',
  'Ngủ & nghỉ',
  'Nấu ăn',
  'Thực phẩm & nước',
  'Quần áo',
  'Giày dép',
  'Vệ sinh cá nhân',
  'Điện tử',
  'Ánh sáng',
  'Sơ cứu & y tế',
  'Bảo vệ & an toàn',
  'Giải trí',
  'Vật dụng chung',
  'Khác',
];

export const DEFAULT_EXPENSE_CATEGORIES = [
  'Thực phẩm',
  'Nhiên liệu',
  'Thiết bị & dụng cụ',
  'Phí cắm trại',
  'Di chuyển',
  'Thuê xe',
  'Ăn uống',
  'Mua sắm',
  'Giải trí',
  'Y tế',
  'Bảo hiểm',
  'Khác',
];

export function mergeCategories(
  defaults: string[],
  custom: string[],
  used: string[] = []
): string[] {
  const result: string[] = [...defaults];
  const add = (name: string) => {
    const trimmed = name.trim();
    if (trimmed && !result.includes(trimmed)) result.push(trimmed);
  };
  custom.forEach(add);
  used.forEach(add);
  return result;
}

export function isDefaultCategory(name: string, defaults: string[]): boolean {
  return defaults.includes(name);
}
