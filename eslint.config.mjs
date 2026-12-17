import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      // New in eslint-config-next 16 (react-hooks v7). The on-page editor still sets
      // state inside a few effects; shown as warnings until those are tidied up.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);

export default eslintConfig;
