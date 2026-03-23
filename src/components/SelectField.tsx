import { useState, useRef, useEffect } from 'react';

const BRAND = '#00AECD';

interface Option { value: string; label: string; }

interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder: string;
  disabled?: boolean;
  disabledReason?: string;
}

export default function SelectField({ label, value, onChange, options, placeholder, disabled, disabledReason }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const toggle = () => { if (!disabled) setOpen((o) => !o); };

  const pick = (v: string) => { onChange(v); setOpen(false); };

  return (
    <div ref={ref} className="relative">
      {/* Label */}
      <label
        className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
        style={{ color: disabled ? '#cbd5e1' : '#64748b' }}
      >
        {label}
      </label>

      {/* Trigger */}
      <button
        type="button"
        onClick={toggle}
        className="w-full flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm text-left transition-all duration-150"
        style={
          disabled
            ? { border: '1.5px solid #f1f5f9', backgroundColor: '#fafafa', color: '#cbd5e1', cursor: 'not-allowed' }
            : open
            ? { border: `1.5px solid ${BRAND}`, backgroundColor: '#fff', color: '#1e293b', boxShadow: `0 0 0 3px ${BRAND}15` }
            : value
            ? { border: `1.5px solid ${BRAND}`, backgroundColor: '#fff', color: '#1e293b' }
            : { border: '1.5px solid #e2e8f0', backgroundColor: '#fff', color: '#94a3b8' }
        }
      >
        <span className={`font-medium truncate ${!selected ? 'text-slate-400' : 'text-slate-800'}`}>
          {selected ? selected.label : placeholder}
        </span>

        {/* Chevron */}
        <svg
          width="14" height="14" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round"
          className="shrink-0 ml-2 transition-transform duration-200"
          style={{
            color: disabled ? '#cbd5e1' : value || open ? BRAND : '#94a3b8',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Dropdown list */}
      {open && !disabled && (
        <div
          className="absolute left-0 right-0 top-full mt-1 bg-white rounded-xl border border-gray-100 z-50 overflow-hidden animate-slide-down"
          style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.10)' }}
        >
          <ul className="py-1 max-h-52 overflow-y-auto">
            {options.map((o) => {
              const isSel = o.value === value;
              return (
                <li key={o.value}>
                  <button
                    type="button"
                    onClick={() => pick(o.value)}
                    className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors duration-100"
                    style={
                      isSel
                        ? { backgroundColor: `${BRAND}10`, color: BRAND }
                        : { backgroundColor: 'transparent', color: '#334155' }
                    }
                    onMouseEnter={(e) => { if (!isSel) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                    onMouseLeave={(e) => { if (!isSel) e.currentTarget.style.backgroundColor = 'transparent'; }}
                  >
                    <span className={isSel ? 'font-semibold' : 'font-medium'}>{o.label}</span>
                    {isSel && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                        style={{ color: BRAND, flexShrink: 0 }}
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Disabled hint */}
      {disabled && disabledReason && (
        <p className="mt-1 text-xs text-slate-400">{disabledReason}</p>
      )}
    </div>
  );
}
