import { useState } from "react";
import Link from "next/link";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

type Q = { id: string; text: string; options: string[] };

const QUESTIONS: Q[] = [
  { id:"q1", text:"Which number comes next: 2, 4, 6, ?", options:["7","8","9"] },
  { id:"q2", text:"What is the opposite of “abstract”?", options:["concrete","complex","simple"] },
  { id:"q3", text:"Which shape has 3 sides?", options:["Square","Triangle","Circle"] },
  { id:"q4", text:"Sun rises in the ...?", options:["North","East","West"] },
  { id:"q5", text:"What is 5 × 6?", options:["11","30","60"] },
  { id:"q6", text:"Water is to Thirst as Food is to ...?", options:["Hunger","Sleep","Play"] },
  { id:"q7", text:"If all cats are animals, and some animals are dogs, are all cats dogs?", options:["Yes","No"] },
  { id:"q8", text:"What comes after Monday?", options:["Sunday","Tuesday","Friday"] },
  { id:"q9", text:"Which is heavier: 1kg feathers or 1kg steel?", options:["Feathers","Steel","Equal"] },
  { id:"q10", text:"Opposite of “expand”?", options:["Contract","Extend","Enlarge"] },
];

export default function AlphaStart() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const progress = Math.round((Object.keys(answers).length / QUESTIONS.length) * 100);

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-2">Gen-Cog Mirror · Alpha 测评</h1>
      <p className="text-gray-600 mb-6">10 个基础问题，用于觉察你的认知偏好。</p>
      <div className="mb-4 text-sm text-gray-500">作答进度：{progress}%</div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: 可 POST 到 /api/v1/assessment，拿到 reportId
          window.location.href = "/mirror/alpha/report";
        }}
        className="space-y-6"
      >
        {QUESTIONS.map((q, idx) => (
          <div key={q.id} className="border rounded-xl p-4">
            <div className="font-medium mb-3">{idx + 1}. {q.text}</div>
            <div className="grid sm:grid-cols-3 gap-2">
              {q.options.map((opt) => (
                <label key={opt} className={`border rounded-lg px-3 py-2 cursor-pointer ${answers[q.id]===opt ? "border-blue-500" : "hover:bg-gray-50"}`}>
                  <input
                    type="radio"
                    name={q.id}
                    value={opt}
                    className="mr-2"
                    onChange={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            disabled={Object.keys(answers).length < QUESTIONS.length}
          >
            提交
          </button>
          <Link href="/mirror/alpha" className="inline-flex px-5 py-3 rounded-xl border hover:bg-gray-50">
            返回
          </Link>
        </div>
      </form>
    </main>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return { props: { ...(await serverSideTranslations(locale, ["mirror","common"])) } };
}

