import { Home, Dumbbell, BarChart3, User, Scale } from 'lucide-react';

export type Tab = 'home' | 'workout' | 'nutrition' | 'inbody' | 'profile';

type Props = {
  active: Tab;
  onChange: (tab: Tab) => void;
};

const items: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'workout', label: '운동', icon: Dumbbell },
  { id: 'nutrition', label: '영양', icon: BarChart3 },
  { id: 'inbody', label: '인바디', icon: Scale },
  { id: 'profile', label: '프로필', icon: User },
];

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-gray-100 px-2 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-md mx-auto grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`flex flex-col items-center gap-1 py-2.5 transition-colors ${
                isActive ? 'text-emerald-600' : 'text-gray-400'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[11px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
