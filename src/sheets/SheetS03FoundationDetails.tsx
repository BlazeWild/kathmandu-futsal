import React from 'react';
import { CAD_COLORS, HatchDefs, TbcNote } from '../components/svgHelpers';

/**
 * Sheet S03 — Foundation & Column Base Details (Conceptual — Sizes & Rebar TBC)
 */
export const SheetS03FoundationDetails: React.FC = () => {
  return (
    <svg viewBox="0 0 980 610" className="cad-svg">
      <HatchDefs />
      <rect x="0" y="0" width="980" height="610" fill={CAD_COLORS.bg} />

      {/* 1. Isolated RC Pad Footing Section */}
      <g transform="translate(36, 30)">
        <rect x="0" y="0" width="465" height="515" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="16" y="22" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          1. TYPICAL COLUMN FOOTING — SECTION (NTS)
        </text>

        {/* Ground line */}
        <line x1="25" y1="220" x2="440" y2="220" stroke={CAD_COLORS.ink} strokeWidth="1.6" />
        <text x="34" y="212" fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          NGL / FIN. GROUND
        </text>

        {/* Excavation earth background */}
        <rect x="25" y="220" width="415" height="230" fill="url(#hatch-earth)" opacity="0.5" />

        {/* PCC blinding */}
        <rect x="92" y="395" width="280" height="20" fill="#e2e8f0" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="232" y="409" textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          PCC BLINDING LAYER (THK &amp; MIX TBC)
        </text>

        {/* RC Pad Footing */}
        <rect x="102" y="340" width="260" height="55" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1.6" />
        {/* Rebar mesh (schematic only) */}
        <line x1="112" y1="382" x2="352" y2="382" stroke={CAD_COLORS.tbc} strokeWidth="2.2" />
        <line x1="112" y1="382" x2="112" y2="354" stroke={CAD_COLORS.tbc} strokeWidth="2.2" />
        <line x1="352" y1="382" x2="352" y2="354" stroke={CAD_COLORS.tbc} strokeWidth="2.2" />

        {/* RC Pedestal */}
        <rect x="192" y="190" width="80" height="150" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1.6" />
        {/* Pedestal vertical bars */}
        <line x1="204" y1="200" x2="204" y2="380" stroke={CAD_COLORS.tbc} strokeWidth="2" />
        <line x1="260" y1="200" x2="260" y2="380" stroke={CAD_COLORS.tbc} strokeWidth="2" />
        {/* Tie links */}
        {[220, 250, 280, 310, 340].map((ly) => (
          <line key={ly} x1="204" y1={ly} x2="260" y2={ly} stroke={CAD_COLORS.tbc} strokeWidth="1.1" />
        ))}

        {/* Plinth / Grade tie beam schematic */}
        <rect x="272" y="218" width="168" height="34" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1.2" strokeDasharray="5 2" />
        <text x="356" y="238" textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          TIE BEAM (TBC)
        </text>

        {/* Non-shrink grout */}
        <rect x="190" y="180" width="84" height="10" fill="#fef3c7" stroke={CAD_COLORS.ink} strokeWidth="0.9" />
        {/* Base Plate */}
        <rect x="182" y="170" width="100" height="10" fill={CAD_COLORS.steel} stroke={CAD_COLORS.ink} strokeWidth="1.1" />
        {/* Anchor Bolts */}
        <line x1="198" y1="158" x2="198" y2="270" stroke={CAD_COLORS.ink} strokeWidth="2.8" />
        <line x1="266" y1="158" x2="266" y2="270" stroke={CAD_COLORS.ink} strokeWidth="2.8" />
        <polyline points="198,270 184,270" fill="none" stroke={CAD_COLORS.ink} strokeWidth="2.8" />
        <polyline points="266,270 280,270" fill="none" stroke={CAD_COLORS.ink} strokeWidth="2.8" />

        {/* Steel Column */}
        <rect x="210" y="56" width="44" height="114" fill={CAD_COLORS.steelFill} stroke={CAD_COLORS.ink} strokeWidth="1.6" />
        <line x1="232" y1="56" x2="232" y2="170" stroke={CAD_COLORS.steel} strokeWidth="1.1" strokeDasharray="4 2" />

        {/* Callouts */}
        <g fontSize="7.4" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <text x="270" y="92" fontWeight="700">STEEL COLUMN (TBC)</text>
          <text x="292" y="168" fontWeight="700">BASE PLATE (THK TBC)</text>
          <text x="292" y="186">NON-SHRINK GROUT</text>
          <text x="292" y="206" fill={CAD_COLORS.tbc} fontWeight="700">ANCHOR BOLTS (Ø/EMBED TBC)</text>
          <text x="232" y="438" textAnchor="middle" fontWeight="700" fill={CAD_COLORS.tbc}>
            FOOTING L × B × D, DEPTH &amp; REBAR — TBC AFTER SOIL TEST
          </text>
          <text x="232" y="454" textAnchor="middle" fill={CAD_COLORS.inkLight}>
            (Kathmandu Valley alluvial soils may require deeper/combined footings)
          </text>
        </g>

        <rect x="26" y="470" width="414" height="32" fill={CAD_COLORS.tbcBg} stroke={CAD_COLORS.tbc} strokeWidth="0.9" />
        <text x="232" y="490" textAnchor="middle" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          INDICATIVE ONLY — DO NOT CONSTRUCT FROM THIS DRAWING
        </text>
      </g>

      {/* 2. Base Plate Plan View */}
      <g transform="translate(522, 30)">
        <rect x="0" y="0" width="422" height="260" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
        <text x="16" y="22" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
          2. BASE PLATE &amp; ANCHOR BOLT PLAN (NTS)
        </text>

        {/* Concrete pedestal outline */}
        <rect x="116" y="54" width="190" height="156" fill="url(#hatch-concrete)" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        {/* Steel base plate */}
        <rect x="144" y="76" width="134" height="112" fill={CAD_COLORS.steelFill} stroke={CAD_COLORS.steel} strokeWidth="1.8" />
        {/* Column I/H/Box section (conceptual H-shape) */}
        <path d="M 184 96 H 238 V 106 H 217 V 158 H 238 V 168 H 184 V 158 H 205 V 106 H 184 Z" fill={CAD_COLORS.steel} />
        {/* Anchor bolts (4 nos. shown schematically) */}
        {[
          [160, 92], [262, 92], [160, 172], [262, 172],
        ].map(([ax, ay], i) => (
          <g key={i}>
            <circle cx={ax} cy={ay} r="6.5" fill="#ffffff" stroke={CAD_COLORS.tbc} strokeWidth="1.8" />
            <circle cx={ax} cy={ay} r="2.2" fill={CAD_COLORS.tbc} />
          </g>
        ))}

        <text x="211" y="230" textAnchor="middle" fontSize="7.6" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
          BOLT COUNT, GRADE (e.g. 8.8/4.6), Ø &amp; SPACING — TBC
        </text>
        <text x="211" y="244" textAnchor="middle" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
          Stiffener plates added if required by moment-base design (NBC 105)
        </text>
      </g>

      {/* 3. Geotechnical & Foundation Design Checklist */}
      <g transform="translate(522, 310)">
        <rect x="0" y="0" width="422" height="235" fill={CAD_COLORS.bgTint} stroke={CAD_COLORS.ink} strokeWidth="1.2" />
        <rect x="0" y="0" width="422" height="26" fill={CAD_COLORS.ink} />
        <text x="211" y="17" textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#ffffff">
          MANDATORY PRE-CONSTRUCTION CHECKS (KATHMANDU)
        </text>
        <g transform="translate(16, 46)" fontSize="7.9" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.ink}>
          <text x="0" y="0" fontWeight="700">1. Geotechnical Soil Investigation</text>
          <text x="0" y="13" fill={CAD_COLORS.inkLight}>Borehole SPT test to determine safe bearing capacity (SBC),</text>
          <text x="0" y="25" fill={CAD_COLORS.inkLight}>water table level &amp; liquefaction risk (common in Valley).</text>

          <text x="0" y="48" fontWeight="700">2. Structural Seismic Check (NBC 105)</text>
          <text x="0" y="61" fill={CAD_COLORS.inkLight}>Kathmandu is a high-seismic zone. Base plates, anchor bolts,</text>
          <text x="0" y="73" fill={CAD_COLORS.inkLight}>plinth tie beams &amp; footings must resist lateral shear + uplift.</text>

          <text x="0" y="96" fontWeight="700">3. Wind Uplift Check (NBC 104)</text>
          <text x="0" y="109" fill={CAD_COLORS.inkLight}>Open-sided sheds experience high internal roof suction/uplift.</text>
          <text x="0" y="121" fill={CAD_COLORS.inkLight}>Footing dead weight must check against overturning &amp; pull-out.</text>

          <text x="0" y="144" fontWeight="700">4. Concrete &amp; Rebar Specifications (IS 456)</text>
          <text x="0" y="157" fill={CAD_COLORS.inkLight}>Confirm M20/M25 concrete mix, clear cover (min. 50 mm in soil)</text>
          <text x="0" y="169" fill={CAD_COLORS.inkLight}>and Fe500/Fe550 TMT bar schedule with Nepal-registered PE.</text>
        </g>
      </g>

      <TbcNote x={36} y={564} width={908} text="14 NOS. ISOLATED FOOTINGS + PERIMETER TIE BEAMS — FINAL TYPE (PAD / STRAP / PILE) PENDING SOIL REPORT" />
    </svg>
  );
};
