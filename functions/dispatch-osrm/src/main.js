export default async ({ req, res }) => {
  const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const { from = [11.5021, 3.8667], to = [11.5205, 3.8542] } = payload;
  const url = `https://voice.kernelforge.codes/route/v1/driving/${from[0]},${from[1]};${to[0]},${to[1]}?overview=full&geometries=geojson`;
  const r = await fetch(url);
  const data = await r.json();
  const route = data?.routes?.[0];
  return res.json({
    ok: Boolean(route),
    distanceMeters: route?.distance || 0,
    durationSeconds: route?.duration || 0,
    geometry: route?.geometry || null,
    comapsDeepLink: `cm://route?sll=${from[1]},${from[0]}&dll=${to[1]},${to[0]}&type=vehicle`,
  });
};
