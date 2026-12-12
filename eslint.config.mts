import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
    {
        files: ['**/*.ts'],
        extends: [tseslint.configs.strict],
        languageOptions: { globals: globals.node },
        ignores: ['.vscode-test', '.vscode-test-web', 'node_modules', 'dist', '**/*.d.ts'],
        rules: {
            '@typescript-eslint/no-unused-vars': 'off',
            '@typescript-eslint/no-extraneous-class': 'off',
            '@typescript-eslint/naming-convention': [
                'warn',
                {
                    selector: 'enumMember',
                    format: ['UPPER_CASE'],
                },
                {
                    selector: 'typeLike',
                    format: ['PascalCase'],
                },
                {
                    selector: 'variableLike',
                    format: ['camelCase'],
                },
                {
                    selector: 'parameter',
                    modifiers: ['unused'],
                    format: ['camelCase'],
                    leadingUnderscore: 'allow',
                },
                {
                    selector: 'method',
                    format: ['camelCase'],
                },
            ],
            eqeqeq: ['error', 'smart'],
            curly: 'warn',
        },
    },
]);
