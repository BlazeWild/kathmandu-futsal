export type SheetId =
  | 'OVERVIEW'
  | '3D_EXT'
  | '3D_INT'
  | 'A01'
  | 'A02'
  | 'A03'
  | 'A04'
  | 'S01'
  | 'S02'
  | 'S03'
  | 'A05'
  | 'A06'
  | 'E01'
  | 'D01'
  | 'M01';

export interface SheetMeta {
  id: SheetId;
  code: string;
  title: string;
  shortTitle: string;
  discipline: 'General' | '3D' | 'Architectural' | 'Structural' | 'Electrical' | 'Drainage' | 'BOQ';
  scale: string;
}

export const SHEETS: SheetMeta[] = [
  { id: 'OVERVIEW', code: 'G00', title: 'Cover Sheet & Design Brief', shortTitle: 'Cover & Brief', discipline: 'General', scale: 'NTS' },
  { id: '3D_EXT', code: '3D-01', title: '3D Exterior Visualisation (Interactive)', shortTitle: '3D Exterior', discipline: '3D', scale: '1:1 MODEL' },
  { id: '3D_INT', code: '3D-02', title: '3D Interior Visualisation (Interactive)', shortTitle: '3D Interior', discipline: '3D', scale: '1:1 MODEL' },
  { id: 'A01', code: 'A01', title: 'Architectural Site & Floor Plan', shortTitle: 'Site & Floor Plan', discipline: 'Architectural', scale: '1:150 @ A3' },
  { id: 'A02', code: 'A02', title: 'Dimensioned Futsal Court Layout', shortTitle: 'Court Layout', discipline: 'Architectural', scale: '1:100 @ A3' },
  { id: 'A03', code: 'A03', title: 'Front & Side Elevations', shortTitle: 'Elevations', discipline: 'Architectural', scale: '1:100 @ A3' },
  { id: 'A04', code: 'A04', title: 'Building Cross-Section (A-A)', shortTitle: 'Cross-Section', discipline: 'Architectural', scale: '1:75 @ A3' },
  { id: 'S01', code: 'S01', title: 'Steel Structural Framing Plan', shortTitle: 'Framing Plan', discipline: 'Structural', scale: '1:100 @ A3' },
  { id: 'S02', code: 'S02', title: 'Column, Beam & Roof Truss Details', shortTitle: 'Truss Details', discipline: 'Structural', scale: '1:25 / NTS' },
  { id: 'S03', code: 'S03', title: 'Foundation & Column Base Details', shortTitle: 'Foundation Details', discipline: 'Structural', scale: '1:20 / NTS' },
  { id: 'A05', code: 'A05', title: 'Artificial Turf & Floor Construction Section', shortTitle: 'Turf Section', discipline: 'Architectural', scale: '1:10 / NTS' },
  { id: 'A06', code: 'A06', title: 'Safety Netting & Fencing Details', shortTitle: 'Netting & Fencing', discipline: 'Architectural', scale: '1:20 / NTS' },
  { id: 'E01', code: 'E01', title: 'Electrical & Sports Lighting Plan', shortTitle: 'Electrical & Lights', discipline: 'Electrical', scale: '1:100 @ A3' },
  { id: 'D01', code: 'D01', title: 'Roof & Ground Drainage Plan', shortTitle: 'Drainage Plan', discipline: 'Drainage', scale: '1:125 @ A3' },
  { id: 'M01', code: 'M01', title: 'Material & Preliminary Quantity Schedule (BOQ)', shortTitle: 'BOQ Schedule', discipline: 'BOQ', scale: 'SCHEDULE' },
];

