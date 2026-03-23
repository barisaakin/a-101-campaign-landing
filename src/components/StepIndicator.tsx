const BRAND = '#00AECD';

interface Props {
  steps: string[];
  currentStep: number; // 0-based index of active step
}

export default function StepIndicator({ steps, currentStep }: Props) {
  return (
    <ol className="flex items-start gap-0 w-full">
      {steps.map((label, i) => {
        const done   = i < currentStep;
        const active = i === currentStep;
        const last   = i === steps.length - 1;

        return (
          <li key={i} className="flex items-start flex-1 min-w-0">
            <div className="flex flex-col items-center gap-1 shrink-0 w-8">
              {/* Circle */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300"
                style={{
                  borderColor: done || active ? BRAND : '#e2e8f0',
                  backgroundColor: done ? BRAND : active ? '#fff' : '#f8fafc',
                  color: done ? '#fff' : active ? BRAND : '#94a3b8',
                }}
              >
                {done ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="w-3.5 h-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : i + 1}
              </div>
              {/* Label */}
              <span
                className="text-xs font-medium text-center leading-tight"
                style={{ color: done || active ? '#1e293b' : '#94a3b8' }}
              >
                {label}
              </span>
            </div>
            {/* Connector */}
            {!last && (
              <div
                className="flex-1 h-0.5 mt-3.5 mx-1 transition-all duration-500"
                style={{ backgroundColor: done ? BRAND : '#e2e8f0' }}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
