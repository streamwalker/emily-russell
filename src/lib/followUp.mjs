// Proposed messages only. No transport or scheduler is active.
export const templates = [
  {day:0,text:"Thank you for your request. Emily received it. Which detail would you like to start with?"},
  {day:1,text:"Would a side-by-side comparison help you narrow the options?"},
  {day:3,text:"Has anything changed about your area, budget or timing?"},
  {day:7,text:"Would you like to review the next steps together?"},
  {day:30,text:"Are you still looking in the same area, or would you like to pause updates?"}
];
export function eligibleSteps({lead, channel, elapsedDays, replied, optedOut, sentDays, steps=templates}){
  if (replied || optedOut || !["email","sms"].includes(channel)) return [];
  const metadata=lead.metadata;
  const eligible=steps.filter(step=>step.day<=elapsedDays && !sentDays.includes(step.day) &&
    (step.day===0 ? metadata.reply_channel===channel : metadata[channel+"_updates"]===true));
  // After an outage, propose only one message. A human reviews the draft.
  return eligible.slice(-1);
}
