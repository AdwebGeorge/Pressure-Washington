// A burst of water from the nozzle of the logo figure. Decoration only: it plays once when its parent opens.
export default function Jet({ className = "" }: { className?: string }) {
  return (
    <svg className={`jet ${className}`} viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 20 Q110 -10 300 26" />
      <path d="M0 20 Q120 -2 300 40" />
      <path d="M0 20 Q110 6 300 54" />
    </svg>
  );
}
