import React from 'react';
import { CAD_COLORS, HatchDefs, TbcNote } from '../components/svgHelpers';

/**
 * Sheet A06 — Safety Netting, Fencing, Entrance Vestibule & Goal Anchoring Details
 */
export const SheetA06NettingFencing: React.FC = () => {
  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      {/* DETAIL 1: Side Containment Net & Cable Elevation */}
      <g transform="translate(40, 32)">
        <rect x="0" y="0" width="540" height="310" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="14" y="20" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          1. SIDE &amp; END BALL-CONTAINMENT NETTING ELEVATION (NTS)
        </text>

        {/* Ground & kerb */}
        <rect x="35" y="246" width="470" height="22" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <text x="270" y="261" textAnchor="middle" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          LOW RC/PCC KERB (HEIGHT ~1.0–1.2 m / 3′–4′ TBC) + REBOUND MESH
        </text>

        {/* Netting area */}
        <rect x="35" y="64" width="470" height="182" fill="url(#hatch-net)" stroke={CAD_COLORS.net} strokeWidth="1.4" />

        {/* Horizontal tension cables */}
        {[64, 124, 184, 244].map((cy, idx) => (
          <g key={cy}>
            <line x1="35" y1={cy} x2="505" y2={cy} stroke={CAD_COLORS.ink} strokeWidth={idx === 0 ? 2 : 1.1} strokeDasharray={idx === 0 ? '' : '6 3'} />
            {/* Turnbuckle icon */}
            <rect x="52" y={cy - 3} width="12" height="6" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="0.8" />
          </g>
        ))}

        {/* Steel net-support posts / main columns */}
        {[35, 192, 348, 505].map((px, i) => (
          <g key={px}>
            <rect x={px - 5} y="54" width="10" height="214" fill={i === 0 || i === 3 ? CAD_COLORS.steel : '#94a3b8'} stroke={CAD_COLORS.ink} strokeWidth="0.9" />
            <text x={px} y="48" textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
              {i === 0 || i === 3 ? 'MAIN COL.' : 'NET POST'}
            </text>
          </g>
        ))}

        {/* Overhead ball-containment net under truss */}
        <line x1="35" y1="64" x2="505" y2="64" stroke={CAD_COLORS.tbc} strokeWidth="1.6" strokeDasharray="3 3" />
        <text x="270" y="79" textAnchor="middle" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.net}>
          OPTIONAL OVERHEAD SAFETY NET (IF HIGH TRUSS / LIGHTING PROTECTION REQ.)
        </text>
        <text x="270" y="155" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          UV-STABILISED HDPE DIAMOND / SQUARE MESH NET
        </text>
        <text x="270" y="169" textAnchor="middle" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc}>
          Aperture (40–50 mm?), Twine Gauge &amp; Colour — TBC
        </text>
        <text x="270" y="294" textAnchor="middle" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          Fix net to GI wire ropes using UV-resistant cable ties / hog-rings / carabiners @ ~300 mm c/c
        </text>
      </g>

      {/* DETAIL 2: Entrance Safety Gate Vestibule */}
      <g transform="translate(602, 32)">
        <rect x="0" y="0" width="338" height="310" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="14" y="20" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          2. ENTRANCE &amp; EMERGENCY EXIT (PLAN)
        </text>

        {/* Building edge */}
        <line x1="28" y1="100" x2="310" y2="100" stroke={CAD_COLORS.ink} strokeWidth="3" />
        <text x="170" y="88" textAnchor="middle" fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.turf} fontWeight="700">
          INSIDE COURT (RUNOFF 5′-6″ MIN.)
        </text>

        {/* Double-swing access gate */}
        <rect x="115" y="95" width="110" height="10" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <path d="M 115 105 A 55 55 0 0 0 170 160" fill="none" stroke={CAD_COLORS.ink} strokeWidth="1" strokeDasharray="3 2" />
        <path d="M 225 105 A 55 55 0 0 1 170 160" fill="none" stroke={CAD_COLORS.ink} strokeWidth="1" strokeDasharray="3 2" />
        <text x="170" y="182" textAnchor="middle" fontSize="7.8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          MAIN DOUBLE GATE (OUTWARD SWING)
        </text>
        <text x="170" y="195" textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          Rec. Clear Width ≥ 1.8 m (6′-0″)
        </text>

        {/* Emergency exit summary box */}
        <rect x="20" y="216" width="298" height="78" fill={CAD_COLORS.tbcBg} stroke={CAD_COLORS.tbc} strokeWidth="1" />
        <text x="30" y="234" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          SAFETY &amp; EMERGENCY EXIT PROVISIONS
        </text>
        <text x="30" y="249" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>• Outward-opening push-bar / latch gate (unlocked during play).</text>
        <text x="30" y="263" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>• Min. 1 alternate emergency exit at opposite end.</text>
        <text x="30" y="277" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>• Clear, step-free egress path to outdoor assembly zone.</text>
      </g>

      {/* DETAIL 3: Goal Anchoring Detail */}
      <g transform="translate(40, 362)">
        <rect x="0" y="0" width="445" height="216" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="14" y="20" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          3. FUTSAL GOAL ANCHORING &amp; ANTI-TIPPING DETAIL (NTS)
        </text>

        {/* Ground */}
        <rect x="30" y="148" width="385" height="44" fill="url(#hatch-gravel)" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <rect x="30" y="142" width="385" height="6" fill={CAD_COLORS.turf} />

        {/* Concrete footing blocks for goal sockets */}
        <rect x="112" y="148" width="44" height="38" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <rect x="275" y="148" width="44" height="38" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1.2" />

        {/* Goal frame */}
        <polyline points="134,142 134,54 297,54 297,142" fill="none" stroke={CAD_COLORS.ink} strokeWidth="4.2" />
        <line x1="297" y1="54" x2="335" y2="142" stroke={CAD_COLORS.ink} strokeWidth="2.4" />
        <line x1="297" y1="142" x2="335" y2="142" stroke={CAD_COLORS.ink} strokeWidth="2.4" />
        {/* Net */}
        <path d="M 134 54 L 297 54 L 335 142 L 297 142 Z" fill="url(#hatch-net)" opacity="0.7" />
        <text x="215" y="46" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          3.00 m W × 2.00 m H × 1.00 m D (STD. 5-A-SIDE)
        </text>
        <text x="134" y="200" textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.tbc} fontWeight="700">
          ANCHOR SLEEVE / SOCKET (TBC)
        </text>
        <text x="315" y="200" textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          COUNTERWEIGHT / BOLT-DOWN
        </text>
      </g>

      {/* UNVERIFIED HANDWRITTEN NOTE BOX */}
      <g transform="translate(508, 362)">
        <rect x="0" y="0" width="432" height="216" fill={CAD_COLORS.tbcBg} stroke={CAD_COLORS.tbc} strokeWidth="1.5" />
        <rect x="0" y="0" width="432" height="26" fill={CAD_COLORS.tbc} />
        <text x="216" y="17" textAnchor="middle" fontSize="9.2" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#ffffff">
          ⚠ UNVERIFIED SKETCH NOTE — SAFETY NETTING
        </text>
        <g transform="translate(16, 48)" fontSize="8.3" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <text x="0" y="0" fontWeight="700">Handwritten Note: "Plastic safety net — 24/ft &amp; 5 years"</text>
          <line x1="0" y1="8" x2="400" y2="8" stroke={CAD_COLORS.tbc} strokeWidth="0.7" />
          <text x="0" y="28">1. UNIT AMBIGUITY: Does "24/ft" mean NPR 24 per linear foot</text>
          <text x="0" y="42">   or NPR 24 per square foot (sq. ft.)? Huge cost difference!</text>
          <text x="0" y="64">2. MATERIAL SPEC: Confirm HDPE / nylon UV-stabilised twine,</text>
          <text x="0" y="78">   mesh aperture, breaking strength &amp; weather resistance.</text>
          <text x="0" y="100">3. SCOPE: Confirm if rate includes GI wire rope, turnbuckles,</text>
          <text x="0" y="114">   cable ties, installation labour &amp; VAT/transport.</text>
          <text x="0" y="136">4. WARRANTY: Obtain written 5-year UV/degradation warranty</text>
          <text x="0" y="150">   terms from supplier before ordering.</text>
        </g>
      </g>

      <TbcNote x={40} y={584} width={445} text="ALL POST SIZES, CABLE DIAMETERS &amp; ANCHORS — TBC" />
    </svg>
  );
};
