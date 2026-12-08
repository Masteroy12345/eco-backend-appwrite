export default async ({ req, res, log }) => {
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const text = (body.text || '').trim();
  const phone = body.phoneNumber || '+237600000000';
  log(`USSD *123# session phone=${phone} text="${text}"`);

  let response = 'CON ÉCO-RESPONSABLE (*123#)\n1. Signaler un dépôt sauvage\n2. Horaires collecte HYSACAM\n3. Mes éco-crédits & MoMo/OM\n4. Vendre un lot trié\n5. Points de dépôt proches';
  if (text === '1') response = 'CON Quartier du signalement :\n1. Melen / Ngoa-Ekellé\n2. Mokolo / Centre\n3. Bastos / Nlongkak\n4. Biyem-Assi / Mvan';
  else if (text.startsWith('1*')) response = 'END Signalement enregistré ! Réf #ECO-YDE. Merci pour une ville propre (+25 éco-crédits).';
  else if (text === '2') response = 'END Prochaine collecte HYSACAM :\nBranche T-012 Nord : 06h30\nBranche T-014 Centre : 07h00\nBranche T-016 Sud : 07h15';
  else if (text === '3') response = 'CON Solde : 1 450 Éco-crédits (2 900 FCFA)\n1. Retrait MTN MoMo\n2. Retrait Orange Money\n3. Commander sacs de tri';
  else if (text.startsWith('3*')) response = 'END Demande Mobile Money transmise. Vous recevrez le SMS de confirmation sous 2 min.';
  else if (text === '4') response = 'END Vente lot trié : présentez-vous au Hub Valorisation HYSACAM (Modèle Camtel) avec votre code #LOT-YDE.';
  else if (text === '5') response = 'END Points proches : 1) Carrefour Melen (450m) 2) Marché Mokolo (1.2km) 3) Hub Valorisation (2.1km).';

  return res.text(response, 200, { 'Content-Type': 'text/plain; charset=utf-8' });
};
