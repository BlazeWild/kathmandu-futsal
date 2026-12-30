import React from 'react';
import { CAD_COLORS, DimLine, GridBubble, HatchDefs, NorthArrow, TbcNote } from '../components/svgHelpers';
import { PROJECT } from '../data/projectData';

/**
 * Sheet A01 — Architectural Site & Floor Plan
 * Scale: 1 ft = 5.4 px (approx). Building: 104 ft × 63 ft (561.6 × 340.2 px)
 */
export const SheetA01SiteFloorPlan: React.FC = () => {
  const S = 5.2; // px per ft
  const bx = 135;
  const by = 82;
  const bw = PROJECT.lengthFt * S; // 540.8
  const bh = PROJECT.widthFt * S;  // 327.6
  const rx = PROJECT.endRunoffFt * S;
  const ry = PROJECT.sideRunoffFt * S;
  const cx = bx + rx;
  const cy = by + ry;
  const cw = PROJECT.courtLengthFt * S;
  const ch = PROJECT.courtWidthFt * S;

  // Grid positions along X (7 frames: A-G)
  const bayPx = bw / 6;
  // Parking outside main building (south side)
  const parkY = by + bh + 34;
  const parkH = 112;

  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      {/* Outer site boundary (conceptual) */}
      <rect x="85" y="42" width="665" height="530" fill="#f9fbfd" stroke={CAD_COLORS.ink} strokeWidth="1.2" strokeDasharray="10 4 2 4" />
      <text x="95" y="55" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
        CONCEPTUAL SITE BOUNDARY (ACTUAL SURVEYED PLOT DIMENSIONS TO BE CONFIRMED)
      </text>

      {/* Road on bottom / south */}
      <rect x="85" y="566" width="665" height="28" fill="#e2e8f0" stroke={CAD_COLORS.inkLight} strokeWidth="0.9" />
      <text x="418" y="584" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.inkLight}>
        EXISTING ACCESS ROAD (WIDTH &amp; SETBACK TO BE CONFIRMED)
      </text>

      {/* Grid Lines X (A-G) */}
      {PROJECT.gridLabelsX.map((lbl, i) => {
        const gx = bx + i * bayPx;
        return (
          <g key={lbl}>
            <line x1={gx} y1={by - 20} x2={gx} y2={by + bh + 18} stroke={CAD_COLORS.grid} strokeWidth="0.6" strokeDasharray="6 3" />
            <GridBubble cx={gx} cy={by - 28} label={lbl} r={8.5} />
          </g>
        );
      })}
      {/* Grid Lines Y (1-2) */}
      {[by, by + bh].map((gy, idx) => (
        <g key={idx}>
          <line x1={bx - 22} y1={gy} x2={bx + bw + 20} y2={gy} stroke={CAD_COLORS.grid} strokeWidth="0.6" strokeDasharray="6 3" />
          <GridBubble cx={bx - 30} cy={gy} label={String(idx + 1)} r={8.5} />
        </g>
      ))}

      {/* Perimeter U-channel drainage around main building */}
      <rect x={bx - 9} y={by - 9} width={bw + 18} height={bh + 18} fill="none" stroke={CAD_COLORS.drain} strokeWidth="2.5" strokeDasharray="5 2" />
      <text x={bx + bw + 14} y={by + 16} fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.drain}>
        PERIMETER
      </text>
      <text x={bx + bw + 14} y={by + 25} fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.drain}>
        DRAIN CH.
      </text>

      {/* Main Covered Building Footprint (104 ft × 63 ft) */}
      <rect x={bx} y={by} width={bw} height={bh} fill={CAD_COLORS.turfRunoff} stroke={CAD_COLORS.ink} strokeWidth="2.2" />

      {/* Safety netting outline along perimeter */}
      <rect x={bx + 2} y={by + 2} width={bw - 4} height={bh - 4} fill="none" stroke={CAD_COLORS.net} strokeWidth="1.6" strokeDasharray="4 2" />

      {/* Actual playing court area (92 ft × 52 ft) */}
      <rect x={cx} y={cy} width={cw} height={ch} fill={CAD_COLORS.turfFill} stroke={CAD_COLORS.turf} strokeWidth="1.8" />

      {/* Pitch white markings */}
      <g stroke="#ffffff" strokeWidth="2" fill="none">
        {/* Touch/Goal lines */}
        <rect x={cx} y={cy} width={cw} height={ch} />
        {/* Centre line & circle (R=3m ≈ 9.84 ft) */}
        <line x1={cx + cw / 2} y1={cy} x2={cx + cw / 2} y2={cy + ch} />
        <circle cx={cx + cw / 2} cy={cy + ch / 2} r={9.84 * S} />
        {/* Left penalty arc (conceptual 6m radius) */}
        <path d={`M ${cx} ${cy + ch / 2 - 19.68 * S} A ${19.68 * S * 0.72} ${19.68 * S * 0.72} 0 0 1 ${cx} ${cy + ch / 2 + 19.68 * S}`} />
        {/* Right penalty arc */}
        <path d={`M ${cx + cw} ${cy + ch / 2 - 19.68 * S} A ${19.68 * S * 0.72} ${19.68 * S * 0.72} 0 0 0 ${cx + cw} ${cy + ch / 2 + 19.68 * S}`} />
      </g>
      {/* Centre & penalty spots */}
      <circle cx={cx + cw / 2} cy={cy + ch / 2} r="3" fill="#ffffff" />
      <circle cx={cx + 19.68 * S * 0.72} cy={cy + ch / 2} r="2.2" fill="#ffffff" />
      <circle cx={cx + cw - 19.68 * S * 0.72} cy={cy + ch / 2} r="2.2" fill="#ffffff" />

      {/* Goals (3m ≈ 9.84ft wide × 1m ≈ 3.28ft deep) */}
      <rect x={cx - 3.3 * S} y={cy + ch / 2 - (9.84 * S) / 2} width={3.3 * S} height={9.84 * S} fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1.4" />
      <rect x={cx + cw} y={cy + ch / 2 - (9.84 * S) / 2} width={3.3 * S} height={9.84 * S} fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1.4" />

      {/* Structural Columns (14 nos. along Grid 1 & 2) */}
      {PROJECT.gridLabelsX.map((lbl, i) => {
        const gx = bx + i * bayPx;
        return (
          <g key={lbl}>
            <rect x={gx - 5} y={by - 5} width="10" height="10" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="0.9" />
            <rect x={gx - 5} y={by + bh - 5} width="10" height="10" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="0.9" />
          </g>
        );
      })}

      {/* Court centre label */}
      <rect x={cx + cw / 2 - 110} y={cy + ch / 2 - 30} width="220" height="60" rx="3" fill="#ffffff" opacity="0.88" stroke={CAD_COLORS.turf} strokeWidth="0.9" />
      <text x={cx + cw / 2} y={cy + ch / 2 - 11} textAnchor="middle" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        5-A-SIDE ARTIFICIAL TURF COURT
      </text>
      <text x={cx + cw / 2} y={cy + ch / 2 + 4} textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.turf}>
        Playing Area: 92′-0″ × 52′-0″ (4,784 sq. ft.)
      </text>
      <text x={cx + cw / 2} y={cy + ch / 2 + 18} textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc}>
        Turf: 40 mm or 50 mm OPTION — TBC
      </text>

      {/* Main Entrance / Player Access & Waiting Area (outside south side wall) */}
      <rect x={bx + 20} y={by + bh + 1} width="132" height="24" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="1" />
      <text x={bx + 86} y={by + bh + 16} textAnchor="middle" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        WAITING / BENCH ZONE
      </text>

      {/* Main Entrance double gate */}
      <rect x={bx + 178} y={by + bh - 4} width="34" height="10" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
      <path d={`M ${bx + 178} ${by + bh + 2} A 17 17 0 0 0 ${bx + 195} ${by + bh + 18}`} fill="none" stroke={CAD_COLORS.ink} strokeWidth="0.9" />
      <path d={`M ${bx + 212} ${by + bh + 2} A 17 17 0 0 1 ${bx + 195} ${by + bh + 18}`} fill="none" stroke={CAD_COLORS.ink} strokeWidth="0.9" />
      <text x={bx + 195} y={by + bh + 29} textAnchor="middle" fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        MAIN ENTRY / PLAYER ACCESS
      </text>

      {/* Emergency Exit (east end / north-east) */}
      <rect x={bx + bw - 5} y={by + bh - 55} width="10" height="26" fill="#fee2e2" stroke={CAD_COLORS.tbc} strokeWidth="1.2" />
      <text x={bx + bw + 14} y={by + bh - 39} fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
        EMERG. EXIT
      </text>
      <text x={bx + bw + 14} y={by + bh - 30} fontSize="6.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc}>
        (OUTWARD SWING)
      </text>

      {/* Service / Maintenance Access Gate (west end) */}
      <rect x={bx - 5} y={by + 28} width="10" height="32" fill="#e0f2fe" stroke={CAD_COLORS.ink} strokeWidth="1.1" />
      <text x={bx - 12} y={by + 42} textAnchor="end" fontSize="6.8" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill={CAD_COLORS.ink}>
        MAINT.
      </text>
      <text x={bx - 12} y={by + 50} textAnchor="end" fontSize="6.8" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill={CAD_COLORS.ink}>
        ACCESS
      </text>

      {/* Designated Parking Area outside main structure (south) */}
      <rect x={bx} y={parkY} width={bw} height={parkH} fill="url(#hatch-paver)" stroke={CAD_COLORS.ink} strokeWidth="1.3" />
      {/* Car stalls */}
      {[0, 1, 2, 3, 4].map((k) => {
        const sx = bx + 20 + k * 66;
        return (
          <g key={k}>
            <rect x={sx} y={parkY + 18} width="52" height="76" fill="#ffffff" opacity="0.65" stroke={CAD_COLORS.inkLight} strokeWidth="0.9" strokeDasharray="3 2" />
            <text x={sx + 26} y={parkY + 58} textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
              CAR {k + 1}
            </text>
          </g>
        );
      })}
      {/* Motorbike / Scooter bay */}
      <rect x={bx + 365} y={parkY + 18} width="155" height="76" fill="#ffffff" opacity="0.65" stroke={CAD_COLORS.inkLight} strokeWidth="0.9" strokeDasharray="3 2" />
      <text x={bx + 442} y={parkY + 52} textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.inkLight}>
        2-WHEELER / BIKE
      </text>
      <text x={bx + 442} y={parkY + 64} textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
        PARKING (~12–16 BIKES)
      </text>
      <text x={bx + 270} y={parkY + 13} textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        DESIGNATED PARKING AREA (OUTSIDE MAIN STRUCTURE — LAYOUT &amp; CAPACITY TBC)
      </text>

      {/* Main Exterior Dimensions */}
      <DimLine x1={bx} y1={by} x2={bx + bw} y2={by} label="104′-0″ (31.70 m) OVERALL BUILDING LENGTH" offset={-45} orientation="h" />
      <DimLine x1={bx} y1={by} x2={bx} y2={by + bh} label="63′-0″ (19.20 m)" subLabel="TOTAL WIDTH" offset={-58} orientation="v" />
      <DimLine x1={cx} y1={cy + ch} x2={cx + cw} y2={cy + ch} label="92′-0″ (28.04 m) PLAYING COURT" offset={-18} orientation="h" color={CAD_COLORS.turf} fontSize={8.5} />

      {/* Right-hand Site Summary & Legend Panel */}
      <g transform="translate(768, 42)">
        <rect x="0" y="0" width="194" height="530" fill={CAD_COLORS.bgTint} stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <rect x="0" y="0" width="194" height="24" fill={CAD_COLORS.ink} />
        <text x="97" y="15" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#ffffff">
          SITE DATA &amp; LEGEND
        </text>

        {/* North arrow */}
        <NorthArrow x={97} y={66} scale={0.95} />

        {/* Area Schedule */}
        <g transform="translate(12, 118)" fontSize="8.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <text x="0" y="0" fontWeight="700" fontSize="8.8">KEY AREAS (SKETCH PRESERVED)</text>
          <line x1="0" y1="5" x2="170" y2="5" stroke={CAD_COLORS.ink} strokeWidth="0.8" />
          <text x="0" y="20">Main Footprint: 104′ × 63′</text>
          <text x="0" y="33" fill={CAD_COLORS.inkLight}>  = 6,552 sq. ft. (608.7 m²)</text>
          <text x="0" y="50">Playing Court: 92′ × 52′</text>
          <text x="0" y="63" fill={CAD_COLORS.turf}>  = 4,784 sq. ft. (444.5 m²)</text>
          <text x="0" y="80">Safety Runoff (end/side):</text>
          <text x="0" y="93" fill={CAD_COLORS.inkLight}>  6′-0″ end / 5′-6″ side</text>
          <text x="0" y="110">Pillar Height (sketch):</text>
          <text x="0" y="123" fill={CAD_COLORS.tbc}>  ≈13′-0″ (3.96 m) — TBC</text>
          <text x="0" y="140">Parking Zone (exterior):</text>
          <text x="0" y="153" fill={CAD_COLORS.inkLight}>  ~2,496 sq. ft. (concept)</text>
        </g>

        {/* Legend */}
        <g transform="translate(12, 300)" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <text x="0" y="0" fontWeight="700" fontSize="8.8">LEGEND</text>
          <line x1="0" y1="5" x2="170" y2="5" stroke={CAD_COLORS.ink} strokeWidth="0.8" />

          <rect x="0" y="14" width="16" height="10" fill={CAD_COLORS.turfFill} stroke={CAD_COLORS.turf} strokeWidth="1" />
          <text x="23" y="22">Playing Court Turf</text>

          <rect x="0" y="31" width="16" height="10" fill={CAD_COLORS.turfRunoff} stroke={CAD_COLORS.net} strokeWidth="1" strokeDasharray="3 1" />
          <text x="23" y="39">Safety Runoff &amp; Netting</text>

          <rect x="0" y="48" width="12" height="10" fill={CAD_COLORS.steel} />
          <text x="23" y="56">Steel Column (size TBC)</text>

          <line x1="0" y1="70" x2="16" y2="70" stroke={CAD_COLORS.drain} strokeWidth="2.5" strokeDasharray="4 2" />
          <text x="23" y="73">Perimeter Drain Channel</text>

          <rect x="0" y="83" width="16" height="10" fill="url(#hatch-paver)" stroke={CAD_COLORS.inkLight} strokeWidth="0.7" />
          <text x="23" y="91">Exterior Paved Parking</text>

          <rect x="0" y="100" width="16" height="10" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="0.7" />
          <text x="23" y="108">Player Waiting / Benches</text>
        </g>

        <TbcNote x={10} y={442} width={174} text="ROOF NOTE: 32' × 3 (TBC)" />
        <TbcNote x={10} y={466} width={174} text="NET: 24/FT & 5 YR (TBC)" />
        <TbcNote x={10} y={490} width={174} text="MAINT: NPR 6,000 (TBC)" />
      </g>
    </svg>
  );
};