/** Exact dimensions preserved from handwritten concept sketch */
export const PROJECT = {
  name: 'Covered 5-a-Side Futsal Facility',
  location: 'Kathmandu, Nepal',
  client: 'Private / Concept Owner (TBC)',
  revision: 'REV 0 — PRELIMINARY',
  date: '30 Dec 2026',
  status: 'PRELIMINARY — NOT FOR CONSTRUCTION',

  // Main building footprint (preserved strictly from sketch)
  lengthFt: 104,
  widthFt: 63,
  lengthM: 31.70, // 104 * 0.3048
  widthM: 19.20,  // 63 * 0.3048
  areaSqFt: 6552, // 104 * 63
  areaSqM: 608.7, // 6552 * 0.092903

  // Height from sketch + engineering recommendation
  sketchColumnHeightFt: 13,
  sketchColumnHeightM: 3.96,
  recommendedEaveHeightFt: 18,
  recommendedEaveHeightM: 5.49,
  recommendedRidgeHeightFt: 24.5, // ~11.5° pitch over 31.5 ft half-span
  recommendedRidgeHeightM: 7.47,

  // Pitch inside the 104 x 63 ft covered footprint (with safety runoff)
  courtLengthFt: 92,
  courtWidthFt: 52,
  courtLengthM: 28.04,
  courtWidthM: 15.85,
  endRunoffFt: 6.0,    // (104 - 92) / 2
  sideRunoffFt: 5.5,   // (63 - 52) / 2
  courtAreaSqFt: 4784, // 92 * 52
  courtAreaSqM: 444.45,

  // Futsal markings (standard FIFA 5-a-side reference)
  goalWidthM: 3.0,
  goalHeightM: 2.0,
  goalDepthM: 1.0,
  centreCircleRadiusM: 3.0,
  penaltyRadiusM: 6.0,
  penaltySpotM: 6.0,
  secondPenaltySpotM: 10.0,

  // Structural column grid (6 equal bays along 104 ft length)
  bays: 6,
  baySpacingFt: 17.333, // 17'-4" (5.28 m)
  baySpacingM: 5.283,
  gridLabelsX: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  gridLabelsY: ['1', '2'],

  // External parking zone (conceptual outside main structure)
  parkingWidthFt: 24,
  parkingLengthFt: 104,
};

export interface UnverifiedNote {
  item: string;
  sketchNote: string;
  status: string;
  actionRequired: string;
}

export const UNVERIFIED_NOTES: UnverifiedNote[] = [
  {
    item: 'Column / Pillar Height',
    sketchNote: 'Approx. 13 ft (3.96 m)',
    status: 'MARGINAL — TO BE CONFIRMED',
    actionRequired:
      '13 ft eave height is low for high lobbed balls, LED floodlight glare control, and Kathmandu heat ventilation. Review 18–20 ft (5.5–6.1 m) clear eave height with structural engineer before fabrication.',
  },
  {
    item: 'Artificial Turf Pile Height',
    sketchNote: '40 mm or 50 mm',
    status: 'OPTION — TO BE CONFIRMED',
    actionRequired:
      'Select either 40 mm (faster bounce, lower infill) or 50 mm (deeper cushion, higher infill & cost) after comparing supplier samples and warranty.',
  },
  {
    item: 'Roof Dimension Note',
    sketchNote: '"32 ft × 3" (unclear)',
    status: 'UNCLEAR — TO BE CONFIRMED',
    actionRequired:
      'Handwritten note is ambiguous: half-span of 63 ft is 31.5 ft (~32.1 ft rafter slope at 11°), while 32 × 3 = 96 ft (8 ft shorter than 104 ft). Do NOT order sheets until confirmed on site.',
  },
  {
    item: 'Plastic Safety Netting',
    sketchNote: '"24/ft" and "5 years"',
    status: 'UNVERIFIED — TO BE CONFIRMED',
    actionRequired:
      'Confirm unit (per linear ft vs per sq. ft.), currency (NPR 24?), mesh aperture/twine spec (HDPE UV-stabilised), installation inclusion, and exact 5-year warranty terms.',
  },
  {
    item: 'Maintenance Allowance',
    sketchNote: 'NPR 6,000',
    status: 'UNVERIFIED — TO BE CONFIRMED',
    actionRequired:
      'Confirm frequency (monthly, quarterly, or per visit) and scope (brushing, infill top-up, net repair, lighting, drainage cleaning).',
  },
  {
    item: 'Structural Member & Foundation Sizes',
    sketchNote: 'Not specified on sketch',
    status: 'ENGINEERING REQUIRED',
    actionRequired:
      'All steel column/truss/purlin sections, base plates, anchor bolts, footing dimensions, rebar, and welds MUST be designed by a Nepal-registered structural engineer per NBC 105 (seismic), NBC 104 (wind), IS 800 & IS 456 after soil testing.',
  },
  {
    item: 'Source Sketch Photograph',
    sketchNote: 'No image file attached in workspace',
    status: 'REFERENCE CHECK',
    actionRequired:
      'All measurements in this package are faithfully taken from the written transcription in the project brief. Attach the original sketch photo to cross-verify any remaining handwritten marks.',
  },
];

