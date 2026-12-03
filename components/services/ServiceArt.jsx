/**
 * Hero illustrations for the service pages: light inline SVG (no image download, sharp on every screen).
 * Each has a short text label for screen readers and image search.
 */

const Frame = ({ children, label }) => (
  <svg viewBox="0 0 480 360" role="img" aria-label={label} className="w-full h-auto drop-shadow-2xl">
    {children}
  </svg>
);

function Web() {
  return (
    <Frame label="Illustration of a responsive website on a laptop and a phone">
      <rect x="20" y="30" width="360" height="240" rx="16" fill="#fff" />
      <rect x="20" y="30" width="360" height="34" rx="16" fill="#e0ecff" />
      <rect x="20" y="50" width="360" height="14" fill="#e0ecff" />
      <circle cx="44" cy="47" r="6" fill="#f87171" /><circle cx="64" cy="47" r="6" fill="#fbbf24" /><circle cx="84" cy="47" r="6" fill="#34d399" />
      <rect x="110" y="40" width="200" height="14" rx="7" fill="#fff" />
      <rect x="44" y="84" width="170" height="18" rx="6" fill="#1e3a8a" />
      <rect x="44" y="112" width="140" height="10" rx="5" fill="#93c5fd" />
      <rect x="44" y="130" width="155" height="10" rx="5" fill="#bfdbfe" />
      <rect x="44" y="156" width="92" height="28" rx="14" fill="#2563eb" />
      <rect x="236" y="84" width="122" height="100" rx="12" fill="#dbeafe" />
      <path d="M252 168l26-34 20 22 14-14 30 26z" fill="#60a5fa" />
      <circle cx="330" cy="108" r="10" fill="#fbbf24" />
      <rect x="44" y="204" width="96" height="46" rx="10" fill="#eff6ff" />
      <rect x="152" y="204" width="96" height="46" rx="10" fill="#eff6ff" />
      <rect x="260" y="204" width="98" height="46" rx="10" fill="#eff6ff" />
      <rect x="0" y="270" width="400" height="14" rx="7" fill="#cbd5e1" />
      <rect x="352" y="150" width="108" height="196" rx="18" fill="#0f172a" />
      <rect x="360" y="164" width="92" height="168" rx="10" fill="#fff" />
      <rect x="370" y="176" width="60" height="10" rx="5" fill="#1e3a8a" />
      <rect x="370" y="194" width="72" height="44" rx="8" fill="#dbeafe" />
      <rect x="370" y="246" width="70" height="7" rx="3.5" fill="#93c5fd" />
      <rect x="370" y="259" width="56" height="7" rx="3.5" fill="#bfdbfe" />
      <rect x="370" y="280" width="72" height="20" rx="10" fill="#2563eb" />
      <text x="70" y="330" fill="#bfdbfe" fontFamily="monospace" fontSize="18">{"<Next.js /> + React"}</text>
    </Frame>
  );
}

function Digital() {
  return (
    <Frame label="Illustration of search ranking, social media reach and growth charts">
      <rect x="20" y="24" width="300" height="56" rx="28" fill="#fff" />
      <circle cx="54" cy="52" r="12" fill="none" stroke="#7c3aed" strokeWidth="5" />
      <path d="M63 61l12 12" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
      <rect x="88" y="44" width="150" height="16" rx="8" fill="#ede9fe" />
      <rect x="20" y="100" width="300" height="70" rx="14" fill="#fff" />
      <rect x="38" y="116" width="34" height="20" rx="6" fill="#7c3aed" />
      <text x="44" y="131" fill="#fff" fontFamily="sans-serif" fontWeight="700" fontSize="13">#1</text>
      <rect x="86" y="116" width="180" height="12" rx="6" fill="#4c1d95" />
      <rect x="86" y="136" width="210" height="9" rx="4.5" fill="#c4b5fd" />
      <rect x="86" y="151" width="160" height="9" rx="4.5" fill="#ddd6fe" />
      <rect x="20" y="190" width="300" height="150" rx="14" fill="#fff" />
      <rect x="48" y="290" width="30" height="30" rx="4" fill="#ddd6fe" />
      <rect x="92" y="268" width="30" height="52" rx="4" fill="#c4b5fd" />
      <rect x="136" y="250" width="30" height="70" rx="4" fill="#a78bfa" />
      <rect x="180" y="226" width="30" height="94" rx="4" fill="#8b5cf6" />
      <rect x="224" y="206" width="30" height="114" rx="4" fill="#7c3aed" />
      <path d="M52 280l48-22 44-16 44-24 50-20" fill="none" stroke="#f0abfc" strokeWidth="4" strokeLinecap="round" />
      <path d="M268 194l14 4-10 11" fill="none" stroke="#f0abfc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="396" cy="90" r="62" fill="#fff" />
      <path d="M372 76c0-10 8-16 16-16s12 6 12 6 4-6 12-6 16 6 16 16c0 18-28 32-28 32s-28-14-28-32z" fill="#ec4899" transform="translate(-16 0)" />
      <rect x="356" y="160" width="104" height="44" rx="22" fill="#fff" />
      <circle cx="380" cy="182" r="12" fill="#a78bfa" />
      <rect x="400" y="176" width="46" height="12" rx="6" fill="#ede9fe" />
      <rect x="356" y="222" width="104" height="44" rx="22" fill="#fff" />
      <circle cx="380" cy="244" r="12" fill="#f472b6" />
      <rect x="400" y="238" width="46" height="12" rx="6" fill="#fce7f3" />
      <rect x="356" y="284" width="104" height="44" rx="22" fill="#fff" />
      <circle cx="380" cy="306" r="12" fill="#60a5fa" />
      <rect x="400" y="300" width="46" height="12" rx="6" fill="#dbeafe" />
    </Frame>
  );
}

