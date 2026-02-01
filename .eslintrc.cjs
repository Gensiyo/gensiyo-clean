/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  env: { browser: true, node: true, es2022: true },

  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },

  plugins: ["@typescript-eslint", "react", "react-hooks", "@next/next"],

  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "next/core-web-vitals",
  ],

  settings: { react: { version: "detect" } },

  rules: {
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
  },

  overrides: [
    {
      files: ["next-env.d.ts"],
      rules: { "@typescript-eslint/triple-slash-reference": "off" },
    },

    // ✅ scripts: 允许 require + any + switch/case const
    {
      files: ["scripts/**/*"],
      rules: {
        "-eslint/no-require-imports": "off",
        "-eslint/no-var-requires": "off",
        "@typescript-eslint/no-explicit-any": "off",
        "no-case-declarations": "off",
        "@typescript-eslint/no-require-imports": "off",
        "@typescript-eslint/no-var-requires": "off",
      },
    },

    // configs: allow require()
    {
      files: [
        "*.config.js",
        "*.config.cjs",
        "next.config.js",
        "jest.config.js",
        "postcss.config.js",
        "tailwind.config.js",
        "tailwind.config.ts",
      ],
      rules: {
        "@typescript-eslint/no-require-imports": "off",
        "@typescript-eslint/no-var-requires": "off",
      },
    },

    {
      files: ["test/**/*", "**/__mocks__/**/*"],
      rules: {
        "@next/next/no-img-element": "off",
        "@typescript-eslint/no-unused-vars": "off",
        "@typescript-eslint/no-explicit-any": "off",
      },
    },

    {
      files: ["backup/**/*", "backup_pages/**/*", "backup_mw/**/*"],
      rules: {
        "@typescript-eslint/no-unused-vars": "off",
        "@typescript-eslint/no-explicit-any": "off",
      },
    },
  ],
};
