// src/components/charts/ProgressBar.tsx
import React from "react";

type Props = {
  value: number;      // 0-100
  label?: string;
  className?: string;
};

const ProgressBar: React.FC<Props> = ({ value, label, className }) => {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={className}>
      {label && <div className="mb-1 text-sm text-gray-700 font-medium">{label}</div>}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="h-2 rounded-full bg-blue-600 transition-all"
          style={{ width: `${v}%` }}
        />
      </div>
      <div className="mt-1 text-xs text-gray-500">{v}%</div>
    </div>
  );
};

export default ProgressBar;

