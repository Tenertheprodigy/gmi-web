export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand ${light ? "brand-light" : ""}`}>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 40V20M24 27C11 28 8 18 9 8c10 0 16 5 15 15M24 21C24 11 31 6 40 6c1 11-5 19-16 20"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M8 34l16 8 16-8M8 40l16 8 16-8M14 14l10 12M33 13l-9 13"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      <span>
        <span className="brand-name">
          GMI <span>AGRO</span>
        </span>
        <span className="brand-subtitle">SOLUTIONS LTD</span>
      </span>
    </span>
  );
}
