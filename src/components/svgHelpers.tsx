import React from 'react';

export const CAD_COLORS = {
  ink: '#0f2342',         // Primary dark engineering navy/black
  inkLight: '#334e75',    // Secondary dimension/leader ink
  grid: '#7d97bc',        // Grid line dashed blue-grey
  steel: '#1e3a5f',       // Structural steel columns/trusses
  steelFill: '#c7d7eb',   // Light steel fill
  concrete: '#64748b',    // RC concrete outlines
  concreteFill: '#dce4ee',
  turf: '#1f7a4c',        // Playing court turf outline
  turfFill: '#d4efe0',    // Light architectural turf tint
  turfRunoff: '#e4f4eb',  // Runoff apron tint
  net: '#0f5c4d',         // Safety netting line
  drain: '#0284c7',       // Drainage / rainwater blue
  elec: '#b45309',        // Electrical / lighting amber-brown
  tbc: '#b91c1c',         // Alert red for TO BE CONFIRMED
  tbcBg: '#fef2f2',
  bg: '#ffffff',
  bgTint: '#f4f8fc',
};

/** Reusable SVG hatch patterns for architectural & structural sections */
export const HatchDefs: React.FC = () => (
  <defs>
    <pattern id="hatch-concrete" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" strokeWidth="0.9" />
      <circle cx="4" cy="4" r="0.6" fill="#64748b" />
    </pattern>
    <pattern id="hatch-earth" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M0 10 L5 0 L10 10" fill="none" stroke="#94a3b8" strokeWidth="0.8" />
    </pattern>
    <pattern id="hatch-gravel" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.4" fill="none" stroke="#64748b" strokeWidth="0.8" />
      <circle cx="9" cy="4" r="1.0" fill="none" stroke="#64748b" strokeWidth="0.8" />
      <circle cx="6" cy="9" r="1.5" fill="none" stroke="#64748b" strokeWidth="0.8" />
      <circle cx="10" cy="10" r="0.9" fill="none" stroke="#64748b" strokeWidth="0.8" />
    </pattern>
    <pattern id="hatch-sand" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.7" fill="#a16207" opacity="0.6" />
      <circle cx="6" cy="3" r="0.6" fill="#a16207" opacity="0.6" />
      <circle cx="4" cy="6" r="0.7" fill="#a16207" opacity="0.6" />
    </pattern>
    <pattern id="hatch-steel" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#1e3a5f" strokeWidth="1.2" />
    </pattern>
    <pattern id="hatch-net" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="none" stroke="#0f5c4d" strokeWidth="0.5" opacity="0.45" />
    </pattern>
    <pattern id="hatch-paver" width="14" height="10" patternUnits="userSpaceOnUse">
      <rect width="14" height="10" fill="#eef2f6" stroke="#cbd5e1" strokeWidth="0.7" />
      <line x1="7" y1="0" x2="7" y2="10" stroke="#cbd5e1" strokeWidth="0.7" />
    </pattern>
    <marker id="arrow-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={CAD_COLORS.ink} />
    </marker>
    <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={CAD_COLORS.drain} />
    </marker>
    <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={CAD_COLORS.elec} />
    </marker>
    <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={CAD_COLORS.tbc} />
    </marker>
  </defs>
);

interface DimLineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  subLabel?: string;
  offset?: number;
  orientation?: 'h' | 'v';
  color?: string;
  fontSize?: number;
}

