import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Compass, ArrowRight } from 'lucide-react';
import { BOQ_ITEMS, MAINTENANCE_NOTE, PROJECT, UNVERIFIED_NOTES } from '../data/projectData';
import { Futsal3DViewer } from '../components/Futsal3DViewer';
import { SheetA01SiteFloorPlan } from '../sheets/SheetA01SiteFloorPlan';
import { SheetA04CrossSection } from '../sheets/SheetA04CrossSection';
import { SheetA05TurfSection } from '../sheets/SheetA05TurfSection';

const TOTAL_SLIDES = 10;

const fmtNpr = (n: number) => 'NPR ' + Math.round(n).toLocaleString('en-NP');
const fmtLakhs = (n: number) => `NPR ${(n / 100000).toFixed(1)} L`;

export const InvestorDeck: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Interactive CAPEX controls (shared across Slide 8 & 9)
  const [turfOpt, setTurfOpt] = useState<'40mm' | '50mm'>('40mm');
  const [contingencyPct, setContingencyPct] = useState(10);

  // Interactive Revenue / Payback explorer (Slide 9)
  const [hourlyRate, setHourlyRate] = useState(1800);
  const [bookedHours, setBookedHours] = useState(7);
  const [daysPerMonth, setDaysPerMonth] = useState(28);
  const [monthlyOpex, setMonthlyOpex] = useState(95000);

  // Keyboard navigation (← / → / Space / F)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        setSlide((s) => Math.max(0, s - 1));
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // CAPEX calculation straight from projectData.ts BOQ_ITEMS
  const capex = useMemo(() => {
    const items = BOQ_ITEMS.filter((it) => {
      if (turfOpt === '40mm' && it.isOption50) return false;
      if (turfOpt === '50mm' && it.isOption40) return false;
      return true;
    });
    const subtotal = items.reduce((sum, it) => sum + it.qty * it.rateNpr, 0);
    const contingency = Math.round(subtotal * (contingencyPct / 100));
    const total = subtotal + contingency;

    const groupSum = (ids: string[]) =>
      items.filter((i) => ids.includes(i.id)).reduce((s, i) => s + i.qty * i.rateNpr, 0);

    const groups = [
      { label: 'Steel Structure & Roof', val: groupSum(['4.0', '5.0', '6.0']), cls: 'navy' },
      { label: 'Turf, Base & Infill', val: groupSum(['7.0', '8A', '8B', '9.0']), cls: 'green' },
      { label: 'Foundations & Site Prep', val: groupSum(['1.0', '2.0', '3.0']), cls: '' },
      { label: 'Netting, Fencing & Goals', val: groupSum(['10.0', '11.0']), cls: 'green' },
      { label: 'LED Lights & Electrical', val: groupSum(['12.0', '13.0']), cls: 'amber' },
      { label: 'Drainage & Parking', val: groupSum(['14.0', '15.0']), cls: '' },
      { label: 'Labour & Mobilisation', val: groupSum(['16.0']), cls: 'navy' },
    ];
    return { subtotal, contingency, total, groups };
  }, [turfOpt, contingencyPct]);

  // Illustrative monthly revenue & simple payback
  const monthlyGross = hourlyRate * bookedHours * daysPerMonth;
  const monthlyNet = monthlyGross - monthlyOpex;
  const annualNet = monthlyNet * 12;
  const paybackYears = annualNet > 0 ? capex.total / annualNet : null;

  const renderSlide = () => {
    switch (slide) {
      /* ── SLIDE 1: COVER HERO WITH LIVE 3D ── */
      case 0:
        return (
          <div className="slide-card dark">
            <div className="hero-grid">
              <div>
                <div className="hero-badge">INVESTOR CONCEPT BRIEF • KATHMANDU, NEPAL</div>
                <h1 className="hero-title">
                  Covered 5-a-Side <span>Futsal Facility</span>
                </h1>
                <p className="hero-lead">
                  A year-round, monsoon-protected, floodlit steel-truss futsal venue engineered for
                  high evening utilization in Kathmandu Valley — featuring live interactive 3D walkthroughs
                  and transparent provisional budgeting.
                </p>
                <div className="hero-metrics">
                  <div className="hero-metric">
                    <strong>104′ × 63′</strong>
                    <small>6,552 sq. ft. Covered</small>
                  </div>
                  <div className="hero-metric">
                    <strong>{fmtLakhs(capex.total)}</strong>
                    <small>Est. CAPEX (Provisional)</small>
                  </div>
                  <div className="hero-metric">
                    <strong>16× LED</strong>
                    <small>Night-Play Revenue</small>
                  </div>
                </div>
                <div className="hero-cta-row">
                  <button className="cta-btn cta-primary" onClick={() => setSlide(2)}>
                    <Compass size={16} /> Explore Live 3D Model
                  </button>
                  <button className="cta-btn cta-ghost" onClick={() => setSlide(1)}>
                    View Project Snapshot <ArrowRight size={15} />
                  </button>
                </div>
              </div>
              <div className="hero-3d-frame">
                <Futsal3DViewer mode="exterior" />
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 2: OPPORTUNITY & SNAPSHOT ── */
      case 1:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">01 • Executive Overview</div>
                <h2 className="slide-title">Why Covered Futsal Works in Kathmandu</h2>
              </div>
              <span className="slide-tag blue">CONCEPT BRIEF — REV 0</span>
            </div>
            <div className="slide-body" style={{ gap: 18 }}>
              <div className="grid-4">
                <div className="kpi-card blue">
                  <span>Building Footprint</span>
                  <strong>6,552 sq. ft.</strong>
                  <p>104 ft × 63 ft (31.70 m × 19.20 m) clear-span steel shed with zero interior pillars.</p>
                </div>
                <div className="kpi-card green">
                  <span>Playing Court</span>
                  <strong>92′ × 52′</strong>
                  <p>4,784 sq. ft. active pitch with safe 6′ end &amp; 5′-6″ side runoff clearances.</p>
                </div>
                <div className="kpi-card amber">
                  <span>Parking Zone</span>
                  <strong>5 Cars + Bikes</strong>
                  <p>Designated paved exterior parking (~12–16 two-wheelers) outside the main structure.</p>
                </div>
                <div className="kpi-card">
                  <span>All-Weather Play</span>
                  <strong>365 Days</strong>
                  <p>Full monsoon roof protection, perimeter U-drains &amp; 16 low-glare LED floodlights.</p>
                </div>
              </div>
              <div className="grid-2">
                <div className="info-box green-box">
                  <h3>Commercial Advantages</h3>
                  <ul>
                    <li><strong>Monsoon &amp; Heat Resilience:</strong> Open-sided netted ventilation with full overhead roof eliminates rain cancellations during June–September.</li>
                    <li><strong>Prime Evening Demand:</strong> Floodlit 5-a-side play captures peak after-office and weekend booking slots (5 PM – 10 PM).</li>
                    <li><strong>Low-Maintenance Core:</strong> UV-stabilised turf and painted steel framing minimize structural upkeep vs. traditional buildings.</li>
                    <li><strong>Scalable Site Layout:</strong> Clear perimeter allows future reception cabin, changing rooms, or café/viewing deck (excluded from provisional CAPEX).</li>
                  </ul>
                </div>
                <div className="info-box dark-box">
                  <h3>Preserved Concept Dimensions</h3>
                  <ul>
                    <li><strong>Main Structure:</strong> 104 ft × 63 ft (31.70 m × 19.20 m)</li>
                    <li><strong>Column Height (sketch):</strong> ≈ 13 ft (3.96 m) — <em>upgrade to 18 ft recommended (TBC)</em></li>
                    <li><strong>Turf Options:</strong> 40 mm or 50 mm artificial turf (TBC)</li>
                    <li><strong>Safety Netting:</strong> Full perimeter + optional overhead containment</li>
                    <li><strong>Structural Steel:</strong> 6 bays @ 17′-4″ (5.28 m) — 7 clear-span frames</li>
                    <li><strong>Engineering Status:</strong> Concept only; PE-stamped design required before construction</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 3: LIVE 3D EXTERIOR ── */
      case 2:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">02 • Interactive 3D Visualisation</div>
                <h2 className="slide-title">3D Exterior Model — Drag to Orbit, Zoom &amp; Inspect</h2>
              </div>
              <span className="slide-tag green">LIVE INTERACTIVE 3D</span>
            </div>
            <div className="slide-body flush">
              <div className="deck-3d-wrap">
                <Futsal3DViewer mode="exterior" />
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 4: LIVE 3D INTERIOR ── */
      case 3:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">03 • Interactive 3D Visualisation</div>
                <h2 className="slide-title">3D Interior Model — Player View &amp; Night Lighting</h2>
              </div>
              <span className="slide-tag green">TRY &quot;EVENING / LED&quot; MODE</span>
            </div>
            <div className="slide-body flush">
              <div className="deck-3d-wrap">
                <Futsal3DViewer mode="interior" />
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 5: ARCHITECTURAL SITE & FLOOR PLAN ── */
      case 4:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">04 • Architectural Layout</div>
                <h2 className="slide-title">Site Plan, Playing Court &amp; Exterior Parking (Sheet A01)</h2>
              </div>
              <span className="slide-tag blue">104′ × 63′ + PARKING</span>
            </div>
            <div className="slide-body">
              <div className="svg-fit">
                <SheetA01SiteFloorPlan />
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 6: 13 FT VS 18 FT CLEAR HEIGHT ── */
      case 5:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">05 • Key Engineering Decision</div>
                <h2 className="slide-title">Clear Height Review: 13 ft (Sketch) vs 18 ft (Recommended)</h2>
              </div>
              <span className="slide-tag">DECISION TBC</span>
            </div>
            <div className="slide-body">
              <div className="svg-fit">
                <SheetA04CrossSection />
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 7: ARTIFICIAL TURF & FLOOR BUILDUP ── */
      case 6:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">06 • Playing Surface Engineering</div>
                <h2 className="slide-title">Floor Construction &amp; 40 mm vs 50 mm Turf Options</h2>
              </div>
              <span className="slide-tag">OPTION TBC</span>
            </div>
            <div className="slide-body">
              <div className="svg-fit">
                <SheetA05TurfSection />
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 8: PROVISIONAL CAPEX BREAKDOWN ── */
      case 7:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">07 • Preliminary Budget (Sheet M01)</div>
                <h2 className="slide-title">Provisional Capital Cost Breakdown (NPR)</h2>
              </div>
              <span className="slide-tag">PROVISIONAL — NOT A QUOTE</span>
            </div>
            <div className="slide-body" style={{ gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center', background: '#f1f5f9', padding: '10px 14px', borderRadius: 8, border: '1px solid #cbd5e1' }}>
                <div className="viewer3d-group">
                  <span className="viewer3d-label">Turf Option:</span>
                  <button className={`pill-btn ${turfOpt === '40mm' ? 'active' : ''}`} onClick={() => setTurfOpt('40mm')}>40 mm (Opt A)</button>
                  <button className={`pill-btn ${turfOpt === '50mm' ? 'active' : ''}`} onClick={() => setTurfOpt('50mm')}>50 mm (Opt B)</button>
                </div>
                <div className="viewer3d-group">
                  <span className="viewer3d-label">Contingency:</span>
                  {[5, 10, 15].map((p) => (
                    <button key={p} className={`pill-btn ${contingencyPct === p ? 'active' : ''}`} onClick={() => setContingencyPct(p)}>{p}%</button>
                  ))}
                </div>
                <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontWeight: 800, fontSize: 16, color: '#0b1930' }}>
                  TOTAL: {fmtNpr(capex.total)}
                </div>
              </div>

              <div className="grid-2-asym">
                <div className="info-box">
                  <h3>Cost Allocation by Discipline</h3>
                  <div className="bar-compare" style={{ marginTop: 6 }}>
                    {capex.groups.map((g) => {
                      const pct = Math.max(4, Math.round((g.val / capex.subtotal) * 100));
                      return (
                        <div className="bar-row" key={g.label}>
                          <span><strong>{g.label}</strong></span>
                          <div className="bar-track">
                            <div className={`bar-fill ${g.cls}`} style={{ width: `${pct}%` }} />
                          </div>
                          <span className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>{fmtLakhs(g.val)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="info-box dark-box">
                  <h3>Summary (Excl. Land &amp; VAT)</h3>
                  <table className="deck-table" style={{ color: '#0f172a', background: '#fff', borderRadius: 6, overflow: 'hidden' }}>
                    <tbody>
                      <tr>
                        <td>Provisional Subtotal ({turfOpt})</td>
                        <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>{fmtNpr(capex.subtotal)}</td>
                      </tr>
                      <tr>
                        <td>Contingency ({contingencyPct}%)</td>
                        <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>{fmtNpr(capex.contingency)}</td>
                      </tr>
                      <tr style={{ background: '#dbeafe' }}>
                        <td><strong>Est. Total CAPEX</strong></td>
                        <td className="mono" style={{ textAlign: 'right', fontWeight: 800 }}>{fmtNpr(capex.total)}</td>
                      </tr>
                    </tbody>
                  </table>
                  <p style={{ fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.5, marginTop: 6 }}>
                    Excludes land lease/purchase, boundary wall, soil test, PE design &amp; municipal permit fees,
                    NEA transformer fees, changing rooms/toilets/café, and 13% VAT where applicable.
                    All rates require minimum 3 local supplier quotations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 9: INTERACTIVE REVENUE & PAYBACK EXPLORER ── */
      case 8:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">08 • Illustrative Financial Sensitivity</div>
                <h2 className="slide-title">Interactive Revenue &amp; Payback Scenario Explorer</h2>
              </div>
              <span className="slide-tag">ILLUSTRATIVE ONLY — NOT A FORECAST</span>
            </div>
            <div className="slide-body">
              <div className="grid-2">
                <div className="info-box">
                  <h3>Adjust Operating Assumptions</h3>
                  <div className="slider-row">
                    <div className="slider-head">
                      <span>Average Hourly Pitch Rate</span>
                      <span className="mono">{fmtNpr(hourlyRate)} / hr</span>
                    </div>
                    <input type="range" min={1000} max={3000} step={100} value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))} />
                  </div>
                  <div className="slider-row">
                    <div className="slider-head">
                      <span>Avg. Paid Hours Booked / Day</span>
                      <span className="mono">{bookedHours} hrs / day</span>
                    </div>
                    <input type="range" min={3} max={14} step={0.5} value={bookedHours} onChange={(e) => setBookedHours(Number(e.target.value))} />
                  </div>
                  <div className="slider-row">
                    <div className="slider-head">
                      <span>Operating Days / Month</span>
                      <span className="mono">{daysPerMonth} days</span>
                    </div>
                    <input type="range" min={20} max={30} step={1} value={daysPerMonth} onChange={(e) => setDaysPerMonth(Number(e.target.value))} />
                  </div>
                  <div className="slider-row">
                    <div className="slider-head">
                      <span>Est. Monthly OpEx (staff, power, lease*, maint.)</span>
                      <span className="mono">{fmtNpr(monthlyOpex)}</span>
                    </div>
                    <input type="range" min={30000} max={250000} step={5000} value={monthlyOpex} onChange={(e) => setMonthlyOpex(Number(e.target.value))} />
                  </div>
                  <p style={{ fontSize: 11, color: '#64748b', lineHeight: 1.45 }}>
                    *Sketch note mentions <strong>NPR {MAINTENANCE_NOTE.amountNpr.toLocaleString('en-NP')}</strong> maintenance ({MAINTENANCE_NOTE.status}).
                    Confirm actual land lease, NEA electricity tariff, staff wages &amp; taxes before formal financial modelling.
                  </p>
                </div>

                <div className="info-box dark-box" style={{ justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ color: '#93c5fd', marginBottom: 12 }}>Scenario Output (Uses Slide 8 CAPEX)</h3>
                    <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
                      <div style={{ background: 'rgba(255,255,255,0.08)', padding: 14, borderRadius: 8 }}>
                        <div style={{ fontSize: 11, color: '#cbd5e1' }}>Monthly Gross Revenue</div>
                        <div className="mono" style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>{fmtNpr(monthlyGross)}</div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.08)', padding: 14, borderRadius: 8 }}>
                        <div style={{ fontSize: 11, color: '#cbd5e1' }}>Monthly Net Operating</div>
                        <div className="mono" style={{ fontSize: 20, fontWeight: 800, marginTop: 4, color: monthlyNet >= 0 ? '#6ee7b7' : '#fca5a5' }}>
                          {fmtNpr(monthlyNet)}
                        </div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.08)', padding: 14, borderRadius: 8 }}>
                        <div style={{ fontSize: 11, color: '#cbd5e1' }}>Annual Net Operating</div>
                        <div className="mono" style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>{fmtLakhs(annualNet)}</div>
                      </div>
                      <div style={{ background: 'rgba(16,185,129,0.18)', border: '1px solid rgba(110,231,183,0.4)', padding: 14, borderRadius: 8 }}>
                        <div style={{ fontSize: 11, color: '#a7f3d0' }}>Simple Payback Period</div>
                        <div className="roi-big" style={{ fontSize: 22, marginTop: 4 }}>
                          {paybackYears ? `${paybackYears.toFixed(1)} yrs` : 'N/A'}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(252,165,165,0.35)', padding: 12, borderRadius: 7, fontSize: 11.5, color: '#fecaca', lineHeight: 1.45 }}>
                    <strong>Disclaimer:</strong> Simple payback excludes land cost, financing interest, taxes, VAT, depreciation, and ramp-up occupancy. Adjust sliders with investors using local Kathmandu market rates.
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      /* ── SLIDE 10: ROADMAP & OPEN CONFIRMATIONS ── */
      case 9:
      default:
        return (
          <div className="slide-card">
            <div className="slide-header">
              <div>
                <div className="slide-kicker">09 • Execution Roadmap</div>
                <h2 className="slide-title">Next Steps &amp; Items Requiring Confirmation</h2>
              </div>
              <span className="slide-tag blue">ACTION PLAN</span>
            </div>
            <div className="slide-body" style={{ gap: 16 }}>
              <div className="roadmap-grid">
                <div className="roadmap-step">
                  <div className="phase">PHASE 1 • WEEKS 1–2</div>
                  <h4>Confirm Sketch &amp; Soil Test</h4>
                  <p>Site survey, geotechnical SPT test, decide 13′ vs 18′ height, select 40 mm vs 50 mm turf, verify netting &amp; roof notes.</p>
                </div>
                <div className="roadmap-step">
                  <div className="phase">PHASE 2 • WEEKS 3–6</div>
                  <h4>PE Design &amp; Permits</h4>
                  <p>Nepal-registered structural design (NBC 105 / 104 / IS 800 / IS 456), municipal approval &amp; 3 competitive vendor quotes.</p>
                </div>
                <div className="roadmap-step">
                  <div className="phase">PHASE 3 • WEEKS 7–16</div>
                  <h4>Fabricate &amp; Construct</h4>
                  <p>RC foundations, steel truss erection, roof sheeting, drainage, turf laying, netting, LED lighting &amp; exterior parking.</p>
                </div>
                <div className="roadmap-step" style={{ borderTopColor: '#10b981' }}>
                  <div className="phase" style={{ color: '#059669' }}>PHASE 4 • LAUNCH</div>
                  <h4>Commission &amp; Operate</h4>
                  <p>Lux &amp; safety checks, booking system setup, soft launch tournament, and preventive maintenance schedule.</p>
                </div>
              </div>

              <div className="info-box warn-box" style={{ flex: 1 }}>
                <h3>Checklist of Unverified Notes from Handwritten Sketch (Confirm Before Ordering)</h3>
                <table className="deck-table" style={{ background: '#fff', color: '#0f172a' }}>
                  <thead>
                    <tr>
                      <th style={{ width: '210px' }}>Item</th>
                      <th style={{ width: '170px' }}>Sketch Note</th>
                      <th>Action Required</th>
                    </tr>
                  </thead>
                  <tbody>
                    {UNVERIFIED_NOTES.slice(0, 5).map((u) => (
                      <tr key={u.item}>
                        <td><strong>{u.item}</strong></td>
                        <td className="mono">{u.sketchNote}</td>
                        <td>{u.actionRequired}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b' }}>
                <span><strong>{PROJECT.name}</strong> — {PROJECT.location}</span>
                <span>{PROJECT.status} • {PROJECT.date}</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="deck-shell">
      <div className="deck-stage">{renderSlide()}</div>

      <footer className="deck-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="mono" style={{ fontSize: 11, color: '#93c5fd', fontWeight: 700 }}>
            FUTSAL INVESTOR DECK
          </span>
          <span style={{ fontSize: 11, color: '#94a3b8' }}>Use ← / → keys • F for Fullscreen</span>
        </div>

        <div className="nav-dots" role="tablist" aria-label="Slide navigation">
          {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
            <button
              key={idx}
              className={`nav-dot ${slide === idx ? 'active' : ''}`}
              onClick={() => setSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="nav-controls">
          <span className="slide-counter">
            {slide + 1} / {TOTAL_SLIDES}
          </span>
          <button className="deck-btn" onClick={() => setSlide((s) => Math.max(0, s - 1))} disabled={slide === 0}>
            <ChevronLeft size={15} /> Prev
          </button>
          <button className="deck-btn" onClick={() => setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1))} disabled={slide === TOTAL_SLIDES - 1}>
            Next <ChevronRight size={15} />
          </button>
          <button className="deck-btn" onClick={toggleFullscreen} title="Toggle Fullscreen (F)">
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </footer>
    </div>
  );
};
