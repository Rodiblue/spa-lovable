import { locale } from './../../localization';
import { localeConstants } from '../actions';

export const localeActions = {
    setLocale
};

function setLocale(newLocale: string) {
    locale(newLocale);
    return { type: localeConstants.SET_LOCALE, locale: newLocale };
}