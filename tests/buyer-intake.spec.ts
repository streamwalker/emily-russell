import { test, expect } from "@playwright/test";
import { createServer } from "node:http";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { makeIntake } from "../supabase/functions/buyer-request/handler.mjs";

test("homepage to private lead inbox, including opt-ins, failures and retry", async ({page}) => {
  const dir = mkdtempSync(join(tmpdir(), "buyer-intake-"));
  let refuse = false;
  const handle = makeIntake(async (lead) => {
    if (refuse) throw new Error("Test storage unavailable");
    writeFileSync(join(dir,lead.id),JSON.stringify(lead),{mode:0o600});
  },["http://127.0.0.1:4173"]);
  let lastId = "";
  const server = createServer(async (req,res)=>{
    const chunks: Buffer[]=[];
    for await (const chunk of req) chunks.push(chunk);
    const body=Buffer.concat(chunks).toString();
    const response=await handle(new Request("http://127.0.0.1:4197/intake",{method:req.method,headers:{origin:String(req.headers.origin||"")},body:body||undefined}));
    if(response.status===201) lastId=JSON.parse(body).id;
    res.writeHead(response.status,Object.fromEntries(response.headers));res.end(await response.text());
  });
  await new Promise<void>((ok,fail)=>server.once("error",fail).listen(4197,"127.0.0.1",ok));
  try {
    await page.route("**/*",route=>{
      const url=new URL(route.request().url());
      if(url.pathname==="/test-buyer-intake") return route.fetch({url:"http://127.0.0.1:4197/intake",headers:{"content-type":"application/json",origin:"http://127.0.0.1:4173"}}).then(response=>route.fulfill({response}));
      return url.hostname==="127.0.0.1" ? route.continue() : route.abort();
    });
    for(const offer of ["shortlist","weekly","relocation","readiness","valuation","calculator"]) {
      await page.goto("/?utm_source=synthetic");
      if(offer==="valuation") await page.getByRole("link",{name:"Request my home value review"}).click();
      else if(offer==="calculator") {await page.goto("/rent-vs-buy?utm_source=synthetic");await expect(page.locator("#r-monthly-total")).toBeVisible();await page.locator("#request-comparison").click();}
      else
      await page.getByRole("button",{name:"Start my home search"}).click();
      const form=page.locator("#buyer-requests");
      await form.getByLabel("What would help?").selectOption(offer);
      if(offer==="valuation") await form.getByLabel("Property street address and city").fill("100 Example St, Test City");
      if(offer==="calculator") await form.getByLabel("Also help me").check();
      await form.getByText("Search preferences (optional)").click();
      await form.getByLabel("Area",{exact:true}).fill("Synthetic area");
      await form.getByLabel("Budget range").fill("Synthetic budget");
      await form.getByLabel("Timeline").selectOption("Later");
      await form.getByLabel("Name",{exact:true}).fill("Synthetic Buyer");
      await form.getByLabel("Email",{exact:true}).fill("buyer@example.invalid");
      if(offer==="weekly") await form.getByLabel("Email me recurring",{exact:false}).check();
      if(offer==="relocation"){
        await form.getByLabel("Text me recurring",{exact:false}).check();
        await form.getByLabel("US mobile number").fill("2025550104");
      }
      refuse=offer==="readiness";
      await form.getByRole("button",{name:"Send request"}).click();
      if(refuse){
        await expect(form.getByRole("alert")).toBeVisible();
        await expect(form.getByRole("status")).toHaveCount(0);
        refuse=false;
        await form.getByRole("button",{name:"Send request"}).click();
      }
      await expect(form.getByRole("status")).toContainText("received");
      const stored=JSON.parse(readFileSync(join(dir,lastId),"utf8"));
      expect(stored.metadata).toMatchObject({offer,email_updates:offer==="weekly",sms_updates:offer==="relocation",campaign:{utm_source:"synthetic"}});
      expect(stored.metadata).toMatchObject({status:"new",area:"Synthetic area",budget:"Synthetic budget",timeline:"Later"});
      if(offer==="calculator"){expect(stored.metadata.scenario.rent).toBeGreaterThan(0);expect(stored.metadata.matching).toBe(true);}
      expect(stored.phone).toBe(offer==="relocation"?"2025550104":null);
    }
    await page.getByRole("link",{name:"PCS to JBSA",exact:true}).click();
    await expect(page.getByRole("heading",{level:1})).toHaveText("PCS to JBSA home search");
    await expect(page.getByLabel("What would help?")).toHaveValue("relocation");
  } finally {
    await new Promise<void>(ok=>server.close(()=>ok()));rmSync(dir,{recursive:true,force:true});
  }
});
