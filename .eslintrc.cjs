module.exports = {
    root: true,
    env: { browser: true, es2021: true },
    extends: [
        'eslint:recommended',
        'plugin:react/recommended',
        'plugin:react/jsx-runtime',
        'plugin:@typescript-eslint/recommended',
        'plugin:@tanstack/eslint-plugin-query/recommended',
        'plugin:react-hooks/recommended',
        'plugin:prettier/recommended',
        'prettier',
    ],
    ignorePatterns: ['dist', '.eslintrc.cjs'],
    parserOptions: {
        ecmaFeatures: {
            jsx: true,
        },
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: './tsconfig.json',
    },
    settings: { react: { version: '18.2' } },
    plugins: ['react-refresh', 'react', 'react-hooks', '@typescript-eslint', 'prettier'],
    parser: '@typescript-eslint/parser',
    rules: {
        'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
};
