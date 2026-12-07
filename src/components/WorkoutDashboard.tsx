import { useMemo, useState } from 'react';
import { Check, Flame, Clock, Zap, Plus, Trash2, Dumbbell, Layers, Target, Filter } from 'lucide-react';
import type { Profile } from '@/lib/supabase';
import {
  WORKOUT_CATEGORY_LABELS,
  WORKOUT_QUICK_FILTERS,
  GOAL_LABELS,
  type WorkoutCategory,
  type WorkoutItem,
} from '@/lib/recommendations';
import type { CustomWorkout } from '@/lib/customRoutines';
import CustomWorkoutForm from './CustomWorkoutForm';
import SearchBar, { FilterChips } from './SearchBar';

import { useRecommendations } from '@/hooks/useRecommendations';

type Props = {
  profile: Profile;
  burned: number;
  onAddWorkout: (calories: number) => Promise<unknown>;
  customWorkouts: CustomWorkout[];
  onAddCustom: (input: Omit<CustomWorkout, 'id' | 'completed'>) => Promise<unknown>;
  onToggleCustom: (id: string) => Promise<unknown>;
  onRemoveCustom: (id: string) => Promise<unknown>;
};

const CAT_ORDER: WorkoutCategory[] = ['diet', 'strength', 'stamina', 'stretch'];

const DIFFICULTY_TINT: Record<string, string> = {
  초급: 'bg-emerald-50 text-emerald-600',
  중급: 'bg-amber-50 text-amber-600',
  상급: 'bg-rose-50 text-rose-600',
};

