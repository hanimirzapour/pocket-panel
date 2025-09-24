import { createI18n } from 'vue-i18n'

import fa from '../locales/fa.json'
import en from '../locales/en.json'

const messages = {
  en: en,
  fa: fa,
}

export default createI18n({
  legacy: false,
  locale: localStorage.lang || 'fa',
  fallbackLocale: localStorage.lang || 'fa',
  messages
})