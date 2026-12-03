const offers = new Set(["shortlist", "weekly", "relocation", "readiness","valuation","calculator"]);
export const EMAIL_CONSENT = "Email me recurring San Antonio home and builder updates.";
export const SMS_CONSENT = "Text me recurring San Antonio home and builder updates. Reply STOP to opt out. Message and data rates may apply.";
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const clean = (v, max) => typeof v === "string" && v.trim().length <= max ? v.trim() : "";
export function makeIntake(save, origins) {
  return async function handle(req) {
    const origin = req.headers.get("origin");
    const allowed = origins.includes(origin);
    const headers = { "Content-Type": "application/json", "Cache-Control": "no-store", Vary: "Origin" };
    if (allowed) Object.assign(headers, {"Access-Control-Allow-Origin": origin, "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS"});
    const reply = (status, data) => new Response(JSON.stringify(data), {status, headers});
    if (!allowed) return reply(403, {});
    if (req.method === "OPTIONS") return new Response(null, {status:204, headers});
    if (req.method !== "POST") return reply(405, {});
    let data;
    try {
      const raw = await req.text();
      if (raw.length > 3500) return reply(413, {});
      data = JSON.parse(raw);
    } catch { return reply(400, {}); }
    if (!data || typeof data !== "object") return reply(422, {});
    const {id, offer, emailUpdates, smsUpdates} = data;
    const name = clean(data.name, 100), email = clean(data.email, 254), phone = clean(data.phone, 28);
    const replySMS = offer==="calculator" && data.delivery==="sms";
    const address = offer==="valuation" ? clean(data.address,180) : "";
    if ((offer==="valuation" && !address) || !uuid.test(id) || !offers.has(offer) || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof emailUpdates !== "boolean" || typeof smsUpdates !== "boolean" || ((smsUpdates || replySMS) && !/^\+?1?\d{10}$/.test(phone.replace(/[ ().-]/g,"")))) return reply(422, {});
    const campaign = {};
    for (const key of ["utm_source","utm_medium","utm_campaign"]) {
      const value = clean(data.campaign?.[key], 100);
      if (value) campaign[key] = value;
    }
    const entry = clean(data.entry, 160);
    const record = {id, name, email, phone: smsUpdates || replySMS ? phone : null, source: "buyer_request", message: offer,
      metadata: {offer, entry: /^\/[a-z0-9/-]*$/i.test(entry) ? entry : "/", campaign,
        status:"new", area:clean(data.area,80), budget:clean(data.budget,50), timeline:clean(data.timeline,50), address,
        matching:offer==="calculator" && data.matching===true,
        scenario:offer==="calculator" && data.scenario ? Object.fromEntries(["rent","buy","price","rate","down","tax","insurance","hoa","term"].filter(k=>typeof data.scenario[k]==="number" && Number.isFinite(data.scenario[k]) && data.scenario[k]>=0).map(k=>[k,data.scenario[k]])) : null,
        reply_channel:replySMS?"sms":"email", consent_at: new Date().toISOString(), consent_version:"buyer-updates-v1",
        email_updates:emailUpdates, sms_updates:smsUpdates,
        email_consent_text:emailUpdates ? EMAIL_CONSENT : null, sms_consent_text:smsUpdates ? SMS_CONSENT : null}};
    try {
      await save(record);
      return reply(201, {accepted:true,id});
    } catch { return reply(503, {accepted:false}); }
  };
}
