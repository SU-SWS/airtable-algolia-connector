import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    'build/',
    'dist/',
    'node_modules/',
    '.netlify/',
    '.snapshots/',
    '**/*.min.js',
    '**/*.test.js',
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  // Formatting close to the airbnb style this project used before ESLint 10.
  stylistic.configs.customize({
    indent: 2,
    quotes: 'single',
    semi: true,
    jsx: false,
    arrowParens: true,
    braceStyle: '1tbs',
    quoteProps: 'as-needed',
    commaDangle: 'always-multiline',
  }),
  {
    rules: {
      '@stylistic/comma-dangle': ['error', {
        objects: 'always-multiline',
        arrays: 'always-multiline',
        imports: 'always-multiline',
        exports: 'always-multiline',
        functions: 'never',
      }],
      '@stylistic/max-len': ['warn', { code: 120, ignoreStrings: true }],
      '@stylistic/semi': ['warn', 'always'],
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-unused-vars': ['warn', { vars: 'local', args: 'none' }],
    },
  },
]);
