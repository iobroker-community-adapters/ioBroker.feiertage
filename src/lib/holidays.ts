// The list is also loaded by the settings page in the browser, so it stays a plain script in admin
import { holidays as list } from '../../admin/holidays';

/** Languages of the holiday names */
export type TextLanguage = 'en' | 'de' | 'ru';

/** A holiday with exactly one rule for its date */
export interface Holiday {
    /** Selected in the settings, the value in the list is the default */
    enabled: boolean;
    /** English name */
    en: string;
    /** German name */
    de: string;
    /** Russian name */
    ru?: string;
    /** English addition to the name, e.g. the regions */
    comment_en?: string;
    /** German addition to the name */
    comment_de?: string;
    /** Russian addition to the name */
    comment_ru?: string;
    /** Rule: fixed date, days after the 1st of January in a year that is not a leap year */
    offset?: number;
    /** Rule: days after Easter Sunday */
    easterOffset?: number;
    /** Rule: days after the 4th Sunday in Advent */
    advent4Offset?: number;
    /** Rule: days after the last Sunday up to the 30th of April */
    april30Offset?: number;
    /** Rule: days after the last Sunday up to the 29th of September */
    michaelisOffset?: number;
}

/** All holidays by their key, in the order of the settings page */
export const holidays: Record<string, Holiday> = list;
