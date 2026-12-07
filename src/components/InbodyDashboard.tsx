import { useMemo, useState } from 'react';
import { Plus, Trash2, Scale, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { InbodyLog, InbodyInput } from '@/hooks/useInbodyLogs';

type Props = {
  logs: InbodyLog[];
  onAdd: (input: InbodyInput) => Promise<unknown>;
  onRemove: (id: string) => Promise<unknown>;
};

export default function InbodyDashboard({ logs, onAdd, onRemove }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);

  const sorted = useMemo(() => [...logs].sort((a, b) => a.measured_date.localeCompare(b.measured_date)), [logs]);
  const latest = sorted[sorted.length - 1] ?? null;
  const prev = sorted[sorted.length - 2] ?? null;

  const diff = useMemo(() => {
    if (!latest || !prev) return null;
    return {
      weight: Number(latest.weight_kg) - Number(prev.weight_kg),
      muscle: Number(latest.muscle_kg) - Number(prev.muscle_kg),
      fat: Number(latest.body_fat_pct) - Number(prev.body_fat_pct),
      days: Math.round((new Date(latest.measured_date).getTime() - new Date(prev.measured_date).getTime()) / 86400000),
    };
  }, [latest, prev]);

  const submit = async (input: InbodyInput) => {
    setBusy(true);
    try {
      await onAdd(input);
      setShowForm(false);
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(false);
    }
  };

  const removeLog = async (id: string) => {
    try {
      await onRemove(id);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="pb-4">
      {/* 최근 측정 요약 */}
      {latest && (
        <div className="px-5 mt-5">
          <div className="grid grid-cols-3 gap-3">
            <StatBox label="체중" value={`${Number(latest.weight_kg).toFixed(1)}`} unit="kg" tint="bg-emerald-50 text-emerald-600" />
            <StatBox label="골격근" value={`${Number(latest.muscle_kg).toFixed(1)}`} unit="kg" tint="bg-amber-50 text-amber-600" />
            <StatBox label="체지방률" value={`${Number(latest.body_fat_pct).toFixed(1)}`} unit="%" tint="bg-rose-50 text-rose-600" />
          </div>
        </div>
      )}

      {/* 변화 비교 카드 */}
      {diff ? (
        <div className="px-5 mt-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={18} className="text-emerald-600" />
            <h2 className="font-bold text-gray-900">최근 변화</h2>
            <span className="text-xs text-gray-400 ml-auto">{diff.days}일 간격</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <DiffCard label="체중" value={diff.weight} unit="kg" good={diff.weight < 0} />
            <DiffCard label="골격근" value={diff.muscle} unit="kg" good={diff.muscle > 0} />
            <DiffCard label="체지방률" value={diff.fat} unit="%" good={diff.fat < 0} />
          </div>
        </div>
      ) : (
        <div className="px-5 mt-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={18} className="text-emerald-600" />
            <h2 className="font-bold text-gray-900">최근 변화</h2>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-gray-100 text-center">
            <p className="text-sm text-gray-400">기록이 2개 이상이면 변화 추이가 표시됩니다</p>
          </div>
        </div>
      )}

      {/* 라인 차트 */}
      {sorted.length >= 2 ? (
        <div className="px-5 mt-6">
          <h2 className="font-bold text-gray-900 mb-3">추이 그래프</h2>
          <TrendChart logs={sorted} />
        </div>
      ) : null}

      {/* 기록 추가 버튼 */}
      <div className="px-5 mt-6">
        <button
          onClick={() => setShowForm(true)}
          className="w-full py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
        >
          <Plus size={18} strokeWidth={2.5} /> 인바디 기록 추가
        </button>
      </div>

      {/* 기록 리스트 */}
      <div className="px-5 mt-6">
        <h2 className="font-bold text-gray-900 mb-3">기록 목록 {logs.length > 0 && <span className="text-xs font-medium text-gray-400 ml-1">({logs.length}개)</span>}</h2>
        {logs.length === 0 ? (
          <div className="p-8 rounded-2xl border-2 border-dashed border-gray-200 text-center">
            <Scale size={28} className="mx-auto mb-2 text-gray-300" />
            <p className="text-sm font-medium text-gray-400">아직 기록이 없어요</p>
            <p className="text-xs mt-0.5 text-gray-400">측정일자와 수치를 입력해주세요</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {[...logs].sort((a, b) => b.measured_date.localeCompare(a.measured_date)).map((log) => (
              <div key={log.id} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  <Scale size={20} className="text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">{formatDate(log.measured_date)}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                    <span className="text-xs text-gray-500">체중 {Number(log.weight_kg).toFixed(1)}kg</span>
                    <span className="text-xs text-gray-500">근육 {Number(log.muscle_kg).toFixed(1)}kg</span>
                    <span className="text-xs text-gray-500">지방 {Number(log.body_fat_pct).toFixed(1)}%</span>
                  </div>
                  {log.note && <p className="text-xs text-gray-400 mt-0.5 truncate">{log.note}</p>}
                </div>
                <button
                  onClick={() => removeLog(log.id)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors shrink-0"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && <InbodyForm onAdd={submit} onClose={() => setShowForm(false)} saving={busy} />}
    </div>
  );
}

// ── 입력 폼 ──────────────────────────────────────────────

function InbodyForm({ onAdd, onClose, saving }: { onAdd: (input: InbodyInput) => Promise<unknown>; onClose: () => void; saving: boolean }) {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState('');
  const [muscle, setMuscle] = useState('');
  const [fat, setFat] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const valid = date && weight && muscle && fat && Number(weight) > 0 && Number(muscle) >= 0 && Number(fat) >= 0;

  const submit = async () => {
    if (!valid) return;
    setError(null);
    try {
      await onAdd({
        measured_date: date,
        weight_kg: Number(weight),
        muscle_kg: Number(muscle),
        body_fat_pct: Number(fat),
        note: note.trim(),
      });
    } catch (e) {
      setError('저장 중 오류가 발생했어요.');
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end" onClick={onClose}>
      <div
        className="w-full max-w-md mx-auto bg-white rounded-t-3xl p-6 max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-gray-900">인바디 기록 추가</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <FormField label="측정일자">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input" />
          </FormField>
          <FormField label="체중" unit="kg">
            <input type="number" inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="예: 65.5" className="input" />
          </FormField>
          <FormField label="골격근량" unit="kg">
            <input type="number" inputMode="decimal" value={muscle} onChange={(e) => setMuscle(e.target.value)} placeholder="예: 32.0" className="input" />
          </FormField>
          <FormField label="체지방률" unit="%">
            <input type="number" inputMode="decimal" value={fat} onChange={(e) => setFat(e.target.value)} placeholder="예: 18.5" className="input" />
          </FormField>
          <FormField label="메모 (선택)">
            <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="예: 헬스장 인바디 측정" className="input" />
          </FormField>
        </div>

        {error && <p className="text-sm text-red-500 text-center mt-4">{error}</p>}

        <button
          onClick={submit}
          disabled={!valid || saving}
          className="w-full mt-5 py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold disabled:opacity-40 active:scale-[0.98] transition-transform"
        >
          {saving ? '저장 중...' : '저장하기'}
        </button>
      </div>
    </div>
  );
}

// ── 통계 박스 ─────────────────────────────────────────

function StatBox({ label, value, unit, tint }: { label: string; value: string; unit: string; tint: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-3 text-center">
      <div className={`w-9 h-9 rounded-xl ${tint} flex items-center justify-center mx-auto mb-1.5`}>
        <Scale size={16} />
      </div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="font-bold text-gray-900 text-sm">{value}<span className="text-xs font-normal text-gray-400"> {unit}</span></p>
    </div>
  );
}

// ── 변화 비교 카드 ───────────────────────────────────────

function DiffCard({ label, value, unit, good }: { label: string; value: number; unit: string; good: boolean }) {
  const isZero = Math.abs(value) < 0.05;
  const positive = value > 0;
  const Icon = isZero ? Minus : positive ? TrendingUp : TrendingDown;
  const color = isZero ? 'text-gray-400 bg-gray-50' : good ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-3.5 text-center">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${color}`}>
        <Icon size={12} />
        <span className="font-bold text-sm">{isZero ? '±0.0' : `${positive ? '+' : ''}${value.toFixed(1)}`}{unit}</span>
      </div>
    </div>
  );
}

// ── 라인 차트 (SVG) ─────────────────────────────────────

function TrendChart({ logs }: { logs: InbodyLog[] }) {
  const W = 320;
  const H = 160;
  const padL = 36;
  const padR = 12;
  const padT = 12;
  const padB = 24;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const series = [
    { key: 'weight_kg' as const, label: '체중', color: '#10b981' },
    { key: 'muscle_kg' as const, label: '골격근', color: '#f59e0b' },
    { key: 'body_fat_pct' as const, label: '체지방률', color: '#ef4444' },
  ];

  const allValues = logs.flatMap((l) => [Number(l.weight_kg), Number(l.muscle_kg), Number(l.body_fat_pct)]);
  const minV = Math.min(...allValues);
  const maxV = Math.max(...allValues);
  const range = maxV - minV || 1;

  const xFor = (i: number) => padL + (logs.length === 1 ? innerW / 2 : (i / (logs.length - 1)) * innerW);
  const yFor = (v: number) => padT + innerH - ((v - minV) / range) * innerH;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {/* 그리드 */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line key={t} x1={padL} x2={W - padR} y1={padT + t * innerH} y2={padT + t * innerH} stroke="#f3f4f6" strokeWidth={1} />
        ))}
        {series.map((s) => {
          const points = logs.map((l, i) => `${xFor(i)},${yFor(Number(l[s.key]))}`).join(' ');
          return (
            <g key={s.key}>
              <polyline points={points} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
              {logs.map((l, i) => (
                <circle key={i} cx={xFor(i)} cy={yFor(Number(l[s.key]))} r={3} fill={s.color} />
              ))}
            </g>
          );
        })}
        {/* x축 날짜 */}
        {logs.map((l, i) => (
          <text key={i} x={xFor(i)} y={H - 6} textAnchor="middle" fontSize={8} fill="#9ca3af">
            {l.measured_date.slice(5)}
          </text>
        ))}
      </svg>
      <div className="flex justify-center gap-4 mt-2">
        {series.map((s) => (
          <span key={s.key} className="flex items-center gap-1 text-[11px] text-gray-500">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 유틸 ─────────────────────────────────────────────────

function formatDate(d: string) {
  const date = new Date(d + 'T00:00:00');
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

function FormField({ label, unit, children }: { label: string; unit?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <div className="relative">
        {children}
        {unit && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">{unit}</span>}
      </div>
    </div>
  );
}
