import React from 'react';
import { CAD_COLORS, HatchDefs, TbcNote } from '../components/svgHelpers';

/**
 * Sheet S02 — Conceptual Column, Beam & Roof Truss Details
 * Strictly conceptual geometry — ALL sections, gusset thicknesses, bolts & welds marked TBC.
 */
export const SheetS02SteelDetails: React.FC = () => {
  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      {/* 1. Typical Clear-Span Truss Half-Elevation */}
      <g transform="translate(36, 30)">
        <rect x="0" y="0" width="908" height="232" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="16" y="22" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          1. TYPICAL CLEAR-SPAN PITCHED ROOF TRUSS — CONCEPTUAL ARRANGEMENT (63′-0″ / 19.20 m SPAN)
        </text>

        {/* Left & Right Columns */}
        <rect x="58" y="138" width="12" height="72" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="1" />
        <rect x="838" y="138" width="12" height="72" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="1" />

        {/* Truss chords */}
        <line x1="58" y1="158" x2="850" y2="158" stroke={CAD_COLORS.steel} strokeWidth="3" />
        <polyline points="42,140 454,62 866,140" fill="none" stroke={CAD_COLORS.steel} strokeWidth="3.2" />

        {/* Web verticals & diagonals */}
        {Array.from({ length: 12 }).map((_, i) => {
          const xL = 70 + i * 64;
          const xR = xL + 64;
          const tL = i <= 6 ? 140 - (i / 6) * 78 : 62 + ((i - 6) / 6) * 78;
          const tR = i + 1 <= 6 ? 140 - ((i + 1) / 6) * 78 : 62 + ((i - 5) / 6) * 78;
          return (
            <g key={i} stroke={CAD_COLORS.steel} strokeWidth="1.6">
              <line x1={xL} y1="158" x2={xL} y2={tL} />
              <line x1={xL} y1={i % 2 === 0 ? 158 : tL} x2={xR} y2={i % 2 === 0 ? tR : 158} />
            </g>
          );
        })}

        {/* Highlight circles for details 2 & 3 */}
        <circle cx="454" cy="66" r="24" fill="none" stroke={CAD_COLORS.tbc} strokeWidth="1.4" strokeDasharray="4 2" />
        <text x="492" y="54" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          DETAIL 2 (RIDGE)
        </text>

        <circle cx="64" cy="148" r="24" fill="none" stroke={CAD_COLORS.tbc} strokeWidth="1.4" strokeDasharray="4 2" />
        <text x="102" y="182" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          DETAIL 3 (EAVE SEAT)
        </text>

        {/* Purlin cleats */}
        <text x="275" y="75" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          TOP CHORD (SECTION TBC)
        </text>
        <text x="454" y="176" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          BOTTOM CHORD / TIE (SECTION TBC) — WEB MEMBERS (TBC)
        </text>
        <text x="454" y="216" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          NOTE: Pitched truss shown conceptually. Portal-frame rafter option may also be evaluated by structural engineer.
        </text>
      </g>

      {/* 2. Ridge Apex Gusset Connection Detail */}
      <g transform="translate(36, 282)">
        <rect x="0" y="0" width="290" height="260" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="14" y="22" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          2. RIDGE APEX CONNECTION (NTS)
        </text>

        {/* Gusset plate */}
        <polygon points="145,76 210,126 145,152 80,126" fill={CAD_COLORS.steelFill} stroke={CAD_COLORS.ink} strokeWidth="1.5" />
        {/* Incoming chords */}
        <line x1="36" y1="126" x2="145" y2="86" stroke={CAD_COLORS.steel} strokeWidth="12" strokeLinecap="butt" />
        <line x1="254" y1="126" x2="145" y2="86" stroke={CAD_COLORS.steel} strokeWidth="12" strokeLinecap="butt" />
        {/* Vertical web */}
        <line x1="145" y1="92" x2="145" y2="210" stroke={CAD_COLORS.steel} strokeWidth="9" />
        {/* Bolts */}
        {[
          [110, 108], [122, 102], [180, 108], [168, 102], [145, 128], [145, 144],
        ].map(([bx, by], k) => (
          <circle key={k} cx={bx} cy={by} r="3.2" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1.1" />
        ))}

        {/* Ridge capping */}
        <polyline points="26,110 145,62 264,110" fill="none" stroke={CAD_COLORS.drain} strokeWidth="3.2" />
        <text x="145" y="54" textAnchor="middle" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.drain}>
          RIDGE CAP FLASHING
        </text>
        <text x="145" y="232" textAnchor="middle" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc} fontWeight="700">
          GUSSET, BOLTS / WELDS — TBC
        </text>
      </g>

      {/* 3. Eave Truss-to-Column Connection */}
      <g transform="translate(345, 282)">
        <rect x="0" y="0" width="290" height="260" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="14" y="22" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          3. EAVE COLUMN-TRUSS SEAT (NTS)
        </text>

        {/* Steel Column */}
        <rect x="74" y="88" width="28" height="135" fill={CAD_COLORS.steelFill} stroke={CAD_COLORS.ink} strokeWidth="1.6" />
        <line x1="88" y1="88" x2="88" y2="223" stroke={CAD_COLORS.steel} strokeWidth="1" strokeDasharray="4 2" />
        {/* Cap plate */}
        <rect x="66" y="82" width="44" height="6" fill={CAD_COLORS.steel} />
        {/* Incoming roof chords */}
        <line x1="56" y1="78" x2="256" y2="44" stroke={CAD_COLORS.steel} strokeWidth="10" />
        <line x1="102" y1="126" x2="256" y2="126" stroke={CAD_COLORS.steel} strokeWidth="9" />
        {/* Gusset / bracket */}
        <polygon points="102,82 146,82 146,126 102,148" fill="#e2e8f0" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        {/* Gutter */}
        <path d="M 38 78 L 56 78 L 54 94 L 40 94 Z" fill={CAD_COLORS.drain} stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="46" y="110" textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.drain}>
          GUTTER
        </text>
        <text x="145" y="242" textAnchor="middle" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc} fontWeight="700">
          SEAT / HAUNCH DETAIL — TBC
        </text>
      </g>

      {/* 4. Purlin Cleat & Sheeting Fixing */}
      <g transform="translate(654, 282)">
        <rect x="0" y="0" width="290" height="260" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="14" y="22" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          4. PURLIN CLEAT &amp; SHEETING (NTS)
        </text>

        <g transform="translate(145, 130) rotate(-12)">
          {/* Top chord */}
          <rect x="-110" y="14" width="220" height="16" fill={CAD_COLORS.steelFill} stroke={CAD_COLORS.ink} strokeWidth="1.4" />
          {/* Cleat angle */}
          <path d="M -24 14 L -24 -18 L -18 -18 L -18 14 Z" fill={CAD_COLORS.steel} />
          {/* Z/C purlin */}
          <path d="M -18 -20 L 22 -20 L 22 -14 L -12 -14 L -12 8 L 22 8 L 22 14 L -18 14 Z" fill="#94a3b8" stroke={CAD_COLORS.ink} strokeWidth="1" />
          {/* Trapezoidal roof sheet */}
          <polyline points="-108,-24 -84,-24 -76,-34 -56,-34 -48,-24 -24,-24 -16,-34 4,-34 12,-24 36,-24 44,-34 64,-34 72,-24 108,-24" fill="none" stroke={CAD_COLORS.drain} strokeWidth="2.4" />
          {/* Self-drilling screw */}
          <line x1="-2" y1="-39" x2="-2" y2="-16" stroke={CAD_COLORS.tbc} strokeWidth="2" />
        </g>

        <text x="145" y="218" textAnchor="middle" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          Self-drilling EPDM washer screws @ crests
        </text>
        <text x="145" y="236" textAnchor="middle" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc} fontWeight="700">
          PURLIN SECTION &amp; SPACING — TBC
        </text>
      </g>

      <TbcNote x={36} y={562} width={908} text="PRELIMINARY SCHEMATIC ONLY — ALL SECTIONS, THICKNESSES, BOLTS, WELDS &amp; COATINGS MUST BE DESIGNED BY NEPAL-REGISTERED STRUCTURAL ENGINEER" />
    </svg>
  );
};
