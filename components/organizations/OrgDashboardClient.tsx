// src/components/organizations/OrgDashboardClient.tsx (update)

import IRM09OrgWidget from "./cockpit/IRM09OrgWidget";

export default function OrgDashboardClient() {
  // ... existing code ...

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Existing sections... */}

        {/* IRM-09 Problem Decomposition */}
        <section className="mb-12">
          <h2 className="text-2xl font-light mb-6">
            Problem-Driven Hiring
          </h2>
          {organization && (
            <IRM09OrgWidget organizationId={organization.id} />
          )}
        </section>

        {/* Rest of dashboard... */}
      </div>
    </div>
  );
}

