import './Logo.css'

export default function Logo({ onDark = false }) {
  return (
    <span className={`logo${onDark ? ' logo--on-dark' : ''}`}>
      <svg
        className="logo__mark"
        viewBox="0 0 100 100"
        role="img"
        aria-label="Rosas y Arte"
      >
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="#ffffff"
          stroke="#d81e2c"
          strokeWidth="3.5"
        />
        <path d="M50 62 Q34 57 27 71 Q42 75 50 63 Z" fill="#35a94a" />
        <path d="M50 62 Q66 57 73 71 Q58 75 50 63 Z" fill="#35a94a" />
        <path
          d="M42 41 Q39 30 45 33 Q47 37 50 31 Q53 37 55 33 Q61 30 58 41 L58 53 Q58 65 50 65 Q42 65 42 53 Z"
          fill="#d81e2c"
        />
        <path
          d="M50 34 Q49 46 50 63"
          stroke="#b7152a"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      <span className="logo__word">
        <span className="logo__name">
          Rosas <em>&amp;</em> Arte
        </span>
        <span className="logo__sub">Florería</span>
      </span>
    </span>
  )
}
