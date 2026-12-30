import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Printer, Layers } from 'lucide-react';
import { SHEETS, SheetId } from './data/projectData';
import { BlueprintSheet } from './components/BlueprintSheet';
import { Futsal3DViewer } from './components/Futsal3DViewer';
import { CoverOverview } from './sheets/CoverOverview';
import { SheetA01SiteFloorPlan } from './sheets/SheetA01SiteFloorPlan';
import { SheetA02CourtLayout } from './sheets/SheetA02CourtLayout';
import { SheetA03Elevations } from './sheets/SheetA03Elevations';
import { SheetA04CrossSection } from './sheets/SheetA04CrossSection';
import { SheetS01StructuralFraming } from './sheets/SheetS01StructuralFraming';
import { SheetS02SteelDetails } from './sheets/SheetS02SteelDetails';
import { SheetS03FoundationDetails } from './sheets/SheetS03FoundationDetails';
import { SheetA05TurfSection } from './sheets/SheetA05TurfSection';
import { SheetA06NettingFencing } from './sheets/SheetA06NettingFencing';
import { SheetE01ElectricalLighting } from './sheets/SheetE01ElectricalLighting';
import { SheetD01DrainagePlan } from './sheets/SheetD01DrainagePlan';
import { SheetM01BoqSchedule } from './sheets/SheetM01BoqSchedule';

export const App: React.FC = () => {
  const [activeId, setActiveId] = useState<SheetId>('OVERVIEW');

  const activeIdx = SHEETS.findIndex((s) => s.id === activeId);
  const activeSheet = SHEETS[activeIdx];

  const handlePrev = () => {
    if (activeIdx > 0) setActiveId(SHEETS[activeIdx - 1].id);
  };
  const handleNext = () => {
    if (activeIdx < SHEETS.length - 1) setActiveId(SHEETS[activeIdx + 1].id);
  };

  const renderContent = () => {
    switch (activeId) {
      case 'OVERVIEW':
        return <CoverOverview onSelectSheet={setActiveId} />;
      case '3D_EXT':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Interactive Three.js Model — Exterior View">
            <Futsal3DViewer mode="exterior" />
          </BlueprintSheet>
        );
      case '3D_INT':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Interactive Three.js Model — Interior View">
            <Futsal3DViewer mode="interior" />
          </BlueprintSheet>
        );
      case 'A01':
        return (
          <BlueprintSheet sheet={activeSheet} showNorthArrow subtitle="104′ × 63′ Footprint + Exterior Parking">
            <SheetA01SiteFloorPlan />
          </BlueprintSheet>
        );
      case 'A02':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="92′ × 52′ Playing Area vs 104′ × 63′ Footprint">
            <SheetA02CourtLayout />
          </BlueprintSheet>
        );
      case 'A03':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Sketch 13′ Height vs Rec. 18′ Envelope">
            <SheetA03Elevations />
          </BlueprintSheet>
        );
      case 'A04':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="63′ Clear Span & Clear-Height Assessment">
            <SheetA04CrossSection />
          </BlueprintSheet>
        );
      case 'S01':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Separate Top-View Steel Roof & Column Framing">
            <SheetS01StructuralFraming />
          </BlueprintSheet>
        );
      case 'S02':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Conceptual Truss & Connection Details (TBC)">
            <SheetS02SteelDetails />
          </BlueprintSheet>
        );
      case 'S03':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Isolated Footings & Base Plate (TBC)">
            <SheetS03FoundationDetails />
          </BlueprintSheet>
        );
      case 'A05':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Subgrade to Infill + 40 mm vs 50 mm Comparison">
            <SheetA05TurfSection />
          </BlueprintSheet>
        );
      case 'A06':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Containment Netting, Gates & Goal Anchors">
            <SheetA06NettingFencing />
          </BlueprintSheet>
        );
      case 'E01':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="16× LED Floodlights, Earthing & CCTV">
            <SheetE01ElectricalLighting />
          </BlueprintSheet>
        );
      case 'D01':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Monsoon Roof Runoff & Perimeter Drains">
            <SheetD01DrainagePlan />
          </BlueprintSheet>
        );
      case 'M01':
        return (
          <BlueprintSheet sheet={activeSheet} subtitle="Provisional Nepalese Rupees (NPR) Estimate">
            <SheetM01BoqSchedule />
          </BlueprintSheet>
        );
    }
  };

  return (
    <div className="app-shell">
      {/* Sidebar navigation */}
      <aside className="sidebar no-print">
        <div className="sidebar-brand">
          <div className="brand-icon"><Layers size={18} /></div>
          <div>
            <div className="brand-title">Futsal Blueprint</div>
            <div className="brand-sub">Kathmandu • 104′ × 63′</div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Blueprint drawing sheets">
          {SHEETS.map((sheet) => (
            <button
              key={sheet.id}
              className={`nav-item ${activeId === sheet.id ? 'active' : ''}`}
              onClick={() => setActiveId(sheet.id)}
            >
              <span className="nav-code">{sheet.code}</span>
              <span className="nav-label">{sheet.shortTitle}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sf-pill">REV 0 — PRELIMINARY</div>
          <div className="sf-note">All structural &amp; foundation sizes TBC by Nepal-registered PE</div>
        </div>
      </aside>

      {/* Main workspace */}
      <div className="workspace">
        <header className="topbar no-print">
          <div className="topbar-left">
            <span className="topbar-code">{activeSheet.code}</span>
            <span className="topbar-title">{activeSheet.title}</span>
            <span className="topbar-scale">{activeSheet.scale}</span>
          </div>
          <div className="topbar-actions">
            <button className="icon-btn" onClick={handlePrev} disabled={activeIdx === 0} title="Previous Sheet">
              <ChevronLeft size={16} /> Prev
            </button>
            <span className="page-counter">{activeIdx + 1} / {SHEETS.length}</span>
            <button className="icon-btn" onClick={handleNext} disabled={activeIdx === SHEETS.length - 1} title="Next Sheet">
              Next <ChevronRight size={16} />
            </button>
            <button className="print-btn" onClick={() => window.print()} title="Print / Save Sheet as A3 Landscape PDF">
              <Printer size={15} /> Print / PDF
            </button>
          </div>
        </header>

        <main className="main-canvas">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
