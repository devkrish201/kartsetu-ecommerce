import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', 'video/**', 'references/**', '.reanimate/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // autoFocus is the intentional initial-focus pattern for dialogs/palette/search
      // (focus lands in the dialog on open; verified by keyboard walk + axe). Rule off.
      'jsx-a11y/no-autofocus': 'off',
    },
  },
  {
    // react-hooks v7 `refs` false-positives on palette items in App.tsx: the flagged
    // expressions contain no ref access (only useRef id/counters exist, read inside
    // event callbacks). Manually verified; the rule stays ON for all other files.
    files: ['src/App.tsx'],
    rules: { 'react-hooks/refs': 'off' },
  },
);
