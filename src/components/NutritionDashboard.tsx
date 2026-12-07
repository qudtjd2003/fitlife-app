import { useMemo, useState } from 'react';
import { Plus, RotateCcw, Wheat, Beef, Droplet, Trash2, Utensils, Filter } from 'lucide-react';
import type { Profile, DailyLog } from '@/lib/supabase';
import {
  MEAL_CATEGORY_LABELS,
  MEAL_QUICK_FILTERS,
  GOAL_LABELS,
  type MealCategory,
  type MealItem,
} from '@/lib/recommendations';
import { type CustomMeal } from '@/lib/customRoutines';
import CustomMealForm from './CustomMealForm';
import SearchBar, { FilterChips } from './SearchBar';
import { useRecommendations } from '@/hooks/useRecommendations';

type Props = {
  profile: Profile;
  log: DailyLog | null;
  onAddMeal: (input: { calories: number; carbs: number; protein: number; fat: number }) => Promise<unknown>;
  onReset: () => Promise<unknown>;
  customMeals: CustomMeal[];
  onAddCustom: (input: Omit<CustomMeal, 'id'>) => Promise<unknown>;
  onRemoveCustom: (id: string) => Promise<unknown>;
};

const CAT_ORDER: MealCategory[] = ['lose', 'gain', 'balance', 'quick', 'vegan'];
const CUSTOM_CAT: CustomMeal['category'][] = ['아침', '점심', '저녁', '간식'];

