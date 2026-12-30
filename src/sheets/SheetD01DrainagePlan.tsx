import React from 'react';
import { CAD_COLORS, DimLine, HatchDefs, TbcNote } from '../components/svgHelpers';
import { PROJECT } from '../data/projectData';

/**
 * Sheet D01 — Roof & Ground Drainage Plan (Kathmandu Monsoon Protection)
 */
export const SheetD01DrainagePlan: React.FC = () => {
  const S = 6.0;
  const bx = 108;
  const by = 92;
  const bw = PROJECT.lengthFt * S; // 624
  const bh = PROJECT.widthFt * S;  // 378

  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      <text x="108" y="34" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        ROOF RAINWATER, PERIMETER DRAINAGE &amp; MONSOON SITE GRADING PLAN
      </text>

      {/* Graded apron around building */}
      <rect x={bx - 30} y={by - 30} width={bw + 60} height={bh + 60} fill="#f0f9ff" stroke={CAD_COLORS.drain} strokeWidth="1" strokeDasharray="6 3" />
      {/* Perimeter U-Channel Grate Drain */}
      <rect x={bx - 12} y={by - 12} width={bw + 24} height={bh + 24} fill="none" stroke={CAD_COLORS.drain} strokeWidth="5" />
      <rect x={bx - 12} y={by - 12} width={bw + 24} height={bh + 24} fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="6 4" />

      {/* Building Roof Plan */}
      <rect x={bx} y={by} width={bw} height={bh} fill="#e0f2fe" stroke={CAD_COLORS.ink} strokeWidth="2" />
      {/* Ridge line */}
      <line x1={bx} y1={by + bh / 2} x2={bx + bw} y2={by + bh / 2} stroke={CAD_COLORS.steel} strokeWidth="2.8" />
      <text x={bx + bw / 2} y={by + bh / 2 - 8} textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.steel}>
        ROOF RIDGE — DOUBLE PITCH (~11.5° SLOPE TBC)
      </text>

      {/* Roof runoff arrows */}
      {[0.18, 0.38, 0.62, 0.82].map((f) => {
        const ax = bx + bw * f;
        return (
          <g key={f} stroke={CAD_COLORS.drain} strokeWidth="2">
            <line x1={ax} y1={by + bh * 0.42} x2={ax} y2={by + 16} markerEnd="url(#arrow-blue)" />
            <line x1={ax} y1={by + bh * 0.58} x2={ax} y2={by + bh - 16} markerEnd="url(#arrow-blue)" />
          </g>
        );
      })}

      {/* Eaves Gutters */}
      <rect x={bx} y={by - 6} width={bw} height="6" fill={CAD_COLORS.drain} />
      <rect x={bx} y={by + bh} width={bw} height="6" fill={CAD_COLORS.drain} />

      {/* 8 Rainwater Downpipes (4 per side) */}
      {[0, 1 / 3, 2 / 3, 1].map((f, i) => {
        const dx = bx + bw * f;
        return (
          <g key={i}>
            <circle cx={dx} cy={by - 6} r="6.5" fill="#0369a1" stroke="#ffffff" strokeWidth="1.2" />
            <text x={dx} y={by - 18} textAnchor="middle" fontSize="6.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#0369a1">
              RWP
            </text>
            <circle cx={dx} cy={by + bh + 6} r="6.5" fill="#0369a1" stroke="#ffffff" strokeWidth="1.2" />
            <text x={dx} y={by + bh + 24} textAnchor="middle" fontSize="6.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#0369a1">
              RWP
            </text>
          </g>
        );
      })}

      {/* Catch basins / Inspection chambers */}
      {[
        [bx - 12, by + bh + 12],
        [bx + bw + 12, by + bh + 12],
        [bx + bw + 12, by - 12],
      ].map(([cx, cy], i) => (
        <rect key={i} x={cx - 8} y={cy - 8} width="16" height="16" fill="#ffffff" stroke={CAD_COLORS.drain} strokeWidth="2" />
      ))}

      {/* Discharge to Municipal Storm Drain / Soak Pit */}
      <line x1={bx + bw + 20} y1={by + bh + 12} x2={bx + bw + 44} y2={by + bh + 12} stroke={CAD_COLORS.drain} strokeWidth="2.8" markerEnd="url(#arrow-blue)" />
      <text x={bx + bw + 32} y={by + bh + 44} textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.drain}>
        TO STORM
      </text>
      <text x={bx + bw + 32} y={by + bh + 53} textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.drain}>
        DRAIN (TBC)
      </text>

      {/* Optional Rainwater Harvesting Tank */}
      <rect x={bx - 26} y={by + bh + 44} width="142" height="32" rx="3" fill="#e0f2fe" stroke={CAD_COLORS.drain} strokeWidth="1.3" strokeDasharray="4 2" />
      <text x={bx + 45} y={by + bh + 63} textAnchor="middle" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.drain}>
        OPT. RWH TANK (TBC)
      </text>

      {/* Site Grading slope notes */}
      <text x={bx + bw / 2} y={by - 36} textAnchor="middle" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.drain}>
        ▲ SITE GRADING: MIN. 0.5%–1.0% FALL AWAY FROM BUILDING ON ALL SIDES (TBC)
      </text>

      <DimLine x1={bx} y1={by} x2={bx} y2={by + bh} label="63′-0″ (19.20 m)" offset={-58} orientation="v" />
      <DimLine x1={bx} y1={by} x2={bx + bw} y2={by} label="104′-0″ (31.70 m)" offset={-54} orientation="h" />

      {/* Right-hand Kathmandu Monsoon Design Panel */}
      <g transform="translate(772, 56)">
        <rect x="0" y="0" width="190" height="470" fill={CAD_COLORS.bgTint} stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <rect x="0" y="0" width="190" height="24" fill={CAD_COLORS.ink} />
        <text x="95" y="15" textAnchor="middle" fontSize="8.6" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#ffffff">
          MONSOON PROTECTION
        </text>
        <g transform="translate(12, 44)" fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <text x="0" y="0" fontWeight="700" fill={CAD_COLORS.drain}>KATHMANDU RAINFALL</text>
          <text x="0" y="15" fill={CAD_COLORS.inkLight}>• Heavy June–Sept monsoon</text>
          <text x="0" y="28" fill={CAD_COLORS.inkLight}>  bursts (~1,400 mm/yr avg).</text>
          <text x="0" y="41" fill={CAD_COLORS.inkLight}>• Roof collects ~609 m² of</text>
          <text x="0" y="54" fill={CAD_COLORS.inkLight}>  intense peak runoff!</text>

          <line x1="0" y1="68" x2="166" y2="68" stroke={CAD_COLORS.ink} strokeWidth="0.7" />
          <text x="0" y="86" fontWeight="700">KEY PROVISIONS (TBC)</text>
          <text x="0" y="102">1. Generous eaves gutters</text>
          <text x="0" y="114" fill={CAD_COLORS.inkLight}>   w/ leaf guards &amp; brackets</text>
          <text x="0" y="130">2. Min. 8 RWPs (Ø110–150mm)</text>
          <text x="0" y="142" fill={CAD_COLORS.inkLight}>   direct to perimeter drain</text>
          <text x="0" y="158">3. Raised floor plinth</text>
          <text x="0" y="170" fill={CAD_COLORS.inkLight}>   ≥150–300 mm above road</text>
          <text x="0" y="186">4. Perimeter U-drain grate</text>
          <text x="0" y="198" fill={CAD_COLORS.inkLight}>   to stop sheet inflow</text>
          <text x="0" y="214">5. Eave overhang (~0.6–0.9m)</text>
          <text x="0" y="226" fill={CAD_COLORS.inkLight}>   reduces wind-driven rain</text>
          <text x="0" y="242">6. Silt trap before storm</text>
          <text x="0" y="254" fill={CAD_COLORS.inkLight}>   connection / soak pit</text>

          <line x1="0" y1="272" x2="166" y2="272" stroke={CAD_COLORS.ink} strokeWidth="0.7" />
          <text x="0" y="290" fontWeight="700" fill={CAD_COLORS.tbc}>DESIGN CHECKS TBC</text>
          <text x="0" y="305" fill={CAD_COLORS.inkLight}>• Confirm nearest municipal</text>
          <text x="0" y="317" fill={CAD_COLORS.inkLight}>  storm drain invert level</text>
          <text x="0" y="329" fill={CAD_COLORS.inkLight}>• Size gutters &amp; pipes per</text>
          <text x="0" y="341" fill={CAD_COLORS.inkLight}>  peak mm/hr design storm</text>
          <text x="0" y="353" fill={CAD_COLORS.inkLight}>• Add RWH tank if water</text>
          <text x="0" y="365" fill={CAD_COLORS.inkLight}>  supply is constrained</text>
        </g>

        <TbcNote x={10} y={432} width={170} text="PIPE Ø &amp; SLOPES — TBC" />
      </g>
    </svg>
  );
};
