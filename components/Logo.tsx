/** Original geometric Nestkey "N" mark with live-text wordmark. */
export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`logo${inverse ? ' inverse' : ''}`}>
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <path d="M7 41V8h10l19 24V8h9v33H35L16 17v24Z" fill={inverse ? '#E6EEE8' : '#122538'} />
        <path d="m17 8 19 24v9L17 17Z" fill="#168C80" />
        <path d="m7 41 4 4h34V12l-4-4v33Z" fill="#168C80" opacity=".28" />
      </svg>
      <span className="logo-type">
        NESTKEY<small>DIGITAL</small>
      </span>
    </span>
  );
}
