import React from 'react';
import { PROJECT, SheetMeta } from '../data/projectData';

interface BlueprintSheetProps {
  sheet: SheetMeta;
  showNorthArrow?: boolean;
  subtitle?: string;
  children: React.ReactNode;
}

/**
 * Standardized A3-landscape engineering blueprint sheet frame.
 * Aspect ratio matches A3 landscape (420mm × 297mm = ~1.414:1).
 */
export const BlueprintSheet: React.FC<BlueprintSheetProps> = ({
  sheet,
  showNorthArrow = false,
  subtitle,
  children,
}) => {
  return (
    <div className="blueprint-sheet" role="region" aria-label={`Sheet ${sheet.code}: ${sheet.title}`}>
      {/* Outer sheet border with grid references */}
      <div className="sheet-frame">
        {/* Top/Bottom grid letters */}
        <div className="grid-ref-row grid-ref-top">
          {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div className="grid-ref-row grid-ref-bottom">
          {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div className="grid-ref-col grid-ref-left">
          {['A', 'B', 'C', 'D'].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div className="grid-ref-col grid-ref-right">
          {['A', 'B', 'C', 'D'].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>

        {/* Inner drawing border */}
        <div className="sheet-inner">
          {/* Header strip inside drawing */}
          <div className="sheet-header-strip">
            <div className="sheet-header-left">
              <span className="sheet-badge">{sheet.code}</span>
              <span className="sheet-title-text">{sheet.title}</span>
              {subtitle && <span className="sheet-subtitle-text">— {subtitle}</span>}
            </div>
            <div className="sheet-header-right">
              <span className="prelim-stamp">{PROJECT.status}</span>
            </div>
          </div>

          {/* Main SVG/HTML drawing canvas */}
          <div className="sheet-canvas">
            {children}
          </div>

          {/* Standard Architectural / Engineering Title Block */}
          <div className="title-block">
            <div className="tb-cell tb-project">
              <div className="tb-label">PROJECT</div>
              <div className="tb-value-lg">{PROJECT.name}</div>
              <div className="tb-sub">{PROJECT.location} • Footprint: 104 ft × 63 ft (31.70 m × 19.20 m) • 6,552 sq. ft.</div>
            </div>
            <div className="tb-cell tb-sheet-title">
              <div className="tb-label">DRAWING TITLE</div>
              <div className="tb-value">{sheet.title}</div>
              <div className="tb-sub">Preliminary Concept Brief — Verify all TBC notes prior to design</div>
            </div>
            <div className="tb-cell tb-meta">
              <div className="tb-grid-2">
                <div>
                  <div className="tb-label">SCALE</div>
                  <div className="tb-mono">{sheet.scale}</div>
                </div>
                <div>
                  <div className="tb-label">REVISION</div>
                  <div className="tb-mono">REV 0</div>
                </div>
                <div>
                  <div className="tb-label">DATE</div>
                  <div className="tb-mono">{PROJECT.date}</div>
                </div>
                <div>
                  <div className="tb-label">DISCIPLINE</div>
                  <div className="tb-mono">{sheet.discipline.toUpperCase()}</div>
                </div>
              </div>
            </div>
            <div className="tb-cell tb-number">
              <div className="tb-label">SHEET NO.</div>
              <div className="tb-sheet-code">{sheet.code}</div>
              {showNorthArrow && <div className="tb-sub" style={{ textAlign: 'center' }}>N ↑</div>}
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Disclaimer Footer */}
      <div className="sheet-disclaimer">
        <strong>ENGINEERING NOTICE:</strong> Conceptual drawing for preliminary visualization, planning, and contractor quotation briefing only.
        All structural member sizes, foundation dimensions, reinforcement details, anchor bolts, welds, electrical ratings, and drainage slopes
        are <strong>TO BE CONFIRMED (TBC)</strong> and must be calculated, stamped, and approved by qualified Nepal-registered engineers per
        <strong> NBC 105 (Seismic), NBC 104 (Wind), IS 800, IS 456</strong> and local municipal bylaws after site survey and geotechnical investigation.
      </div>
    </div>
  );
};
