// A stamped seal for the 7-day redo guarantee, with the 7 at its centre.
export default function GuaranteeSeal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 320" className={className} role="img" aria-label="Pressure Washington 7-day redo guarantee seal">
      <defs>
        <path id="seal-top" d="M 40 160 A 120 120 0 0 1 280 160" />
        <path id="seal-bottom" d="M 26 160 A 134 134 0 0 0 294 160" />
      </defs>
      <circle cx="160" cy="160" r="156" fill="#0b1220" stroke="#f4f5f7" strokeWidth="5" />
      <circle cx="160" cy="160" r="147" fill="none" stroke="#f4f5f7" strokeWidth="1.5" />
      <circle cx="160" cy="160" r="106" fill="#1b2a49" />
      <text fill="#f4f5f7" fontFamily="var(--font-display)" fontWeight="700" fontSize="23" letterSpacing="2.5" textAnchor="middle">
        <textPath href="#seal-top" startOffset="50%">
          7-DAY REDO GUARANTEE
        </textPath>
      </text>
      <text fill="#f4f5f7" fontFamily="var(--font-sans)" fontWeight="600" fontSize="14" letterSpacing="4.5" textAnchor="middle">
        <textPath href="#seal-bottom" startOffset="50%">
          THE WRIGHT WAY TO WASH
        </textPath>
      </text>
      {[22, 298].map((x) => (
        <path key={x} transform={`translate(${x - 8} 152) scale(0.8)`} fill="#f4f5f7" d="M10 0l2.3 7.1h7.5l-6 4.4 2.3 7.1-6.1-4.4-6.1 4.4 2.3-7.1-6-4.4h7.5z" />
      ))}
      <text x="160" y="213" fill="#f4f5f7" fontFamily="var(--font-display)" fontWeight="700" fontSize="150" textAnchor="middle">
        7
      </text>
    </svg>
  );
}
