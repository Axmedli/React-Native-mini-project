import { I18n } from 'i18n-js'
import { storage } from '@/store/store'
import { translations } from './translations'

export const LANGUAGE_KEY = 'language'
export const DEFAULT_LOCALE = 'en'

export const i18n = new I18n(translations)

i18n.enableFallback = true
i18n.defaultLocale = DEFAULT_LOCALE
i18n.locale = storage.getString(LANGUAGE_KEY) ?? DEFAULT_LOCALE