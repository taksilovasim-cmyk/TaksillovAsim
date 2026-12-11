const G = "#43a047", GL = "#66bb6a", GD = "#2e7d32", DK = "#37474f", SK = "#f1b894";

export function LogoMark() {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true">
      <path d="M1 2l5 14 4-9 3 9 4-14" fill="none" stroke={G} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 3c3 0 6 1 8 4-3 0-6-1-8-4z" fill={GL} />
    </svg>
  );
}

export function HeroArt() {
  return (
    <svg viewBox="0 0 400 320" role="img" aria-label="Developer next to a code dashboard">
      <ellipse cx="330" cy="285" rx="38" ry="12" fill="#dfe3ea" />
      <circle cx="140" cy="262" r="20" fill="#dfe3ea" />
      <circle cx="140" cy="262" r="8" fill="#f3f4f9" />
      <path d="M135 140l130-70 0 150-130 70z" fill={GD} />
      <path d="M135 140l130-70 12 7-130 70z" fill={GL} />
      <path d="M147 154l106-57v118l-106 57z" fill="#263238" />
      <g fill={G}>
        <path d="M156 162l30-16v18l-30 16z" /><path d="M156 192l30-16v18l-30 16z" />
        <path d="M156 222l30-16v14l-30 16z" />
      </g>
      <g stroke={GL} strokeWidth="3" strokeLinecap="round">
        <path d="M200 140l46-25" /><path d="M200 156l36-19" /><path d="M200 172l46-25" />
        <path d="M200 188l30-16" /><path d="M200 204l42-22" />
      </g>
      <path d="M185 270l30-15 0-25-12 7 0 15-18 9z" fill={DK} />
      <path d="M165 285l62-32 0 10-62 32z" fill={DK} />
      <rect x="296" y="86" width="22" height="22" rx="4" fill="#fff" stroke={DK} strokeWidth="2" />
      <path d="M302 92l10 10M312 92l-10 10" stroke={DK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="330" cy="130" r="14" fill={SK} />
      <path d="M316 126c2-14 26-14 28 0-8-4-20-4-28 0z" fill={DK} />
      <path d="M312 148l36-4 8 62-44 4z" fill={G} />
      <path d="M312 152l-22 36 24 8" fill="none" stroke={G} strokeWidth="12" strokeLinecap="round" />
      <rect x="276" y="188" width="42" height="26" rx="3" fill={GL} transform="rotate(-12 276 188)" />
      <rect x="318" y="206" width="14" height="70" fill={DK} /><rect x="336" y="206" width="14" height="70" fill="#455a64" />
      <path d="M314 276h22v8h-26zM334 276h22v8h-20z" fill="#263238" />
    </svg>
  );
}

export function StoryArt() {
  return (
    <svg viewBox="0 0 400 260" role="img" aria-label="Two people next to a sign-up form">
      <ellipse cx="200" cy="244" rx="150" ry="8" fill="#eef0f3" />
      <rect x="160" y="22" width="110" height="170" rx="4" fill={GL} />
      <rect x="170" y="32" width="90" height="150" rx="3" fill="#a5d6a7" />
      <circle cx="215" cy="62" r="14" fill="#fff" /><circle cx="215" cy="58" r="5" fill={G} />
      <path d="M205 72a10 8 0 0 1 20 0z" fill={G} />
      <rect x="180" y="92" width="70" height="8" rx="2" fill="#fff" />
      <rect x="180" y="110" width="70" height="8" rx="2" fill="#fff" />
      <circle cx="186" cy="96" r="1.6" fill={G} /><circle cx="192" cy="96" r="1.6" fill={G} /><circle cx="198" cy="96" r="1.6" fill={G} />
      <rect x="180" y="136" width="70" height="14" rx="3" fill={G} />
      <rect x="184" y="192" width="6" height="52" fill="#b0bec5" />
      <rect x="60" y="150" width="46" height="8" rx="3" fill={DK} /><rect x="80" y="158" width="5" height="82" fill="#b0bec5" />
      <circle cx="90" cy="86" r="14" fill={SK} /><path d="M76 84c0-16 28-16 28 2-6-8-20-8-28-2z" fill={DK} />
      <path d="M78 102l24 0 6 44-34 0z" fill={DK} />
      <path d="M80 146l-10 70M104 146l12 58" stroke={G} strokeWidth="13" strokeLinecap="round" />
      <path d="M62 218l-8 20h20z" fill="#263238" /><path d="M118 206l10 28h-20z" fill="#263238" />
      <circle cx="288" cy="70" r="15" fill={SK} /><path d="M274 66c2-16 28-16 28 0-8-6-20-6-28 0z" fill="#263238" />
      <path d="M272 88l32 0 4 64-40 0z" fill={G} />
      <path d="M274 98l-14 36 24-4M302 98l8 30-22 10" fill="none" stroke={G} strokeWidth="11" strokeLinecap="round" />
      <path d="M276 152v84M298 152v84" stroke={G} strokeWidth="14" strokeLinecap="round" />
      <path d="M266 238h20v6h-24zM290 238h20v6h-22z" fill="#263238" />
    </svg>
  );
}

export const logos = [
  <svg key="1" viewBox="0 0 32 32"><g fill="#222"><rect x="3" y="3" width="11" height="11" rx="5.5" /><rect x="18" y="3" width="11" height="11" rx="2" /><rect x="3" y="18" width="11" height="11" rx="2" /><circle cx="23.5" cy="23.5" r="5.5" /></g></svg>,
  <svg key="2" viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="11" ry="9" fill="#2a3b5c" /><rect x="5" y="14" width="22" height="4" fill="#fff" /></svg>,
  <svg key="3" viewBox="0 0 48 32"><path d="M4 6h26v20H4z" fill="none" stroke="#111" strokeWidth="4" /><path d="M34 6h10l-4 20H30z" fill="#111" /></svg>,
  <svg key="4" viewBox="0 0 48 32"><text x="24" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#222">LOGO</text><text x="24" y="27" textAnchor="middle" fontSize="9" fontWeight="700" fill="#e53935">ipsum</text></svg>,
  <svg key="5" viewBox="0 0 32 32"><g fill="none" stroke="#333" strokeWidth="1.5"><circle cx="16" cy="16" r="12" /><circle cx="16" cy="16" r="8" /><circle cx="16" cy="16" r="4" /></g></svg>,
  <svg key="6" viewBox="0 0 48 32"><path d="M10 16c0-8 12-8 14 0s14 8 14 0-14-8-14 0-14 8-14 0z" fill="none" stroke="#2a3b5c" strokeWidth="4" /></svg>,
  <svg key="7" viewBox="0 0 48 32"><path d="M4 6h26v20H4z" fill="none" stroke="#111" strokeWidth="4" /><path d="M34 6h10l-4 20H30z" fill="#111" /></svg>,
];

export const icons = {
  members: (
    <svg viewBox="0 0 32 32" fill="none" stroke="#2e7d32" strokeWidth="1.8"><circle cx="16" cy="11" r="3.5" /><circle cx="8" cy="13" r="2.5" /><circle cx="24" cy="13" r="2.5" /><path d="M9 24c0-4 3-6 7-6s7 2 7 6zM3 23c0-3 2-4.5 5-4.5M29 23c0-3-2-4.5-5-4.5" /></svg>
  ),
  national: (
    <svg viewBox="0 0 32 32" fill="none" stroke="#2e7d32" strokeWidth="1.8"><path d="M6 26V12h8v14M14 26V6h9v20M4 26h24M9 16h2M9 20h2M17 11h3M17 15h3M17 19h3" /></svg>
  ),
  clubs: (
    <svg viewBox="0 0 32 32" fill="none" stroke="#2e7d32" strokeWidth="1.8"><circle cx="16" cy="9" r="3" /><circle cx="8" cy="22" r="3" /><circle cx="24" cy="22" r="3" /><path d="M14 12l-5 7M18 12l5 7M11 22h10" /></svg>
  ),
};
