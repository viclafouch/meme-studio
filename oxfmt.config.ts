import { defineConfig } from 'oxfmt'
import { oxfmtConfig } from '@viclafouch/oxc-config/formatting'

export default defineConfig({
  ...oxfmtConfig,
  ignorePatterns: [
    'styled-system/**',
    'next-env.d.ts',
    '.agents/**',
    '.claude/**',
    '**/*.md',
    '**/*.mdx'
  ]
})