function App() {
  return (
    <Frame label="Illustration of two mobile app screens with orders, a map and notifications">
      <rect x="60" y="20" width="160" height="320" rx="28" fill="#0f172a" />
      <rect x="72" y="40" width="136" height="284" rx="16" fill="#fff" />
      <rect x="84" y="54" width="70" height="12" rx="6" fill="#065f46" />
      <rect x="84" y="78" width="112" height="70" rx="12" fill="#d1fae5" />
      <path d="M96 132c20-30 40 10 60-20s28 6 28 6" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
      <circle cx="160" cy="104" r="8" fill="#ef4444" />
      {[162, 202, 242].map((y) => (
        <g key={y}>
          <rect x="84" y={y} width="112" height="32" rx="8" fill="#f0fdf4" />
          <circle cx="100" cy={y + 16} r="8" fill="#34d399" />
          <rect x="114" y={y + 9} width="60" height="7" rx="3.5" fill="#6ee7b7" />
          <rect x="114" y={y + 20} width="40" height="5" rx="2.5" fill="#a7f3d0" />
        </g>
      ))}
      <rect x="84" y="286" width="112" height="26" rx="13" fill="#059669" />
      <rect x="250" y="60" width="160" height="300" rx="28" fill="#0f172a" />
      <rect x="262" y="80" width="136" height="264" rx="16" fill="#fff" />
      <rect x="274" y="94" width="112" height="44" rx="12" fill="#ecfdf5" />
      <circle cx="294" cy="116" r="11" fill="#10b981" />
      <path d="M289 116l4 4 7-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="312" y="108" width="62" height="7" rx="3.5" fill="#065f46" />
      <rect x="312" y="120" width="44" height="6" rx="3" fill="#6ee7b7" />
      <rect x="274" y="150" width="52" height="52" rx="12" fill="#d1fae5" />
      <rect x="334" y="150" width="52" height="52" rx="12" fill="#ccfbf1" />
      <rect x="274" y="210" width="52" height="52" rx="12" fill="#ccfbf1" />
      <rect x="334" y="210" width="52" height="52" rx="12" fill="#d1fae5" />
      <rect x="274" y="276" width="112" height="10" rx="5" fill="#a7f3d0" />
      <rect x="274" y="294" width="84" height="10" rx="5" fill="#d1fae5" />
      <circle cx="420" cy="70" r="26" fill="#f59e0b" />
      <path d="M411 76c0-12 4-18 9-18s9 6 9 18zm4 2a5 5 0 0 0 10 0" fill="#fff" />
      <text x="20" y="352" fill="#a7f3d0" fontFamily="monospace" fontSize="16">Android · iOS</text>
    </Frame>
  );
}

function It() {
  return (
    <Frame label="Illustration of cloud servers, a secure shield and a connected dashboard">
      <path d="M150 110a46 46 0 0 1 88-18 36 36 0 1 1 18 68H142a40 40 0 0 1 8-50z" fill="#fff" />
      <path d="M182 120l16-20 16 20M198 100v40" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {[200, 248, 296].map((y) => (
        <g key={y}>
          <rect x="40" y={y} width="160" height="38" rx="10" fill="#fff" />
          <circle cx="62" cy={y + 19} r="6" fill="#22c55e" />
          <circle cx="80" cy={y + 19} r="6" fill="#fbbf24" />
          <rect x="100" y={y + 14} width="84" height="10" rx="5" fill="#fde68a" />
        </g>
      ))}
      <path d="M120 200v-36M200 160c40 0 60 20 60 60" fill="none" stroke="#fcd34d" strokeWidth="4" strokeDasharray="8 8" />
      <rect x="250" y="190" width="200" height="150" rx="14" fill="#fff" />
      <rect x="266" y="206" width="80" height="12" rx="6" fill="#92400e" />
      <rect x="266" y="230" width="52" height="40" rx="8" fill="#fef3c7" />
      <rect x="326" y="230" width="52" height="40" rx="8" fill="#ffedd5" />
      <rect x="386" y="230" width="48" height="40" rx="8" fill="#fef3c7" />
      <rect x="266" y="282" width="168" height="10" rx="5" fill="#fed7aa" />
      <rect x="266" y="300" width="130" height="10" rx="5" fill="#fde68a" />
      <rect x="266" y="318" width="150" height="10" rx="5" fill="#ffedd5" />
      <path d="M380 40l52 18v36c0 34-24 54-52 64-28-10-52-30-52-64V58z" fill="#fff" />
      <path d="M362 98l14 14 26-28" fill="none" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}

const ART = { "web-development": Web, "digital-solutions": Digital, "app-development": App, "it-solutions": It };

export default function ServiceArt({ slug }) {
  const Art = ART[slug];
  return Art ? <Art /> : null;
}
