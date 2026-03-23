import type { Category } from '../types';

const BRAND = '#00AECD';

/* Simple inline SVG icons per category */
const ICONS: Record<string, JSX.Element> = {
  gida: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
    </svg>
  ),
  icecek: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
    </svg>
  ),
  atistirmalik: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M8 11h6M11 8v6"/>
    </svg>
  ),
  temizlik: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  elektronik: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  'ev-yasam': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
    </svg>
  ),
};

interface Props {
  categories: Category[];
  value: string;
  onChange: (v: string) => void;
}

export default function CategoryPicker({ categories, value, onChange }: Props) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {categories.map((cat) => {
        const sel = value === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onChange(cat.id)}
            className="flex flex-col items-center gap-2 py-4 px-2 rounded-xl border-2 transition-all duration-200 group"
            style={
              sel
                ? { borderColor: BRAND, backgroundColor: `${BRAND}0d` }
                : { borderColor: '#e2e8f0', backgroundColor: '#fff' }
            }
            onMouseEnter={(e) => { if (!sel) e.currentTarget.style.borderColor = '#cbd5e1'; }}
            onMouseLeave={(e) => { if (!sel) e.currentTarget.style.borderColor = '#e2e8f0'; }}
          >
            {/* Icon circle */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200"
              style={
                sel
                  ? { backgroundColor: BRAND, color: '#fff' }
                  : { backgroundColor: '#f1f5f9', color: '#94a3b8' }
              }
            >
              {ICONS[cat.id] ?? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-6 h-6">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                </svg>
              )}
            </div>
            {/* Label */}
            <span
              className="text-xs font-semibold text-center leading-tight"
              style={{ color: sel ? BRAND : '#64748b' }}
            >
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
