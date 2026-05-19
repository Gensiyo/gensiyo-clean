"use client";

import { useState } from "react";
import { computeIRM05_2 } from "@/lib/gen-invest/irm05_2";

export default function IRM05_2_Page() {

  const [result,setResult] = useState<any>(null);

  function run(){
    const r = computeIRM05_2({
      irreversibility: 0.7,
      backup: 0.4,
      cognitiveGravity: 0.6,
      exitDefined: false,
      reversibleSteps: 2,
      resourceBuffer: 0.3,
    });

    setResult(r);
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-10 space-y-6">

      <h1 className="text-2xl font-semibold">
        IRM-05.2 · Reversibility Engineering
      </h1>

      <button
        onClick={run}
        className="px-4 py-2 rounded-xl bg-cyan-500 text-black font-semibold"
      >
        Run Simulation
      </button>

      {result && (
        <div className="space-y-3">

          <Stat label="Exit Readiness"
                value={`${Math.round(result.exitReadiness*100)}%`} />

          <Stat label="Reversibility Cost"
                value={`${Math.round(result.reversibilityCost*100)}%`} />

          <Stat label="Time to Damage"
                value={`${Math.round(result.timeToDamage*100)}%`} />

          <div className="text-sm opacity-80">
            Band: {result.band}
          </div>

          <ul className="list-disc pl-5 text-sm">
            {result.advice.map((a:string,i:number)=>(
              <li key={i}>{a}</li>
            ))}
          </ul>

        </div>
      )}
    </main>
  );
}

function Stat({label,value}:{label:string,value:string}){
  return(
    <div className="border border-white/10 rounded-xl p-3">
      <div className="text-xs opacity-70">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  )
}

