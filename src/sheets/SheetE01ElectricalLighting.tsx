import React from 'react';
import { CAD_COLORS, DimLine, GridBubble, HatchDefs, TbcNote } from '../components/svgHelpers';
import { PROJECT } from '../data/projectData';

/**
 * Sheet E01 — Electrical, LED Sports Lighting, Earthing, Lightning Protection & CCTV Plan
 */
export const SheetE01ElectricalLighting: React.FC = () => {
  const S = 6.2;
  const bx = 104;
  const by = 92;
  const bw = PROJECT.lengthFt * S; // 644.8
  const bh = PROJECT.widthFt * S;  // 390.6
  const bayPx = bw / 6;

  // 8 fixtures along each long side = 16 LED sports floodlights (even low-glare layout)
  const lightPositionsX = [0.5, 1.35, 2.2, 3.0, 3.8, 4.65, 5.5].map((b) => bx + b * bayPx);
  // Actually let's place 6 + 6 or 8 + 8 evenly
  const fxList = Array.from({ length: 8 }).map((_, i) => bx + (i + 0.5) * (bw / 8));
  void lightPositionsX;

  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      <text x="104" y="34" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        ELECTRICAL, SPORTS LED LIGHTING, EARTHING &amp; CCTV LAYOUT (TOP VIEW)
      </text>

      {/* Grid lines */}
      {PROJECT.gridLabelsX.map((lbl, i) => {
        const gx = bx + i * bayPx;
        return (
          <g key={lbl}>
            <line x1={gx} y1={by - 18} x2={gx} y2={by + bh + 18} stroke={CAD_COLORS.grid} strokeWidth="0.55" strokeDasharray="6 3" />
            <GridBubble cx={gx} cy={by - 28} label={lbl} r={8.5} />
          </g>
        );
      })}

      {/* Building footprint & court outline */}
      <rect x={bx} y={by} width={bw} height={bh} fill="#fcfdf7" stroke={CAD_COLORS.ink} strokeWidth="2" />
      <rect x={bx + 6 * S} y={by + 5.5 * S} width={92 * S} height={52 * S} fill="#f0fdf4" stroke={CAD_COLORS.turf} strokeWidth="1.2" strokeDasharray="4 2" />

      {/* Conduit/Cable Trunking routes (amber dashed) */}
      <line x1={bx + 18} y1={by + 28} x2={bx + bw - 18} y2={by + 28} stroke={CAD_COLORS.elec} strokeWidth="1.8" strokeDasharray="6 3" />
      <line x1={bx + 18} y1={by + bh - 28} x2={bx + bw - 18} y2={by + bh - 28} stroke={CAD_COLORS.elec} strokeWidth="1.8" strokeDasharray="6 3" />
      <line x1={bx + 18} y1={by + 28} x2={bx + 18} y2={by + bh - 28} stroke={CAD_COLORS.elec} strokeWidth="1.8" strokeDasharray="6 3" />

      {/* 16 LED Sports Floodlights (8 per side, angled inward for glare reduction) */}
      {fxList.map((fx, i) => (
        <g key={i}>
          {/* North row */}
          <polygon points={`${fx},${by + 34} ${fx - 32},${by + bh * 0.45} ${fx + 32},${by + bh * 0.45}`} fill="#fef08a" opacity="0.22" />
          <rect x={fx - 9} y={by + 21} width="18" height="12" rx="1" fill="#f59e0b" stroke={CAD_COLORS.ink} strokeWidth="0.9" />
          <text x={fx} y={by + 16} textAnchor="middle" fontSize="6.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.elec}>
            L{i + 1}
          </text>
          {/* South row */}
          <polygon points={`${fx},${by + bh - 34} ${fx - 32},${by + bh * 0.55} ${fx + 32},${by + bh * 0.55}`} fill="#fef08a" opacity="0.22" />
          <rect x={fx - 9} y={by + bh - 33} width="18" height="12" rx="1" fill="#f59e0b" stroke={CAD_COLORS.ink} strokeWidth="0.9" />
          <text x={fx} y={by + bh - 12} textAnchor="middle" fontSize="6.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.elec}>
            L{i + 9}
          </text>
        </g>
      ))}

      {/* MDB / DB Panel near main entrance (west-south corner) */}
      <rect x={bx + 26} y={by + bh - 62} width="26" height="18" fill="#fef3c7" stroke={CAD_COLORS.elec} strokeWidth="1.6" />
      <text x={bx + 39} y={by + bh - 50} textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
        DB
      </text>
      <text x={bx + 58} y={by + bh - 50} fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.elec}>
        MAIN DB / MCB / RCCB
      </text>

      {/* Main Power Supply from NEA Meter */}
      <line x1={bx - 30} y1={by + bh - 53} x2={bx + 26} y2={by + bh - 53} stroke={CAD_COLORS.tbc} strokeWidth="2" markerEnd="url(#arrow-red)" />
      <text x={bx - 34} y={by + bh - 56} textAnchor="end" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
        NEA SUPPLY
      </text>
      <text x={bx - 34} y={by + bh - 46} textAnchor="end" fontSize="6.6" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc}>
        (3-PH TBC)
      </text>

      {/* Emergency Exit Lights */}
      {[
        [bx + 195, by + bh - 6],
        [bx + bw - 6, by + bh - 42],
      ].map(([ex, ey], i) => (
        <g key={i}>
          <rect x={ex - 8} y={ey - 5} width="16" height="10" fill="#dcfce7" stroke="#15803d" strokeWidth="1.2" />
          <text x={ex} y={ey + 3} textAnchor="middle" fontSize="6" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#15803d">
            EX
          </text>
        </g>
      ))}

      {/* CCTV Camera positions (4 corners) */}
      {[
        [bx + 10, by + 10, 45],
        [bx + bw - 10, by + 10, 135],
        [bx + 10, by + bh - 10, -45],
        [bx + bw - 10, by + bh - 10, -135],
      ].map(([cx, cy, ang], i) => (
        <g key={i} transform={`translate(${cx}, ${cy}) rotate(${ang})`}>
          <polygon points="0,0 18,-6 18,6" fill="#0f2342" opacity="0.25" />
          <circle cx="0" cy="0" r="4.5" fill={CAD_COLORS.ink} />
        </g>
      ))}

      {/* Earthing Pits & Lightning Arrestor */}
      <g transform={`translate(${bx - 22}, ${by + 20})`}>
        <circle cx="0" cy="0" r="9" fill="#fef2f2" stroke={CAD_COLORS.tbc} strokeWidth="1.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          E1
        </text>
      </g>
      <g transform={`translate(${bx + bw + 22}, ${by + 20})`}>
        <circle cx="0" cy="0" r="9" fill="#fef2f2" stroke={CAD_COLORS.tbc} strokeWidth="1.4" />
        <text x="0" y="3" textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          LA
        </text>
      </g>

      <DimLine x1={bx} y1={by} x2={bx + bw} y2={by} label="104′-0″ (31.70 m)" offset={-48} orientation="h" />
      <DimLine x1={bx} y1={by} x2={bx} y2={by + bh} label="63′-0″ (19.20 m)" offset={-52} orientation="v" />

      {/* Right-hand Electrical Schedule & Legend */}
      <g transform="translate(778, 56)">
        <rect x="0" y="0" width="184" height="466" fill={CAD_COLORS.bgTint} stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <rect x="0" y="0" width="184" height="24" fill={CAD_COLORS.ink} />
        <text x="92" y="15" textAnchor="middle" fontSize="8.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#ffffff">
          ELECTRICAL LEGEND
        </text>
        <g transform="translate(12, 42)" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <rect x="0" y="0" width="16" height="10" fill="#f59e0b" stroke={CAD_COLORS.ink} strokeWidth="0.8" />
          <text x="22" y="8">LED Floodlight (16 nos.)</text>
          <text x="22" y="19" fill={CAD_COLORS.inkLight}>150–200W IP65 (TBC)</text>

          <line x1="0" y1="36" x2="16" y2="36" stroke={CAD_COLORS.elec} strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="22" y="39">Conduit / Cable Route</text>

          <rect x="0" y="52" width="16" height="12" fill="#fef3c7" stroke={CAD_COLORS.elec} strokeWidth="1.2" />
          <text x="22" y="61">DB (MCB/RCCB/SPD)</text>

          <rect x="0" y="72" width="16" height="10" fill="#dcfce7" stroke="#15803d" strokeWidth="1" />
          <text x="22" y="80">Emergency Exit Light</text>

          <circle cx="8" cy="96" r="4.5" fill={CAD_COLORS.ink} />
          <text x="22" y="99">CCTV Camera (4 corners)</text>

          <circle cx="8" cy="116" r="6" fill="#fef2f2" stroke={CAD_COLORS.tbc} strokeWidth="1.2" />
          <text x="22" y="119">E1 Earth Pit / LA Rod</text>

          <line x1="0" y1="138" x2="160" y2="138" stroke={CAD_COLORS.ink} strokeWidth="0.7" />
          <text x="0" y="156" fontWeight="700" fill={CAD_COLORS.elec}>DESIGN TARGETS (TBC)</text>
          <text x="0" y="172">• Target Lux: 300–500 lux</text>
          <text x="0" y="185">• Mount Ht: 18–20 ft ideal</text>
          <text x="0" y="198">  (13 ft needs glare shields)</text>
          <text x="0" y="211">• Est. Load: ~3.2–4.5 kW</text>
          <text x="0" y="224">  (incl. ancillary sockets)</text>
          <text x="0" y="237">• 30 mA RCCB protection</text>
          <text x="0" y="250">• Surge Protection (SPD)</text>
          <text x="0" y="263">• Separate circuits for</text>
          <text x="0" y="275">  half-court switching</text>

          <line x1="0" y1="295" x2="160" y2="295" stroke={CAD_COLORS.ink} strokeWidth="0.7" />
          <text x="0" y="313" fontWeight="700" fill={CAD_COLORS.tbc}>KATHMANDU NOTES</text>
          <text x="0" y="328" fill={CAD_COLORS.inkLight}>• Provide earthing ≤2 Ω</text>
          <text x="0" y="340" fill={CAD_COLORS.inkLight}>• Lightning arrestor for</text>
          <text x="0" y="352" fill={CAD_COLORS.inkLight}>  exposed steel roof</text>
          <text x="0" y="364" fill={CAD_COLORS.inkLight}>• Confirm NEA load &amp;</text>
          <text x="0" y="376" fill={CAD_COLORS.inkLight}>  inverter/genset backup</text>
        </g>

        <TbcNote x={10} y={432} width={164} text="LUX &amp; CABLE SIZES TBC" />
      </g>
    </svg>
  );
};
