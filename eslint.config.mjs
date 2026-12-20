import pluginJs from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import securityPlugin from 'eslint-plugin-security';
import tailwind from 'eslint-plugin-tailwindcss';
import unicornPlugin from 'eslint-plugin-unicorn';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tsPlugin from 'typescript-eslint';

const eslintConfig = defineConfig([
  // Security
  securityPlugin.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      'security/detect-non-literal-fs-filename': 'off',
    },
  },
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },
  {
    rules: {
      'func-style': ['error', 'expression'],
      // Hard rule 4: log through src/lib/utils/logger, never the console.
      'no-console': 'error',
      'no-restricted-syntax': ['off', 'ForOfStatement'],
      'prefer-template': 'error',
      quotes: ['error', 'single', { avoidEscape: true }],
      // Hard rule 13. Re-declared in the design-system block below: flat config
      // REPLACES rather than merges two no-restricted-imports matching the same file.
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'bun:test',
              importNames: ['mock'],
              message: '`mock` from bun:test is forbidden, it leaks across test files. Use a hand-written fake (hard rule 13).',
            },
          ],
        },
      ],
    },
  },
  // TypeScript Eslint
  {
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'separate-type-imports',
        },
      ],
    },
  },
  // Unicorn
  {
    plugins: {
      unicorn: unicornPlugin,
    },
    rules: {
      'unicorn/empty-brace-spaces': 'off',
      'unicorn/no-null': 'off',
    },
  },
  // React
  {
    files: ['**/*.tsx'],
    plugins: {
      react,
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      // React Rules
      'react/react-in-jsx-scope': 'off', // Not needed in React 19
    },
  },
  {
    // Hard rule 21: the design system imports react and lower layers only, holds no
    // state, and never names the framework. Links and images arrive as props.
    files: ['src/components/**/*.ts', 'src/components/**/*.tsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'bun:test',
              importNames: ['mock'],
              message: '`mock` from bun:test is forbidden, it leaks across test files. Use a hand-written fake (hard rule 13).',
            },
          ],
          patterns: [
            { group: ['next', 'next/*'], message: 'Design-system components import react only, inject links and images as ComponentType props (hard rule 21).' },
            { group: ['**/lib/**', '**/config/**', '**/page/**'], message: 'Design-system components must not import application code (hard rule 21).' },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        { selector: 'CallExpression[callee.name=/^use[A-Z]/]', message: 'No hooks inside the design system, hoist state to the page shell via src/lib/hooks (hard rule 21).' },
        { selector: 'Program > ExpressionStatement[directive="use client"]', message: "The 'use client' boundary belongs to page shells, not design-system components (hard rule 21)." },
      ],
      // Accessibility is won or lost in the design system, so these are error-level here.
      'jsx-a11y/no-static-element-interactions': 'error',
      'jsx-a11y/click-events-have-key-events': 'error',
      'jsx-a11y/interactive-supports-focus': 'error',
      'jsx-a11y/control-has-associated-label': 'error',
      'jsx-a11y/alt-text': 'error',
      'jsx-a11y/anchor-is-valid': 'error',
    },
  },
  {
    // Hard rule 22, the mirror of 21: styling is sealed inside the design system.
    // The ban targets literal class strings rather than the className attribute itself,
    // so forwarding a class produced by the design system (the next/image and next/font
    // adapters in src/lib/layout) still works, while writing a utility here does not.
    files: ['app/**/*.tsx', 'src/page/**/*.tsx', 'src/lib/**/*.tsx', 'src/config/**/*.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: "JSXAttribute[name.name='className'] > Literal", message: 'No literal class string outside the design system, Tailwind is sealed under src/components/** (hard rule 22). Add a typed variant to the component instead.' },
        {
          selector: "JSXAttribute[name.name='className'] > JSXExpressionContainer > TemplateLiteral",
          message: 'No composed class string outside the design system (hard rule 22). Move the styling into a design-system component.',
        },
        { selector: "JSXAttribute[name.name='style']", message: 'No inline style outside the design system (hard rule 22).' },
      ],
    },
  },
  pluginJs.configs.recommended,
  ...tsPlugin.configs.recommended,
  // v4 exposes a single flat-config object, not a spreadable array, and reads its
  // entrypoint from cssConfigPath (relative).
  tailwind.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    plugins: { tailwindcss: tailwind },
    settings: {
      tailwindcss: {
        cssConfigPath: './app/globals.css',
      },
    },
    rules: {
      // Typography utilities are declared as plain CSS classes in globals.css and the
      // plugin only discovers @theme tokens, so it cannot see them.
      'tailwindcss/no-custom-classname': ['warn', { whitelist: ['text-heading-xl', 'text-heading-lg', 'text-body-lg', 'text-body-md'] }],
      // Off at project level: the rule claims bare decimals like `scale-1.02` replace
      // `scale-[1.02]`, but Tailwind v4 emits no CSS for the bare form (verified by
      // compiling both), so following it would silently delete the effect.
      'tailwindcss/no-unnecessary-arbitrary-value': 'off',
    },
  },
  // Prettier
  {
    plugins: {
      prettier,
    },
    rules: {
      'prettier/prettier': [
        1,
        {
          endOfLine: 'lf',
          printWidth: 180,
          semi: true,
          singleQuote: true,
          tabWidth: 2,
          trailingComma: 'es5',
        },
      ],
    },
  },
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    'eslint.config.mjs',
    // Vendored agent-skill assets. These are third-party gate scripts and templates,
    // not application source: they are terminal tools whose output is their interface,
    // so no-console fires on every one of them. Linting them says nothing about this
    // package and only blocks the gate.
    '.agents/**',
    '.claude/**',
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'node_modules/**',
  ]),
]);

export default eslintConfig;
