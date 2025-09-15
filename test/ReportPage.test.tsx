// test/ReportPage.test.tsx
import React from "react";
import { render, screen } from "@testing-library/react";
import ReportDetail from "@/pages/report/[id]";
import i18n from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";

// ---- Mock Next Router (/report/[id] -> id: demo) ----
jest.mock("next/router", () => ({
  useRouter: () => ({
    query: { id: "demo" },
    isReady: true,
    push: jest.fn(),
    prefetch: jest.fn(),
    pathname: "/report/[id]",
  }),
}));

// ---- 提供最小 i18n 资源：report + common（英文）----
beforeAll(async () => {
  await i18n.use(initReactI18next).init({
    lng: "en",
    fallbackLng: "en",
    resources: {
      en: {
        report: {
          title: "Mirror Alpha · Report",
          subtitle: "Your Alpha cognitive profile (quick snapshot).",
          backToAlpha: "Back to Alpha",
          noData:
            "We couldn’t find your Alpha answers for this report. Please retake the assessment.",
          retake: "Retake Alpha",
          chartTitle: "Cognitive Radar (Alpha)",
          detailTitle: "Dimension Details",
          exportPDF: "Download PDF",
          pdfComing: "PDF export coming soon.",
          goBeta: "Continue to Beta Training",
          note:
            "Alpha is an awareness snapshot, not a diagnostic tool. It highlights patterns for your next-step training.",
          dimensions: {
            logic: "Logic",
            verbal: "Verbal",
            pattern: "Pattern",
            reflection: "Reflection",
            risk: "Decision/Risk",
          },
        },
        common: {
          site: { title: "Gensiyo" },
        },
      },
    },
    interpolation: { escapeValue: false },
  });
});

// ---- 清理 localStorage / mocks ----
afterEach(() => {
  window.localStorage.clear();
  jest.clearAllMocks();
});

// ---- helper：带 i18n Provider 的渲染器 ----
function renderWithI18n(ui: React.ReactElement) {
  return render(<I18nextProvider i18n={i18n}>{ui}</I18nextProvider>);
}

describe("ReportDetail page (/report/[id])", () => {
  test("renders empty state when no local answers found", () => {
    // 未写入 localStorage -> 空数据分支
    renderWithI18n(<ReportDetail />);

    // 标题、副标题
    expect(screen.getByRole("heading", { name: /mirror alpha · report/i })).toBeInTheDocument();
    expect(
      screen.getByText(/Your Alpha cognitive profile \(quick snapshot\)\./i)
    ).toBeInTheDocument();

    // 空数据提示与按钮
    expect(
      screen.getByText(/couldn’t find your Alpha answers/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /retake alpha/i })).toBeInTheDocument();

    // 返回 Alpha 的链接
    expect(screen.getByRole("link", { name: /back to alpha/i })).toBeInTheDocument();
  });

  test("renders radar chart and dimension scores when answers exist", async () => {
    // 写入与页面逻辑匹配的答案（与 /report 页内 CORRECT 对应）
    const answers = {
      q1: "b", // correct
      q2: "a",
      q3: "b",
      q4: "b",
      q5: "b",
      q6: "a",
      q7: "b",
      q8: "b",
      q9: "c",
      q10: "a",
    };
    window.localStorage.setItem("alpha_answers_demo", JSON.stringify(answers));

    renderWithI18n(<ReportDetail />);

    // 图表标题
    expect(screen.getByText(/Cognitive Radar \(Alpha\)/i)).toBeInTheDocument();
    // 维度列表标题
    expect(screen.getByText(/Dimension Details/i)).toBeInTheDocument();

    // 五个维度标签可见
    expect(screen.getByText(/Logic/i)).toBeInTheDocument();
    expect(screen.getByText(/Verbal/i)).toBeInTheDocument();
    expect(screen.getByText(/Pattern/i)).toBeInTheDocument();
    expect(screen.getByText(/Reflection/i)).toBeInTheDocument();
    expect(screen.getByText(/Decision\/Risk/i)).toBeInTheDocument();

    // 操作按钮
    expect(screen.getByRole("button", { name: /download pdf/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /continue to beta training/i })).toBeInTheDocument();
  });
});

