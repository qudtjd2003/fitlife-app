import { useState } from 'react';
import BottomNav, { type Tab } from '@/components/BottomNav';
import Header from '@/components/Header';
import ProfileForm from '@/components/ProfileForm';
import HomeDashboard from '@/components/HomeDashboard';
import WorkoutDashboard from '@/components/WorkoutDashboard';
import NutritionDashboard from '@/components/NutritionDashboard';
import { useProfile } from '@/hooks/useProfile';
import { useDailyLog } from '@/hooks/useDailyLog';
import { useCustomWorkouts } from '@/hooks/useCustomWorkouts';
import { useCustomMeals } from '@/hooks/useCustomMeals';
import { useInbodyLogs } from '@/hooks/useInbodyLogs';
import InbodyDashboard from '@/components/InbodyDashboard';

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const { profile, loading, save } = useProfile();
  const { log, addMeal, addWorkout, reset } = useDailyLog();
  const { workouts: customWorkouts, add: addCustomWorkout, toggleComplete: toggleCustomWorkout, remove: removeCustomWorkout } = useCustomWorkouts();
  const { meals: customMeals, add: addCustomMeal, remove: removeCustomMeal } = useCustomMeals();
  const { logs: inbodyLogs, add: addInbodyLog, remove: removeInbodyLog } = useInbodyLogs();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
        <ProfileForm onSave={save} initial={null} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-20">
      {tab === 'profile' ? (
        <div>
          <Header title="프로필 관리" subtitle="정보를 업데이트하면 추천이 바뀝니다" />
          <ProfileForm
            onSave={save}
            initial={{ age: profile.age, height: profile.height, weight: profile.weight, target_goal: profile.target_goal }}
          />
        </div>
      ) : tab === 'home' ? (
        <HomeDashboard profile={profile} log={log} onNavigate={setTab} />
      ) : tab === 'workout' ? (
        <WorkoutDashboard
          profile={profile}
          burned={log?.calories_burned ?? 0}
          onAddWorkout={addWorkout}
          customWorkouts={customWorkouts}
          onAddCustom={addCustomWorkout}
          onToggleCustom={toggleCustomWorkout}
          onRemoveCustom={removeCustomWorkout}
        />
      ) : tab === 'nutrition' ? (
        <NutritionDashboard
          profile={profile}
          log={log}
          onAddMeal={addMeal}
          onReset={reset}
          customMeals={customMeals}
          onAddCustom={addCustomMeal}
          onRemoveCustom={removeCustomMeal}
        />
      ) : tab === 'inbody' ? (
        <div>
          <Header title="인바디 관리" subtitle="체성분 변화를 추적하세요" />
          <InbodyDashboard logs={inbodyLogs} onAdd={addInbodyLog} onRemove={removeInbodyLog} />
        </div>
      ) : null}

      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
