// src/components/mirror/cockpit/CockpitDashboard.tsx (update)

import IRM09Widget from "./IRM09Widget";

export default function CockpitDashboard() {
  // ... existing code ...

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Existing sections... */}

        {/* IRM-09 Development Plan */}
        <section className="mb-12">
          <h2 className="text-2xl font-light mb-6">
            Capability Development
          </h2>
          <IRM09Widget />
        </section>

        {/* Rest of cockpit... */}
      </div>
    </div>
  );
}