export default function NutritionDashboard({ profile, log, onAddMeal, onReset, customMeals, onAddCustom, onRemoveCustom }: Props) {
  const { meals: allMeals, loading } = useRecommendations();
  const [logged, setLogged] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [activeCat, setActiveCat] = useState<MealCategory>('lose');
  const [activeCustomCat, setActiveCustomCat] = useState<string>('아침');
  const [query, setQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const consumed = log?.calories_consumed ?? 0;
  const carbs = Number(log?.carbs_g ?? 0);
  const protein = Number(log?.protein_g ?? 0);
  const fat = Number(log?.fat_g ?? 0);
  const caloriePct = Math.min(100, Math.round((consumed / (profile ? calcTargets(profile).calories : 1)) * 100));

  function calcTargets(p: Profile) {
    const bmr = Math.round(10 * p.weight + 6.25 * p.height - 5 * p.age + 5);
    const tdee = Math.round(bmr * 1.4);
    let c = tdee;
    if (p.target_goal === 'lose') c = tdee - 400;
    if (p.target_goal === 'gain') c = tdee + 300;
    return { calories: c, carbs: Math.round((c * 0.45) / 4), protein: Math.round((c * 0.3) / 4), fat: Math.round((c * 0.25) / 9) };
  }

  const targets = useMemo(() => calcTargets(profile), [profile]);

  const addMeal = async (m: MealItem) => {
    if (logged.has(m.id)) return;
    setBusy(m.id);
    try {
      await onAddMeal({ calories: m.calories, carbs: m.carbs, protein: m.protein, fat: m.fat });
      setLogged((prev) => new Set(prev).add(m.id));
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(null);
    }
  };

  const addCustomMeal = async (m: Omit<CustomMeal, 'id'>) => {
    await onAddCustom(m);
    await onAddMeal({ calories: m.calories, carbs: m.carbs, protein: m.protein, fat: m.fat });
  };

  const removeCustomMeal = (m: CustomMeal) => {
    onRemoveCustom(m.id).catch(console.error);
  };

  const reset = async () => {
    setResetting(true);
    try {
      await onReset();
      setLogged(new Set());
    } catch (e) {
      console.error(e);
    } finally {
      setResetting(false);
    }
  };

  const toggleFilter = (label: string) => {
    setActiveFilters((prev) => (prev.includes(label) ? prev.filter((f) => f !== label) : [...prev, label]));
  };

  const filtered = useMemo(() => {
    let list = allMeals.filter((m) => m.category === activeCat);
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter((m) => m.name.toLowerCase().includes(q) || m.recipe.toLowerCase().includes(q));
    }
    for (const label of activeFilters) {
      const f = MEAL_QUICK_FILTERS.find((x) => x.label === label);
      if (f) list = list.filter(f.test);
    }
    return list;
  }, [allMeals, activeCat, query, activeFilters]);

  const customByCat = (cat: string) => customMeals.filter((m) => m.category === cat);

  return (
    <div className="pb-4">
      <div className="px-5 pt-6 pb-5 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-b-3xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">영양 추적</p>
            <h1 className="text-2xl font-bold mt-0.5">오늘의 식단</h1>
          </div>
          <button
            onClick={reset}
            disabled={resetting}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 backdrop-blur-sm text-xs font-medium active:scale-95 transition-transform"
          >
            <RotateCcw size={14} />
            초기화
          </button>
        </div>

        <div className="mt-4 bg-white rounded-2xl p-4 text-gray-900">
          <div className="flex items-end justify-between mb-2">
            <div>
              <p className="text-xs text-gray-400">섭취 칼로리</p>
              <p className="text-2xl font-bold">{consumed.toLocaleString()}<span className="text-sm font-normal text-gray-400"> / {targets.calories} kcal</span></p>
            </div>
            <span className="text-sm font-semibold text-emerald-600">{caloriePct}%</span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500" style={{ width: `${caloriePct}%` }} />
          </div>
        </div>
      </div>

      <div className="px-5 mt-5 space-y-3">
        <MacroBar icon={Wheat} label="탄수화물" value={carbs} target={targets.carbs} unit="g" color="from-amber-400 to-amber-500" tint="bg-amber-50 text-amber-600" />
        <MacroBar icon={Beef} label="단백질" value={protein} target={targets.protein} unit="g" color="from-rose-400 to-rose-500" tint="bg-rose-50 text-rose-600" />
        <MacroBar icon={Droplet} label="지방" value={fat} target={targets.fat} unit="g" color="from-sky-400 to-sky-500" tint="bg-sky-50 text-sky-600" />
      </div>

      {/* 검색 + 필터 */}
      <div className="px-5 mt-5">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <SearchBar value={query} onChange={setQuery} placeholder="식단 검색 (예: 닭가슴살, 샐러드, 비건)" />
          </div>
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              showFilters || activeFilters.length > 0 ? 'bg-emerald-600 text-white' : 'bg-white border border-gray-200 text-gray-500'
            }`}
          >
            <Filter size={16} />
          </button>
        </div>
        {showFilters && (
          <div className="mt-3">
            <FilterChips filters={MEAL_QUICK_FILTERS} active={activeFilters} onToggle={toggleFilter} />
          </div>
        )}
      </div>

      {/* 카테고리 탭 */}
      <div className="px-5 mt-3">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {CAT_ORDER.map((cat) => {
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  active ? 'bg-emerald-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
                }`}
              >
                {MEAL_CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 추천 식단 목록 */}
      <div className="px-5 mt-4 space-y-3">
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="w-6 h-6 border-2 border-gray-200 border-t-emerald-500 rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <p className="text-sm">검색/필터에 맞는 식단이 없어요</p>
            <button onClick={() => { setQuery(''); setActiveFilters([]); }} className="text-xs text-emerald-600 mt-2">
              필터 초기화
            </button>
          </div>
        ) : (
          filtered.map((m) => {
            const isLogged = logged.has(m.id);
            const macroTotal = m.carbs + m.protein + m.fat;
            const carbsPct = macroTotal > 0 ? Math.round((m.carbs / macroTotal) * 100) : 0;
            const proteinPct = macroTotal > 0 ? Math.round((m.protein / macroTotal) * 100) : 0;
            const fatPct = macroTotal > 0 ? Math.round((m.fat / macroTotal) * 100) : 0;
            return (
              <div
                key={m.id}
                className={`p-4 rounded-2xl border transition-all ${
                  isLogged ? 'border-emerald-200 bg-emerald-50' : 'border-gray-100 bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">{m.mealType}</span>
                      {isLogged && <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500 text-white">기록됨</span>}
                    </div>
                    <p className="font-semibold text-gray-900">{m.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{m.recipe}</p>

                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-sm font-bold text-gray-700">{m.calories}kcal</span>
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden flex">
                        <div className="h-full bg-amber-400" style={{ width: `${carbsPct}%` }} />
                        <div className="h-full bg-rose-400" style={{ width: `${proteinPct}%` }} />
                        <div className="h-full bg-sky-400" style={{ width: `${fatPct}%` }} />
                      </div>
                    </div>
                    <div className="flex gap-3 mt-1.5 text-[11px] text-gray-400">
                      <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-full bg-amber-400" />탄 {m.carbs}g ({carbsPct}%)</span>
                      <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-full bg-rose-400" />단 {m.protein}g ({proteinPct}%)</span>
                      <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-full bg-sky-400" />지 {m.fat}g ({fatPct}%)</span>
                    </div>
                  </div>
                  <button
                    onClick={() => addMeal(m)}
                    disabled={isLogged || busy === m.id}
                    className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isLogged ? 'bg-emerald-500 text-white' : 'bg-emerald-600 text-white active:scale-95 disabled:opacity-60'
                    }`}
                  >
                    {isLogged ? '✓' : busy === m.id ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <Plus size={20} strokeWidth={2.5} />}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 내가 추가한 식단 */}
      <div className="px-5 mt-7">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Utensils size={18} className="text-emerald-600" />
            <h2 className="font-bold text-gray-900">내가 추가한 식단</h2>
            {customMeals.length > 0 && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">{customMeals.length}</span>
            )}
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold active:scale-95 transition-transform"
          >
            <Plus size={14} strokeWidth={2.5} /> 추가
          </button>
        </div>

        {customMeals.length === 0 ? (
          <button
            onClick={() => setShowForm(true)}
            className="w-full p-8 rounded-2xl border-2 border-dashed border-gray-200 text-center text-gray-400 active:scale-[0.98] transition-transform"
          >
            <Utensils size={28} className="mx-auto mb-2 text-gray-300" />
            <p className="text-sm font-medium">직접 식단을 추가해보세요</p>
            <p className="text-xs mt-0.5">음식 이름과 칼로리, 영양소를 입력할 수 있어요</p>
          </button>
        ) : (
          <div>
            <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
              {CUSTOM_CAT.map((cat) => {
                const count = customByCat(cat).length;
                const active = activeCustomCat === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCustomCat(cat)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      active ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {cat}{count > 0 && ` (${count})`}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {customByCat(activeCustomCat).length === 0 ? (
                <p className="text-center text-xs text-gray-400 py-6">이 카테고리에 추가한 식단이 없어요</p>
              ) : (
                customByCat(activeCustomCat).map((m) => (
                  <div key={m.id} className="p-4 rounded-2xl border border-gray-100 bg-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">{m.category}</span>
                        </div>
                        <p className="font-semibold text-gray-900">{m.name}</p>
                        <div className="flex gap-3 mt-2 text-[11px] text-gray-400">
                          <span>탄 {m.carbs}g</span>
                          <span>단 {m.protein}g</span>
                          <span>지 {m.fat}g</span>
                          <span className="font-medium text-gray-600">{m.calories}kcal</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeCustomMeal(m)}
                        className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {showForm && (
        <CustomMealForm
          onAdd={async (input) => {
            await addCustomMeal(input);
            setShowForm(false);
          }}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

function MacroBar({ icon: Icon, label, value, target, unit, color, tint }: { icon: typeof Wheat; label: string; value: number; target: number; unit: string; color: string; tint: string }) {
  const pct = Math.min(100, Math.round((value / target) * 100));
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg ${tint} flex items-center justify-center`}>
            <Icon size={16} />
          </div>
          <span className="font-medium text-gray-900 text-sm">{label}</span>
        </div>
        <span className="text-sm font-semibold text-gray-900">
          {value.toFixed(0)}<span className="text-xs font-normal text-gray-400"> / {target}{unit}</span>
        </span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
