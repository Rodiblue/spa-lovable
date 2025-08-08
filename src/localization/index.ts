// DevExtreme localizations
import deMessages from 'devextreme/localization/messages/de.json';
import enMessages from 'devextreme/localization/messages/en.json';
// App localizations
import deAppMessages from './de.json';
import enAppMessages from './en.json';
// Localization utils
import { locale, loadMessages, formatMessage, formatDate, formatNumber } from 'devextreme/localization';

// load localization dictionaries
loadMessages(deMessages);
loadMessages(enMessages);
loadMessages(deAppMessages);
loadMessages(enAppMessages);

// available locales
const locales = [
    {
        Name: 'English',
        Value: 'en'
    },
    {
        Name: 'Deutsch',
        Value: 'de'
    }
];

/**
 * Substitutes the provided value(s) for placeholders in a localized message that the key specifies.
 * Wrap formatMessage to work around non optional value parameter in Typescript
 *
 * @param {string} key Localization key
 * @param {string} value Placeholder substitutes
 * @returns {string} Formatted message
 */
function getMessage(key: string, value?: string | string[]): string {
    return formatMessage(key, value === undefined ? '': Array.isArray(value) ? value.join(' ') : value);
}

export { locales, locale, getMessage as _t, formatDate as _d, formatNumber as _n };