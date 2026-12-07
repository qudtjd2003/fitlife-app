import { Search, X } from 'lucide-react';
import { useState } from 'react';

type Props = {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
};

export default function SearchBar({ value, onChange, placeholder }: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <div className={`relative flex items-center transition-all ${focused ? 'scale-[1.01]' : ''}`}>
      <Search size={16} className="absolute left-3.5 text-gray-400 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder ?? '검색어를 입력하세요'}
        className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 placeholder:text-gray-400"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 w-5 h-5 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center"
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}

export function FilterChips<T>({
  filters,
  active,
  onToggle,
}: {
  filters: { label: string; test: (item: T) => boolean }[];
  active: string[];
  onToggle: (label: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
      {filters.map((f) => {
        const isActive = active.includes(f.label);
        return (
          <button
            key={f.label}
            onClick={() => onToggle(f.label)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              isActive ? 'bg-emerald-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
            }`}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
