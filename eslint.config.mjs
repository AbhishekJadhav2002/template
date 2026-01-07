import eslintPluginSecurity from 'eslint-plugin-security'
import eslintPluginUnicorn from 'eslint-plugin-unicorn'
import { configs } from 'typescript-eslint'

export default [
    // Ignore config, venv, and build files globally
    {
        ignores: [
            '**/.venv/**',
            '**/venv/**',
            '**/node_modules/**',
            '**/build/**',
            '**/dist/**',
            '**/config/**',
            '**/*.config.js',
            '**/*.config.mjs',
            '**/*.config.cjs',
            '**/commitlint.config.js',
            '**/eslint.config.mjs',
            '**/.next/**',
            '**/.mypy_cache/**',
            '**/tests/quality-gates/**',
        ],
    },
    ...configs.strictTypeChecked,
    ...configs.stylisticTypeChecked,
    eslintPluginUnicorn.configs.recommended,
    eslintPluginSecurity.configs.recommended,
    // Override for config files to avoid TypeScript parser errors
    {
        files: [
            '*.js',
            '*.cjs',
            '*.mjs',
            'config/**/*.js',
            'config/**/*.cjs',
            'config/**/*.mjs',
            'commitlint.config.js',
            'eslint.config.mjs',
        ],
        languageOptions: {
            sourceType: 'module',
            ecmaVersion: 'latest',
        },
        rules: {},
    },
    {
        files: [
            'src/**/*.{ts,tsx,js,jsx}',
            'tests/**/*.{ts,tsx,js,jsx}',
        ],
        languageOptions: {
            parserOptions: {
                projectService: true,
                ecmaVersion: 'latest',
                tsconfigRootDir: import.meta.dirname,
            },
            parser: configs.parser,
        },
        plugins: {
            'unused-imports': (await import('eslint-plugin-unused-imports')).default,
            'import': (await import('eslint-plugin-import')).default,
            'perfectionist': (await import('eslint-plugin-perfectionist')).default,
        },
        rules: {
            // Security
            'security/detect-object-injection': 'error',
            'security/detect-non-literal-regexp': 'error',
            'security/detect-unsafe-regex': 'error',
            'security/detect-buffer-noassert': 'error',
            'security/detect-child-process': 'error',
            'security/detect-disable-mustache-escape': 'error',
            'security/detect-eval-with-expression': 'error',
            'security/detect-new-buffer': 'error',
            'security/detect-no-csrf-before-method-override': 'error',

            // TypeScript
            '@typescript-eslint/no-unused-vars': ['error', {
                argsIgnorePattern: '^_',
                varsIgnorePattern: '^_',
            }],
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/explicit-function-return-type': 'warn',
            '@typescript-eslint/consistent-type-imports': ['error', {
                prefer: 'type-imports',
                fixStyle: 'separate-type-imports',
            }],

            // Import organization
            'perfectionist/sort-imports': ['error', {
                type: 'alphabetical',
                groups: [
                    'type',
                    'builtin',
                    'external',
                    'internal',
                    ['parent', 'sibling', 'index'],
                ],
            }],
            'perfectionist/sort-named-imports': ['error', { type: 'alphabetical' }],
            'perfectionist/sort-named-exports': ['error', { type: 'alphabetical' }],
            'perfectionist/sort-exports': ['error', { type: 'alphabetical' }],
            'perfectionist/sort-interfaces': ['warn', { type: 'line-length' }],
            'perfectionist/sort-objects': ['warn', { type: 'line-length' }],
            'perfectionist/sort-object-types': ['error', { type: 'alphabetical' }],
            'perfectionist/sort-union-types': ['error', { type: 'alphabetical' }],

            // Import rules
            'import/first': 'warn',
            'import/no-duplicates': 'warn',
            'import/newline-after-import': 'warn',
            'import/no-unresolved': 'off',
            'import/no-extraneous-dependencies': 'off',

            // Unused imports
            'unused-imports/no-unused-imports': 'error',

            // Unicorn adjustments
            'unicorn/prevent-abbreviations': 'off',
            'unicorn/filename-case': 'off',
            'unicorn/no-static-only-class': 'off',
            'unicorn/no-null': 'off',
            'unicorn/no-array-reduce': 'off',
            'unicorn/no-nested-ternary': 'off',
            'unicorn/prefer-top-level-await': 'off',
            'unicorn/prefer-module': 'off',
        },
        settings: {
            perfectionist: {
                partitionByComment: true,
                type: 'alphabetical'
            },
            'import/resolver': {
                typescript: {
                    alwaysTryTypes: true
                }
            }
        },
    },
]