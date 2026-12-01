import { hasLocale } from '#shared/utils/i18n'

export default defineEventHandler(async (event) => {
  const lang = getRouterParam(event, 'lang') ?? ''
  if (!hasLocale(lang)) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  return await getServerPosts(event, lang)
})