/** Architectural dimension line with 45° tick marks and dual labels */
export const DimLine: React.FC<DimLineProps> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  subLabel,
  offset = 0,
  orientation = 'h',
  color = CAD_COLORS.inkLight,
  fontSize = 10,
}) => {
  if (orientation === 'h') {
    const yy = y1 + offset;
    const mid = (x1 + x2) / 2;
    const extDir = offset >= 0 ? 1 : -1;
    return (
      <g className="dim-line">
        {offset !== 0 && (
          <>
            <line x1={x1} y1={y1} x2={x1} y2={yy + extDir * 5} stroke={color} strokeWidth="0.6" opacity="0.7" />
            <line x1={x2} y1={y2} x2={x2} y2={yy + extDir * 5} stroke={color} strokeWidth="0.6" opacity="0.7" />
          </>
        )}
        <line x1={x1} y1={yy} x2={x2} y2={yy} stroke={color} strokeWidth="0.85" />
        {/* Architectural slash ticks */}
        <line x1={x1 - 4} y1={yy + 4} x2={x1 + 4} y2={yy - 4} stroke={color} strokeWidth="1.2" />
        <line x1={x2 - 4} y1={yy + 4} x2={x2 + 4} y2={yy - 4} stroke={color} strokeWidth="1.2" />
        <rect x={mid - (label.length * fontSize * 0.34 + 6)} y={yy - fontSize - 3} width={label.length * fontSize * 0.68 + 12} height={fontSize + 4} fill="#ffffff" opacity="0.92" />
        <text x={mid} y={yy - 3} textAnchor="middle" fontSize={fontSize} fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill={color}>
          {label}
        </text>
        {subLabel && (
          <text x={mid} y={yy + fontSize + 1} textAnchor="middle" fontSize={fontSize - 1.5} fontFamily="IBM Plex Mono, monospace" fill={color} opacity="0.85">
            {subLabel}
          </text>
        )}
      </g>
    );
  }

  const xx = x1 + offset;
  const mid = (y1 + y2) / 2;
  const extDir = offset >= 0 ? 1 : -1;
  return (
    <g className="dim-line">
      {offset !== 0 && (
        <>
          <line x1={x1} y1={y1} x2={xx + extDir * 5} y2={y1} stroke={color} strokeWidth="0.6" opacity="0.7" />
          <line x1={x2} y1={y2} x2={xx + extDir * 5} y2={y2} stroke={color} strokeWidth="0.6" opacity="0.7" />
        </>
      )}
      <line x1={xx} y1={y1} x2={xx} y2={y2} stroke={color} strokeWidth="0.85" />
      <line x1={xx - 4} y1={y1 + 4} x2={xx + 4} y2={y1 - 4} stroke={color} strokeWidth="1.2" />
      <line x1={xx - 4} y1={y2 + 4} x2={xx + 4} y2={y2 - 4} stroke={color} strokeWidth="1.2" />
      <g transform={`translate(${xx - 4}, ${mid}) rotate(-90)`}>
        <text x="0" y="0" textAnchor="middle" fontSize={fontSize} fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill={color}>
          {label}
        </text>
        {subLabel && (
          <text x="0" y={fontSize + 4} textAnchor="middle" fontSize={fontSize - 1.5} fontFamily="IBM Plex Mono, monospace" fill={color} opacity="0.85">
            {subLabel}
          </text>
        )}
      </g>
    </g>
  );
};

export const GridBubble: React.FC<{ cx: number; cy: number; label: string; r?: number }> = ({ cx, cy, label, r = 9 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1" />
    <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
      {label}
    </text>
  </g>
);

export const NorthArrow: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle cx="0" cy="0" r="18" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="1.2" />
    <polygon points="0,-15 6,8 0,3" fill={CAD_COLORS.ink} />
    <polygon points="0,-15 -6,8 0,3" fill="#ffffff" stroke={CAD_COLORS.ink} strokeWidth="0.9" />
    <text x="0" y="-21" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.ink}>
      N
    </text>
    <text x="0" y="29" textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fill={CAD_COLORS.inkLight}>
      (SITE ORIENT. TBC)
    </text>
  </g>
);

export const TbcNote: React.FC<{ x: number; y: number; text: string; width?: number }> = ({ x, y, text, width = 180 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="0" y="0" width={width} height="18" rx="2" fill={CAD_COLORS.tbcBg} stroke={CAD_COLORS.tbc} strokeWidth="0.9" strokeDasharray="3 2" />
    <text x={width / 2} y="12" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill={CAD_COLORS.tbc}>
      {text}
    </text>
  </g>
);
