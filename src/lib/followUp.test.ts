import {expect,it} from "vitest";
import { eligibleSteps } from "./followUp.mjs";
it("pauses after replies and suppresses opted-out or unconsented follow-up",()=>{
  const input={lead:{metadata:{reply_channel:"email",sms_updates:false,email_updates:true}},channel:"email",elapsedDays:3,replied:false,optedOut:false,sentDays:[0,1]};
  expect(eligibleSteps(input).map((s:{day:number})=>s.day)).toEqual([3]);
  for(const change of [{replied:true},{optedOut:true},{channel:"sms"},{sentDays:[0,1,3]}])expect(eligibleSteps({...input,...change})).toEqual([]);
});