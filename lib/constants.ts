export const CATEGORIES = {
  0: "민원행정",
  1: "복지돌봄",
  2: "안전재난",
  3: "교통도로",
  4: "환경위생",
  5: "건축주택",
  6: "교육문화",
  7: "경제산업",
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
