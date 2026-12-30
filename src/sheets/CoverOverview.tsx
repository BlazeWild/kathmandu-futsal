import React from 'react';
import { PROJECT, SHEETS, SheetId, UNVERIFIED_NOTES } from '../data/projectData';
import { AlertTriangle, CheckCircle2, Compass, FileText, Layers, Ruler } from 'lucide-react';

interface CoverOverviewProps {
  onSelectSheet: (id: SheetId) => void;
}

export const CoverOverview: React.FC<CoverOverviewProps> = ({ onSelectSheet }) => {
  const constructionSequence = [
    '1. Site survey, soil investigation (SPT), structural design (NBC 105 / 104 / IS 800 / IS 456) & municipal permit approval.',
    '2. Site clearing, levelling, layout pegging, excavation & RC foundation/pedestal/tie-beam construction.',
    '3. Steel truss & column fabrication (workshop), primer/anti-corrosion painting & site erection.',
    '4. Roof purlins, wind bracing, corrugated sheeting, ridge flashing, eaves gutters & rainwater downpipes.',
    '5. Perimeter U-channel drainage, compacted sub-base, levelled screenings & geotextile membrane.',
    '6. Artificial turf installation (40 mm or 50 mm TBC), line inlay, silica sand/rubber infill & power brushing.',
    '7. Safety netting posts, tension cables, HDPE netting, rebound fencing, entrance/emergency gates & goal anchoring.',
    '8. Electrical DB, LED floodlights, earthing pit, lightning arrestor, CCTV, parking paving & final commissioning.',
  ];

  return (
    <div className="cover-page">
      {/* Hero Banner */}
      <div className="cover-hero">
        <div className="cover-hero-left">
          <div className="cover-kicker">ARCHITECTURAL &amp; STRUCTURAL CONCEPT PACKAGE • REV 0</div>
          <h1>{PROJECT.name}</h1>
          <p className="cover-subtitle">
            Preliminary engineering blueprint presentation for Kathmandu, Nepal — faithfully preserving the handwritten
            concept sketch dimensions while flagging every ambiguous item as <strong>TO BE CONFIRMED (TBC)</strong>.
          </p>
          <div className="cover-actions">
            <button className="btn-primary" onClick={() => onSelectSheet('A01')}>
              <Ruler size={15} /> Open Sheet A01 (Floor Plan)
            </button>
            <button className="btn-secondary" onClick={() => onSelectSheet('3D_EXT')}>
              <Compass size={15} /> Launch 3D Exterior
            </button>
            <button className="btn-secondary" onClick={() => onSelectSheet('M01')}>
              <FileText size={15} /> View NPR BOQ (M01)
            </button>
          </div>
        </div>
        <div className="cover-kpi-grid">
          <div className="cover-kpi">
            <span>MAIN FOOTPRINT</span>
            <strong>104′ × 63′</strong>
            <small>31.70 m × 19.20 m</small>
          </div>
          <div className="cover-kpi">
            <span>COVERED AREA</span>
            <strong>6,552 sq. ft.</strong>
            <small>608.7 m² approx.</small>
          </div>
          <div className="cover-kpi">
            <span>PLAYING COURT</span>
            <strong>92′ × 52′</strong>
            <small>4,784 sq. ft. (incl. runoff)</small>
          </div>
          <div className="cover-kpi warn">
            <span>SKETCH COLUMN HT.</span>
            <strong>≈ 13′-0″</strong>
            <small>Rec. 18–20 ft (TBC)</small>
          </div>
        </div>
      </div>

      {/* Warning Notice */}
      <div className="cover-alert">
        <AlertTriangle size={18} />
        <div>
          <strong>PRELIMINARY DESIGN BRIEF — NOT FOR CONSTRUCTION:</strong> No structural member sizes, foundation dimensions,
          reinforcement schedules, anchor-bolt specs, or connection welds have been invented. All engineering calculations
          must be completed and stamped by qualified Nepal-registered professionals after site survey and soil testing.
          (Note: No sketch photograph file was found in the workspace, so all data is preserved strictly from your prompt transcription.)
        </div>
      </div>

      {/* Drawing Sheet Index */}
      <div className="cover-section">
        <div className="cover-section-title">
          <Layers size={16} /> COORDINATED DRAWING SHEET INDEX (12 ENGINEERING SHEETS + 2 INTERACTIVE 3D VIEWS)
        </div>
        <div className="sheet-index-grid">
          {SHEETS.filter((s) => s.id !== 'OVERVIEW').map((sheet) => (
            <button key={sheet.id} className="sheet-index-card" onClick={() => onSelectSheet(sheet.id)}>
              <div className="sic-top">
                <span className="sic-code">{sheet.code}</span>
                <span className="sic-disc">{sheet.discipline}</span>
              </div>
              <div className="sic-title">{sheet.title}</div>
              <div className="sic-scale">Scale: {sheet.scale}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Unverified Notes Table */}
      <div className="cover-section">
        <div className="cover-section-title">
          <AlertTriangle size={16} color="#b91c1c" /> ITEMS REQUIRING CONFIRMATION (FROM HANDWRITTEN SKETCH)
        </div>
        <div className="cover-table-wrap">
          <table className="cover-table">
            <thead>
              <tr>
                <th style={{ width: '200px' }}>Item</th>
                <th style={{ width: '185px' }}>Sketch Note</th>
                <th style={{ width: '190px' }}>Status</th>
                <th>Engineering / Owner Action Required</th>
              </tr>
            </thead>
            <tbody>
              {UNVERIFIED_NOTES.map((n) => (
                <tr key={n.item}>
                  <td><strong>{n.item}</strong></td>
                  <td className="mono">{n.sketchNote}</td>
                  <td><span className="status-chip">{n.status}</span></td>
                  <td>{n.actionRequired}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Construction Sequence */}
      <div className="cover-section">
        <div className="cover-section-title">
          <CheckCircle2 size={16} color="#15803d" /> RECOMMENDED CONSTRUCTION SEQUENCE
        </div>
        <div className="seq-grid">
          {constructionSequence.map((step) => (
            <div key={step} className="seq-card">{step}</div>
          ))}
        </div>
      </div>
    </div>
  );
};
