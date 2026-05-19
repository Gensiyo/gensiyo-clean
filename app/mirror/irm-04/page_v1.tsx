import Link from "next/link";

export default function IRM04Page() {
  return (
    <div style={{minHeight:"100vh",background:"#09090f",color:"#f0f0f8",padding:"60px 24px",fontFamily:"sans-serif"}}>
      <div style={{maxWidth:"640px",margin:"0 auto"}}>
        <div style={{fontSize:"11px",fontWeight:800,letterSpacing:".14em",textTransform:"uppercase",color:"#c8a96e",marginBottom:"24px"}}>IRM-04 · 决策暂停层</div>
        <h1 style={{fontSize:"clamp(24px,4vw,36px)",fontWeight:800,color:"#f0f0f8",marginBottom:"16px",lineHeight:1.2}}>在不可逆之前，先定义你的下一步。</h1>
        <p style={{fontSize:"14px",color:"#9ca3af",marginBottom:"32px",lineHeight:1.75}}>IRM-04 不是评分工具。它是承诺时刻的结构化暂停——帮你在行动之前看见自己在做什么。</p>
        <Link href="/mirror/irm-04/check" style={{display:"inline-block",fontWeight:700,fontSize:"13px",color:"#f0f0f8",background:"rgba(200,169,110,.12)",border:"1px solid rgba(200,169,110,.3)",padding:"12px 28px",borderRadius:"10px",textDecoration:"none"}}>
          开始 →
        </Link>
      </div>
    </div>
  );
}
