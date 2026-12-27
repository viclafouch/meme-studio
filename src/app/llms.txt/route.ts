import { renderLlmsTxt } from '@shared/helpers/markdown-pages'

export const dynamic = 'force-static'

export const GET = async () => {
  return new Response(await renderLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
