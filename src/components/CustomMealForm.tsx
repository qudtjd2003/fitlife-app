import { useMemo, useState } from 'react';
import { Utensils, Sparkles, Wand2, Check } from 'lucide-react';
import { MEAL_CATEGORIES, type MealCategory } from '@/lib/customRoutines';
import { parseMealInput, type ParsedFood } from '@/lib/foodDatabase';

type Props = {
  onAdd: (input: { name: string; category: MealCategory; calories: number; carbs: number; protein: number; fat: number }) => Promise<unknown>;
  onClose: () => void;
};

const EXAMPLES = [
  '밥 200g, 닭가슴살 100g, 계란 1개',
  '바나나 1개, 우유 200ml',
  '오트밀 50g, 블루베리 30g, 아몬드 10g',
  '연어 120g, 현미밥 150g, 아스파라거스 80g',
];

export default function CustomMealForm({ onAdd, onClose }: Props) {
  const [name, setName] = useState('');
  const [smartInput, setSmartInput] = useState('');
  const [category, setCategory] = useState<MealCategory>('아침');
  const [calories, setCalories] = useState('');
  const [carbs, setCarbs] = useState('');
  const [protein, setProtein] = useState('');
  const [fat, setFat] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedFood[]>([]);
  const [unmatched, setUnmatched] = useState<string[]>([]);
  const [hasAutoFilled, setHasAutoFilled] = useState(false);
  const [saving, setSaving] = useState(false);

  const parseResult = useMemo(() => (smartInput.trim() ? parseMealInput(smartInput) : null), [smartInput]);

  const valid = name.trim() && Number(calories) > 0;

  const autoFill = () => {
    if (!parseResult || parseResult.results.length === 0) {
      setError('입력하신 음식을 인식하지 못했어요. 예시를 참고해주세요.');
      return;
    }
    setError(null);
    const { total, results, unmatched: um } = parseResult;
    setCalories(String(total.calories));
    setCarbs(String(total.carbs));
    setProtein(String(total.protein));
    setFat(String(total.fat));
    setParsed(results);
    setUnmatched(um);
    // 자동으로 이름 채우기 (비어있을 때만)
    if (!name.trim()) {
      setName(results.map((r) => `${r.label} ${r.quantity}${r.unit === 'count' ? '개' : r.unit}`).join(', '));
    }
    setHasAutoFilled(true);
  };

  const submit = async () => {
    if (!valid) {
      setError('음식 이름과 칼로리를 입력해주세요.');
      return;
    }
    setError(null);
    setSaving(true);
    try {
      await onAdd({
        name: name.trim(),
        category,
        calories: Number(calories),
        carbs: Number(carbs) || 0,
        protein: Number(protein) || 0,
        fat: Number(fat) || 0,
      });
    } catch (e) {
      console.error(e);
      setError('저장 중 오류가 발생했어요.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-8 max-h-[92vh] overflow-y-auto animate-slideup"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Utensils size={18} className="text-emerald-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">식단 직접 추가</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-lg leading-none">
            ✕
          </button>
        </div>

        {/* 스마트 자동 계산 */}
        <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-50/50 border border-emerald-100 p-4 mb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles size={15} className="text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-700">스마트 영양 계산</span>
          </div>
          <textarea
            value={smartInput}
            onChange={(e) => setSmartInput(e.target.value)}
            placeholder="예: 밥 200g, 닭가슴살 100g, 계란 1개"
            rows={2}
            className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-gray-900 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none placeholder:text-gray-400"
          />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                onClick={() => setSmartInput(ex)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-emerald-200 text-emerald-600 font-medium active:scale-95 transition-transform"
              >
                {ex}
              </button>
            ))}
          </div>
          <button
            onClick={autoFill}
            disabled={!parseResult || parseResult.results.length === 0}
            className="w-full mt-3 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold disabled:opacity-40 active:scale-95 transition-transform"
          >
            <Wand2 size={15} />
            자동 계산하기
          </button>

          {parsed.length > 0 && (
            <div className="mt-3 space-y-1.5">
              {parsed.map((r, i) => (
                <div key={i} className="flex items-center justify-between text-xs bg-white rounded-lg px-3 py-2 border border-emerald-100">
                  <span className="flex items-center gap-1.5 text-gray-700">
                    <Check size={12} className="text-emerald-500" />
                    {r.label} {r.quantity}{r.unit === 'count' ? '개' : r.unit}
                  </span>
                  <span className="text-gray-500">{r.calories}kcal · 탄{r.carbs} 단{r.protein} 지{r.fat}</span>
                </div>
              ))}
              {unmatched.length > 0 && (
                <p className="text-[11px] text-amber-600 px-1">인식 안 됨: {unmatched.join(', ')}</p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">음식 이름</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 닭가슴살 도시락" className="input" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">식사 종류</label>
            <div className="grid grid-cols-4 gap-2">
              {MEAL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`py-2 rounded-xl text-sm font-medium transition-all ${
                    category === cat ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-gray-700">칼로리</span>
              {hasAutoFilled && <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-0.5"><Check size={11} /> 자동 계산됨 · 수정 가능</span>}
            </label>
            <div className="relative">
              <input type="number" inputMode="decimal" value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="예: 250" className="input" />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">kcal</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <NumField label="탄수화물" value={carbs} onChange={setCarbs} unit="g" />
            <NumField label="단백질" value={protein} onChange={setProtein} unit="g" />
            <NumField label="지방" value={fat} onChange={setFat} unit="g" />
          </div>
          <p className="text-xs text-gray-400 -mt-2">자동 계산된 수치를 원하면 직접 수정할 수 있어요.</p>
        </div>

        {error && <p className="text-sm text-red-500 text-center mt-3">{error}</p>}

        <div className="grid grid-cols-2 gap-3 mt-5">
          <button onClick={onClose} className="py-3.5 rounded-2xl bg-gray-100 text-gray-600 font-semibold active:scale-95 transition-transform">
            취소
          </button>
          <button
            onClick={submit}
            disabled={!valid || saving}
            className="py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold disabled:opacity-40 active:scale-95 transition-transform"
          >
            {saving ? '저장 중...' : '추가하기'}
          </button>
        </div>
      </div>
    </div>
  );
}

function NumField({ label, value, onChange, unit }: { label: string; value: string; onChange: (v: string) => void; unit: string }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <div className="relative">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0"
          className="w-full px-3 py-2.5 pr-9 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">{unit}</span>
      </div>
    </div>
  );
}
