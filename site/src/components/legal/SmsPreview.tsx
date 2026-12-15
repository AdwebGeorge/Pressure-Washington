"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Msg = { from: "us" | "you"; text: string };

const start: Msg[] = [
  { from: "us", text: "Pressure Washington: Got it. We'll call you today with a price. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help." },
];

const replies: Record<string, string> = {
  STOP: "Pressure Washington: You're unsubscribed and won't get any more texts from us. Reply START to opt back in.",
  HELP: `Pressure Washington: For help call ${site.phone.display} or email ${site.email}. Msg & data rates may apply. Reply STOP to opt out.`,
  START: "Pressure Washington: You're opted back in. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help.",
};

// Try the keywords: shows what each reply does.
export default function SmsPreview() {
  const [msgs, setMsgs] = useState<Msg[]>(start);
  const stopped = [...msgs].reverse().find((m) => m.from === "you" && (m.text === "STOP" || m.text === "START"))?.text === "STOP";
  const send = (k: string) => setMsgs((m) => [...m, { from: "you", text: k }, { from: "us", text: replies[k] }]);
  return (
    <div className="border-2 border-snow bg-base">
      <p className="bg-navy px-4 py-2 text-[0.88rem] font-semibold text-white">Try it: what our texts look like</p>
      <ol className="grid max-h-80 gap-2 overflow-y-auto p-3" aria-live="polite">
        {msgs.map((m, i) => (
          <li key={i} className={`max-w-[88%] rounded-md px-3 py-2 text-[0.85rem] leading-snug ${m.from === "us" ? "bg-panel text-ink" : "justify-self-end bg-navy text-white"}`}>
            {m.text}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-2 border-t border-line p-3">
        {(stopped ? ["START"] : ["STOP", "HELP"]).map((k) => (
          <button key={k} type="button" onClick={() => send(k)} className="choice min-h-10 px-3 py-1 text-[0.85rem]">
            Reply {k}
          </button>
        ))}
        <button type="button" onClick={() => setMsgs(start)} className="ml-auto text-[0.82rem] font-semibold text-muted hover:text-snow">
          Reset
        </button>
      </div>
    </div>
  );
}
