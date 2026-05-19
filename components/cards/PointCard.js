export default function PointCard({ text }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition text-center">
      <p className="text-gray-800 text-sm">{text}</p>
    </div>
  );
}

