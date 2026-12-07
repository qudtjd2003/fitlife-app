export type FoodEntry = {
  keywords: string[];
  label: string;
  unit: 'g' | 'ml' | 'count';
  // per 100g / 100ml / 1개
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
};

// per 100g unless unit is 'count'
export const FOOD_DB: FoodEntry[] = [
  // 곡류
  { keywords: ['밥', '쌀밥', '공기밥', '현미밥'], label: '쌀밥', unit: 'g', calories: 130, carbs: 28, protein: 2.5, fat: 0.3 },
  { keywords: ['현미'], label: '현미밥', unit: 'g', calories: 126, carbs: 27, protein: 2.8, fat: 0.9 },
  { keywords: ['오트밀', '오트', '오트밀'], label: '오트밀', unit: 'g', calories: 370, carbs: 62, protein: 13, fat: 7 },
  { keywords: ['빵', '식빵', '토스트'], label: '식빵', unit: 'g', calories: 265, carbs: 49, protein: 9, fat: 3.2 },
  { keywords: ['면', '국수', '우동', '라면'], label: '면류', unit: 'g', calories: 280, carbs: 55, protein: 8, fat: 1.5 },
  { keywords: ['퀴노아'], label: '퀴노아', unit: 'g', calories: 120, carbs: 21, protein: 4.4, fat: 1.9 },
  // 육류
  { keywords: ['닭가슴살', '닭 breast', '닭순살'], label: '닭가슴살', unit: 'g', calories: 110, carbs: 0, protein: 23, fat: 1 },
  { keywords: ['닭다리', '닭고기', '닭'], label: '닭고기', unit: 'g', calories: 180, carbs: 0, protein: 20, fat: 10 },
  { keywords: ['소고기', '소 flesh', '스테이크', '쇠고기'], label: '소고기', unit: 'g', calories: 250, carbs: 0, protein: 26, fat: 17 },
  { keywords: ['돼지고기', '돼지', '삼겹살', 'pork'], label: '돼지고기', unit: 'g', calories: 242, carbs: 0, protein: 27, fat: 14 },
  { keywords: ['베이컨'], label: '베이컨', unit: 'g', calories: 541, carbs: 1.4, protein: 37, fat: 42 },
  { keywords: ['햄'], label: '햄', unit: 'g', calories: 145, carbs: 4, protein: 17, fat: 6 },
  // 해산물
  { keywords: ['연어', 'salmon'], label: '연어', unit: 'g', calories: 208, carbs: 0, protein: 20, fat: 13 },
  { keywords: ['참치', 'tuna'], label: '참치', unit: 'g', calories: 132, carbs: 0, protein: 28, fat: 1.3 },
  { keywords: ['새우', 'shrimp'], label: '새우', unit: 'g', calories: 99, carbs: 0.2, protein: 24, fat: 0.3 },
  { keywords: ['계란', '달걀', '에그', 'egg'], label: '계란', unit: 'count', calories: 78, carbs: 0.6, protein: 6.3, fat: 5.3 },
  // 두부/콩
  { keywords: ['두부', 'tofu'], label: '두부', unit: 'g', calories: 76, carbs: 1.9, protein: 8, fat: 4.3 },
  { keywords: ['콩', '대두'], label: '대두', unit: 'g', calories: 381, carbs: 31, protein: 36, fat: 16 },
  // 유제품
  { keywords: ['우유', 'milk'], label: '우유', unit: 'ml', calories: 64, carbs: 4.8, protein: 3.3, fat: 3.8 },
  { keywords: ['요거트', '요구르트', '그릭', 'yogurt'], label: '요거트', unit: 'g', calories: 97, carbs: 12, protein: 9, fat: 2.5 },
  { keywords: ['치즈', 'cheese'], label: '치즈', unit: 'g', calories: 375, carbs: 2, protein: 25, fat: 30 },
  // 과일
  { keywords: ['바나나', 'banana'], label: '바나나', unit: 'count', calories: 105, carbs: 27, protein: 1.3, fat: 0.4 },
  { keywords: ['사과', 'apple'], label: '사과', unit: 'count', calories: 95, carbs: 25, protein: 0.5, fat: 0.3 },
  { keywords: ['귤', 'mandarin', '오렌지', 'orange'], label: '오렌지', unit: 'count', calories: 62, carbs: 15.4, protein: 1.2, fat: 0.2 },
  { keywords: ['포도'], label: '포도', unit: 'g', calories: 67, carbs: 17, protein: 0.6, fat: 0.2 },
  { keywords: ['수박'], label: '수박', unit: 'g', calories: 30, carbs: 7.6, protein: 0.6, fat: 0.2 },
  { keywords: ['딸기', 'strawberry'], label: '딸기', unit: 'g', calories: 32, carbs: 7.7, protein: 0.7, fat: 0.3 },
  { keywords: ['블루베리'], label: '블루베리', unit: 'g', calories: 57, carbs: 14, protein: 0.7, fat: 0.3 },
  // 채소
  { keywords: ['고구마', 'sweet potato'], label: '고구마', unit: 'g', calories: 86, carbs: 20, protein: 1.6, fat: 0.1 },
  { keywords: ['감자', 'potato'], label: '감자', unit: 'g', calories: 77, carbs: 17, protein: 2, fat: 0.1 },
  { keywords: ['양파'], label: '양파', unit: 'g', calories: 40, carbs: 9, protein: 1.1, fat: 0.1 },
  { keywords: ['당근'], label: '당근', unit: 'g', calories: 41, carbs: 10, protein: 0.9, fat: 0.2 },
  { keywords: ['양배추'], label: '양배추', unit: 'g', calories: 25, carbs: 5.8, protein: 1.3, fat: 0.1 },
  { keywords: ['샐러드', '채소', 'lechuga', 'lechuge'], label: '샐러드채소', unit: 'g', calories: 20, carbs: 3.6, protein: 1.4, fat: 0.2 },
  { keywords: ['아스파라거스'], label: '아스파라거스', unit: 'g', calories: 20, carbs: 3.9, protein: 2.2, fat: 0.1 },
  { keywords: ['버섯'], label: '버섯', unit: 'g', calories: 22, carbs: 3.3, protein: 3.1, fat: 0.3 },
  // 견과류
  { keywords: ['아몬드', 'almond'], label: '아몬드', unit: 'g', calories: 579, carbs: 22, protein: 21, fat: 50 },
  { keywords: ['호두', 'walnut'], label: '호두', unit: 'g', calories: 654, carbs: 14, protein: 15, fat: 65 },
  { keywords: ['캐슈', 'cashew'], label: '캐슈넛', unit: 'g', calories: 553, carbs: 30, protein: 18, fat: 44 },
  { keywords: ['땅콩', 'peanut'], label: '땅콩', unit: 'g', calories: 567, carbs: 16, protein: 26, fat: 49 },
  // 기타
  { keywords: ['프로틴', '단백질 보충제', 'protein'], label: '프로틴 쉐이크', unit: 'g', calories: 400, carbs: 10, protein: 80, fat: 5 },
  { keywords: ['초콜릿', 'chocolate'], label: '초콜릿', unit: 'g', calories: 546, carbs: 61, protein: 4.9, fat: 31 },
  { keywords: ['감자칩', '과자', '스낵'], label: '과자류', unit: 'g', calories: 536, carbs: 53, protein: 7, fat: 34 },
  { keywords: ['커피', '아메리카노'], label: '블랙커피', unit: 'ml', calories: 2, carbs: 0, protein: 0.1, fat: 0 },
  { keywords: ['라떼', 'cafe latte'], label: '카페라떼', unit: 'ml', calories: 48, carbs: 4.8, protein: 2.7, fat: 2.5 },
];

