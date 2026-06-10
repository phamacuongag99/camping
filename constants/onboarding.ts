export interface OnboardingSlideData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: [string, string, string];
  accent: string;
  icons: { name: string; size: number; x: number; y: number; rotate?: number }[];
  heroIcon: string;
}

export const ONBOARDING_SLIDES: OnboardingSlideData[] = [
  {
    id: '1',
    title: 'Chinh phục\nthiên nhiên',
    subtitle: 'Lên kế hoạch mọi chuyến đi',
    description:
      'Tạo chuyến cắm trại, ghi địa điểm và ngày đi — tất cả lưu ngay trên điện thoại, không cần mạng.',
    gradient: ['#1B5E20', '#2E7D32', '#66BB6A'],
    accent: '#A5D6A7',
    heroIcon: 'pine-tree',
    icons: [
      { name: 'tent', size: 56, x: 0, y: 0 },
      { name: 'image-filter-hdr', size: 36, x: -90, y: -50, rotate: -15 },
      { name: 'weather-sunset', size: 32, x: 100, y: -60, rotate: 10 },
      { name: 'map-marker-radius', size: 28, x: -70, y: 70, rotate: -8 },
      { name: 'compass-outline', size: 30, x: 85, y: 55, rotate: 20 },
    ],
  },
  {
    id: '2',
    title: 'Đóng gói\nkhông quên',
    subtitle: 'Checklist thông minh',
    description:
      'Hơn 14 danh mục sẵn có, tự thêm danh mục riêng. Đánh dấu từng món — biết ngay bạn đã sẵn sàng bao nhiêu phần trăm.',
    gradient: ['#33691E', '#558B2F', '#9CCC65'],
    accent: '#DCEDC8',
    heroIcon: 'bag-personal',
    icons: [
      { name: 'checkbox-marked-circle', size: 44, x: 0, y: 0 },
      { name: 'flashlight', size: 30, x: -95, y: -40, rotate: -12 },
      { name: 'sleeping-bag', size: 34, x: 95, y: -45, rotate: 8 },
      { name: 'pot-steam', size: 28, x: -80, y: 65, rotate: -5 },
      { name: 'medical-bag', size: 26, x: 75, y: 60, rotate: 15 },
    ],
  },
  {
    id: '3',
    title: 'Chi tiêu\ntrong tầm tay',
    subtitle: 'Theo dõi ngân sách',
    description:
      'Ghi từng khoản chi — thực phẩm, nhiên liệu, phí cắm trại. Tổng tiền tự tính, rõ ràng từng đồng.',
    gradient: ['#004D40', '#00695C', '#26A69A'],
    accent: '#B2DFDB',
    heroIcon: 'wallet-outline',
    icons: [
      { name: 'cash-multiple', size: 52, x: 0, y: 0 },
      { name: 'gas-station', size: 30, x: -90, y: -55, rotate: -10 },
      { name: 'food-apple', size: 28, x: 100, y: -50, rotate: 12 },
      { name: 'bus', size: 26, x: -75, y: 68, rotate: -6 },
      { name: 'tag-heart', size: 24, x: 80, y: 62, rotate: 18 },
    ],
  },
];
