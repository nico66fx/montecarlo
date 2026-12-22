import type { ReactNode } from 'react';

type Tone = 'brand' | 'pos' | 'neg' | 'neutral';

const TONES: Record<Tone, string> = {
  brand: 'bg-brand/[0.07] text-brand-600 border-brand/20',
  pos: 'bg-pos/[0.08] text-pos border-pos/20',
  neg: 'bg-neg/[0.07] text-neg border-neg/20',
  neutral: 'bg-ink/5 text-ink2 border-ink/10',
};

export function Badge({
  children,
  tone = 'neutral',
  pulse = false,
}: {
  children: ReactNode;
  tone?: Tone;
  pulse?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TONES[tone]}`}
    >
      {pulse && (
        <span className={`h-1.5 w-1.5 rounded-full bg-current ${pulse ? 'animate-pulse-dot' : ''}`} />
      )}
      {children}
    </span>
  );
}
