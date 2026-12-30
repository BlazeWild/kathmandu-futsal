import React, { useState } from 'react';
import { BOQ_ITEMS, MAINTENANCE_NOTE, UNVERIFIED_NOTES } from '../data/projectData';

/**
 * Sheet M01 — Material & Preliminary Quantity Schedule (Bill of Quantities in NPR)
 * Interactive toggle between Turf Option A (40 mm) and Option B (50 mm) + Contingency slider.
 */
export const SheetM01BoqSchedule: React.FC = () => {
  const [turfOption, setTurfOption] = useState<'40mm' | '50mm'>('40mm');
  const [contingencyPct, setContingencyPct] = useState<number>(10);

  const visibleItems = BOQ_ITEMS.filter((item) => {
    if (turfOption === '40mm' && item.isOption50) return false;
    if (turfOption === '50mm' && item.isOption40) return false;
    return true;
  });

  const subtotal = visibleItems.reduce((sum, item) => sum + item.qty * item.rateNpr, 0);
  const contingency = Math.round(subtotal * (contingencyPct / 100));
  const grandTotal = subtotal + contingency;

  const fmtNpr = (val: number) =>
    'NPR ' + Math.round(val).toLocaleString('en-NP');

  return (
    <div className="boq-sheet">
      <div className="boq-controls no-print">
        <div className="boq-control-group">
          <span className="boq-control-label">Artificial Turf Option (from sketch):</span>
          <button
            className={`pill-btn ${turfOption === '40mm' ? 'active' : ''}`}
            onClick={() => setTurfOption('40mm')}
          >
            Option A: 40 mm
          </button>
          <button
            className={`pill-btn ${turfOption === '50mm' ? 'active' : ''}`}
            onClick={() => setTurfOption('50mm')}
          >
            Option B: 50 mm
          </button>
        </div>
        <div className="boq-control-group">
          <span className="boq-control-label">Contingency:</span>
          {[5, 10, 15].map((pct) => (
            <button
              key={pct}
              className={`pill-btn ${contingencyPct === pct ? 'active' : ''}`}
              onClick={() => setContingencyPct(pct)}
            >
              {pct}%
            </button>
          ))}
        </div>
      </div>

      <div className="boq-banner">
        <strong>PROVISIONAL ESTIMATE ONLY (NPR) — NOT A SUPPLIER QUOTATION:</strong> All rates below are indicative Kathmandu Valley placeholders
        for preliminary budgeting. Obtain minimum 3 competitive written quotes and finalise structural engineer quantities before awarding contracts.
      </div>

      <div className="boq-table-wrap">
        <table className="boq-table">
          <thead>
            <tr>
              <th style={{ width: '48px' }}>Item</th>
              <th style={{ width: '180px' }}>Category</th>
              <th>Description &amp; Provisional Specification</th>
              <th style={{ width: '68px' }}>Unit</th>
              <th style={{ width: '78px', textAlign: 'right' }}>Est. Qty</th>
              <th style={{ width: '105px', textAlign: 'right' }}>Prov. Rate (NPR)</th>
              <th style={{ width: '122px', textAlign: 'right' }}>Subtotal (NPR)</th>
              <th style={{ width: '210px' }}>Status / Remarks</th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.map((item) => (
              <tr key={item.id} className={item.isOption40 || item.isOption50 ? 'boq-highlight' : ''}>
                <td className="mono">{item.id}</td>
                <td><strong>{item.category}</strong></td>
                <td>{item.description}</td>
                <td className="mono">{item.unit}</td>
                <td className="mono" style={{ textAlign: 'right' }}>{item.qty.toLocaleString('en-NP')}</td>
                <td className="mono" style={{ textAlign: 'right' }}>{item.rateNpr.toLocaleString('en-NP')}</td>
                <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                  {(item.qty * item.rateNpr).toLocaleString('en-NP')}
                </td>
                <td className="boq-note">{item.notes}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={6} style={{ textAlign: 'right' }}><strong>PROVISIONAL SUBTOTAL ({turfOption.toUpperCase()} TURF)</strong></td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>{fmtNpr(subtotal)}</td>
              <td className="boq-note">Excl. VAT, soil test &amp; municipal permits</td>
            </tr>
            <tr>
              <td colSpan={6} style={{ textAlign: 'right' }}><strong>CONTINGENCY ALLOWANCE ({contingencyPct}%)</strong></td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>{fmtNpr(contingency)}</td>
              <td className="boq-note">Covers price variance &amp; height upgrade buffer</td>
            </tr>
            <tr className="boq-total-row">
              <td colSpan={6} style={{ textAlign: 'right' }}>
                <strong>ESTIMATED TOTAL PRELIMINARY BUDGET ({turfOption.toUpperCase()} OPTION)</strong>
              </td>
              <td className="mono" style={{ textAlign: 'right', fontSize: '13px', fontWeight: 800 }}>
                {fmtNpr(grandTotal)}
              </td>
              <td className="boq-note" style={{ color: '#991b1b', fontWeight: 700 }}>
                PROVISIONAL — CONFIRM ALL QUOTES
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Separate recurring/unverified note strip */}
      <div className="boq-bottom-grid">
        <div className="boq-info-card alert">
          <h4>Unverified Handwritten Notes Summary</h4>
          <ul>
            {UNVERIFIED_NOTES.slice(0, 5).map((n) => (
              <li key={n.item}>
                <strong>{n.item}:</strong> <code>{n.sketchNote}</code> — <span>{n.status}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="boq-info-card">
          <h4>Key Exclusions &amp; Owner Costs (TBC)</h4>
          <ul>
            <li>Land acquisition, boundary compound wall &amp; site gate.</li>
            <li>Geotechnical soil investigation &amp; topographic survey.</li>
            <li>Architect, structural engineer PE stamp &amp; municipal permit fees.</li>
            <li>NEA transformer/new 3-phase power connection &amp; backup genset/inverter.</li>
            <li>Changing rooms, toilets, reception cabin, café/seating &amp; VAT (13% if applicable).</li>
            <li><strong>Maintenance Sketch Note:</strong> NPR {MAINTENANCE_NOTE.amountNpr.toLocaleString('en-NP')} ({MAINTENANCE_NOTE.status}).</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