export interface BoqItem {
  id: string;
  category: string;
  description: string;
  unit: string;
  qty: number;
  rateNpr: number;
  notes: string;
  isOption40?: boolean;
  isOption50?: boolean;
  isExcludedFromTotal?: boolean;
}

/**
 * Preliminary provisional BOQ in Nepalese Rupees (NPR)
 * All rates are indicative Kathmandu market placeholders ONLY — NOT supplier quotes.
 */
export const BOQ_ITEMS: BoqItem[] = [
  {
    id: '1.0',
    category: 'Excavation & Site Prep',
    description: 'Site clearing, levelling, topsoil stripping, compaction & layout pegging (6,552 sq. ft. building + parking apron)',
    unit: 'sq. ft.',
    qty: 9048,
    rateNpr: 35,
    notes: 'Provisional; assumes relatively flat site with minimal cut/fill. Soil test separate (TBC).',
  },
  {
    id: '2.0',
    category: 'Concrete Foundations',
    description: 'PCC blinding, isolated RC pad footings (14 nos. TBC), pedestals & plinth/grade beam concrete',
    unit: 'm³',
    qty: 42,
    rateNpr: 16500,
    notes: 'Provisional allowance (M20/M25 grade TBC). Exact volume per soil report & engineer design.',
  },
  {
    id: '3.0',
    category: 'Reinforcement Steel',
    description: 'Deformed TMT steel bars (Fe500/Fe550 TBC) for footings, pedestals & tie beams incl. binding wire',
    unit: 'kg',
    qty: 3800,
    rateNpr: 122,
    notes: 'Provisional ~90 kg/m³ indicative allowance. Actual rebar schedule TBC by engineer.',
  },
  {
    id: '4.0',
    category: 'Structural Steel',
    description: 'Columns (14 nos.), clear-span roof trusses (7 frames), eave/tie beams, Z/C purlins, bracing, base plates & gussets',
    unit: 'kg',
    qty: 19500,
    rateNpr: 145,
    notes: 'Provisional material supply (~32 kg/m² incl. 13–18 ft frame allowance). Final tonnage TBC after NBC 105/104 design.',
  },
  {
    id: '5.0',
    category: 'Roof Sheeting & Accessories',
    description: 'PPGI colour-coated trapezoidal roofing sheets (0.45–0.50 mm TBC), ridge cap, flashings, gutters & downpipes',
    unit: 'sq. ft.',
    qty: 7450,
    rateNpr: 115,
    notes: 'Incl. slope allowance, overhang & overlap. Sketch note "32 ft × 3" TBC before ordering.',
  },
  {
    id: '6.0',
    category: 'Fabrication & Erection',
    description: 'Shop fabrication, welding, primer/enamel painting (2 coats), crane/rigging & site erection of steel frame',
    unit: 'kg',
    qty: 19500,
    rateNpr: 42,
    notes: 'Provisional labour/workshop rate incl. basic corrosion protection. Epoxy/galv coating optional (TBC).',
  },
  {
    id: '7.0',
    category: 'Ground Base & Sub-base',
    description: 'Compacted crushed aggregate sub-base, levelled stone dust/screenings layer & geotextile membrane',
    unit: 'sq. ft.',
    qty: 6552,
    rateNpr: 72,
    notes: 'Covers full 104 ft × 63 ft covered floor footprint under turf & runoff.',
  },
  {
    id: '8A',
    category: 'Artificial Turf (Option A — 40 mm)',
    description: '40 mm FIFA-style fibrillated/monofilament futsal artificial turf carpet (excl. infill & install)',
    unit: 'sq. ft.',
    qty: 6552,
    rateNpr: 135,
    notes: 'OPTION A (40 mm from sketch). Requires supplier sample confirmation.',
    isOption40: true,
  },
  {
    id: '8B',
    category: 'Artificial Turf (Option B — 50 mm)',
    description: '50 mm monofilament cushioned futsal artificial turf carpet (excl. infill & install)',
    unit: 'sq. ft.',
    qty: 6552,
    rateNpr: 170,
    notes: 'OPTION B (50 mm from sketch). Deeper pile; higher infill requirement.',
    isOption50: true,
  },
  {
    id: '9.0',
    category: 'Turf Infill & Installation',
    description: 'Silica sand + SBR/EPDM rubber granules (qty varies by 40/50 mm), seam tape, PU adhesive, line cutting & brushing',
    unit: 'sq. ft.',
    qty: 6552,
    rateNpr: 58,
    notes: 'Provisional rate; 50 mm turf typically adds ~NPR 8–12/sq. ft. extra rubber infill.',
  },
  {
    id: '10.0',
    category: 'Safety Netting',
    description: 'UV-stabilised HDPE side, end & overhead ball-containment netting, tension wire cables, turnbuckles & fixings',
    unit: 'sq. ft.',
    qty: 6800,
    rateNpr: 24,
    notes: 'Sketch note says "24/ft & 5 years" — unit (lin. ft vs sq. ft), rate & warranty UNVERIFIED (TBC).',
  },
  {
    id: '11.0',
    category: 'Perimeter Fencing & Goals',
    description: 'Low concrete kerb, steel mesh lower rebound fence, entrance/emergency gates & 2 nos. 3×2 m futsal goals w/ nets',
    unit: 'lump sum',
    qty: 1,
    rateNpr: 385000,
    notes: 'Provisional allowance incl. anchored goal sockets & pedestrian double-gate.',
  },
  {
    id: '12.0',
    category: 'LED Sports Lighting',
    description: '12–16 nos. 150W–200W IP65 anti-glare LED sports floodlights, mounting brackets & targeting',
    unit: 'nos.',
    qty: 16,
    rateNpr: 11500,
    notes: 'Provisional; lux level check recommended (target 300–500 lux recreational/club play).',
  },
  {
    id: '13.0',
    category: 'Electrical Installation',
    description: 'MDB/DB panel, MCB/RCCB breakers, armoured cabling, conduits, earthing pit, lightning arrestor, emergency lights & CCTV provision',
    unit: 'lump sum',
    qty: 1,
    rateNpr: 265000,
    notes: 'Excludes NEA transformer/new service connection fees (TBC).',
  },
  {
    id: '14.0',
    category: 'Drainage & Weather Protection',
    description: 'Perimeter U-channel concrete drains w/ steel grates, storm connection, site grading & splash aprons',
    unit: 'lin. ft.',
    qty: 340,
    rateNpr: 850,
    notes: 'Covers ~334 ft building perimeter; municipal storm tie-in TBC.',
  },
  {
    id: '15.0',
    category: 'Parking Area Paving (Exterior)',
    description: 'Basic compacted sub-base & interlocking paver / gravel surfacing for designated exterior parking (~2,496 sq. ft.)',
    unit: 'sq. ft.',
    qty: 2496,
    rateNpr: 110,
    notes: 'Outside main 104×63 ft structure. Optional depending on site budget.',
  },
  {
    id: '16.0',
    category: 'Labour, Transport & Mobilisation',
    description: 'General site supervision, material hauling within Kathmandu Valley, scaffolding & temporary site facilities',
    unit: 'lump sum',
    qty: 1,
    rateNpr: 420000,
    notes: 'Provisional; depends on site access road width for trucks/crane.',
  },
];

export const MAINTENANCE_NOTE = {
  amountNpr: 6000,
  status: 'TO BE CONFIRMED — frequency (monthly/quarterly) & scope not specified on sketch',
};
