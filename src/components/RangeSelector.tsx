const BRAND = '#00AECD';

interface RangeOption {
  value: string;
  label: string;
  description?: string;
  badge?: string;
}

interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: RangeOption[];
  disabled?: boolean;
  disabledReason?: string;
  cols?: number;
}

export default function RangeSelector({ label, value, onChange, options, disabled, disabledReason, cols = 3 }: Props) {
  return (
    <div>
      <label
        className="block text-xs font-semibold uppercase tracking-wide mb-2"
        style={{ color: disabled ? '#cbd5e1' : '#64748b' }}
      >
        {label}
      </label>

      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {options.map((opt) => {
          const sel = !disabled && value === opt.value;
          const sub = opt.description ?? opt.badge ?? '';

          return (
            <button
              key={opt.value}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && onChange(opt.value)}
              className="flex flex-col items-center justify-center gap-0.5 py-2.5 px-2 rounded-lg text-center transition-all duration-150 select-none"
              style={
                disabled
                  ? { border: '1.5px solid #f1f5f9', backgroundColor: '#fafafa', cursor: 'not-allowed' }
                  : sel
                  ? { border: `1.5px solid ${BRAND}`, backgroundColor: `${BRAND}0e`, cursor: 'pointer' }
                  : { border: '1.5px solid #e2e8f0', backgroundColor: '#fff', cursor: 'pointer' }
              }
            >
              <span
                className="text-sm font-bold"
                style={{ color: disabled ? '#cbd5e1' : sel ? BRAND : '#334155' }}
              >
                {opt.label}
              </span>
              {sub && (
                <span
                  className="text-xs"
                  style={{ color: disabled ? '#e2e8f0' : sel ? `${BRAND}cc` : '#94a3b8' }}
                >
                  {sub}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {disabled && disabledReason && (
        <p className="mt-1 text-xs text-slate-400">{disabledReason}</p>
      )}
    </div>
  );
}
