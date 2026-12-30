import React from 'react';
import { CAD_COLORS, DimLine, GridBubble, HatchDefs, TbcNote } from '../components/svgHelpers';
import { PROJECT } from '../data/projectData';

/**
 * Sheet A02 — Dimensioned Futsal Court Layout
 * Distinguishes total building footprint (104' × 63') from actual playing court (92' × 52').
 */
export const SheetA02CourtLayout: React.FC = () => {
  const S = 7.0; // px per ft
  const bx = 98;
  const by = 88;
  const bw = PROJECT.lengthFt * S; // 728
  const bh = PROJECT.widthFt * S;  // 441
  const rx = PROJECT.endRunoffFt * S; // 42
  const ry = PROJECT.sideRunoffFt * S; // 38.5
  const cx = bx + rx;
  const cy = by + ry;
  const cw = PROJECT.courtLengthFt * S; // 644
  const ch = PROJECT.courtWidthFt * S;  // 364

  const bayPx = bw / 6;
  const goalW = 9.84 * S;  // 3.0 m
  const goalD = 3.28 * S;  // 1.0 m
  const centerR = 9.84 * S; // 3.0 m
  const penR = 19.68 * S * 0.72; // scaled to comfortably illustrate 6 m arc inside 15.85 m width

  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      {/* Grids */}
      {PROJECT.gridLabelsX.map((lbl, i) => {
        const gx = bx + i * bayPx;
        return (
          <g key={lbl}>
            <line x1={gx} y1={by - 20} x2={gx} y2={by + bh + 18} stroke={CAD_COLORS.grid} strokeWidth="0.55" strokeDasharray="6 3" />
            <GridBubble cx={gx} cy={by - 30} label={lbl} r={8.5} />
          </g>
        );
      })}
      {[by, by + bh].map((gy, idx) => (
        <g key={idx}>
          <line x1={bx - 20} y1={gy} x2={bx + bw + 18} y2={gy} stroke={CAD_COLORS.grid} strokeWidth="0.55" strokeDasharray="6 3" />
          <GridBubble cx={bx - 30} cy={gy} label={String(idx + 1)} r={8.5} />
        </g>
      ))}

      {/* Building footprint (104 x 63 ft) */}
      <rect x={bx} y={by} width={bw} height={bh} fill={CAD_COLORS.turfRunoff} stroke={CAD_COLORS.ink} strokeWidth="2.4" />
      {/* Perimeter safety netting zone */}
      <rect x={bx + 3} y={by + 3} width={bw - 6} height={bh - 6} fill="none" stroke={CAD_COLORS.net} strokeWidth="1.6" strokeDasharray="5 3" />

      {/* Steel Columns */}
      {PROJECT.gridLabelsX.map((lbl, i) => {
        const gx = bx + i * bayPx;
        return (
          <g key={lbl}>
            <rect x={gx - 5.5} y={by - 5.5} width="11" height="11" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="0.9" />
            <rect x={gx - 5.5} y={by + bh - 5.5} width="11" height="11" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="0.9" />
          </g>
        );
      })}

      {/* Playing court (92 x 52 ft) */}
      <rect x={cx} y={cy} width={cw} height={ch} fill={CAD_COLORS.turfFill} stroke={CAD_COLORS.turf} strokeWidth="2" />

      {/* White FIFA-style pitch markings */}
      <g stroke="#ffffff" strokeWidth="2.8" fill="none">
        <rect x={cx} y={cy} width={cw} height={ch} />
        <line x1={cx + cw / 2} y1={cy} x2={cx + cw / 2} y2={cy + ch} />
        <circle cx={cx + cw / 2} cy={cy + ch / 2} r={centerR} />
        {/* Penalty areas */}
        <path d={`M ${cx} ${cy + ch / 2 - penR} A ${penR} ${penR} 0 0 1 ${cx} ${cy + ch / 2 + penR}`} />
        <path d={`M ${cx + cw} ${cy + ch / 2 - penR} A ${penR} ${penR} 0 0 0 ${cx + cw} ${cy + ch / 2 + penR}`} />
        {/* Corner arcs */}
        <path d={`M ${cx + 9} ${cy} A 9 9 0 0 1 ${cx} ${cy + 9}`} />
        <path d={`M ${cx + cw - 9} ${cy} A 9 9 0 0 0 ${cx + cw} ${cy + 9}`} />
        <path d={`M ${cx + 9} ${cy + ch} A 9 9 0 0 0 ${cx} ${cy + ch - 9}`} />
        <path d={`M ${cx + cw - 9} ${cy + ch} A 9 9 0 0 1 ${cx + cw} ${cy + ch - 9}`} />
      </g>

      {/* Spots */}
      <circle cx={cx + cw / 2} cy={cy + ch / 2} r="4" fill="#ffffff" />
      <circle cx={cx + penR} cy={cy + ch / 2} r="3.2" fill="#ffffff" />
      <circle cx={cx + cw - penR} cy={cy + ch / 2} r="3.2" fill="#ffffff" />
      {/* 10m Second penalty spots */}
      <circle cx={cx + 228} cy={cy + ch / 2} r="2.8" fill="#ffffff" stroke={CAD_COLORS.inkLight} strokeWidth="0.6" />
      <circle cx={cx + cw - 228} cy={cy + ch / 2} r="2.8" fill="#ffffff" stroke={CAD_COLORS.inkLight} strokeWidth="0.6" />

      {/* Goals (3.00 m × 2.00 m high × 1.00 m deep) */}
      <g>
        <rect x={cx - goalD} y={cy + ch / 2 - goalW / 2} width={goalD} height={goalW} fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1.6" />
        <line x1={cx - goalD} y1={cy + ch / 2 - goalW / 2} x2={cx} y2={cy + ch / 2 + goalW / 2} stroke={CAD_COLORS.inkLight} strokeWidth="0.5" strokeDasharray="2 2" />
        <text x={cx - goalD - 4} y={cy + ch / 2} textAnchor="end" fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink} transform={`rotate(-90 ${cx - goalD - 4} ${cy + ch / 2})`}>
          GOAL 3.0m × 2.0m
        </text>
      </g>
      <g>
        <rect x={cx + cw} y={cy + ch / 2 - goalW / 2} width={goalD} height={goalW} fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1.6" />
        <line x1={cx + cw} y1={cy + ch / 2 - goalW / 2} x2={cx + cw + goalD} y2={cy + ch / 2 + goalW / 2} stroke={CAD_COLORS.inkLight} strokeWidth="0.5" strokeDasharray="2 2" />
      </g>

      {/* Substitution zones on south touchline */}
      <rect x={cx + cw / 2 - 110} y={cy + ch - 4} width="60" height="8" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="0.9" />
      <rect x={cx + cw / 2 + 50} y={cy + ch - 4} width="60" height="8" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="0.9" />
      <text x={cx + cw / 2 - 80} y={cy + ch + 17} textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
        SUB ZONE A
      </text>
      <text x={cx + cw / 2 + 80} y={cy + ch + 17} textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
        SUB ZONE B
      </text>

      {/* Annotations inside court */}
      <text x={cx + cw / 2} y={cy + ch / 2 - centerR - 8} textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        CENTRE CIRCLE R = 3.00 m (9′-10″)
      </text>
      <text x={cx + penR + 10} y={cy + ch / 2 - penR + 18} fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        PENALTY AREA (R = 6.0 m ref.)
      </text>
      <text x={cx + 228} y={cy + ch / 2 - 10} textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
        10m 2nd PEN. SPOT
      </text>
      <text x={cx + cw / 2} y={cy + 20} textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.turf}>
        ACTUAL PLAYING AREA = 92′-0″ × 52′-0″ (28.04 m × 15.85 m = 4,784 sq. ft.)
      </text>
      <text x={bx + bw / 2} y={by + 19} textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill={CAD_COLORS.net}>
        TOTAL COVERED BUILDING FOOTPRINT = 104′-0″ × 63′-0″ (31.70 m × 19.20 m = 6,552 sq. ft.)
      </text>

      {/* Dimension Lines */}
      <DimLine x1={bx} y1={by} x2={bx + bw} y2={by} label="104′-0″ (31.70 m) TOTAL FOOTPRINT" offset={-52} orientation="h" />
      <DimLine x1={bx} y1={by + bh} x2={bx + rx} y2={by + bh} label="6′-0″" subLabel="1.83m" offset={22} orientation="h" color={CAD_COLORS.net} fontSize={8} />
      <DimLine x1={cx} y1={by + bh} x2={cx + cw} y2={by + bh} label="92′-0″ (28.04 m) COURT LENGTH" offset={22} orientation="h" color={CAD_COLORS.turf} fontSize={9} />
      <DimLine x1={cx + cw} y1={by + bh} x2={bx + bw} y2={by + bh} label="6′-0″" subLabel="1.83m" offset={22} orientation="h" color={CAD_COLORS.net} fontSize={8} />

      <DimLine x1={bx} y1={by} x2={bx} y2={by + bh} label="63′-0″ (19.20 m) TOTAL" offset={-56} orientation="v" />
      <DimLine x1={bx + bw} y1={by} x2={bx + bw} y2={cy} label="5′-6″" offset={26} orientation="v" color={CAD_COLORS.net} fontSize={8} />
      <DimLine x1={bx + bw} y1={cy} x2={bx + bw} y2={cy + ch} label="52′-0″ (15.85 m) COURT" offset={26} orientation="v" color={CAD_COLORS.turf} fontSize={9} />
      <DimLine x1={bx + bw} y1={cy + ch} x2={bx + bw} y2={by + bh} label="5′-6″" offset={26} orientation="v" color={CAD_COLORS.net} fontSize={8} />

      {/* Bay spacing dimension at bottom */}
      <DimLine x1={bx} y1={by + bh} x2={bx + bayPx} y2={by + bh} label="TYP. BAY 17′-4″ (5.28 m) × 6 BAYS" offset={52} orientation="h" color={CAD_COLORS.steel} fontSize={8.5} />

      <TbcNote x={690} y={564} width={250} text="TURF PILE: 40 mm OR 50 mm — TBC" />
      <text x="98" y="577" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
        Note: Line width 80 mm (3.15 in) white tufted/inlaid. Penalty arc shown slightly compressed horizontally for schematic clarity; mark accurately on site.
      </text>
    </svg>
  );
};
