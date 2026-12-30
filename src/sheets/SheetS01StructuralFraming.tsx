import React from 'react';
import { CAD_COLORS, DimLine, GridBubble, HatchDefs, TbcNote } from '../components/svgHelpers';
import { PROJECT } from '../data/projectData';

/**
 * Sheet S01 — Steel Structural Framing Plan (Separate Top-View Drawing)
 * Clear-span frames A–G @ 17'-4" (5.28 m) c/c across 63'-0" (19.20 m) width.
 * Zero member sizes invented — all marked TBC by Nepal-registered structural engineer.
 */
export const SheetS01StructuralFraming: React.FC = () => {
  const S = 6.2;
  const bx = 110;
  const by = 92;
  const bw = PROJECT.lengthFt * S; // 644.8
  const bh = PROJECT.widthFt * S;  // 390.6
  const bayPx = bw / 6;

  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      <text x="110" y="34" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        ROOF &amp; COLUMN FRAMING PLAN (TOP VIEW) — 6 BAYS @ 17′-4″ (5.28 m) C/C = 104′-0″
      </text>

      {/* Grid Lines */}
      {PROJECT.gridLabelsX.map((lbl, i) => {
        const gx = bx + i * bayPx;
        return (
          <g key={lbl}>
            <line x1={gx} y1={by - 20} x2={gx} y2={by + bh + 22} stroke={CAD_COLORS.grid} strokeWidth="0.65" strokeDasharray="6 3" />
            <GridBubble cx={gx} cy={by - 30} label={lbl} r={8.5} />
            <GridBubble cx={gx} cy={by + bh + 30} label={lbl} r={8.5} />
          </g>
        );
      })}
      {[by, by + bh].map((gy, idx) => (
        <g key={idx}>
          <line x1={bx - 22} y1={gy} x2={bx + bw + 22} y2={gy} stroke={CAD_COLORS.grid} strokeWidth="0.65" strokeDasharray="6 3" />
          <GridBubble cx={bx - 32} cy={gy} label={String(idx + 1)} r={8.5} />
        </g>
      ))}

      {/* Roof overhang dashed boundary */}
      <rect x={bx - 12} y={by - 12} width={bw + 24} height={bh + 24} fill="#f8fbff" stroke={CAD_COLORS.drain} strokeWidth="1.2" strokeDasharray="5 3" />

      {/* Roof Purlins (horizontal lines along length, indicative spacing) */}
      {Array.from({ length: 9 }).map((_, i) => {
        const py = by + ((i + 1) * bh) / 10;
        return (
          <line
            key={i}
            x1={bx - 10}
            y1={py}
            x2={bx + bw + 10}
            y2={py}
            stroke="#64748b"
            strokeWidth="1.1"
          />
        );
      })}

      {/* Ridge Beam (centerline) */}
      <line x1={bx - 12} y1={by + bh / 2} x2={bx + bw + 12} y2={by + bh / 2} stroke={CAD_COLORS.steel} strokeWidth="2.8" />
      <text x={bx + bw / 2} y={by + bh / 2 - 7} textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.steel}>
        RIDGE LINE / RIDGE BEAM (SIZE TBC)
      </text>

      {/* Eave / Tie Beams along Grids 1 and 2 */}
      <line x1={bx} y1={by} x2={bx + bw} y2={by} stroke={CAD_COLORS.steel} strokeWidth="3.2" />
      <line x1={bx} y1={by + bh} x2={bx + bw} y2={by + bh} stroke={CAD_COLORS.steel} strokeWidth="3.2" />

      {/* Diagonal Plan Wind Bracing in end bays (A-B and F-G) */}
      {[0, 5].map((bayIdx) => {
        const x1 = bx + bayIdx * bayPx;
        const x2 = x1 + bayPx;
        return (
          <g key={bayIdx} stroke={CAD_COLORS.tbc} strokeWidth="1.6" strokeDasharray="6 3">
            {/* Upper slope X-brace */}
            <line x1={x1} y1={by} x2={x2} y2={by + bh / 2} />
            <line x1={x2} y1={by} x2={x1} y2={by + bh / 2} />
            {/* Lower slope X-brace */}
            <line x1={x1} y1={by + bh / 2} x2={x2} y2={by + bh} />
            <line x1={x2} y1={by + bh / 2} x2={x1} y2={by + bh} />
          </g>
        );
      })}

      {/* 7 Clear-Span Truss / Portal Frames (A-G) */}
      {PROJECT.gridLabelsX.map((lbl, i) => {
        const gx = bx + i * bayPx;
        return (
          <g key={lbl}>
            <line x1={gx} y1={by} x2={gx} y2={by + bh} stroke={CAD_COLORS.steel} strokeWidth="3.5" />
            {/* Steel columns on Grid 1 & 2 */}
            <rect x={gx - 7} y={by - 7} width="14" height="14" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="1" />
            <rect x={gx - 7} y={by + bh - 7} width="14" height="14" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="1" />
          </g>
        );
      })}

      {/* Gable wind posts on end frames A & G */}
      {[0, 6].map((idx) => {
        const gx = bx + idx * bayPx;
        return [1, 2, 3].map((k) => {
          const gy = by + (k * bh) / 4;
          return <rect key={`${idx}-${k}`} x={gx - 4.5} y={gy - 4.5} width="9" height="9" fill="#ffffff" stroke={CAD_COLORS.steel} strokeWidth="1.6" />;
        });
      })}

      {/* Rainwater Downpipe markers (blue circles at eaves) */}
      {[0, 2, 4, 6].map((i) => {
        const gx = bx + i * bayPx;
        return (
          <g key={i}>
            <circle cx={gx} cy={by - 12} r="4.5" fill={CAD_COLORS.drain} stroke="#ffffff" strokeWidth="1" />
            <circle cx={gx} cy={by + bh + 12} r="4.5" fill={CAD_COLORS.drain} stroke="#ffffff" strokeWidth="1" />
          </g>
        );
      })}

      {/* Slope Flow Arrows */}
      <line x1={bx + bw * 0.5} y1={by + bh * 0.42} x2={bx + bw * 0.5} y2={by + 16} stroke={CAD_COLORS.drain} strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
      <line x1={bx + bw * 0.5} y1={by + bh * 0.58} x2={bx + bw * 0.5} y2={by + bh - 16} stroke={CAD_COLORS.drain} strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

      {/* Dimensions */}
      <DimLine x1={bx} y1={by} x2={bx + bw} y2={by} label="104′-0″ (31.70 m)" offset={-52} orientation="h" />
      <DimLine x1={bx} y1={by} x2={bx} y2={by + bh} label="63′-0″ (19.20 m) CLEAR SPAN" offset={-58} orientation="v" />
      <DimLine x1={bx} y1={by + bh} x2={bx + bayPx} y2={by + bh} label="17′-4″ (5.28 m)" offset={54} orientation="h" color={CAD_COLORS.steel} fontSize={8} />

      {/* Right-hand Structural Framing Notes */}
      <g transform="translate(778, 60)">
        <rect x="0" y="0" width="184" height="456" fill={CAD_COLORS.bgTint} stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <rect x="0" y="0" width="184" height="24" fill={CAD_COLORS.ink} />
        <text x="92" y="15" textAnchor="middle" fontSize="8.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#ffffff">
          STRUCTURAL LEGEND
        </text>
        <g transform="translate(12, 42)" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <rect x="0" y="0" width="12" height="12" fill={CAD_COLORS.steel} />
          <text x="18" y="9">Main Column (14 nos.)</text>

          <rect x="0" y="20" width="11" height="11" fill="#ffffff" stroke={CAD_COLORS.steel} strokeWidth="1.5" />
          <text x="18" y="29">Gable Wind Post (6 nos.)</text>

          <line x1="0" y1="47" x2="18" y2="47" stroke={CAD_COLORS.steel} strokeWidth="3.2" />
          <text x="22" y="50">Clear-Span Truss (7)</text>

          <line x1="0" y1="67" x2="18" y2="67" stroke="#64748b" strokeWidth="1.2" />
          <text x="22" y="70">Z/C Roof Purlin (TBC)</text>

          <line x1="0" y1="87" x2="18" y2="87" stroke={CAD_COLORS.tbc} strokeWidth="1.6" strokeDasharray="4 2" />
          <text x="22" y="90">X-Bracing / Wind Rod</text>

          <circle cx="8" cy="107" r="4.5" fill={CAD_COLORS.drain} />
          <text x="22" y="110">Rainwater Downpipe (8)</text>

          <line x1="0" y1="130" x2="160" y2="130" stroke={CAD_COLORS.ink} strokeWidth="0.7" />
          <text x="0" y="148" fontWeight="700" fill={CAD_COLORS.tbc}>DESIGN CODES (NEPAL)</text>
          <text x="0" y="164">• NBC 105: Seismic Design</text>
          <text x="0" y="178">• NBC 104: Wind Loading</text>
          <text x="0" y="192">• IS 800 / NBC 111: Steel</text>
          <text x="0" y="206">• IS 456 / NBC 110: RC</text>

          <line x1="0" y1="224" x2="160" y2="224" stroke={CAD_COLORS.ink} strokeWidth="0.7" />
          <text x="0" y="242" fontWeight="700" fill={CAD_COLORS.tbc}>ALL SIZES TBC</text>
          <text x="0" y="258" fill={CAD_COLORS.inkLight}>NO member sizes, weld</text>
          <text x="0" y="270" fill={CAD_COLORS.inkLight}>lengths, bolt grades, or</text>
          <text x="0" y="282" fill={CAD_COLORS.inkLight}>purlin spacing are final.</text>
          <text x="0" y="294" fill={CAD_COLORS.inkLight}>Finalise via structural</text>
          <text x="0" y="306" fill={CAD_COLORS.inkLight}>analysis &amp; PE stamp.</text>
        </g>

        <TbcNote x={10} y={376} width={164} text="ROOF: 32' × 3 (TBC)" />
        <TbcNote x={10} y={400} width={164} text="EAVE HT: 13' vs 18' TBC" />
        <TbcNote x={10} y={424} width={164} text="6 BAYS @ 17'-4&quot; (TBC)" />
      </g>
    </svg>
  );
};
