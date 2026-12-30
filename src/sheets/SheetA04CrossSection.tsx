import React from 'react';
import { CAD_COLORS, DimLine, HatchDefs, TbcNote } from '../components/svgHelpers';

/**
 * Sheet A04 — Building Cross-Section (A–A) across 63 ft clear span.
 * Highlights truss, purlins, lighting, safety netting, turf floor buildup, and height assessment.
 */
export const SheetA04CrossSection: React.FC = () => {
  const S = 8.4; // px/ft
  const x0 = 110;
  const gY = 398;
  const W = 63 * S; // 529.2 px
  const h13 = 13 * S; // 109.2
  const h18 = 18 * S; // 151.2
  const ridgeAdd = 6.5 * S; // 54.6

  const yEave = gY - h13;
  const yRidge = yEave - ridgeAdd;
  const xMid = x0 + W / 2;

  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      <text x={x0 - 20} y="36" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        SECTION A–A — TYPICAL CLEAR-SPAN CROSS-SECTION (LOOKING ALONG 104′-0″ LENGTH)
      </text>

      {/* Earth & floor buildup */}
      <rect x={x0 - 45} y={gY} width={W + 90} height="65" fill="url(#hatch-earth)" stroke={CAD_COLORS.inkLight} strokeWidth="0.8" />
      {/* Compacted sub-base under court */}
      <rect x={x0} y={gY} width={W} height="22" fill="url(#hatch-gravel)" stroke={CAD_COLORS.ink} strokeWidth="1" />
      {/* Turf layer */}
      <rect x={x0 + 4} y={gY - 5} width={W - 8} height="5" fill={CAD_COLORS.turf} stroke={CAD_COLORS.ink} strokeWidth="0.7" />
      {/* Perimeter U-drains */}
      <rect x={x0 - 16} y={gY - 3} width="12" height="14" fill="#e0f2fe" stroke={CAD_COLORS.drain} strokeWidth="1.2" />
      <rect x={x0 + W + 4} y={gY - 3} width="12" height="14" fill="#e0f2fe" stroke={CAD_COLORS.drain} strokeWidth="1.2" />

      {/* Conceptual RC Footings (dashed — size TBC) */}
      <g stroke={CAD_COLORS.concrete} strokeWidth="1.4" fill="url(#hatch-concrete)">
        <rect x={x0 - 26} y={gY + 26} width="52" height="22" />
        <rect x={x0 - 10} y={gY - 2} width="20" height="28" />
        <rect x={x0 + W - 26} y={gY + 26} width="52" height="22" />
        <rect x={x0 + W - 10} y={gY - 2} width="20" height="28" />
      </g>
      <text x={x0} y={gY + 59} textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
        PAD FOOTING (SIZE TBC)
      </text>
      <text x={x0 + W} y={gY + 59} textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
        PAD FOOTING (SIZE TBC)
      </text>

      {/* Recommended 18 ft height reference envelope */}
      <polyline
        points={`${x0},${gY - h18} ${xMid},${gY - h18 - ridgeAdd} ${x0 + W},${gY - h18}`}
        fill="none"
        stroke={CAD_COLORS.tbc}
        strokeWidth="1.2"
        strokeDasharray="6 4"
      />
      <line x1={x0} y1={gY - h18} x2={x0} y2={yEave} stroke={CAD_COLORS.tbc} strokeWidth="1" strokeDasharray="5 3" />
      <line x1={x0 + W} y1={gY - h18} x2={x0 + W} y2={yEave} stroke={CAD_COLORS.tbc} strokeWidth="1" strokeDasharray="5 3" />
      <text x={xMid} y={gY - h18 - ridgeAdd - 8} textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
        ▲ RECOMMENDED ENVELOPE: 18′–20′ EAVE CLEAR HEIGHT (5.5–6.1 m) — TBC
      </text>

      {/* Steel Columns (13 ft sketch height) */}
      <rect x={x0 - 5} y={yEave} width="10" height={h13} fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="1" />
      <rect x={x0 + W - 5} y={yEave} width="10" height={h13} fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="1" />

      {/* Pitched Steel Roof Truss (schematic Warren/Pratt) */}
      <g stroke={CAD_COLORS.steel} strokeWidth="2.2" fill="none">
        {/* Bottom chord */}
        <line x1={x0} y1={yEave + 14} x2={x0 + W} y2={yEave + 14} />
        {/* Top chords */}
        <line x1={x0 - 12} y1={yEave} x2={xMid} y2={yRidge} strokeWidth="2.8" />
        <line x1={x0 + W + 12} y1={yEave} x2={xMid} y2={yRidge} strokeWidth="2.8" />
      </g>
      {/* Truss web diagonals */}
      {Array.from({ length: 12 }).map((_, i) => {
        const seg = W / 12;
        const xl = x0 + i * seg;
        const xr = x0 + (i + 1) * seg;
        const yTopL = i <= 6 ? yEave - (i / 6) * ridgeAdd : yRidge + ((i - 6) / 6) * ridgeAdd;
        const yTopR = i + 1 <= 6 ? yEave - ((i + 1) / 6) * ridgeAdd : yRidge + ((i - 5) / 6) * ridgeAdd;
        return (
          <g key={i} stroke={CAD_COLORS.steel} strokeWidth="1.2">
            <line x1={xl} y1={yEave + 14} x2={xl} y2={yTopL} />
            <line x1={xl} y1={i % 2 === 0 ? yEave + 14 : yTopL} x2={xr} y2={i % 2 === 0 ? yTopR : yEave + 14} />
          </g>
        );
      })}

      {/* Roof Sheeting & Gutters */}
      <polyline
        points={`${x0 - 16},${yEave - 4} ${xMid},${yRidge - 6} ${x0 + W + 16},${yEave - 4}`}
        fill="none"
        stroke="#0284c7"
        strokeWidth="3.2"
      />
      {/* Purlins */}
      {[1, 2, 3, 4, 5].map((k) => {
        const pxL = x0 + (k * W) / 12;
        const pyL = yEave - (k / 6) * ridgeAdd - 2;
        const pxR = x0 + W - (k * W) / 12;
        return (
          <g key={k} fill={CAD_COLORS.ink}>
            <rect x={pxL - 2} y={pyL - 3} width="4" height="5" />
            <rect x={pxR - 2} y={pyL - 3} width="4" height="5" />
          </g>
        );
      })}

      {/* Eaves gutters & downpipes */}
      <rect x={x0 - 20} y={yEave - 2} width="8" height="7" fill={CAD_COLORS.drain} />
      <line x1={x0 - 16} y1={yEave + 5} x2={x0 - 16} y2={gY - 3} stroke={CAD_COLORS.drain} strokeWidth="2.6" />
      <rect x={x0 + W + 12} y={yEave - 2} width="8" height="7" fill={CAD_COLORS.drain} />
      <line x1={x0 + W + 16} y1={yEave + 5} x2={x0 + W + 16} y2={gY - 3} stroke={CAD_COLORS.drain} strokeWidth="2.6" />

      {/* LED Floodlights mounted on sides angled inward */}
      {[x0 + 54, x0 + W - 54].map((lx, idx) => (
        <g key={idx}>
          <rect x={lx - 9} y={yEave + 16} width="18" height="8" rx="1" fill={CAD_COLORS.elec} stroke={CAD_COLORS.ink} strokeWidth="0.9" />
          <polygon
            points={`${lx},${yEave + 24} ${idx === 0 ? lx + 170 : lx - 170},${gY - 5} ${idx === 0 ? lx + 30 : lx - 30},${gY - 5}`}
            fill="#fef08a"
            opacity="0.22"
          />
        </g>
      ))}
      <text x={x0 + 68} y={yEave + 38} fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.elec}>
        LED FLOODLIGHT
      </text>
      <text x={x0 + W - 138} y={yEave + 38} fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.elec}>
        LED FLOODLIGHT
      </text>

      {/* Side safety netting lines */}
      <line x1={x0 + 6} y1={yEave + 16} x2={x0 + 6} y2={gY - 5} stroke={CAD_COLORS.net} strokeWidth="1.5" strokeDasharray="4 2" />
      <line x1={x0 + W - 6} y1={yEave + 16} x2={x0 + W - 6} y2={gY - 5} stroke={CAD_COLORS.net} strokeWidth="1.5" strokeDasharray="4 2" />

      {/* Ball arc illustration */}
      <path d={`M ${x0 + 130} ${gY - 5} Q ${xMid} ${yEave - 45} ${x0 + W - 110} ${gY - 5}`} fill="none" stroke={CAD_COLORS.tbc} strokeWidth="1.4" strokeDasharray="5 4" />
      <text x={xMid} y={yEave + 54} textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
        ⚠ LOBBED BALL CAN HIT TRUSS @ 13 ft CLEAR HEIGHT
      </text>

      {/* Player height silhouette for scale (5'-8") */}
      <g fill={CAD_COLORS.inkLight}>
        <circle cx={xMid - 40} cy={gY - 46} r="4.5" />
        <rect x={xMid - 44} y={gY - 40} width="8" height="22" rx="2" />
        <line x1={xMid - 42} y1={gY - 18} x2={xMid - 42} y2={gY - 5} stroke={CAD_COLORS.inkLight} strokeWidth="2.5" />
        <line x1={xMid - 38} y1={gY - 18} x2={xMid - 38} y2={gY - 5} stroke={CAD_COLORS.inkLight} strokeWidth="2.5" />
        <text x={xMid - 40} y={gY - 55} textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace">
          5′-8″
        </text>
      </g>

      {/* Dimensions */}
      <DimLine x1={x0} y1={gY - 5} x2={x0 + W} y2={gY - 5} label="63′-0″ (19.20 m) CLEAR SPAN" offset={88} orientation="h" />
      <DimLine x1={x0 + 46} y1={yEave + 14} x2={x0 + 46} y2={gY - 5} label="≈11′-4″" subLabel="NET CLEAR" offset={-20} orientation="v" color={CAD_COLORS.ink} fontSize={7.8} />
      <DimLine x1={x0} y1={yEave} x2={x0} y2={gY} label="≈13′-0″" subLabel="COLUMN" offset={-48} orientation="v" color={CAD_COLORS.ink} fontSize={8} />

      {/* Right-hand Engineering Assessment Panel */}
      <g transform="translate(686, 62)">
        <rect x="0" y="0" width="272" height="445" fill={CAD_COLORS.bgTint} stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <rect x="0" y="0" width="272" height="26" fill={CAD_COLORS.ink} />
        <text x="136" y="16" textAnchor="middle" fontSize="9.2" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#ffffff">
          CLEAR HEIGHT ASSESSMENT
        </text>

        <g transform="translate(14, 46)" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <text x="0" y="0" fontWeight="700" fill={CAD_COLORS.tbc}>VERDICT: 13′-0″ IS MARGINAL / LOW</text>
          <line x1="0" y1="6" x2="244" y2="6" stroke={CAD_COLORS.ink} strokeWidth="0.7" />

          <text x="0" y="24" fontWeight="700">1. Ball Flight Clearance</text>
          <text x="0" y="38" fill={CAD_COLORS.inkLight}>Truss depth (~1.5–2 ft) reduces</text>
          <text x="0" y="50" fill={CAD_COLORS.inkLight}>clear height to ~11.0–11.5 ft.</text>
          <text x="0" y="62" fill={CAD_COLORS.inkLight}>High clears &amp; lobs hit bottom chord.</text>

          <text x="0" y="84" fontWeight="700">2. LED Lighting &amp; Glare</text>
          <text x="0" y="98" fill={CAD_COLORS.inkLight}>150–200W floodlights at ~11.5 ft</text>
          <text x="0" y="110" fill={CAD_COLORS.inkLight}>cause glare and uneven shadows.</text>
          <text x="0" y="122" fill={CAD_COLORS.inkLight}>Rec. mount: 18–21 ft (5.5–6.4 m).</text>

          <text x="0" y="144" fontWeight="700">3. Kathmandu Climate &amp; Airflow</text>
          <text x="0" y="158" fill={CAD_COLORS.inkLight}>Higher roof volume vents trapped</text>
          <text x="0" y="170" fill={CAD_COLORS.inkLight}>summer heat &amp; reduces humidity</text>
          <text x="0" y="182" fill={CAD_COLORS.inkLight}>above artificial turf infill.</text>

          <text x="0" y="204" fontWeight="700">4. Seismic &amp; Wind Impact</text>
          <text x="0" y="218" fill={CAD_COLORS.inkLight}>Raising eave to 18 ft increases</text>
          <text x="0" y="230" fill={CAD_COLORS.inkLight}>moment on columns &amp; footings.</text>
          <text x="0" y="242" fill={CAD_COLORS.inkLight}>Must check per NBC 105 / NBC 104.</text>

          <rect x="0" y="262" width="244" height="72" fill="#ecfdf5" stroke={CAD_COLORS.turf} strokeWidth="1" />
          <text x="10" y="279" fontWeight="700" fill={CAD_COLORS.turf}>RECOMMENDED OPTION (TBC)</text>
          <text x="10" y="294">• Eave Column: 18′-0″ to 20′-0″</text>
          <text x="10" y="308">• Ridge Height: ~24′-6″ to 26′-6″</text>
          <text x="10" y="322">• Note: Adds steel &amp; footing cost</text>

          <text x="0" y="362" fontWeight="700" fill={CAD_COLORS.tbc}>STRUCTURAL NOTE</text>
          <text x="0" y="376" fill={CAD_COLORS.inkLight}>All truss chords, webs, purlins,</text>
          <text x="0" y="388" fill={CAD_COLORS.inkLight}>column sections &amp; pad footings are</text>
          <text x="0" y="400" fontWeight="700" fill={CAD_COLORS.tbc}>INDICATIVE ONLY — SIZE TBC.</text>
        </g>
      </g>

      <TbcNote x={110} y={536} width={330} text="SEE S02 &amp; S03 FOR CONCEPT TRUSS &amp; FOOTING DETAILS (TBC)" />
    </svg>
  );
};
