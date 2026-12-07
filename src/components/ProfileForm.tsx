import { useState } from 'react';
import { Activity, Target } from 'lucide-react';
import type { TargetGoal } from '@/lib/supabase';

type Props = {
  onSave: (input: { age: number; height: number; weight: number; target_goal: string }) => Promise<unknown>;
  initial?: { age: number; height: number; weight: number; target_goal: string } | null;
};

const goals: { value: TargetGoal; label: string; desc: string }[] = [
  { value: 'lose', label: '체중 감량', desc: '체지방을 줄이고 가벼운 몸무게' },
  { value: 'maintain', label: '체중 유지', desc: '현재 체중을 건강하게 유지' },
  { value: 'gain', label: '근육량 증가', desc: '근육을 키우고 체중 증가' },
];

export default function ProfileForm({ onSave, initial }: Props) {
  const [age, setAge] = useState(initial?.age?.toString() ?? '');
  const [height, setHeight] = useState(initial?.height?.toString() ?? '');
  const [weight, setWeight] = useState(initial?.weight?.toString() ?? '');
  const [goal, setGoal] = useState<TargetGoal>((initial?.target_goal as TargetGoal) ?? 'maintain');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const valid = age && height && weight && Number(age) > 0 && Number(height) > 0 && Number(weight) > 0;

  const submit = async () => {
    if (!valid) return;
    setSaving(true);
    setError(null);
    try {
      await onSave({
        age: Number(age),
        height: Number(height),
        weight: Number(weight),
        target_goal: goal,
      });
    } catch (e) {
      setError('저장 중 오류가 발생했어요. 다시 시도해주세요.');
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="px-5 py-6 space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-3">
          <Activity size={32} className="text-emerald-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">프로필 설정</h2>
        <p className="text-sm text-gray-500 mt-1">맞춤형 추천을 위한 정보를 입력하세요</p>
      </div>

      <div className="space-y-4">
        <Field label="나이" unit="세">
          <input
            type="number"
            inputMode="numeric"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="예: 28"
            className="input"
          />
        </Field>
        <Field label="키" unit="cm">
          <input
            type="number"
            inputMode="decimal"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="예: 170"
            className="input"
          />
        </Field>
        <Field label="체중" unit="kg">
          <input
            type="number"
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="예: 65"
            className="input"
          />
        </Field>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <Target size={18} className="text-emerald-600" />
          <h3 className="font-semibold text-gray-900">목표 선택</h3>
        </div>
        <div className="space-y-2.5">
          {goals.map((g) => {
            const selected = goal === g.value;
            return (
              <button
                key={g.value}
                onClick={() => setGoal(g.value)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                  selected
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`font-semibold ${selected ? 'text-emerald-700' : 'text-gray-900'}`}>{g.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{g.desc}</p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selected ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300'
                    }`}
                  >
                    {selected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {error && <p className="text-sm text-red-500 text-center">{error}</p>}

      <button
        onClick={submit}
        disabled={!valid || saving}
        className="w-full py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition-transform"
      >
        {saving ? '저장 중...' : initial ? '프로필 업데이트' : '시작하기'}
      </button>
    </div>
  );
}

function Field({ label, unit, children }: { label: string; unit: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <div className="relative">
        {children}
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">{unit}</span>
      </div>
    </div>
  );
}
