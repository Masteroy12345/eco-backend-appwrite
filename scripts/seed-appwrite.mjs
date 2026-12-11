/**
 * Seed des données réalistes Yaoundé / HYSACAM / BTP dans Appwrite (eco_db)
 * Usage : APPWRITE_API_KEY=... npm run seed:appwrite
 */
const ENDPOINT = process.env.APPWRITE_ENDPOINT || 'https://appwrite.kernelforge.codes/v1';
const PROJECT_ID = process.env.APPWRITE_PROJECT_ID || '6b0e8422001e741bee56';
const API_KEY = process.env.APPWRITE_API_KEY;
const DB_ID = 'eco_db';

if (!API_KEY || API_KEY.includes('REPLACE_WITH')) {
  console.error('Erreur : APPWRITE_API_KEY requis (avec scopes databases.* / documents.*).');
  process.exit(1);
}

async function createDoc(colId, docId, data) {
  const res = await fetch(`${ENDPOINT}/databases/${DB_ID}/collections/${colId}/documents`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Appwrite-Project': PROJECT_ID,
      'X-Appwrite-Key': API_KEY,
    },
    body: JSON.stringify({ documentId: docId, data }),
  });
  if (!res.ok && res.status !== 409) {
    const err = await res.text();
    throw new Error(`${colId}/${docId} -> HTTP ${res.status}: ${err}`);
  }
}

const ROUTES = [
  { id: 't012', code: 'T-012', name: 'Branche Nord (Bastos → Etoudi → Nlongkak → Hub)', color: '#059669', truckId: 'HYS-104', status: 'ACTIVE' },
  { id: 't014', code: 'T-014', name: 'Branche Centre (Mokolo → Warda → Centre → Hub)', color: '#E2B04A', truckId: 'HYS-209', status: 'ACTIVE' },
  { id: 't016', code: 'T-016', name: 'Branche Sud (Ngoa-Ekellé → Melen → Biyem-Assi → Mvan → Hub)', color: '#F97316', truckId: 'HYS-312', status: 'ACTIVE' },
];

const POINTS = [
  { id: 'hub_val', name: 'Hub Valorisation HYSACAM (Modèle Camtel)', type: 'HUB', branchId: 'ALL', lat: 3.8542, lng: 11.5205, fillPercent: 45, status: 'OPEN' },
  { id: 'pt_melen', name: 'Carrefour Melen', type: 'BIN', branchId: 'T-016', lat: 3.8632, lng: 11.4978, fillPercent: 95, status: 'CRITICAL' },
  { id: 'pt_mokolo', name: 'Marché Mokolo', type: 'BIN', branchId: 'T-014', lat: 3.8739, lng: 11.4981, fillPercent: 88, status: 'HIGH' },
  { id: 'pt_bastos', name: 'Carrefour Bastos', type: 'BIN', branchId: 'T-012', lat: 3.8920, lng: 11.5112, fillPercent: 62, status: 'NORMAL' },
  { id: 'pt_biyem', name: 'Biyem-Assi Acacia', type: 'BIN', branchId: 'T-016', lat: 3.8415, lng: 11.4882, fillPercent: 92, status: 'CRITICAL' },
  { id: 'pt_mvan', name: 'Carrefour Mvan', type: 'BIN', branchId: 'T-016', lat: 3.8295, lng: 11.5180, fillPercent: 74, status: 'HIGH' },
];

