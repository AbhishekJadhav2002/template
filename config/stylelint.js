/** @type {import('stylelint').Config} */
module.exports = {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    'selector-class-pattern': null,
    'custom-property-pattern': null,
    'scss/dollar-variable-pattern': null,
    'scss/at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['tailwind', 'apply', 'layer']
      }
    ],
    'property-no-unknown': [
      true,
      {
        ignoreProperties: ['composes']
      }
    ]
  },
  ignoreFiles: [
    '../node_modules/**',
    '../.next/**',
    '../build/**',
    '../dist/**',
    '../.venv/**',
    '../venv/**',
    '../.mypy_cache/**',
    '../tests/quality-gates/**'
  ]
}
