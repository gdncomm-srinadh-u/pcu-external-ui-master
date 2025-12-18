
import { createI18n } from 'vue-i18n'

// Function to load locale messages dynamically
async function loadLocaleMessages(locale) {
  try {
    const messages = await import(`@/lang/${locale}.js`)
    const sizeChartLang = await import(`@blibli/catalog.size-chart-ui-lib/dist/i18n/locale/${locale}.js`)
    return {...(messages.default || messages), ...(sizeChartLang.default || sizeChartLang)}
  } catch (e) {
    console.error(`Failed to load locale messages for ${locale}`, e)
    return {};
  }
}

const i18n = createI18n({
  locale: 'id',
  fallbackLocale: 'id',
  legacy: false,
  messages: {}, // Initial empty messages
})

export const loadLanguagesFiles = async(lang) => {
  const messages = await loadLocaleMessages(lang)
  i18n.global.setLocaleMessage(lang, messages)
}

export const setLocale = (locale) => {
  i18n.global.locale.value = locale
}

export const getLocale = () => {
  return i18n.global.locale.value
}

export default i18n