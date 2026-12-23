// oxlint-disable-next-line node/no-process-env -- Next.js inlines this exact expression in the client bundle, a destructured read would reach the browser as is
export const IS_PROD = process.env.NODE_ENV === 'production'

export const baseURL = IS_PROD
  ? 'https://www.meme-studio.io'
  : 'http://localhost:8080'