export default function WorkoutDashboard({ profile, burned, onAddWorkout, customWorkouts, onAddCustom, onToggleCustom, onRemoveCustom }: Props) {
  const { workouts: allWorkouts, loading } = useRecommendations();
  const [done, setDone] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [activeCat, setActiveCat] = useState<WorkoutCategory>('diet');
  const [query, setQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const toggle = async (w: WorkoutItem) => {
    if (done.has(w.id)) return;
    setBusy(w.id);
    try {
      await onAddWorkout(w.calories);
      setDone((prev) => new Set(prev).add(w.id));
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(null);
    }
  };

  const toggleCustom = async (w: CustomWorkout) => {
    setBusy(w.id);
    try {
      await onToggleCustom(w.id);
      if (!w.completed) {
        await onAddWorkout(w.calories);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(null);
    }
  };

  const toggleFilter = (label: string) => {
    setActiveFilters((prev) => (prev.includes(label) ? prev.filter((f) => f !== label) : [...prev, label]));
  };

  const filtered = useMemo(() => {
    let list = allWorkouts.filter((w) => w.category === activeCat);
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter((w) => w.name.toLowerCase().includes(q) || w.description.toLowerCase().includes(q) || w.bodyTarget.includes(q));
    }
    for (const label of activeFilters) {
      const f = WORKOUT_QUICK_FILTERS.find((x) => x.label === label);
      if (f) list = list.filter(f.test);
    }
    return list;
  }, [allWorkouts, activeCat, query, activeFilters]);

  const completedCustom = customWorkouts.filter((w) => w.completed).length;
  const totalDone = done.size + completedCustom;

  return (
    <div className="pb-4">
      <div className="px-5 pt-6 pb-5 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-b-3xl">
        <p className="text-sm opacity-90">{GOAL_LABELS[profile.target_goal as keyof typeof GOAL_LABELS]} 맞춤 운동</p>
        <h1 className="text-2xl font-bold mt-0.5">오늘의 운동</h1>
        <div className="mt-4 flex gap-3">
          <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-2xl p-3.5">
            <div className="flex items-center gap-1.5 mb-1">
              <Flame size={16} />
              <span className="text-xs opacity-90">소모 칼로리</span>
            </div>
            <p className="text-2xl font-bold">{burned}<span className="text-sm font-normal opacity-80"> kcal</span></p>
          </div>
          <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-2xl p-3.5">
            <div className="flex items-center gap-1.5 mb-1">
              <Check size={16} />
              <span className="text-xs opacity-90">완료한 운동</span>
            </div>
            <p className="text-2xl font-bold">{totalDone}<span className="text-sm font-normal opacity-80"> 개</span></p>
          </div>
        </div>
      </div>

      {/* 검색 + 필터 */}
      <div className="px-5 mt-4">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <SearchBar value={query} onChange={setQuery} placeholder="운동 검색 (예: 스쿼트, 상체, 복근)" />
          </div>
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              showFilters || activeFilters.length > 0 ? 'bg-emerald-600 text-white' : 'bg-white border border-gray-200 text-gray-500'
            }`}
          >
            <Filter size={16} />
            {activeFilters.length > 0 && (
              <span className="absolute -mt-5 ml-4 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] flex items-center justify-center font-bold">
                {activeFilters.length}
              </span>
            )}
          </button>
        </div>
        {showFilters && (
          <div className="mt-3">
            <FilterChips filters={WORKOUT_QUICK_FILTERS} active={activeFilters} onToggle={toggleFilter} />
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
                {WORKOUT_CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 운동 목록 — 가로 캐러셀 */}
      <div className="mt-4">
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="w-6 h-6 border-2 border-gray-200 border-t-emerald-500 rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-10 text-gray-400 px-5">
            <p className="text-sm">검색/필터에 맞는 운동이 없어요</p>
            <button onClick={() => { setQuery(''); setActiveFilters([]); }} className="text-xs text-emerald-600 mt-2">
              필터 초기화
            </button>
          </div>
        ) : (
          <div className="overflow-hidden">
            <div className="overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
              <div className="flex gap-3 px-5" style={{ width: 'max-content' }}>
              {filtered.map((w) => {
                const isDone = done.has(w.id);
                return (
                  <div
                    key={w.id}
                    className={`w-56 shrink-0 box-border p-3.5 rounded-2xl border overflow-hidden transition-all ${
                      isDone ? 'border-emerald-200 bg-emerald-50' : 'border-gray-100 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-xl shrink-0">
                        {w.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-sm leading-tight">{w.name}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed line-clamp-2">{w.description}</p>
                      </div>
                      <button
                        onClick={() => toggle(w)}
                        disabled={isDone || busy === w.id}
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isDone
                            ? 'bg-emerald-500 text-white'
                            : 'border-2 border-gray-200 text-gray-300 active:scale-95'
                        }`}
                      >
                        {isDone ? <Check size={16} strokeWidth={3} /> : busy === w.id ? <span className="w-3 h-3 border-2 border-gray-300 border-t-emerald-500 rounded-full animate-spin" /> : <Check size={16} />}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      <Tag className="bg-gray-100 text-gray-600"><Clock size={10} /> {w.duration}분</Tag>
                      <Tag className="bg-orange-50 text-orange-600"><Flame size={10} /> {w.calories}kcal</Tag>
                      <Tag className={DIFFICULTY_TINT[w.difficulty]}>{w.difficulty}</Tag>
                      <Tag className="bg-sky-50 text-sky-600"><Target size={10} /> {w.bodyTarget}</Tag>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          </div>
        )}
      </div>

      {/* 내 커스텀 루틴 */}
      <div className="px-5 mt-7">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Dumbbell size={18} className="text-emerald-600" />
            <h2 className="font-bold text-gray-900">내 커스텀 루틴</h2>
            {customWorkouts.length > 0 && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">{customWorkouts.length}</span>
            )}
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold active:scale-95 transition-transform"
          >
            <Plus size={14} strokeWidth={2.5} /> 추가
          </button>
        </div>

        {customWorkouts.length === 0 ? (
          <button
            onClick={() => setShowForm(true)}
            className="w-full p-8 rounded-2xl border-2 border-dashed border-gray-200 text-center text-gray-400 active:scale-[0.98] transition-transform"
          >
            <Layers size={28} className="mx-auto mb-2 text-gray-300" />
            <p className="text-sm font-medium">나만의 운동 루틴을 추가해보세요</p>
            <p className="text-xs mt-0.5">무게·세트·횟수 또는 시간을 직접 입력할 수 있어요</p>
          </button>
        ) : (
          <div className="space-y-3">
            {customWorkouts.map((w) => (
              <div
                key={w.id}
                className={`p-4 rounded-2xl border overflow-hidden box-border transition-all ${
                  w.completed ? 'border-emerald-200 bg-emerald-50' : 'border-gray-100 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                    <Dumbbell size={20} className="text-emerald-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900">{w.name}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
                      {w.sets > 0 && <span className="text-xs text-gray-500">{w.sets}세트 × {w.reps}회</span>}
                      {w.weight > 0 && <span className="text-xs text-gray-500">{w.weight}kg</span>}
                      {w.duration > 0 && <span className="flex items-center gap-1 text-xs text-gray-500"><Clock size={12} /> {w.duration}분</span>}
                      <span className="flex items-center gap-1 text-xs text-gray-500"><Flame size={12} /> {w.calories}kcal</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => toggleCustom(w)}
                      disabled={busy === w.id}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                        w.completed ? 'bg-emerald-500 text-white' : 'border-2 border-gray-200 text-gray-300 active:scale-95'
                      }`}
                    >
                      {w.completed ? <Check size={18} strokeWidth={3} /> : busy === w.id ? <span className="w-3 h-3 border-2 border-gray-300 border-t-emerald-500 rounded-full animate-spin" /> : <Check size={18} />}
                    </button>
                    <button
                      onClick={() => onRemoveCustom(w.id)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <CustomWorkoutForm
          onAdd={async (input) => {
            await onAddCustom(input);
            setShowForm(false);
          }}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

function Tag({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 text-[10px] font-medium px-2 py-0.5 rounded-full ${className}`}>
      {children}
    </span>
  );
}
