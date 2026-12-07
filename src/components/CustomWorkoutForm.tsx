import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

type Props = {
  onAdd: (input: { name: string; sets: number; reps: number; weight: number; duration: number; calories: number }) => Promise<unknown>;
  onClose: () => void;
};

type Mode = 'weight' | 'time';

export default function CustomWorkoutForm({ onAdd, onClose }: Props) {
  const [mode, setMode] = useState<Mode>('weight');
  const [name, setName] = useState('');
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('10');
  const [weight, setWeight] = useState('20');
  const [duration, setDuration] = useState('20');
  const [calories, setCalories] = useState('100');
  const [error, setError] = useState<string | null>(null);

  const valid = name.trim() && Number(calories) > 0 && (mode === 'weight' ? Number(sets) > 0 && Number(reps) > 0 : Number(duration) > 0);

  const [saving, setSaving] = useState(false);

  const submit = async () => {
    if (!valid) {
      setError('운동 이름과 칼로리를 입력해주세요.');
      return;
    }
    setError(null);
    setSaving(true);
    try {
      await onAdd({
        name: name.trim(),
        sets: mode === 'weight' ? Number(sets) : 0,
        reps: mode === 'weight' ? Number(reps) : 0,
        weight: mode === 'weight' ? Number(weight) : 0,
        duration: mode === 'time' ? Number(duration) : 0,
        calories: Number(calories),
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
        className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-8 max-h-[90vh] overflow-y-auto animate-slideup"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Dumbbell size={18} className="text-emerald-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">나만의 운동 추가</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-lg leading-none">
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">운동 이름</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 벤치프레스" className="input" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ModeBtn label="무게 기준" active={mode === 'weight'} onClick={() => setMode('weight')} />
            <ModeBtn label="시간 기준" active={mode === 'time'} onClick={() => setMode('time')} />
          </div>

          {mode === 'weight' ? (
            <div className="grid grid-cols-3 gap-3">
              <NumField label="세트" value={sets} onChange={setSets} unit="세트" />
              <NumField label="횟수" value={reps} onChange={setReps} unit="회" />
              <NumField label="무게" value={weight} onChange={setWeight} unit="kg" />
            </div>
          ) : (
            <NumField label="운동 시간" value={duration} onChange={setDuration} unit="분" />
          )}

          <NumField label="예상 소모 칼로리" value={calories} onChange={setCalories} unit="kcal" />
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

function ModeBtn({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
        active ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500'
      }`}
    >
      {label}
    </button>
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
          className="w-full px-3 py-2.5 pr-10 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">{unit}</span>
      </div>
    </div>
  );
}
