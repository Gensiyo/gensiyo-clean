// app/connect/transcript/semester/[id]/page.tsx
export default function SemesterTranscriptPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center">
        <h1 className="text-2xl font-light text-white mb-4">
          Semester Transcript
        </h1>
        <p className="text-slate-400">ID: {params.id}</p>
        <p className="text-slate-400 mt-2">Phase 2 - Coming Soon</p>
      </div>
    </div>
  );
}

