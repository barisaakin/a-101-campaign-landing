const BRAND = '#00AECD';

interface Option { value: string; label: string; }

interface Props {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}

export default function ChipPicker({ options, value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const sel = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150"
            style={
              sel
                ? { borderColor: BRAND, backgroundColor: BRAND, color: '#fff' }
                : { borderColor: '#e2e8f0', backgroundColor: '#fff', color: '#64748b' }
            }
            onMouseEnter={(e) => { if (!sel) { e.currentTarget.style.borderColor = BRAND; e.currentTarget.style.color = BRAND; } }}
            onMouseLeave={(e) => { if (!sel) { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#64748b'; } }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
