const navy = "var(--uix-bg-masthead)";
const sky = "var(--uix-accent-on-dark)";
const paper = "var(--uix-text-on-masthead)";
const muted =
  "color-mix(in srgb, var(--uix-bg-masthead) 72%, var(--uix-text-on-masthead))";
const tint =
  "color-mix(in srgb,var(--uix-accent-on-dark) 40%,var(--uix-text-on-masthead))";
const foam = [
  "M0 40C-4 22-53 3-39-24Q-24-49 0-23Q24-49 39-24C53 3 4 22 0 40Z",
  "M0 52Q-4 0 0-37Q4 0 0 52M0-22Q-27-35 0-51Q27-35 0-22M-3-7Q-34-10-25-37ZM3-7Q34-10 25-37ZM-3 10Q-49 4-37-23ZM3 10Q49 4 37-23ZM-3 27Q-50 24-44-5ZM3 27Q50 24 44-5ZM-3 42Q-36 44-41 18ZM3 42Q36 44 41 18Z",
  "M0 51Q-6 15 0-26Q6 15 0 51M0-10C-44-31-18-57 0-38C18-57 44-31 0-10M-2 8Q-45-1-37-35Q-26-12-2-9M2 8Q45-1 37-35Q26-12 2-9M-2 27Q-48 18-48-14Q-31 8-2 12M2 27Q48 18 48-14Q31 8 2 12M-2 43Q-33 42-39 16Q-24 29-2 31M2 43Q33 42 39 16Q24 29 2 31",
];

export function CoffeeArt({ drink, extra }: { drink: number; extra: boolean }) {
  return (
    <svg viewBox="-180 -130 360 260" aria-hidden="true">
      <g fill="none" stroke={paper} opacity=".6">
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            d="M-210 65Q-115-94 0-28T210-82"
            transform={`translate(0 ${i * 8})`}
          />
        ))}
      </g>
      <g transform={`scale(${0.82 + drink * 0.09}) rotate(32)`}>
        <circle cx="10" cy="5" r="112" fill={navy} opacity=".18" />
        <circle r="112" fill={paper} />
        <circle r="99" fill={tint} />
        <circle cx="8" cy="4" r="81" fill={sky} />
        <path
          d="M68 0H107"
          stroke={paper}
          strokeWidth="26"
          strokeLinecap="round"
        />
        <circle r="79" fill={paper} />
        <circle r="70" fill={extra ? navy : muted} />
        <circle
          r="65"
          stroke={sky}
          strokeWidth="2"
          fill="none"
          strokeDasharray="126 12 4 8 32 16"
        />
        <path d={foam[drink]} fill={paper} />
      </g>
      {[
        "translate(-135 58) rotate(34)",
        "translate(-110 88) rotate(-23)",
        ...(extra ? ["translate(128 -56) rotate(55)"] : []),
      ].map((position) => (
        <g key={position} transform={position}>
          <ellipse rx="10" ry="15" fill={navy} />
          <path
            d="M0-15C-10-2 10 2 0 15"
            stroke={sky}
            strokeWidth="2"
            fill="none"
          />
        </g>
      ))}
    </svg>
  );
}
