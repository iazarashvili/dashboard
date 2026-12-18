export default function InversionFVGModel() {
  return (
    <svg viewBox="0 0 800 450" className="w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ifvg-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f1729" />
          <stop offset="100%" stopColor="#0a0f1a" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="800" height="450" fill="url(#ifvg-bg)" rx="8" />

      {/* Grid */}
      {[80, 130, 180, 230, 280, 330, 380].map((y) => (
        <line key={y} x1="50" y1={y} x2="760" y2={y} stroke="#1e293b" strokeWidth="0.5" />
      ))}

      {/* Title */}
      <text x="400" y="35" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="bold" fontFamily="monospace">
        Inversion Fair Value Gap (Bearish → Bullish)
      </text>

      {/* === Phase 1: Bearish FVG forms === */}
      {/* Downtrend */}
      <polyline
        points="80,110 110,130 130,100 160,150 180,120 200,160"
        fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round"
      />

      {/* Sharp drop creating FVG */}
      <polyline
        points="200,160 210,170 220,250"
        fill="none" stroke="#ef4444" strokeWidth="3" strokeLinejoin="round"
      />

      {/* Bearish FVG zone */}
      <rect x="195" y="185" width="70" height="35" fill="#ef4444" opacity="0.15" rx="3" />
      <rect x="195" y="185" width="70" height="35" fill="none" stroke="#ef4444" strokeWidth="1.2" rx="3" />

      {/* Candle 1 low */}
      <line x1="200" y1="160" x2="200" y2="185" stroke="#64748b" strokeWidth="0.5" strokeDasharray="2,2" />
      <text x="195" y="178" fill="#64748b" fontSize="8" fontFamily="monospace">C1 Low</text>

      {/* Candle 3 high */}
      <line x1="240" y1="250" x2="240" y2="220" stroke="#64748b" strokeWidth="0.5" strokeDasharray="2,2" />
      <text x="245" y="240" fill="#64748b" fontSize="8" fontFamily="monospace">C3 High</text>

      <text x="230" y="207" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold" fontFamily="monospace">
        Bearish FVG
      </text>

      {/* Continue down */}
      <polyline
        points="220,250 240,270 260,250 280,290 300,270 320,310 340,290 360,340"
        fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round"
      />

      {/* Swing low */}
      <circle cx="360" cy="340" r="4" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="360" y="362" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">
        Swing Low
      </text>

      {/* === Phase 2: Rally back through the FVG === */}
      <polyline
        points="360,340 380,310 400,320 420,280 440,300 460,260 480,270 500,220 510,200"
        fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round"
      />

      {/* Price passes through FVG - inversion zone highlighted */}
      {/* Extend FVG zone to show it being traded through */}
      <rect x="195" y="185" width="340" height="35" fill="#6366f1" opacity="0.08" rx="2" />
      <line x1="195" y1="185" x2="535" y2="185" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="5,3" />
      <line x1="195" y1="220" x2="535" y2="220" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="5,3" />

      {/* Arrow showing inversion */}
      <text x="420" y="175" textAnchor="middle" fill="#6366f1" fontSize="11" fontWeight="bold" fontFamily="monospace">
        INVERSION
      </text>
      <text x="420" y="160" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
        Resistance → Support
      </text>

      {/* Price trades through and pulls back */}
      <polyline
        points="510,200 520,180 530,170"
        fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round"
      />

      {/* Pullback to IFVG (now support) */}
      <polyline
        points="530,170 545,190 555,200 565,210"
        fill="none" stroke="#10b981" strokeWidth="2" strokeLinejoin="round" strokeDasharray="4,3"
      />

      {/* Entry point at IFVG */}
      <circle cx="565" cy="210" r="6" fill="#f59e0b" opacity="0.3" />
      <circle cx="565" cy="210" r="3" fill="#f59e0b" />
      <text x="580" y="215" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">
        ENTRY
      </text>
      <text x="580" y="228" fill="#64748b" fontSize="8" fontFamily="monospace">
        IFVG as Support
      </text>

      {/* Rally from entry to target */}
      <polyline
        points="565,210 585,190 600,200 620,170 640,180 660,140 680,150 710,110 730,100"
        fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round"
      />

      {/* Target */}
      <line x1="710" y1="100" x2="750" y2="100" stroke="#10b981" strokeWidth="1.5" />
      <text x="740" y="95" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">
        Target
      </text>

      {/* SL below IFVG */}
      <line x1="545" y1="230" x2="590" y2="230" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,2" />
      <text x="595" y="234" fill="#ef4444" fontSize="9" fontFamily="monospace">SL</text>

      {/* Annotation box */}
      <rect x="590" y="340" width="185" height="90" fill="#1e293b" opacity="0.6" rx="6" />
      <text x="682" y="362" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="bold" fontFamily="monospace">
        Inversion FVG
      </text>
      <text x="682" y="380" textAnchor="middle" fill="#ef4444" fontSize="9" fontFamily="monospace">
        Bearish FVG traded through
      </text>
      <text x="682" y="396" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
        ↓
      </text>
      <text x="682" y="412" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="monospace">
        Becomes Bullish Support
      </text>
    </svg>
  );
}
