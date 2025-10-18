import nextConfig from "eslint-config-next";
import eslintConfigPrettier from "eslint-config-prettier";

export default [
  {
    ignores: ["node_modules", ".next", "dist", "coverage", "build"],
  },
  ...nextConfig,
  eslintConfigPrettier,
  {
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
];
