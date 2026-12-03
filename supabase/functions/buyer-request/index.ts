import { makeIntake } from "./handler.mjs";

const origins = (Deno.env.get("BUYER_INTAKE_ORIGINS") || "").split(",").map(s => s.trim()).filter(Boolean);
async function save(record: {id: string}) {
  const host = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!host || !key) throw new Error("Intake unavailable");
  const result = await fetch(new URL("/rest/v1/leads?on_conflict=id", host), {
    method: "POST",
    headers: {apikey:key, Authorization:`Bearer ${key}`, "Content-Type":"application/json",
      Prefer:"resolution=ignore-duplicates,return=minimal"},
    body: JSON.stringify(record)
  });
  if (!result.ok) throw new Error("Lead was not accepted");
}
Deno.serve(makeIntake(save, origins));
