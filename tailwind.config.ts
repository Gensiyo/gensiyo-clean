// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  // v4 不需要 content 扫描配置
  theme: {
    extend: {
      // 品牌色（保持与站点气质一致：理性、专业、未来感）
      colors: {
        brand: {
          50:  "#eef6ff",
          100: "#d9eaff",
          200: "#b6d5ff",
          300: "#8bbcff",
          400: "#5e9cff",
          500: "#3b82f6", // 主要按钮/高亮（已广泛使用）
          600: "#2f6bd6",
          700: "#2656ad",
          800: "#1f4589",
          900: "#1b3a71",
        },
        // 辅助色（用于次级按钮/信息块）
        accent: {
          50:  "#f7f5ff",
          100: "#efeaff",
          200: "#ddd0ff",
          300: "#c1a9ff",
          400: "#a17aff",
          500: "#8b5cf6",
          600: "#7347db",
          700: "#5d39b3",
          800: "#4b2f8e",
          900: "#3f2976",
        },
        // 语义色（可用于状态）
        success: "#16a34a",
        warning: "#f59e0b",
        danger:  "#ef4444",
      },

      // 字体（中英文/德文都舒适，建议搭配系统字体做 fallback）
      fontFamily: {
        sans: [
          "Inter",
          "SF Pro Text",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Noto Sans",
          "Helvetica Neue",
          "Arial",
          "PingFang SC",
          "Hiragino Sans GB",
          "Noto Sans CJK SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },

      // 圆角（突出柔和、现代感）
      borderRadius: {
        xl:  "0.875rem",  // 14px
        "2xl":"1rem",     // 16px（常用）
        "3xl":"1.25rem",  // 20px
      },

      // 阴影（柔和，不喧宾夺主）
      boxShadow: {
        card:  "0 8px 24px rgba(0,0,0,0.06)",
        soft:  "0 6px 18px rgba(0,0,0,0.05)",
        focus: "0 0 0 3px rgba(59,130,246,0.35)", // 聚焦态
      },

      // 容器（居中+流式边距）
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.25rem",
          lg: "2rem",
          xl: "2.5rem",
          "2xl": "3rem",
        },
      },

      // 过渡和动效参数（更顺滑）
      transitionTimingFunction: {
        smooth: "cubic-bezier(.2,.8,.2,1)",
      },
      transitionDuration: {
        250: "250ms",
        350: "350ms",
      },
    },
  },

  // 建议启用：只在支持 hover 的设备上应用 hover 样式
  future: {
    hoverOnlyWhenSupported: true,
  },

  // v4 内置 PostCSS 集成；插件按需添加
  plugins: [],
};

export default config;

