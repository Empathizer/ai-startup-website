// Hero artwork: many thin elliptical rings, blue fading to orange, that slowly turn.
// Pure SVG (no image file), decorative only.
export default function HeroLines() {
  const rings = Array.from({ length: 46 }, (_, i) => i);
  return (
    <svg viewBox="0 0 800 800" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="hero-lines" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="0.55" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <g className="hero-lines-spin" style={{ transformOrigin: "400px 400px" }}>
        {rings.map((i) => (
          <ellipse
            key={i}
            cx={400}
            cy={400}
            rx={150 + i * 5.5}
            ry={90 + i * 7}
            fill="none"
            stroke="url(#hero-lines)"
            strokeWidth={1.2}
            opacity={0.3 + (i % 5) * 0.1}
            transform={`rotate(${i * 4} 400 400)`}
          />
        ))}
      </g>
    </svg>
  );
}
