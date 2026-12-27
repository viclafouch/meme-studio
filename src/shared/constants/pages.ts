export const LLMS_PATHNAME = '/llms.txt'

export const MARKDOWN_MEDIA_TYPE = 'text/markdown'

export const MARKDOWN_FILE_BY_PATHNAME = {
  '': 'index.md',
  '/gallery': 'gallery.md',
  '/about': 'about.md',
  '/qa': 'qa.md'
} as const satisfies Record<string, `${string}.md`>

export type MarkdownPathname = keyof typeof MARKDOWN_FILE_BY_PATHNAME

export type MarkdownFile = (typeof MARKDOWN_FILE_BY_PATHNAME)[MarkdownPathname]

export const matchHasMarkdown = (
  pathname: string
): pathname is MarkdownPathname => {
  return Object.hasOwn(MARKDOWN_FILE_BY_PATHNAME, pathname)
}

export const STATIC_PATHNAMES = [
  ...Object.keys(MARKDOWN_FILE_BY_PATHNAME),
  '/create'
]
