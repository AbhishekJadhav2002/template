module.exports = {
  semi: false,
  trailingComma: 'none',
  singleQuote: true,
  printWidth: 120,
  tabWidth: 2,
  useTabs: false,
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'avoid',
  endOfLine: 'lf',

  importOrder: [
    '<TYPES>^(node:)',
    '<TYPES>',
    '<TYPES>^@/(.*)$',
    '',
    '<BUILTIN_MODULES>',
    '<THIRD_PARTY_MODULES>',
    '',
    '^@/(.*)$',
    '',
    '^[.]'
  ],
  importOrderTypeScriptVersion: '5.0.0',

  plugins: ['@ianvs/prettier-plugin-sort-imports', 'prettier-plugin-tailwindcss'],

  overrides: [
    {
      files: '*.json',
      options: { singleQuote: false }
    },
    {
      files: '*.md',
      options: { printWidth: 80, proseWrap: 'preserve' }
    },
    {
      files: '*.yml',
      options: { tabWidth: 2 }
    }
  ]
}
