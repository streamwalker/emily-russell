import { test, expect } from "@playwright/test";
import { DatabaseSync } from "node:sqlite";
import { createServer } from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { makeIntake } from "../supabase/functions/buyer-request/handler.mjs";

test("homepage to private lead inbox, including opt-ins, failures and retry", async ({page}) => {
  test.setTimeout(90000);
  const dir = mkdtempSync(join(tmpdir(), "buyer-intake-"));
  const db = new DatabaseSync(join(dir,"portal.sqlite"));
  db.exec("CREATE TABLE leads (id TEXT PRIMARY KEY, payload TEXT NOT NULL)");
  const getRows=()=>db.prepare("SELECT payload FROM leads").all().map(r=>JSON.parse(String(r.payload)));
  let refuse = false;
  const handle = makeIntake(async (lead) => {
    if (refuse) throw new Error("Test storage unavailable");
    db.prepare("INSERT OR IGNORE INTO leads VALUES (?,?)").run(lead.id,JSON.stringify({...lead,created_at:new Date().toISOString()}));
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
      if(url.pathname.startsWith("/test-db/rest/v1/")){
        const table=url.pathname.split("/").pop();
        const rows=table==="leads"?getRows():table==="user_roles"?[{role:"admin"}]:[];
        return route.fulfill({status:200,contentType:"application/json",headers:{"content-range":"0-0/"+rows.length},body:route.request().method()==="HEAD"?"":JSON.stringify(rows)});
      }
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
      await form.locator("input[name=email]").fill("buyer@example.invalid");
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
      const stored=getRows().find(r=>r.id===lastId);
      expect(stored.metadata).toMatchObject({offer,email_updates:offer==="weekly",sms_updates:offer==="relocation",campaign:{utm_source:"synthetic"}});
      expect(stored.metadata).toMatchObject({status:"new",area:"Synthetic area",budget:"Synthetic budget",timeline:"Later"});
      if(offer==="calculator"){expect(stored.metadata.scenario.rent).toBeGreaterThan(0);expect(stored.metadata.matching).toBe(true);}
      expect(stored.phone).toBe(offer==="relocation"?"2025550104":null);
    }
    await page.getByRole("link",{name:"PCS to JBSA",exact:true}).click();
    await expect(page.getByRole("heading",{level:1})).toHaveText("PCS to JBSA home search");
    await expect(page.getByLabel("What would help?")).toHaveValue("relocation");
    const example=getRows()[0];
    await handle(new Request("http://127.0.0.1:4197/intake",{method:"POST",headers:{origin:"http://127.0.0.1:4173"},body:JSON.stringify({id:example.id,offer:"shortlist",name:example.name,email:example.email,emailUpdates:false,smsUpdates:false})}));
    expect(getRows()).toHaveLength(6);
    await page.goto("/portal/admin/leads");
    await expect(page).toHaveURL("http://127.0.0.1:4173/portal/login");
    await page.evaluate(()=>{
      const tokenPart=(v:unknown)=>btoa(JSON.stringify(v)).replaceAll("=","").replaceAll("+","-").replaceAll("/","_");
      const exp=Math.floor(Date.now()/1000)+3600;
      const user={id:"af476bb4-22b7-4a6a-93d8-2907ab5f92ff",aud:"authenticated",role:"authenticated",email:"admin@example.invalid",app_metadata:{},user_metadata:{},created_at:new Date().toISOString()};
      const access_token=tokenPart({alg:"HS256",typ:"JWT"})+"."+tokenPart({sub:user.id,role:"authenticated",exp})+".c3ludGhldGlj";
      localStorage.setItem("sb-127-auth-token",JSON.stringify({access_token,refresh_token:"synthetic",expires_at:exp,expires_in:3600,token_type:"bearer",user}));
    });
    await page.goto("/portal/admin/leads");
    await expect(page.getByRole("heading",{name:"Recent Leads"})).toBeVisible();
    await expect(page.getByRole("row").filter({hasText:"Synthetic Buyer"})).toHaveCount(6);
    await page.getByRole("button",{name:"Synthetic Buyer",exact:true}).first().click();
    await expect(page.getByText(/"area": "Synthetic area"/)).toBeVisible();
  } finally {
    await new Promise<void>(ok=>server.close(()=>ok()));db.close();rmSync(dir,{recursive:true,force:true});
  }
});
