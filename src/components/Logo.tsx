/**
 * Programmers Fleet logo, redrawn as SVG from the original artwork (public/brand/logo-original.png).
 * The blue and orange stay fixed; the dark navy parts use `currentColor`, so the logo turns white
 * wherever its text colour is white (the see-through header over a dark banner, the footer).
 * Lettering is Lato, the site font, as in the original.
 */
export default function Logo({ className = "h-10 w-auto", title = "Programmers Fleet" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 2020 570" className={className} role="img" aria-label={title}>
      {/* mark: blue bracket and orange hook, which together read as the "P" */}
      <path d="M0 0H134V52H57V389H0Z" fill="#3366db" />
      <path d="M99 185H116C158 185 194 158 194 118H248C248 194 199 235 127 235H99Z" fill="#ef7730" />
      <text
        x="297"
        y="289"
        fontSize="338"
        fontWeight="700"
        fill="currentColor"
        textLength="1717"
        lengthAdjust="spacingAndGlyphs"
        style={{ fontFamily: "var(--font-lato), Lato, sans-serif" }}
      >
        rogrammers
      </text>
      <text
        x="1204"
        y="535"
        fontSize="250"
        fontWeight="400"
        textLength="806"
        lengthAdjust="spacing"
        style={{ fontFamily: "var(--font-lato), Lato, sans-serif" }}
      >
        <tspan fill="#3366db">{"{"}</tspan>
        <tspan fill="currentColor">FL</tspan>
        <tspan fill="#3366db">E</tspan>
        <tspan fill="#f97316">E</tspan>
        <tspan fill="currentColor">T</tspan>
        <tspan fill="#3366db">{"}"}</tspan>
      </text>
    </svg>
  );
}