const INCIDENTS = [
  { id: 'inc_104', title: 'Débordement bac Carrefour Melen', category: 'Débordement bac', status: 'CRITIQUE', district: 'Melen', branchId: 'T-016', lat: 3.8632, lng: 11.4978, channel: 'APP_4G', fillPercent: 95 },
  { id: 'inc_105', title: 'Dépôt sauvage Marché Mokolo', category: 'Dépôt sauvage', status: 'EN_COURS', district: 'Mokolo', branchId: 'T-014', lat: 3.8739, lng: 11.4981, channel: 'USSD_123', fillPercent: 88 },
  { id: 'inc_106', title: 'Caniveau bouché Nlongkak', category: 'Caniveau bouché', status: 'ASSIGNE', district: 'Nlongkak', branchId: 'T-012', lat: 3.8840, lng: 11.5220, channel: 'APP_4G', fillPercent: 70 },
  { id: 'inc_107', title: 'Bac saturé Biyem-Assi', category: 'Bac plein', status: 'CRITIQUE', district: 'Biyem-Assi', branchId: 'T-016', lat: 3.8415, lng: 11.4882, channel: 'USSD_123', fillPercent: 92 },
];

const LOTS = [
  { id: 'lot_pet', title: 'Balle PET Bouteilles Triées (Clair)', segment: 'MATIERES', material: 'PET', quantityKg: 850, priceFcfa: 212500, location: 'Hub Valorisation HYSACAM', sellerName: 'Collectif Tri Melen', status: 'AVAILABLE', imageUrl: '/images/lot_pet_bouteilles_triees.jpg' },
  { id: 'lot_alu', title: 'Canettes Aluminium Compactées (99%)', segment: 'MATIERES', material: 'Aluminium', quantityKg: 420, priceFcfa: 273000, location: 'Hub Valorisation Yaoundé', sellerName: 'Éco-Collecteurs Nlongkak', status: 'AVAILABLE', imageUrl: '/images/lot_canettes_aluminium_compactees.jpg' },
  { id: 'lot_car', title: 'Cartons Ondulés Propres & Secs', segment: 'MATIERES', material: 'Carton', quantityKg: 1200, priceFcfa: 144000, location: 'Zone Marché Mokolo', sellerName: 'Coopérative Propre Centre', status: 'AVAILABLE', imageUrl: '/images/lot_cartons_propres_tries.jpg' },
  { id: 'lot_parp', title: 'Palette Parpaings Creux 15 cm (Surplus)', segment: 'BTP', material: 'Béton BTP', quantityKg: 2400, priceFcfa: 195000, location: 'Chantier Biyem-Assi', sellerName: 'Reverse Logistics BTP', status: 'AVAILABLE', imageUrl: '/images/btp_parpaings_creux_15.jpg' },
  { id: 'lot_fer', title: 'Fers à Béton HA12 — Fin de Lot Certifié', segment: 'BTP', material: 'Acier BTP', quantityKg: 1500, priceFcfa: 645000, location: 'Chantier Odza / Mvan', sellerName: 'Bourse Matériaux BTP', status: 'AVAILABLE', imageUrl: '/images/btp_fers_a_beton_12.jpg' },
  { id: 'lot_bois', title: 'Planches Bois de Coffrage Réemployables', segment: 'BTP', material: 'Bois BTP', quantityKg: 980, priceFcfa: 168000, location: 'Chantier Bastos', sellerName: 'Éco-Chantier Nord', status: 'AVAILABLE', imageUrl: '/images/btp_bois_coffrage.jpg' },
];

async function run() {
  for (const r of ROUTES) { const { id, ...d } = r; await createDoc('routes_hysacam', id, d); }
  for (const p of POINTS) { const { id, ...d } = p; await createDoc('collection_points', id, d); }
  for (const i of INCIDENTS) { const { id, ...d } = i; await createDoc('incidents', id, d); }
  for (const l of LOTS) { const { id, ...d } = l; await createDoc('waste_lots_marketplace', id, d); }
  await createDoc('mrv_carbon_reports', 'mrv_yde_m1', {
    period: '2026-12', district: 'Yaoundé Pilote (Arr. VI)', tonsDiverted: 42.8, co2AvoidedTons: 76.4, valorizedFcfa: 1637500,
  });
  console.log('✅ Seed Yaoundé / HYSACAM / BTP terminé dans Appwrite !');
}

run().catch((e) => { console.error('❌ Seed failed:', e.message); process.exit(1); });
