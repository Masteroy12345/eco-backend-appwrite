/**
 * Provisionnement complet Appwrite pour Éco-Responsable
 * Usage : APPWRITE_API_KEY=... node scripts/setup-appwrite.mjs
 * Endpoint : https://appwrite.kernelforge.codes/v1
 * Project  : 6b0e8422001e741bee56 (ECO-RESPONSABLE)
 */
const ENDPOINT = process.env.APPWRITE_ENDPOINT || 'https://appwrite.kernelforge.codes/v1';
const PROJECT_ID = process.env.APPWRITE_PROJECT_ID || '6b0e8422001e741bee56';
const API_KEY = process.env.APPWRITE_API_KEY;

if (!API_KEY || API_KEY.includes('REPLACE_WITH')) {
  console.error('Erreur : APPWRITE_API_KEY manquant. Copiez .env.example vers .env et renseignez une clé avec scopes Databases/Storage/Functions.');
  process.exit(1);
}

async function api(path, method = 'GET', body = null) {
  const res = await fetch(`${ENDPOINT}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-Appwrite-Project': PROJECT_ID,
      'X-Appwrite-Key': API_KEY,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok && res.status !== 409) {
    throw new Error(`${method} ${path} -> HTTP ${res.status}: ${data.message || JSON.stringify(data)}`);
  }
  return { status: res.status, data };
}

const DB_ID = 'eco_db';

const COLLECTIONS = [
  {
    id: 'users_profiles',
    name: 'Users Profiles',
    attrs: [
      { type: 'string', key: 'userId', size: 64, required: true },
      { type: 'string', key: 'fullName', size: 120, required: true },
      { type: 'string', key: 'phone', size: 32, required: false },
      { type: 'string', key: 'role', size: 32, required: true },
      { type: 'string', key: 'district', size: 64, required: false },
      { type: 'integer', key: 'ecoCredits', required: false, default: 0 },
    ],
  },
  {
    id: 'incidents',
    name: 'Signalements Citoyens',
    attrs: [
      { type: 'string', key: 'title', size: 160, required: true },
      { type: 'string', key: 'category', size: 48, required: true },
      { type: 'string', key: 'status', size: 32, required: true },
      { type: 'string', key: 'district', size: 64, required: true },
      { type: 'string', key: 'branchId', size: 24, required: false },
      { type: 'double', key: 'lat', required: true },
      { type: 'double', key: 'lng', required: true },
      { type: 'string', key: 'channel', size: 16, required: true },
      { type: 'string', key: 'photoId', size: 64, required: false },
      { type: 'integer', key: 'fillPercent', required: false, default: 80 },
    ],
  },
  {
    id: 'collection_points',
    name: 'Points de Collecte & Hub Valorisation',
    attrs: [
      { type: 'string', key: 'name', size: 120, required: true },
      { type: 'string', key: 'type', size: 32, required: true },
      { type: 'string', key: 'branchId', size: 24, required: true },
      { type: 'double', key: 'lat', required: true },
      { type: 'double', key: 'lng', required: true },
      { type: 'integer', key: 'fillPercent', required: false, default: 50 },
      { type: 'string', key: 'status', size: 32, required: true },
    ],
  },
  {
    id: 'routes_hysacam',
    name: 'Tournées Ramifiées HYSACAM',
    attrs: [
      { type: 'string', key: 'code', size: 24, required: true },
      { type: 'string', key: 'name', size: 120, required: true },
      { type: 'string', key: 'color', size: 16, required: true },
      { type: 'string', key: 'truckId', size: 32, required: true },
      { type: 'string', key: 'status', size: 32, required: true },
    ],
  },
  {
    id: 'trucks_telemetry',
    name: 'Télémétrie GPS Bennes',
    attrs: [
      { type: 'string', key: 'truckId', size: 32, required: true },
      { type: 'string', key: 'branchId', size: 24, required: true },
      { type: 'double', key: 'lat', required: true },
      { type: 'double', key: 'lng', required: true },
      { type: 'integer', key: 'loadKg', required: false, default: 0 },
      { type: 'integer', key: 'speedKmh', required: false, default: 25 },
    ],
  },
  {
    id: 'waste_lots_marketplace',
    name: 'Marketplace Matières & Bourse BTP',
    attrs: [
      { type: 'string', key: 'title', size: 160, required: true },
      { type: 'string', key: 'segment', size: 24, required: true },
      { type: 'string', key: 'material', size: 64, required: true },
      { type: 'double', key: 'quantityKg', required: true },
      { type: 'integer', key: 'priceFcfa', required: true },
      { type: 'string', key: 'location', size: 80, required: true },
      { type: 'string', key: 'sellerName', size: 120, required: true },
      { type: 'string', key: 'status', size: 32, required: true },
      { type: 'string', key: 'imageUrl', size: 255, required: false },
    ],
  },
  {
    id: 'eco_credits_ledger',
    name: 'Grand Livre Éco-Crédits',
    attrs: [
      { type: 'string', key: 'phone', size: 32, required: true },
      { type: 'string', key: 'action', size: 48, required: true },
      { type: 'integer', key: 'points', required: true },
      { type: 'integer', key: 'amountFcfa', required: false, default: 0 },
      { type: 'string', key: 'provider', size: 24, required: false },
      { type: 'string', key: 'status', size: 24, required: true },
    ],
  },
  {
    id: 'mrv_carbon_reports',
    name: 'Rapports MRV Carbone',
    attrs: [
      { type: 'string', key: 'period', size: 32, required: true },
      { type: 'string', key: 'district', size: 64, required: true },
      { type: 'double', key: 'tonsDiverted', required: true },
      { type: 'double', key: 'co2AvoidedTons', required: true },
      { type: 'integer', key: 'valorizedFcfa', required: true },
    ],
  },
];

const BUCKETS = [
  { id: 'incident_photos', name: 'Photos Signalements Terrain' },
  { id: 'lot_photos', name: 'Photos Lots Marketplace & BTP' },
  { id: 'mrv_certificates', name: 'Certificats MRV & Pesée' },
];

async function run() {
  console.log(`Provisionnement Appwrite sur ${ENDPOINT} (projet ${PROJECT_ID})...`);
  await api('/databases', 'POST', { databaseId: DB_ID, name: 'EcoResponsableDB' });
  console.log('✓ Database eco_db prête');

  for (const col of COLLECTIONS) {
    await api(`/databases/${DB_ID}/collections`, 'POST', {
      collectionId: col.id,
      name: col.name,
      permissions: ['read("any")', 'create("users")', 'update("users")'],
    });
    for (const a of col.attrs) {
      if (a.type === 'string') {
        await api(`/databases/${DB_ID}/collections/${col.id}/attributes/string`, 'POST', {
          key: a.key, size: a.size, required: a.required,
        });
      } else if (a.type === 'integer') {
        await api(`/databases/${DB_ID}/collections/${col.id}/attributes/integer`, 'POST', {
          key: a.key, required: a.required, default: a.default,
        });
      } else if (a.type === 'double') {
        await api(`/databases/${DB_ID}/collections/${col.id}/attributes/float`, 'POST', {
          key: a.key, required: a.required,
        });
      }
    }
    console.log(`✓ Collection ${col.id} prête (${col.attrs.length} attributs)`);
  }

  for (const b of BUCKETS) {
    await api('/storage/buckets', 'POST', {
      bucketId: b.id,
      name: b.name,
      permissions: ['read("any")', 'create("users")'],
      fileSecurity: false,
      maximumFileSize: 10485760,
    });
    console.log(`✓ Bucket ${b.id} prêt`);
  }

  console.log('✅ Provisionnement Appwrite terminé avec succès !');
}

run().catch((err) => {
  console.error('❌ Échec provisionnement:', err.message);
  process.exit(1);
});
