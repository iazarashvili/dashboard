export default function OTEModel() {
  return (
    <svg viewBox="0 0 800 450" className="w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ote-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f1729" />
          <stop offset="100%" stopColor="#0a0f1a" />
        </linearGradient>
        <linearGradient id="ote-zone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="800" height="450" fill="url(#ote-bg)" rx="8" />

      {/* Grid */}
      {[80, 130, 180, 230, 280, 330, 380].map((y) => (
        <line key={y} x1="50" y1={y} x2="760" y2={y} stroke="#1e293b" strokeWidth="0.5" />
      ))}

      {/* Title */}
      <text x="400" y="35" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="bold" fontFamily="monospace">
        Optimal Trade Entry (OTE) — Bullish
      </text>

      {/* === Downtrend into swing low === */}
      <polyline
        points="80,100 110,130 130,110 160,160 180,140 210,200 230,180 250,240 270,220 290,280 300,260 320,330 330,310 340,360"
        fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round"
      />

      {/* Swing Low label */}
      <circle cx="340" cy="360" r="5" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="340" y="385" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="bold" fontFamily="monospace">
        Swing Low (0)
      </text>

      {/* === Impulse move up === */}
      <polyline
        points="340,360 360,320 375,340 395,280 410,300 430,230 445,250 465,180 480,200 500,130 510,110"
        fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round"
      />

      {/* Swing High label */}
      <circle cx="510" cy="110" r="5" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="510" y="98" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="bold" fontFamily="monospace">
        Swing High (1)
      </text>

      {/* === Fibonacci Levels === */}
      {/* Full range: Low=360, High=110, range=250 */}

      {/* 0.5 level = 110 + 250*0.5 = 235 */}
      <line x1="490" y1="235" x2="680" y2="235" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="5,4" />
      <text x="685" y="239" fill="#94a3b8" fontSize="10" fontWeight="bold" fontFamily="monospace">0.5</text>

      {/* 0.618 level = 110 + 250*0.618 = 264.5 */}
      <line x1="490" y1="265" x2="680" y2="265" stroke="#10b981" strokeWidth="1" strokeDasharray="5,4" />
      <text x="685" y="269" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">0.618</text>

      {/* 0.705 level = 110 + 250*0.705 = 286 */}
      <line x1="490" y1="286" x2="680" y2="286" stroke="#6366f1" strokeWidth="1" strokeDasharray="5,4" />
      <text x="685" y="290" fill="#6366f1" fontSize="10" fontWeight="bold" fontFamily="monospace">0.705</text>

      {/* 0.786 level = 110 + 250*0.786 = 306.5 */}
      <line x1="490" y1="307" x2="680" y2="307" stroke="#f59e0b" strokeWidth="1" strokeDasharray="5,4" />
      <text x="685" y="311" fill="#f59e0b" fontSize="10" fontWeight="bold" fontFamily="monospace">0.786</text>

      {/* OTE Zone highlight (0.618 - 0.786) */}
      <rect x="490" y="265" width="190" height="42" fill="url(#ote-zone)" rx="3" />
      <rect x="490" y="265" width="190" height="42" fill="none" stroke="#6366f1" strokeWidth="1.2" rx="3" />

      {/* OTE Zone label */}
      <text x="585" y="258" textAnchor="middle" fill="#6366f1" fontSize="11" fontWeight="bold" fontFamily="monospace">
        OTE ZONE
      </text>

      {/* === Pullback into OTE zone === */}
      <polyline
        points="510,110 525,140 535,130 550,180 560,170 575,220 582,210 590,250 598,240 605,280 610,290"
        fill="none" stroke="#ef4444" strokeWidth="2" strokeLinejoin="round" strokeDasharray="5,3"
      />

      {/* Entry point */}
      <circle cx="610" cy="290" r="7" fill="#f59e0b" opacity="0.3" />
      <circle cx="610" cy="290" r="3.5" fill="#f59e0b" />

      {/* Entry label */}
      <text x="555" y="310" fill="#f59e0b" fontSize="12" fontWeight="bold" fontFamily="monospace">
        ENTRY
      </text>
      <text x="555" y="325" fill="#64748b" fontSize="9" fontFamily="monospace">
        OTE (0.618–0.786)
      </text>

      {/* === Rally from OTE === */}
      <polyline
        points="610,290 625,260 635,270 650,220 660,235 675,180 685,195 700,140 710,120 725,90"
        fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round"
      />

      {/* Target */}
      <line x1="710" y1="85" x2="750" y2="85" stroke="#10b981" strokeWidth="1.5" />
      <text x="740" y="80" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">
        Target
      </text>

      {/* SL below swing low */}
      <line x1="590" y1="370" x2="640" y2="370" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,2" />
      <text x="645" y="374" fill="#ef4444" fontSize="9" fontFamily="monospace">SL (below Swing Low)</text>

      {/* Fib drawing line (from low to high) */}
      <line x1="340" y1="360" x2="510" y2="110" stroke="#f59e0b" strokeWidth="0.6" strokeDasharray="3,3" opacity="0.4" />

      {/* Annotation box */}
      <rect x="80" y="390" width="250" height="45" fill="#1e293b" opacity="0.6" rx="6" />
      <text x="205" y="410" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="bold" fontFamily="monospace">
        OTE = Fib Retracement 0.618 – 0.786
      </text>
      <text x="205" y="425" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
        Optimal zone for entries after displacement
      </text>
    </svg>
  );
}
