import { defineConfig } from 'oxlint'
import {
  typescript,
  react,
  hooks,
  jsxA11y,
  next,
  tanstackQuery,
  imports
} from '@viclafouch/oxc-config'

const [, nextRestrictedImports] = next.rules['no-restricted-imports']

export default defineConfig({
  extends: [typescript, react, hooks, jsxA11y, next, tanstackQuery, imports],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        ...nextRestrictedImports,
        paths: [
          {
            name: 'next/link',
            message: 'Use the i18n `Link` from `@i18n/navigation`.'
          },
          {
            name: 'next/navigation',
            importNames: ['redirect'],
            message: 'Use the i18n `redirect` from `@i18n/navigation`.'
          }
        ]
      }
    ]
  }
})
