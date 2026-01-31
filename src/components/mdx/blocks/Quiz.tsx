import { useState } from "react";

export default function Quiz({
  question, options, answerIndex
}: { question: string; options: string[]; answerIndex: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="my-6 rounded-xl border p-4 dark:border-slate-700">
      <div className="font-medium mb-2">{question}</div>
      <div className="space-y-2">
        {options.map((opt, i) => {
          const isCorrect = picked !== null && i === answerIndex;
          const isWrong = picked !== null && i === picked && i !== answerIndex;
          return (
            <button
              key={i}
              onClick={() => setPicked(i)}
              className={`w-full text-left rounded-lg px-3 py-2 border transition-colors
              ${picked === null ? "hover:bg-gray-50 dark:hover:bg-slate-800" : ""}
              ${isCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20" : ""}
              ${isWrong ? "border-rose-500 bg-rose-50 dark:bg-rose-900/20" : ""}
            `}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

