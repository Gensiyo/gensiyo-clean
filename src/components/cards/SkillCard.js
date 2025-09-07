export default function SkillCard({ zh, en }) {
  return (
    <div className="rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
      <p className="text-gray-900 font-semibold">{zh}</p>
      <p className="text-gray-600 text-sm mt-1">{en}</p>
    </div>
  );
}

