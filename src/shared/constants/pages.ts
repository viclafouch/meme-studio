import type { AppRouteHandlerRoutes, AppRoutes } from '@next-types/routes'

export const LLMS_PATHNAME = '/llms.txt'

export const MARKDOWN_MEDIA_TYPE = 'text/markdown'

type LocalizedPathname<TRoute> = TRoute extends `/[locale]${infer TPathname}`
  ? TPathname
  : never

type StaticPathname = Exclude<
  LocalizedPathname<AppRoutes>,
  `${string}[${string}`
>

export type MarkdownFile =
  LocalizedPathname<AppRouteHandlerRoutes> extends `/${infer TFile}`
    ? TFile
    : never

export const MARKDOWN_FILE_BY_PATHNAME = {
  '': 'index.md',
  '/gallery': 'gallery.md',
  '/about': 'about.md',
  '/qa': 'qa.md',
  '/create': null
} as const satisfies Record<StaticPathname, MarkdownFile | null>

type MarkdownFileByPathname = typeof MARKDOWN_FILE_BY_PATHNAME

export type MarkdownPathname = {
  [
    TPathname in keyof MarkdownFileByPathname
  ]: MarkdownFileByPathname[TPathname] extends null ? never : TPathname
}[keyof MarkdownFileByPathname]

export const STATIC_PATHNAMES = Object.keys(MARKDOWN_FILE_BY_PATHNAME)

export const matchHasMarkdown = (
  pathname: string
): pathname is MarkdownPathname => {
  return Object.entries(MARKDOWN_FILE_BY_PATHNAME).some(([page, file]) => {
    return page === pathname && file !== null
  })
}