export type ParsedFood = {
  matched: boolean;
  label: string;
  quantity: number; // grams / ml / count
  unit: 'g' | 'ml' | 'count';
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
  rawText: string;
};

type UnitKey = 'g' | 'ml' | 'count';

function findFood(text: string): FoodEntry | null {
  const lower = text.toLowerCase().trim();
  for (const food of FOOD_DB) {
    for (const kw of food.keywords) {
      if (text.includes(kw) || lower.includes(kw.toLowerCase())) {
        return food;
      }
    }
  }
  return null;
}

function parseQuantity(text: string, unit: UnitKey): number {
  // "200g", "200 g", "1개", "2알", "한개", "반개", "1공기"
  if (unit === 'count') {
    const numMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:개|알|개|줌|공기|컵)/);
    if (numMatch) return Number(numMatch[1]);
    if (text.includes('반')) return 0.5;
    if (text.includes('한') || text.includes('1')) return 1;
    return 1; // default 1개
  }
  const numMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:g|ml|그램|밀리리터)/i);
  if (numMatch) return Number(numMatch[1]);
  // "1공기" approximate ~200g for rice
  if (text.includes('공기')) return 200;
  // default if just a number
  const bareNum = text.match(/(\d+(?:\.\d+)?)/);
  if (bareNum) return Number(bareNum[1]);
  return 100; // default 100g
}

export function parseMealInput(input: string): {
  results: ParsedFood[];
  total: { calories: number; carbs: number; protein: number; fat: number };
  unmatched: string[];
} {
  const parts = input
    .split(/[,,\n]/)
    .map((p) => p.trim())
    .filter(Boolean);

  const results: ParsedFood[] = [];
  const unmatched: string[] = [];
  let calories = 0;
  let carbs = 0;
  let protein = 0;
  let fat = 0;

  for (const part of parts) {
    const food = findFood(part);
    if (!food) {
      unmatched.push(part);
      continue;
    }
    const qty = parseQuantity(part, food.unit);
    const factor = food.unit === 'count' ? qty : qty / 100;
    const r: ParsedFood = {
      matched: true,
      label: food.label,
      quantity: qty,
      unit: food.unit,
      calories: Math.round(food.calories * factor),
      carbs: Math.round(food.carbs * factor * 10) / 10,
      protein: Math.round(food.protein * factor * 10) / 10,
      fat: Math.round(food.fat * factor * 10) / 10,
      rawText: part,
    };
    results.push(r);
    calories += r.calories;
    carbs += r.carbs;
    protein += r.protein;
    fat += r.fat;
  }

  return {
    results,
    unmatched,
    total: {
      calories: Math.round(calories),
      carbs: Math.round(carbs * 10) / 10,
      protein: Math.round(protein * 10) / 10,
      fat: Math.round(fat * 10) / 10,
    },
  };
}
