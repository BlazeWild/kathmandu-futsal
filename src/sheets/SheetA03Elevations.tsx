import React from 'react';
import { CAD_COLORS, DimLine, HatchDefs, TbcNote } from '../components/svgHelpers';

/**
 * Sheet A03 — Front (End, 63 ft) & Side (Long, 104 ft) Elevations
 * Shows original 13 ft column height AND dashed recommended 18 ft clear height envelope (TBC).
 */
export const SheetA03Elevations: React.FC = () => {
  // Side Elevation scale: 104 ft -> 624 px (6 px/ft)
  const sS = 6.0;
  const sX = 76;
  const sG = 238; // ground line
  const sW = 104 * sS; // 624
  const h13 = 13 * sS; // 78 px
  const h18 = 18 * sS; // 108 px
  const ridgeAdd = 6.5 * sS; // 39 px

  // Front / End Elevation scale: 63 ft -> 378 px (6 px/ft)
  const fX = 198;
  const fG = 515;
  const fW = 63 * sS; // 378

  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      {/* ─── SIDE ELEVATION (104 ft LONG) ─── */}
      <text x={sX} y="34" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        1. SIDE ELEVATION (SOUTH / LONG FACE — 104′-0″ / 31.70 m)
      </text>

      {/* Ground line */}
      <rect x={sX - 28} y={sG} width={sW + 56} height="16" fill="url(#hatch-earth)" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
      <line x1={sX - 28} y1={sG} x2={sX + sW + 28} y2={sG} stroke={CAD_COLORS.ink} strokeWidth="2" />

      {/* Recommended 18 ft height dashed envelope */}
      <rect x={sX} y={sG - h18} width={sW} height={h18} fill="none" stroke={CAD_COLORS.tbc} strokeWidth="1.1" strokeDasharray="6 4" />
      <line x1={sX} y1={sG - h18 - ridgeAdd} x2={sX + sW} y2={sG - h18 - ridgeAdd} stroke={CAD_COLORS.tbc} strokeWidth="1" strokeDasharray="6 4" />
      <text x={sX + sW + 8} y={sG - h18 + 4} fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
        REC. EAVE 18′-0″
      </text>
      <text x={sX + sW + 8} y={sG - h18 + 13} fontSize="7" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc}>
        (5.49 m) — TBC
      </text>

      {/* Original 13 ft building sheeting roof */}
      <rect x={sX - 10} y={sG - h13 - ridgeAdd} width={sW + 20} height={ridgeAdd} fill="#dbeafe" stroke={CAD_COLORS.steel} strokeWidth="1.5" />
      {/* Subtle standing-seam sheeting lines */}
      {Array.from({ length: 32 }).map((_, i) => (
        <line key={i} x1={sX - 8 + i * 20} y1={sG - h13 - ridgeAdd} x2={sX - 8 + i * 20} y2={sG - h13} stroke="#93c5fd" strokeWidth="0.7" />
      ))}
      {/* Eave gutter */}
      <rect x={sX - 10} y={sG - h13} width={sW + 20} height="6" fill={CAD_COLORS.drain} opacity="0.85" stroke={CAD_COLORS.ink} strokeWidth="0.8" />

      {/* Open-sided netted infill between kerb and eave */}
      <rect x={sX} y={sG - h13} width={sW} height={h13 - 14} fill="url(#hatch-net)" stroke={CAD_COLORS.net} strokeWidth="0.9" />
      {/* Low concrete kerb / fence wall */}
      <rect x={sX} y={sG - 14} width={sW} height="14" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1" />

      {/* 7 Steel columns + rainwater downpipes */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const cx = sX + (i * sW) / 6;
        return (
          <g key={i}>
            <rect x={cx - 4} y={sG - h13} width="8" height={h13} fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="0.8" />
            {(i === 0 || i === 3 || i === 6) && (
              <line x1={cx + 6} y1={sG - h13 + 6} x2={cx + 6} y2={sG} stroke={CAD_COLORS.drain} strokeWidth="2.8" />
            )}
          </g>
        );
      })}

      {/* Side diagonal bracing in end bays */}
      <line x1={sX + 4} y1={sG - h13 + 6} x2={sX + sW / 6 - 4} y2={sG - 14} stroke={CAD_COLORS.steel} strokeWidth="1.2" strokeDasharray="4 2" />
      <line x1={sX + sW / 6 - 4} y1={sG - h13 + 6} x2={sX + 4} y2={sG - 14} stroke={CAD_COLORS.steel} strokeWidth="1.2" strokeDasharray="4 2" />
      <line x1={sX + (5 * sW) / 6 + 4} y1={sG - h13 + 6} x2={sX + sW - 4} y2={sG - 14} stroke={CAD_COLORS.steel} strokeWidth="1.2" strokeDasharray="4 2" />
      <line x1={sX + sW - 4} y1={sG - h13 + 6} x2={sX + (5 * sW) / 6 + 4} y2={sG - 14} stroke={CAD_COLORS.steel} strokeWidth="1.2" strokeDasharray="4 2" />

      {/* Entrance double gate */}
      <rect x={sX + 195} y={sG - 46} width="46" height="46" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="1.3" />
      <line x1={sX + 218} y1={sG - 46} x2={sX + 218} y2={sG} stroke={CAD_COLORS.ink} strokeWidth="1" />
      <text x={sX + 218} y={sG - 52} textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        PLAYER ENTRY
      </text>

      {/* Dimensions */}
      <DimLine x1={sX} y1={sG} x2={sX + sW} y2={sG} label="104′-0″ (31.70 m) TOTAL LENGTH" offset={32} orientation="h" />
      <DimLine x1={sX} y1={sG - h13} x2={sX} y2={sG} label="≈13′-0″" subLabel="SKETCH" offset={-26} orientation="v" color={CAD_COLORS.ink} fontSize={8} />
      <DimLine x1={sX} y1={sG - h13 - ridgeAdd} x2={sX} y2={sG} label="≈19′-6″ RIDGE" offset={-52} orientation="v" color={CAD_COLORS.inkLight} fontSize={7.5} />

      {/* Note box right side */}
      <g transform="translate(720, 62)">
        <rect x="0" y="0" width="236" height="170" fill={CAD_COLORS.tbcBg} stroke={CAD_COLORS.tbc} strokeWidth="1.1" />
        <text x="10" y="18" fontSize="8.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          HEIGHT REVIEW — IMPORTANT
        </text>
        <text x="10" y="34" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          • Sketch column height: ~13 ft (3.96 m)
        </text>
        <text x="10" y="48" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          • Risk: Low for lobbed balls, high
        </text>
        <text x="10" y="60" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
            clears, overhead net sag &amp; glare.
        </text>
        <text x="10" y="76" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          • Rec. clear eave: 18–20 ft (5.5–6.1 m)
        </text>
        <text x="10" y="90" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          • Improves Kathmandu summer airflow.
        </text>
        <text x="10" y="110" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          ROOF NOTE: "32 ft × 3" (UNCLEAR)
        </text>
        <text x="10" y="124" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          Half-span = 31.5 ft (~32.1 ft rafter
        </text>
        <text x="10" y="136" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          slope @ 11°). 32 × 3 = 96 ft ≠ 104 ft.
        </text>
        <text x="10" y="150" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          CONFIRM BEFORE SHEET ORDERING.
        </text>
      </g>

      {/* ─── FRONT / END ELEVATION (63 ft WIDE) ─── */}
      <text x={sX} y="308" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        2. FRONT / END ELEVATION (WEST / EAST FACE — 63′-0″ / 19.20 m CLEAR SPAN)
      </text>

      <rect x={fX - 40} y={fG} width={fW + 80} height="16" fill="url(#hatch-earth)" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
      <line x1={fX - 40} y1={fG} x2={fX + fW + 40} y2={fG} stroke={CAD_COLORS.ink} strokeWidth="2" />

      {/* Recommended 18 ft gable dashed */}
      <polygon
        points={`${fX - 10},${fG - h18} ${fX + fW / 2},${fG - h18 - ridgeAdd} ${fX + fW + 10},${fG - h18}`}
        fill="none"
        stroke={CAD_COLORS.tbc}
        strokeWidth="1.1"
        strokeDasharray="6 4"
      />
      <line x1={fX} y1={fG - h18} x2={fX} y2={fG - h13} stroke={CAD_COLORS.tbc} strokeWidth="1" strokeDasharray="5 3" />
      <line x1={fX + fW} y1={fG - h18} x2={fX + fW} y2={fG - h13} stroke={CAD_COLORS.tbc} strokeWidth="1" strokeDasharray="5 3" />

      {/* Sketch 13 ft gable truss / fascia */}
      <polygon
        points={`${fX - 12},${fG - h13} ${fX + fW / 2},${fG - h13 - ridgeAdd} ${fX + fW + 12},${fG - h13}`}
        fill="#dbeafe"
        stroke={CAD_COLORS.steel}
        strokeWidth="2"
      />
      {/* Gable posts & netting */}
      <rect x={fX} y={fG - h13} width={fW} height={h13 - 14} fill="url(#hatch-net)" stroke={CAD_COLORS.net} strokeWidth="0.9" />
      <rect x={fX} y={fG - 14} width={fW} height="14" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1" />
      {/* Columns */}
      <rect x={fX - 5} y={fG - h13} width="10" height={h13} fill={CAD_COLORS.steel} />
      <rect x={fX + fW - 5} y={fG - h13} width="10" height={h13} fill={CAD_COLORS.steel} />
      {/* Wind gable posts */}
      {[1, 2, 3].map((k) => {
        const px = fX + (k * fW) / 4;
        return <line key={k} x1={px} y1={fG - h13} x2={px} y2={fG} stroke={CAD_COLORS.steel} strokeWidth="2.4" />;
      })}
      {/* Downpipes */}
      <line x1={fX - 8} y1={fG - h13 + 2} x2={fX - 8} y2={fG} stroke={CAD_COLORS.drain} strokeWidth="3" />
      <line x1={fX + fW + 8} y1={fG - h13 + 2} x2={fX + fW + 8} y2={fG} stroke={CAD_COLORS.drain} strokeWidth="3" />

      {/* Goal visible inside */}
      <rect x={fX + fW / 2 - 30} y={fG - 39} width="60" height="39" fill="none" stroke={CAD_COLORS.ink} strokeWidth="1.6" />
      <text x={fX + fW / 2} y={fG - 18} textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        GOAL 3×2m
      </text>

      {/* Slope annotation */}
      <text x={fX + fW * 0.25} y={fG - h13 - ridgeAdd * 0.6 - 6} fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.steel} transform={`rotate(-11.5 ${fX + fW * 0.25} ${fG - h13 - ridgeAdd * 0.6 - 6})`}>
        SLOPE ~1:4.8 (≈11.5°) TBC
      </text>

      <DimLine x1={fX} y1={fG} x2={fX + fW} y2={fG} label="63′-0″ (19.20 m) CLEAR SPAN" offset={32} orientation="h" />
      <DimLine x1={fX} y1={fG - h13} x2={fX} y2={fG} label="≈13′-0″" subLabel="SKETCH" offset={-28} orientation="v" color={CAD_COLORS.ink} fontSize={8} />
      <DimLine x1={fX + fW} y1={fG - h18 - ridgeAdd} x2={fX + fW} y2={fG} label="REC. ~24′-6″ RIDGE (TBC)" offset={34} orientation="v" color={CAD_COLORS.tbc} fontSize={7.8} />

      <TbcNote x={655} y={546} width={285} text="ALL STEEL SIZES &amp; PITCH TBC BY STRUCT. ENG." />
    </svg>
  );
};
