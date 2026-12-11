//  @ts-check

import { tanstackConfig } from "@tanstack/eslint-config"
import reactHooks from "eslint-plugin-react-hooks"

export default [
  ...tanstackConfig,
  {
    // The classic hook rules, as a consumer's app has them. The compiler rules
    // of recommended-latest (refs, set-state-in-effect, …) are not on yet.
    plugins: { "react-hooks": reactHooks },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-hooks/incompatible-library": "warn",
      "import/no-cycle": "off",
      "import/order": "off",
      "import/consistent-type-specifier-style": "off",
      "sort-imports": "off",
      // The style of new code: Array<T>, no semicolons, double quotes.
      "@typescript-eslint/array-type": ["error", { default: "generic" }],
      semi: ["error", "never"],
      quotes: ["error", "double", { avoidEscape: true }],
      "@typescript-eslint/require-await": "off",
      "pnpm/json-enforce-catalog": "off",
      // Style only: the components name type parameters V, O, K.
      "@typescript-eslint/naming-convention": "off",
      // Without noUncheckedIndexedAccess it calls guards on arr[i] dead, and
      // removing them would crash at runtime. Turning that flag on costs 485 type errors.
      "@typescript-eslint/no-unnecessary-condition": "off",
    },
  },
  {
    // The example components keep their own style.
    ignores: [
      "eslint.config.js",
      ".output/**",
      "dist/**",
      "src/components/ui/**",
      "src/components/quadra-shadcn/**",
      "src/assets/**",
      "src/hooks/**",
      "src/lib/utils.ts",
    ],
  },
]
