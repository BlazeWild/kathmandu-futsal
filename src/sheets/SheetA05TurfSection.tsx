import React from 'react';
import { CAD_COLORS, DimLine, HatchDefs, TbcNote } from '../components/svgHelpers';

/**
 * Sheet A05 — Artificial Turf & Ground Construction Cross-Section
 * Shows layered construction from compacted subgrade up to infill + 40mm vs 50mm comparison table.
 */
export const SheetA05TurfSection: React.FC = () => {
  const lx = 70;
  const lw = 470;

  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      <text x="70" y="34" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        TYPICAL FUTSAL FLOOR &amp; ARTIFICIAL TURF CONSTRUCTION SECTION (INDICATIVE — NTS)
      </text>

      {/* Layered Floor Buildup (top to bottom) */}
      {/* Turf grass blades illustration */}
      <g transform={`translate(${lx}, 98)`}>
        {/* Infill layer (silica sand + rubber) */}
        <rect x="0" y="32" width={lw} height="22" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <rect x="0" y="32" width={lw} height="22" fill="url(#hatch-sand)" />
        {/* Individual turf fibers rising through infill */}
        {Array.from({ length: 47 }).map((_, i) => (
          <path
            key={i}
            d={`M ${i * 10 + 4} 54 Q ${i * 10 + 2} 22 ${i * 10 + (i % 2 === 0 ? 7 : 0)} 8`}
            fill="none"
            stroke={i % 2 === 0 ? '#15803d' : '#16a34a'}
            strokeWidth="2.1"
          />
        ))}
        {/* Turf backing carpet */}
        <rect x="0" y="54" width={lw} height="10" fill="#1e293b" stroke={CAD_COLORS.ink} strokeWidth="1" />
        {/* Seam tape + PU glue callout in middle */}
        <rect x={lw / 2 - 42} y="64" width="84" height="5" fill="#dc2626" opacity="0.85" />
      </g>

      {/* Optional Shock-Absorbing Pad */}
      <rect x={lx} y="167" width={lw} height="16" fill="#dbeafe" stroke={CAD_COLORS.drain} strokeWidth="1" strokeDasharray="5 2" />
      <text x={lx + lw / 2} y="178" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.steel}>
        OPTIONAL SHOCK PAD (E-LAYER / PREFAB — IF SPECIFIED, TBC)
      </text>

      {/* Levelled Base Layer (fine crushed stone / stone dust) */}
      <rect x={lx} y="183" width={lw} height="42" fill="#f1f5f9" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
      <rect x={lx} y="183" width={lw} height="42" fill="url(#hatch-sand)" opacity="0.7" />
      <text x={lx + lw / 2} y="208" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        LEVELLED BASE LAYER (0–5 / 6 mm CRUSHED STONE SCREENINGS)
      </text>

      {/* Crushed Aggregate Sub-base */}
      <rect x={lx} y="225" width={lw} height="96" fill="url(#hatch-gravel)" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
      <rect x={lx + 85} y="260" width="300" height="22" fill="#ffffff" opacity="0.88" rx="2" />
      <text x={lx + lw / 2} y="274" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        COMPACTED CRUSHED AGGREGATE SUB-BASE (WBM / GSB)
      </text>

      {/* Geotextile Separator Membrane */}
      <line x1={lx} y1="321" x2={lx + lw} y2="321" stroke={CAD_COLORS.tbc} strokeWidth="2.4" strokeDasharray="6 3" />

      {/* Perforated Sub-soil Drainage Pipe */}
      <circle cx={lx + 380} cy="306" r="14" fill="#e0f2fe" stroke={CAD_COLORS.drain} strokeWidth="2" />
      <circle cx={lx + 380} cy="306" r="10" fill="none" stroke={CAD_COLORS.drain} strokeWidth="0.9" strokeDasharray="2 2" />
      <text x={lx + 380} y="309" textAnchor="middle" fontSize="6.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.drain}>
        PERF.
      </text>

      {/* Compacted Subgrade */}
      <rect x={lx} y="321" width={lw} height="76" fill="url(#hatch-earth)" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
      <rect x={lx + 100} y="348" width="270" height="20" fill="#ffffff" opacity="0.85" rx="2" />
      <text x={lx + lw / 2} y="361" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        PREPARED &amp; COMPACTED NATURAL SUBGRADE
      </text>

      {/* Concrete Kerb edge on left */}
      <rect x={lx - 26} y="128" width="26" height="193" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1.3" />
      <text x={lx - 13} y="220" textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink} transform={`rotate(-90 ${lx - 13} 220)`}>
        RC / PCC EDGE KERB (TBC)
      </text>

      {/* Leader Callouts */}
      <g fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
        <line x1={lx + lw} y1="120" x2={lx + lw + 26} y2="120" stroke={CAD_COLORS.ink} strokeWidth="0.8" />
        <text x={lx + lw + 32} y="118" fontWeight="700">1. ARTIFICIAL TURF CARPET</text>
        <text x={lx + lw + 32} y="129" fill={CAD_COLORS.tbc}>40 mm OR 50 mm — OPTION TBC</text>

        <line x1={lx + lw} y1="142" x2={lx + lw + 26} y2="142" stroke={CAD_COLORS.ink} strokeWidth="0.8" />
        <text x={lx + lw + 32} y="140" fontWeight="700">2. INFILL SYSTEM (IF REQ.)</text>
        <text x={lx + lw + 32} y="151" fill={CAD_COLORS.inkLight}>Silica sand + SBR/EPDM rubber</text>

        <line x1={lx + lw} y1="164" x2={lx + lw + 26} y2="164" stroke={CAD_COLORS.tbc} strokeWidth="0.8" />
        <text x={lx + lw + 32} y="166" fontWeight="700" fill={CAD_COLORS.tbc}>3. SEAM TAPE + PU ADHESIVE</text>

        <line x1={lx + lw} y1="204" x2={lx + lw + 26} y2="204" stroke={CAD_COLORS.ink} strokeWidth="0.8" />
        <text x={lx + lw + 32} y="202" fontWeight="700">4. LEVELLED BASE LAYER</text>
        <text x={lx + lw + 32} y="213" fill={CAD_COLORS.inkLight}>~30–50 mm (1.2–2 in) TBC</text>

        <line x1={lx + lw} y1="265" x2={lx + lw + 26} y2="265" stroke={CAD_COLORS.ink} strokeWidth="0.8" />
        <text x={lx + lw + 32} y="263" fontWeight="700">5. CRUSHED SUB-BASE</text>
        <text x={lx + lw + 32} y="274" fill={CAD_COLORS.inkLight}>~150–200 mm (6–8 in) TBC</text>

        <line x1={lx + lw} y1="306" x2={lx + lw + 26} y2="306" stroke={CAD_COLORS.drain} strokeWidth="0.8" />
        <text x={lx + lw + 32} y="304" fontWeight="700" fill={CAD_COLORS.drain}>6. PERF. DRAIN PIPE (Ø TBC)</text>
        <text x={lx + lw + 32} y="315" fill={CAD_COLORS.inkLight}>Fallback to perimeter U-drain</text>

        <line x1={lx + lw} y1="322" x2={lx + lw + 26} y2="332" stroke={CAD_COLORS.tbc} strokeWidth="0.8" />
        <text x={lx + lw + 32} y="335" fontWeight="700" fill={CAD_COLORS.tbc}>7. NON-WOVEN GEOTEXTILE</text>

        <line x1={lx + lw} y1="365" x2={lx + lw + 26} y2="365" stroke={CAD_COLORS.ink} strokeWidth="0.8" />
        <text x={lx + lw + 32} y="363" fontWeight="700">8. COMPACTED SUBGRADE</text>
        <text x={lx + lw + 32} y="374" fill={CAD_COLORS.inkLight}>Min. 95% MDD (confirm w/ soil test)</text>
      </g>

      {/* Thickness indicator */}
      <DimLine x1={lx} y1={183} x2={lx} y2={321} label="TYP. ~200–250 mm" subLabel="BASE THICKNESS TBC" offset={-48} orientation="v" color={CAD_COLORS.inkLight} fontSize={7.8} />

      {/* Turf Fixing / Perimeter Detail note */}
      <g transform="translate(70, 424)">
        <rect x="0" y="0" width="470" height="145" fill={CAD_COLORS.bgTint} stroke={CAD_COLORS.ink} strokeWidth="1.1" />
        <text x="14" y="20" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          TURF JOINING, LINE MARKING &amp; PERIMETER FIXING NOTES
        </text>
        <line x1="14" y1="26" x2="456" y2="26" stroke={CAD_COLORS.ink} strokeWidth="0.7" />
        <g fontSize="8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          <text x="14" y="44">• Turf rolls laid perpendicular to goal lines (verify supplier cutting plan).</text>
          <text x="14" y="60">• Joints bonded over 200–300 mm wide seam tape using 2-part PU adhesive.</text>
          <text x="14" y="76">• White pitch lines (80 mm wide) tufted-in or cut-and-inlaid — NOT painted.</text>
          <text x="14" y="92">• Perimeter edges tucked/fixed to concrete kerb strip w/ adhesive or batten.</text>
          <text x="14" y="108">• Power-brush infill evenly in cross-passes after installation to stand fibers.</text>
          <text x="14" y="124" fontWeight="700" fill={CAD_COLORS.tbc}>• Confirm slope (0.3%–0.5% crown/side fall) for drainage if roof leaks/rain blows in.</text>
        </g>
      </g>

      {/* 40 mm vs 50 mm Comparison Table */}
      <g transform="translate(565, 418)">
        <rect x="0" y="0" width="388" height="152" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1.3" />
        <rect x="0" y="0" width="388" height="24" fill={CAD_COLORS.ink} />
        <text x="194" y="15" textAnchor="middle" fontSize="8.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#ffffff">
          TURF OPTION COMPARISON — 40 mm vs 50 mm (TBC)
        </text>

        <g fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          {/* Header row */}
          <rect x="0" y="24" width="388" height="20" fill="#e2e8f0" />
          <text x="8" y="37" fontWeight="700">PARAMETER</text>
          <text x="155" y="37" fontWeight="700" fill={CAD_COLORS.steel}>40 mm (OPT. A)</text>
          <text x="275" y="37" fontWeight="700" fill={CAD_COLORS.turf}>50 mm (OPT. B)</text>

          {[
            ['Ball Roll / Speed', 'Faster, lower bounce', 'Slightly softer/slower'],
            ['Player Cushioning', 'Moderate', 'Higher joint comfort'],
            ['Sand + Rubber Infill', 'Lower qty (~22–28 kg/m²)', 'Higher qty (~30–38 kg/m²)'],
            ['Typical Use', 'Tight futsal / speed play', 'All-round / commercial'],
            ['Est. Turf Supply*', '~NPR 135 / sq. ft.', '~NPR 170 / sq. ft.'],
          ].map((row, idx) => (
            <g key={row[0]}>
              <line x1="0" y1={44 + idx * 20} x2="388" y2={44 + idx * 20} stroke="#cbd5e1" strokeWidth="0.7" />
              <text x="8" y={57 + idx * 20} fontWeight="600">{row[0]}</text>
              <text x="155" y={57 + idx * 20}>{row[1]}</text>
              <text x="275" y={57 + idx * 20}>{row[2]}</text>
            </g>
          ))}
        </g>
      </g>

      <TbcNote x={70} y={580} width={350} text="*PROVISIONAL RATES — CONFIRM WITH NEPAL SUPPLIER QUOTES" />
    </svg>
  );
};
