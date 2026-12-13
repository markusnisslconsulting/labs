const ink = "var(--uix-bg-masthead)";
const sky = "var(--uix-accent-on-dark)";
export function Nightfall() {
  return (
    <svg viewBox="0 0 360 360" aria-hidden="true" className="coaching-evening">
      <rect width="360" height="360" fill={ink} />
      <circle cx="238" cy="93" r="44" fill={sky} />
      <circle cx="219" cy="76" r="40" fill={ink} />
      <path
        d="M0 210 83 133 155 190 190 166 248 200 330 139 360 180V360H0Z"
        fill={sky}
        opacity=".35"
      />
      <path d="M0 261Q144 185 360 236V360H0Z" fill={sky} opacity=".5" />
      {[
        [50, 77],
        [96, 50],
        [150, 112],
        [299, 117],
        [200, 24],
        [318, 53],
        [178, 70],
        [74, 115],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={`translate(${x} ${y})`}
          d="M0-5 1-1 5 0 1 1 0 5-1 1-5 0-1-1Z"
          fill={sky}
        />
      ))}
      <path
        d="M0 214 48 182 96 214V261H134V231L201 183 264 231V270H307V206L360 168V360H0Z"
        fill={ink}
      />
      <g fill={sky}>
        <path
          d="M21 229h16v26H21ZM59 229h16v26H59ZM21 283h16v26H21ZM59 283h16v26H59ZM323 225h16v26h-16Z"
          opacity=".32"
        />
        <path d="M160 235h78v57h-78Z" />
      </g>
      <path
        d="M199 235V292M160 250H238M163 292V281H186V292M173 281V262M219 292V271"
        stroke={ink}
        strokeWidth="4"
      />
      <path
        d="M219 280Q205 279 209 260Q222 266 219 280Q218 259 232 258Q234 278 219 280"
        fill={ink}
      />
    </svg>
  );
}
