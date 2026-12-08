import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

export default [
  { ignores: ['.next/**', '.netlify/**', 'out/**', 'public/**'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
];
