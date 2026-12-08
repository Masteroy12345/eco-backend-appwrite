export default async ({ req, res, log }) => {
  const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const { phone, provider = 'MTN_MOMO', points = 500 } = payload;
  const amountFcfa = Math.round(Number(points) * 2);
  log(`Payout ${provider} -> ${phone} : ${amountFcfa} FCFA`);
  return res.json({
    ok: true,
    reference: `ECO-PAY-${Date.now()}`,
    provider,
    phone,
    points: Number(points),
    amountFcfa,
    status: 'QUEUED',
  });
};
