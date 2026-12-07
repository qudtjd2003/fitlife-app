import { useMemo } from 'react';
import { Flame, Dumbbell, Utensils, TrendingUp } from 'lucide-react';
import type { Profile } from '@/lib/supabase';
import { calcTargets, GOAL_LABELS, GOAL_TO_WORKOUT_CAT, GOAL_TO_MEAL_CAT } from '@/lib/recommendations';
import type { TargetGoal } from '@/lib/supabase';
import { useRecommendations } from '@/hooks/useRecommendations';
import type { Tab } from './BottomNav';
import CreatorTips from './CreatorTips';
import ShopLinks from './ShopLinks';

type Props = {
  profile: Profile;
  log: {
    calories_consumed: number;
    calories_burned: number;
    carbs_g: number;
    protein_g: number;
    fat_g: number;
  } | null;
  onNavigate: (tab: Tab) => void;
};

export default function HomeDashboard({ profile, log, onNavigate }: Props) {
  const { workouts: allWorkouts, meals: allMeals } = useRecommendations();
  const targets = useMemo(() => calcTargets(profile), [profile]);
  const goal = (profile.target_goal as TargetGoal) || 'maintain';
  const goalWorkouts = useMemo(() => allWorkouts.filter((w) => w.category === GOAL_TO_WORKOUT_CAT[goal]).slice(0, 6), [allWorkouts, goal]);
  const goalMeals = useMemo(() => allMeals.filter((m) => m.category === GOAL_TO_MEAL_CAT[goal]).slice(0, 6), [allMeals, goal]);
  const consumed = log?.calories_consumed ?? 0;
  const burned = log?.calories_burned ?? 0;
  const remaining = Math.max(0, targets.calories - consumed + burned);
  const pct = Math.min(100, Math.round((consumed / targets.calories) * 100));

  const bmi = useMemo(() => {
    const h = profile.height / 100;
    return (profile.weight / (h * h)).toFixed(1);
  }, [profile]);

  return (
    <div className="pb-4">
      <div className="px-5 pt-6 pb-4 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-b-3xl">
        <p className="text-sm opacity-90">{GOAL_LABELS[profile.target_goal as keyof typeof GOAL_LABELS]} 목표</p>
        <h1 className="text-2xl font-bold mt-0.5">오늘도 화이팅!</h1>

        <div className="mt-4 bg-white/15 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-end justify-between mb-2">
            <div>
              <p className="text-xs opacity-80">오늘 섭취 칼로리</p>
              <p className="text-3xl font-bold">{consumed.toLocaleString()}<span className="text-base font-normal opacity-80"> / {targets.calories}</span></p>
            </div>
            <div className="text-right">
              <p className="text-xs opacity-80">남은 칼로리</p>
              <p className="text-lg font-semibold">{remaining.toLocaleString()} kcal</p>
            </div>
          </div>
          <div className="h-2 bg-white/25 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="px-5 mt-5 grid grid-cols-3 gap-3">
        <StatCard icon={TrendingUp} label="BMI" value={bmi} tint="bg-sky-50 text-sky-600" />
        <StatCard icon={Flame} label="소모" value={`${burned}`} unit="kcal" tint="bg-orange-50 text-orange-600" />
        <StatCard icon={Dumbbell} label="체중" value={`${profile.weight}`} unit="kg" tint="bg-emerald-50 text-emerald-600" />
      </div>

      <Section title="오늘의 추천 운동" action={{ label: '전체 보기', onClick: () => onNavigate('workout') }}>
        <div className="-mx-5 px-5 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] snap-x snap-mandatory">
          <div className="flex gap-3" style={{ width: 'max-content' }}>
            {goalWorkouts.map((w) => (
              <div key={w.id} className="snap-start shrink-0 w-44 box-border p-3.5 bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center text-xl mb-2">{w.icon}</div>
                <p className="font-semibold text-gray-900 text-sm leading-tight">{w.name}</p>
                <p className="text-xs text-gray-500 mt-1">{w.duration}분 · {w.calories}kcal · {w.difficulty}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CreatorTips />

      <Section title="오늘의 식단" action={{ label: '전체 보기', onClick: () => onNavigate('nutrition') }}>
        <div className="-mx-5 px-5 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] snap-x snap-mandatory">
          <div className="flex gap-3" style={{ width: 'max-content' }}>
            {goalMeals.map((m) => (
              <div key={m.id} className="snap-start shrink-0 w-44 box-border p-3.5 bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-2">
                  <Utensils size={20} className="text-emerald-600" />
                </div>
                <p className="font-semibold text-gray-900 text-sm leading-tight">{m.name}</p>
                <p className="text-xs text-gray-500 mt-1">{m.mealType} · {m.calories}kcal</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <ShopLinks />
    </div>
  );
}

function StatCard({ icon: Icon, label, value, unit, tint }: { icon: typeof Flame; label: string; value: string; unit?: string; tint: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-3 text-center">
      <div className={`w-9 h-9 rounded-xl ${tint} flex items-center justify-center mx-auto mb-1.5`}>
        <Icon size={18} />
      </div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="font-bold text-gray-900 text-sm">{value}{unit && <span className="text-xs font-normal text-gray-400"> {unit}</span>}</p>
    </div>
  );
}

function Section({ title, action, children }: { title: string; action?: { label: string; onClick: () => void }; children: React.ReactNode }) {
  return (
    <div className="px-5 mt-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-gray-900">{title}</h2>
        {action && (
          <button onClick={action.onClick} className="text-xs font-medium text-emerald-600">
            {action.label} →
          </button>
        )}
      </div>
      {children}
    </div>
  );
}
