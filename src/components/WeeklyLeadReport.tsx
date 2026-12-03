import { useEffect,useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export default function WeeklyLeadReport(){
  const [counts,setCounts]=useState<Record<string,number|null>>({});
  useEffect(()=>{
    let mounted=true;
    const since=new Date(Date.now()-7*86400000).toISOString();
    const result:Record<string,number|null>={};
    async function load(){
      const queries=[
        ["Page views",supabase.from("analytics_events").select("id",{count:"exact",head:true}).eq("event_type","page_view").gte("created_at",since)],
        ["Dossiers created",supabase.from("client_dossiers").select("id",{count:"exact",head:true}).gte("created_at",since)],
        ...["shortlist","weekly","relocation","readiness","valuation","calculator"].map(key=>[key,supabase.from("leads").select("id",{count:"exact",head:true}).eq("source","buyer_request").contains("metadata",{offer:key}).gte("created_at",since)] as const)
      ] as const;
      await Promise.all(queries.map(async ([label,query])=>{const {count,error}=await query;result[label]=error?null:count;}));
      const activity=await supabase.rpc("weekly_lead_activity",{});
      for(const [kind,label] of [["alert","Alerts"],["inbound_text","Text responses"],["appointment","Appointments"]]){
        const match=activity.data?.find(row=>row.kind===kind);
        result[label]=activity.error||!match?null:match.events;
      }
      if(import.meta.env.VITE_ENABLE_SITE_ANALYTICS!=="true")result["Page views"]=null;
      if(mounted)setCounts(result);
    }
    void load();return ()=>{mounted=false};
  },[]);
  return <section className="bg-white p-5 mb-6" aria-label="Weekly lead dashboard"><h2 className="font-display text-2xl">Last 7 days</h2>
    <dl className="grid grid-cols-2 md:grid-cols-4 gap-3">{Object.entries(counts).map(([label,n])=><div key={label}><dt>{label}</dt><dd>{n??"Unavailable"}</dd></div>)}</dl>
    <p>Unavailable means the data source could not be read or has less than seven days of connected tracking.</p></section>;
}
