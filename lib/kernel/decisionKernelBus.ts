type KernelState = {
  cockpit: CockpitState;
  lastEvent?: DecisionEvent;
};

let _kernel: KernelState = {
  cockpit: initialCockpitState,
};
const listeners = new Set<() => void>();

export function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function emit() {
  listeners.forEach(l => l());
}
function dispatch(event: DecisionEvent) {
  _kernel.lastEvent = event;

  runKernelReactions(event);

  emit();
}
function runKernelReactions(event: DecisionEvent) {
  switch (event.type) {

    case "WINDOW_CLOSING":
      scheduleFollowup();
      break;

    case "OMEGA_DROP":
      activateAdvisor("stabilize");
      break;
  }
}
export function publishGenInvest(snapshot: GenInvestSnapshot) {

  _kernel.cockpit = {
    ..._kernel.cockpit,
    genInvest: snapshot,
    ts: snapshot.ts,
    presenceActive: snapshot.presenceActive,
  };

  // 自动生成系统事件
  if (snapshot.predLabel === "closing") {
    dispatch({ type: "WINDOW_CLOSING", ts: snapshot.ts });
  }

  emit();
}

