import type { Difficulty as D } from '@/game/types';

const ORDER: D[] = ['Very Easy', 'Easy', 'Medium', 'Hard', 'Very Hard', 'Extreme'];

export function Difficulty({ value, compact = false }: { value: D; compact?: boolean }) {
  const n = ORDER.indexOf(value) + 1;
  return (
    <span className={`diff d${n}`} title={value}>
      <span className="pips" aria-hidden="true">{ORDER.map((_, i) => <i key={i} className={i < n ? 'on' : ''} />)}</span>
      <span className={compact ? 'sr-only' : 'diff-label'}>{value}</span>
    </span>
  );
}
