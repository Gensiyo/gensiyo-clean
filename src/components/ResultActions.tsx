// src/components/ResultActions.tsx
import React from "react";
import { exportPNG, exportPDF } from "@/lib/export";

type Props = {
  rootId: string;
  filenameBase: string;
};

export default function ResultActions({ rootId, filenameBase }: Props) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => exportPNG(rootId, `${filenameBase}.png`, 2)}
        className="px-3 py-2 rounded-lg border font-medium hover:bg-gray-50"
      >
        导出 PNG
      </button>
      <button
        onClick={() => exportPDF(rootId, `${filenameBase}.pdf`, { pageSize: "a4", margin: 10, scale: 2 })}
        className="px-3 py-2 rounded-lg border font-medium hover:bg-gray-50"
      >
        导出 PDF
      </button>
    </div>
  );
}

