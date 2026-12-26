/**
 * Geometric background shapes. Decorative only, coloured with currentColor.
 * Each has its own slow motion (see globals.css), off under reduced motion.
 */
type Props = { className?: string };

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Rings that ripple outward. */
export function Arcs({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="11" aria-hidden="true" className={`overflow-visible ${className}`}>
      {[30, 52, 74].map((r, i) => (
        <circle key={r} cx="80" cy="80" r={r} className="ring-pulse" style={step(i)} />
      ))}
    </svg>
  );
}

/** Two hanging arches that stretch in turn. */
export function Arches({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 160 120" fill="currentColor" aria-hidden="true" className={`overflow-visible ${className}`}>
      <path d="M0 0h76v120H50a50 50 0 0 1-50-50z" className="arch-stretch" style={step(0)} />
      <path d="M84 120V0h76v70a50 50 0 0 1-50 50z" className="arch-stretch" style={step(1)} />
    </svg>
  );
}

/** Checkerboard whose squares shrink and grow in a diagonal wave. */
export function Checker({ className = "" }: Props) {
  const cells = [0, 2, 5, 7, 8, 10, 13];
  return (
    <svg viewBox="0 0 160 160" fill="currentColor" aria-hidden="true" className={className}>
      {cells.map((c) => {
        const col = c % 4;
        const row = Math.floor(c / 4);
        return <rect key={c} x={col * 40} y={row * 40} width="40" height="40" className="check-shrink" style={step(col + row)} />;
      })}
    </svg>
  );
}

/** Petals that turn a quarter at a time, each in its own spot. */
export function Petals({ className = "" }: Props) {
  const spots = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <svg viewBox="0 0 180 180" fill="currentColor" aria-hidden="true" className={`overflow-visible ${className}`}>
      {spots.map((s) => {
        const col = s % 3;
        const row = Math.floor(s / 3);
        const flip = s % 2 === 1 ? " translate(60 0) scale(-1 1)" : "";
        return (
          <g key={s} transform={`translate(${col * 60} ${row * 60})${flip}`}>
            <path className="petal-turn" style={step(col + row)} d="M4 4a52 52 0 0 1 52 52A52 52 0 0 1 4 4z" />
          </g>
        );
      })}
    </svg>
  );
}

/** Eight rounded petals around a dot. The flower turns slowly while a dip travels round its petals. */
export function Bloom({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 160 160" fill="currentColor" aria-hidden="true" className={`overflow-visible ${className}`}>
      <g className="bloom-spin">
        <circle cx="80" cy="80" r="15" />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 45} 80 80)`}>
            <rect x="67.5" y="4" width="25" height="52" rx="12.5" className="bloom-petal" style={step(i)} />
          </g>
        ))}
      </g>
    </svg>
  );
}
