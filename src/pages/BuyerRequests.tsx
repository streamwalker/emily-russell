import { FormEvent, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { EMAIL_CONSENT, SMS_CONSENT } from "../../supabase/functions/buyer-request/handler.mjs";
import { areas } from "@/data/searchAreas";

const offers = {
  valuation: "Request a home value review",
  calculator: "Request my rent versus buy results",
  shortlist: "Compare new construction and resale homes",
  weekly: "Request this week’s quick move-ins and builder incentives",
  relocation: "Request a San Antonio relocation guide",
  readiness: "Talk about getting ready to buy",
};

export default function BuyerRequests({initialOffer = "shortlist"}: {initialOffer?: keyof typeof offers}) {
  const [offer, setOffer] = useState(initialOffer);
  const [delivery,setDelivery] = useState("email");
  const [sms, setSms] = useState(false);
  const [state, setState] = useState<"idle"|"sending"|"received"|"error">("idle");
  const previous = useRef({signature:"", id:""});
  const lock = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    lock.current = true;
    setState("sending");
    try {
      const fields = new FormData(event.currentTarget);
      const query = new URLSearchParams(location.search);
      const campaign = Object.fromEntries(["utm_source","utm_medium","utm_campaign"].map(k=>[k,query.get(k)||""]));
      const body = {offer, name:fields.get("name"), email:fields.get("email"), phone:fields.get("phone")||"", delivery:offer==="calculator"?delivery:"email", matching:offer==="calculator"&&fields.has("matching"),
        area:fields.get("area")||"",budget:fields.get("budget")||"",timeline:fields.get("timeline")||"",address:offer==="valuation"?fields.get("address"):"",
        scenario:offer==="calculator"?JSON.parse(sessionStorage.getItem("buyer-comparison")||"null"):null,
        emailUpdates:fields.has("emailUpdates"), smsUpdates:sms, entry:location.pathname, campaign};
      const signature = JSON.stringify(body);
      if (previous.current.signature !== signature) previous.current = {signature,id:crypto.randomUUID()};
      const endpoint = import.meta.env.VITE_BUYER_INTAKE_URL;
      if (!endpoint) throw new Error("Intake unavailable");
      const response = await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...body,id:previous.current.id}),signal:AbortSignal.timeout(15000)});
      if (!response.ok) throw new Error("Request failed");
      const receipt = await response.json();
      if (receipt.accepted !== true || receipt.id !== previous.current.id) throw new Error("Receipt unavailable");
      setState("received");
    } catch { setState("error"); } finally { lock.current = false; }
  }
  return <section id="buyer-requests" aria-labelledby="request-title" className="bg-warm px-6 py-14">
    <div className="mx-auto max-w-3xl space-y-5">
      <h2 id="request-title" className="font-display text-4xl">{initialOffer==="weekly"?"Request this week’s quick move-ins":initialOffer==="valuation"?"Request a home value review":initialOffer==="calculator"?"Request your comparison":"Start your San Antonio home search"}</h2>
      <p>Choose what you need and how Emily can follow up.</p>
      {state === "received" ? <p role="status">Emily’s lead inbox received your request.</p> :
      <form onSubmit={submit} className="grid gap-4">
        <label>What would help?<select className="er-input block" value={offer} onChange={e=>setOffer(e.target.value as keyof typeof offers)}>{Object.entries(offers).filter(([key])=>!["valuation","calculator"].includes(key)||key===initialOffer).map(([v,label])=><option key={v} value={v}>{label}</option>)}</select></label>
        {offer === "readiness" && <p>Only your contact details are needed. Keep credit scores, account numbers and financial documents private.</p>}
        {offer==="valuation" && <label>Property street address and city<input name="address" className="er-input block" autoComplete="street-address" maxLength={180} required/></label>}
        <details><summary>Search preferences (optional)</summary>
          <label>Area<input name="area" className="er-input block" maxLength={80}/></label>
          <label>Budget range<input name="budget" className="er-input block" maxLength={50}/></label>
          <label>Timeline<select name="timeline" className="er-input block"><option value="">Undecided</option><option>Within 3 months</option><option>3–6 months</option><option>Later</option></select></label>
        </details>
        {offer==="calculator" && <fieldset><legend>Send my comparison by</legend><label><input type="radio" name="delivery" checked={delivery==="email"} onChange={()=>setDelivery("email")}/> Email</label> <label><input type="radio" name="delivery" checked={delivery==="sms"} onChange={()=>setDelivery("sms")}/> One text about these results</label><p><label><input type="checkbox" name="matching"/> Also help me find matching homes.</label></p></fieldset>}
        <label>Name<input name="name" autoComplete="name" className="er-input block" required maxLength={100}/></label>
        <label>Email<input name="email" autoComplete="email" className="er-input block" type="email" required maxLength={254}/></label>
        <fieldset className="grid gap-3"><legend>Optional ongoing updates</legend>
          <label><input type="checkbox" name="emailUpdates"/> {EMAIL_CONSENT}</label>
          <label><input type="checkbox" checked={sms} onChange={e=>setSms(e.target.checked)}/> {SMS_CONSENT}</label>
          {(sms || (offer==="calculator" && delivery==="sms")) && <label>US mobile number<input name="phone" className="er-input block" type="tel" autoComplete="tel" required maxLength={28}/></label>}
        </fieldset>
        <Link className="underline" to="/privacy">Privacy policy</Link>
        <button className="btn-er-primary justify-self-start" disabled={state==="sending"}>{state==="sending"?"Sending…":"Send request"}</button>
        {state==="error" && <p role="alert">We couldn’t confirm receipt. Try again or call Emily below.</p>}
      </form>}
      <a className="underline" href="tel:2109120806">Call Emily at (210) 912-0806</a>
      <nav aria-label="Search by area" className="flex flex-wrap gap-4">{areas.map(a=><Link className="underline" key={a.slug} to={"/search-areas/"+a.slug+location.search}>{a.name}</Link>)}</nav>
    </div>
  </section>;
}
