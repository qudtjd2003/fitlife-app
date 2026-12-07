import { Activity } from 'lucide-react';

export default function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="px-5 pt-6 pb-4 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-b-3xl">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
          <Activity size={20} strokeWidth={2.5} />
        </div>
        <span className="text-sm font-medium opacity-90">FitLife</span>
      </div>
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="text-sm opacity-80 mt-0.5">{subtitle}</p>}
    </div>
  );
}
