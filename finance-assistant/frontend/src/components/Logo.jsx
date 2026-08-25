/**
 * FinAI logo: a coin with an ascending bar-chart (finance) plus a small
 * diamond "spark" accent (AI), in the same neo-brutalist language as the
 * rest of the app — flat fills, thick black strokes, no gradients.
 */
export default function Logo({ size = 40, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="FinAI logo"
    >
      <rect x="1" y="1" width="38" height="38" rx="10" fill="#000000" />

      {/* Coin */}
      <circle cx="16" cy="23" r="11" fill="#5cdbfb" stroke="#000000" strokeWidth="2" />
      {/* Ascending bars inside the coin, representing financial growth */}
      <rect x="11" y="23" width="3" height="6" fill="#000000" />
      <rect x="15.5" y="19" width="3" height="10" fill="#000000" />
      <rect x="20" y="16" width="3" height="13" fill="#000000" />

      {/* AI spark accent */}
      <path
        d="M29 3 L32.5 10 L29 17 L25.5 10 Z"
        fill="#DD40CD"
        stroke="#000000"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
