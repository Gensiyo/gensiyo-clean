import { Suspense } from "react";
import ReplayDeltaClient from "./client";

function Loading() {
  return (
    <div style={{background:"#0a0a0f",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <p style={{fontFamily:"'DM Mono',monospace",fontSize:".6rem",letterSpacing:".2em",color:"#3a3a48",textTransform:"uppercase"}}>Loading</p>
    </div>
  );
}

export default function ReplayDeltaPage() {
  return <Suspense fallback={<Loading />}><ReplayDeltaClient /></Suspense>;
}
