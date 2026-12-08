const CO2_FACTORS = { PET: 1.8, ALUMINIUM: 9.2, CARTON: 0.9, BTP_BETON: 0.35, ACIER_BTP: 1.9, BOIS_BTP: 0.7 };

export default async ({ req, res }) => {
  const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const { material = 'PET', quantityKg = 100 } = payload;
  const factor = CO2_FACTORS[material.toUpperCase()] || 1.1;
  const co2AvoidedKg = Number((Number(quantityKg) * factor).toFixed(2));
  return res.json({ ok: true, material, quantityKg: Number(quantityKg), co2AvoidedKg, methodology: 'MRV-EcoSkills-2027' });
};
