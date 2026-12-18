export default function UnicornModel() {
  return (
    <svg viewBox="0 0 800 520" className="w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="uni-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f1729" />
          <stop offset="100%" stopColor="#0a0f1a" />
        </linearGradient>
        <linearGradient id="uni-overlap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="uni-premium" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.06" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <linearGradient id="uni-discount" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="800" height="520" fill="url(#uni-bg)" rx="8" />

      {/* Premium / Discount zones */}
      <rect x="55" y="60" width="710" height="140" fill="url(#uni-premium)" />
      <rect x="55" y="260" width="710" height="160" fill="url(#uni-discount)" />

      {/* Grid lines */}
      {[100, 140, 180, 200, 240, 280, 320, 360, 400].map((y) => (
        <line key={y} x1="55" y1={y} x2="765" y2={y} stroke="#1e293b" strokeWidth="0.5" />
      ))}

      {/* Title */}
      <text x="400" y="32" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="bold" fontFamily="monospace">
        ICT Unicorn Model (Bullish)
      </text>
      <text x="400" y="50" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="monospace">
        Breaker Block + FVG Overlap = Highest Probability Entry
      </text>

      {/* Price scale right side */}
      {[
        { y: 100, label: "21,650" },
        { y: 140, label: "21,600" },
        { y: 180, label: "21,550" },
        { y: 200, label: "EQ" },
        { y: 240, label: "21,450" },
        { y: 280, label: "21,400" },
        { y: 320, label: "21,350" },
        { y: 360, label: "21,300" },
        { y: 400, label: "21,250" },
      ].map((p) => (
        <text key={p.y} x="770" y={p.y + 3} fill="#475569" fontSize="8" fontFamily="monospace">
          {p.label}
        </text>
      ))}

      {/* Zone labels left */}
      <text x="42" y="105" textAnchor="end" fill="#ef4444" fontSize="8" fontWeight="bold" fontFamily="monospace" opacity="0.6">
        PREMIUM
      </text>
      <text x="42" y="370" textAnchor="end" fill="#10b981" fontSize="8" fontWeight="bold" fontFamily="monospace" opacity="0.6">
        DISCOUNT
      </text>

      {/* Equilibrium dashed line */}
      <line x1="55" y1="200" x2="765" y2="200" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="6,4" opacity="0.4" />
      <text x="42" y="204" textAnchor="end" fill="#f59e0b" fontSize="8" fontWeight="bold" fontFamily="monospace" opacity="0.7">
        EQ
      </text>

      {/* ===== STEP 1: Downtrend (Lower Highs, Lower Lows) ===== */}
      {/* Step label */}
      <rect x="70" y="68" width="16" height="16" fill="#ef4444" opacity="0.3" rx="3" />
      <text x="78" y="80" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="monospace">1</text>
      <text x="92" y="80" fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="monospace">Downtrend</text>

      <polyline
        points="75,95 95,115 110,100 130,135 145,120 165,155 180,140 200,175 215,160 235,195 250,180 265,210 280,195 295,230"
        fill="none" stroke="#ef4444" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* Lower High / Lower Low annotations */}
      <text x="110" y="93" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">LH</text>
      <text x="130" y="145" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">LL</text>
      <text x="180" y="133" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">LH</text>
      <text x="200" y="185" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">LL</text>
      <text x="250" y="173" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">LH</text>

      {/* ===== STEP 2: SSL Sweep ===== */}
      <rect x="280" y="250" width="16" height="16" fill="#ef4444" opacity="0.3" rx="3" />
      <text x="288" y="262" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="monospace">2</text>
      <text x="302" y="262" fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="monospace">SSL Sweep</text>

      {/* Previous low level */}
      <line x1="195" y1="360" x2="370" y2="360" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,3" opacity="0.6" />

      {/* Drop into SSL */}
      <polyline
        points="295,230 310,260 320,245 335,300 345,285 355,340 365,370"
        fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* SSL zone highlight */}
      <rect x="335" y="355" width="60" height="22" fill="#ef4444" opacity="0.12" rx="3" />
      <line x1="335" y1="366" x2="395" y2="366" stroke="#ef4444" strokeWidth="1.2" />

      {/* Wick below SSL */}
      <line x1="365" y1="370" x2="365" y2="385" stroke="#ef4444" strokeWidth="2" opacity="0.6" />
      <text x="365" y="400" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="monospace">
        Sell Side LQ
      </text>
      <text x="365" y="412" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="monospace">
        (Stop Hunt)
      </text>

      {/* ===== STEP 3: Displacement + MSS ===== */}
      <rect x="375" y="230" width="16" height="16" fill="#f59e0b" opacity="0.3" rx="3" />
      <text x="383" y="242" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">3</text>
      <text x="397" y="242" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">MSS + Displacement</text>

      {/* Strong move up (displacement) */}
      <polyline
        points="365,370 380,330 388,340 400,290 408,300 418,250 425,240"
        fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* MSS level (previous lower high broken) */}
      <line x1="275" y1="230" x2="430" y2="230" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="5,3" />
      <text x="430" y="225" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">
        MSS
      </text>

      {/* Break arrow */}
      <polygon points="420,232 425,222 430,232" fill="#f59e0b" opacity="0.7" />

      {/* ===== STEP 4: Breaker Block forms ===== */}

      {/* Breaker Block zone (the last bearish candle before displacement) */}
      <rect x="395" y="275" width="65" height="40" fill="#6366f1" opacity="0.15" rx="3" />
      <rect x="395" y="275" width="65" height="40" fill="none" stroke="#6366f1" strokeWidth="1.2" rx="3" />
      <text x="427" y="332" textAnchor="middle" fill="#6366f1" fontSize="9" fontWeight="bold" fontFamily="monospace">
        Breaker Block
      </text>

      {/* FVG zone (gap between candles in the displacement) */}
      <rect x="405" y="250" width="50" height="22" fill="#10b981" opacity="0.15" rx="3" />
      <rect x="405" y="250" width="50" height="22" fill="none" stroke="#10b981" strokeWidth="1.2" rx="3" strokeDasharray="4,2" />
      <text x="430" y="248" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">
        FVG
      </text>

      {/* ===== UNICORN ZONE (Overlap) ===== */}
      <rect x="405" y="275" width="50" height="0" fill="none" />
      {/* The overlap is where Breaker and FVG intersect */}
      <rect x="405" y="272" width="50" height="5" fill="url(#uni-overlap)" rx="1" />
      <rect x="405" y="272" width="50" height="5" fill="none" stroke="#f59e0b" strokeWidth="1.5" rx="1" />

      {/* Continuation impulse up */}
      <polyline
        points="425,240 440,210 448,220 460,185 468,195 478,165"
        fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* ===== STEP 5: Pullback to Unicorn Zone ===== */}
      <rect x="470" y="260" width="16" height="16" fill="#f59e0b" opacity="0.3" rx="3" />
      <text x="478" y="272" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">4</text>
      <text x="492" y="272" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">Entry at Unicorn</text>

      {/* Pullback */}
      <polyline
        points="478,165 490,195 498,185 510,220 518,210 528,250 535,265 540,280"
        fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="5,3"
      />

      {/* Entry point at Breaker+FVG overlap */}
      <circle cx="540" cy="280" r="8" fill="#f59e0b" opacity="0.2" />
      <circle cx="540" cy="280" r="5" fill="#f59e0b" opacity="0.4" />
      <circle cx="540" cy="280" r="3" fill="#f59e0b" />

      {/* Entry annotation */}
      <line x1="548" y1="280" x2="570" y2="280" stroke="#f59e0b" strokeWidth="0.8" />
      <text x="575" y="276" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">
        ENTRY
      </text>
      <text x="575" y="290" fill="#64748b" fontSize="8" fontFamily="monospace">
        Breaker + FVG
      </text>
      <text x="575" y="300" fill="#64748b" fontSize="8" fontFamily="monospace">
        (Unicorn Zone)
      </text>

      {/* ===== STEP 5: Expansion to target ===== */}
      <rect x="615" y="100" width="16" height="16" fill="#10b981" opacity="0.3" rx="3" />
      <text x="623" y="112" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">5</text>
      <text x="637" y="112" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">Expansion to BSL</text>

      <polyline
        points="540,280 555,250 563,260 575,220 583,230 598,185 605,195 618,155 625,165 638,130 648,140 660,110 670,100 685,90"
        fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
      />

      {/* Buy-side liquidity target */}
      <line x1="650" y1="82" x2="730" y2="82" stroke="#10b981" strokeWidth="1.2" />
      <rect x="660" y="75" width="65" height="15" fill="#10b981" opacity="0.1" rx="2" />
      <text x="693" y="85" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">
        BSL Target
      </text>

      {/* SL below SSL */}
      <line x1="520" y1="390" x2="565" y2="390" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="3,2" />
      <text x="570" y="394" fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="monospace">
        SL
      </text>
      <text x="570" y="406" fill="#64748b" fontSize="7" fontFamily="monospace">
        Below SSL
      </text>

      {/* Risk/Reward arrow */}
      <line x1="540" y1="280" x2="540" y2="390" stroke="#ef4444" strokeWidth="0.8" strokeDasharray="2,2" opacity="0.5" />
      <line x1="540" y1="280" x2="540" y2="82" stroke="#10b981" strokeWidth="0.8" strokeDasharray="2,2" opacity="0.5" />

      {/* R:R label */}
      <rect x="543" y="170" width="40" height="18" fill="#0a0f1a" rx="3" />
      <text x="563" y="183" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">
        1:5 R
      </text>

      {/* ===== Legend Box ===== */}
      <rect x="60" y="430" width="680" height="75" fill="#1e293b" opacity="0.4" rx="6" />

      {/* Breaker legend */}
      <rect x="80" y="445" width="14" height="10" fill="#6366f1" opacity="0.3" stroke="#6366f1" strokeWidth="1" rx="2" />
      <text x="100" y="454" fill="#6366f1" fontSize="9" fontFamily="monospace">Breaker Block</text>
      <text x="100" y="466" fill="#475569" fontSize="7.5" fontFamily="monospace">Last opposing candle before MSS</text>

      {/* FVG legend */}
      <rect x="260" y="445" width="14" height="10" fill="#10b981" opacity="0.3" stroke="#10b981" strokeWidth="1" rx="2" strokeDasharray="3,1" />
      <text x="280" y="454" fill="#10b981" fontSize="9" fontFamily="monospace">Fair Value Gap</text>
      <text x="280" y="466" fill="#475569" fontSize="7.5" fontFamily="monospace">Imbalance in displacement</text>

      {/* Unicorn legend */}
      <rect x="440" y="445" width="14" height="10" fill="#f59e0b" opacity="0.3" stroke="#f59e0b" strokeWidth="1.5" rx="2" />
      <text x="460" y="454" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">Unicorn Zone</text>
      <text x="460" y="466" fill="#475569" fontSize="7.5" fontFamily="monospace">Breaker + FVG overlap = best entry</text>

      {/* Steps summary */}
      <text x="80" y="494" fill="#64748b" fontSize="8" fontFamily="monospace">
        Steps: ① Downtrend → ② SSL Sweep (Stop Hunt) → ③ MSS + Displacement → ④ Entry at Unicorn Zone → ⑤ Expansion to BSL
      </text>
    </svg>
  );
}
