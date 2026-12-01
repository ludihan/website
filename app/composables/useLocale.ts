import { defaultLocale, getDictionary, hasLocale, type Locale } from '#shared/utils/i18n'
import { profileText } from '#shared/data/profile'

export function useLocale() {
  const route = useRoute()

  const lang = computed<Locale>(() => {
    const param = String(route.params.lang ?? '')
    return hasLocale(param) ? param : defaultLocale
  })

  const dict = computed(() => getDictionary(lang.value))
  const profile = computed(() => profileText[lang.value])

  return { lang, dict, profile }
}
