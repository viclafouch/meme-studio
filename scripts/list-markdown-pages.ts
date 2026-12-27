import process from 'node:process'
import { locales } from '@viclafouch/meme-studio-utilities/constants'
import { matchHasMarkdown, STATIC_PATHNAMES } from '#shared/constants/pages'

const LOCAL_SITE = 'http://localhost:8080'

const addresses = Object.values(locales).flatMap((locale) => {
  return STATIC_PATHNAMES.filter(matchHasMarkdown).map((pathname) => {
    return `${LOCAL_SITE}/${locale}${pathname}`
  })
})

process.stdout.write(addresses.join(','))
