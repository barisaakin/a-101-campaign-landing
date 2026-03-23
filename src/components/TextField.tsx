const BRAND = '#00AECD';

interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  disabled?: boolean;
  disabledReason?: string;
}

export default function TextField({ label, value, onChange, placeholder, disabled, disabledReason }: Props) {
  return (
    <div>
      <label
        className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
        style={{ color: disabled ? '#cbd5e1' : '#64748b' }}
      >
        {label}
      </label>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full rounded-lg py-2.5 px-3.5 text-sm font-medium outline-none transition-all duration-150 bg-white"
        style={
          disabled
            ? { border: '1.5px solid #f1f5f9', color: '#cbd5e1', cursor: 'not-allowed', backgroundColor: '#fafafa' }
            : value
            ? { border: `1.5px solid ${BRAND}`, color: '#1e293b', boxShadow: `0 0 0 3px ${BRAND}15` }
            : { border: '1.5px solid #e2e8f0', color: '#1e293b' }
        }
        onFocus={(e) => {
          if (!disabled) {
            e.currentTarget.style.border = `1.5px solid ${BRAND}`;
            e.currentTarget.style.boxShadow = `0 0 0 3px ${BRAND}15`;
          }
        }}
        onBlur={(e) => {
          if (!disabled && !value) {
            e.currentTarget.style.border = '1.5px solid #e2e8f0';
            e.currentTarget.style.boxShadow = 'none';
          }
        }}
      />

      {disabled && disabledReason && (
        <p className="mt-1 text-xs text-slate-400">{disabledReason}</p>
      )}
    </div>
  );
}
