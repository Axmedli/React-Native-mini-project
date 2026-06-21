import { useMMKVString } from "react-native-mmkv"
import { useCallback,useEffect } from "react"
import {DEFAULT_LOCALE,LANGUAGE_KEY,i18n} from "@/i18n/i18n"

export const useLanguage= () => {
    const [storedLanguage, setStoredLanguage] = useMMKVString(LANGUAGE_KEY)
    const language = storedLanguage ?? DEFAULT_LOCALE

    useEffect(()=>{
        i18n. locale = language
    }, [language] )

    const setLanguage = useCallback((locale: string) => {
        i18n. locale = locale
        setStoredLanguage(locale)
    }, [setStoredLanguage])

    return { i18n, language, setLanguage }

}