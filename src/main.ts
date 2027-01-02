import * as utils from '@iobroker/adapter-core';
import { holidays, type TextLanguage } from './lib/holidays';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

class Feiertage extends utils.Adapter {
    private lang: ioBroker.Languages = 'de';
    private today = new Date();

    public constructor(options: Partial<utils.AdapterOptions> = {}) {
        super({
            ...options,
            name: 'feiertage',
            useFormatDate: true,
        });

        this.on('ready', this.onReady.bind(this));
        this.on('unload', this.onUnload.bind(this));
    }

    private async onReady(): Promise<void> {
        const data = await this.getForeignObjectAsync('system.config');
        if (data?.common) {
            this.lang = data.common.language;
            this.log.debug(`Using language "${this.lang}" from system config`);
        }

        await this.checkHolidays();
        await this.stop?.();
    }

    /** Write all states. Returns false if no holiday is enabled. */
    public async checkHolidays(): Promise<boolean> {
        // One reference date for the whole run, so all states fit together even if the run crosses midnight
        this.today = new Date();

        if (!this.readSettings()) {
            this.log.warn('No holiday is enabled');
            await this.clearStates();
            return false;
        }

        await this.writeDay('gestern', 'yesterday', -1);
        await this.writeDay('heute', 'today', 0);
        await this.writeDay('morgen', 'tomorrow', 1);
        await this.writeDay('uebermorgen', 'aftertomorrow', 2);

        // next holiday: every rule matches once a year, so there is always a hit within two years
        let duration = 1;
        while (duration < 2 * 366 && !this.getHolidayInDays(duration)) {
            duration++;
        }
        const name = this.getHolidayInDays(duration);
        const nextHoliday = this.formatDate(this.getDateInDays(duration));
        this.log.info(`Next holiday: ${name} is in ${duration} days on ${nextHoliday}`);

        await this.setState('naechster.Name', this.getHolidayInDays(duration, 'de'), true);
        await this.setState('next.name', name, true);
        await this.setState('naechster.Datum', nextHoliday, true);
        await this.setState('next.date', nextHoliday, true);
        await this.setState('naechster.Dauer', duration, true);
        await this.setState('next.duration', duration, true);

        this.log.info('all objects written');

        return true;
    }

    /**
     * Write the states of one day
     *
     * @param idDe - German channel
     * @param idEn - English channel
     * @param days - days from today, negative for the past
     */
    private async writeDay(idDe: string, idEn: string, days: number): Promise<void> {
        const name = this.getHolidayInDays(days);
        await this.setState(`${idDe}.Name`, this.getHolidayInDays(days, 'de'), true);
        await this.setState(`${idDe}.boolean`, !!name, true);
        await this.setState(`${idEn}.name`, name, true);
        await this.setState(`${idEn}.boolean`, !!name, true);
    }

    /** Without any selected holiday the values of the last run must not stay */
    private async clearStates(): Promise<void> {
        for (const id of ['gestern', 'heute', 'morgen', 'uebermorgen']) {
            await this.setState(`${id}.Name`, '', true);
            await this.setState(`${id}.boolean`, false, true);
        }
        for (const id of ['yesterday', 'today', 'tomorrow', 'aftertomorrow']) {
            await this.setState(`${id}.name`, '', true);
            await this.setState(`${id}.boolean`, false, true);
        }
        for (const id of ['naechster.Name', 'naechster.Datum', 'next.name', 'next.date']) {
            await this.setState(id, '', true);
        }
        await this.setState('naechster.Dauer', null, true);
        await this.setState('next.duration', null, true);
    }

    /**
     * Calendar date a number of days from today (noon, so a clock change cannot move the date)
     *
     * @param days - days from today, negative for the past
     */
    private getDateInDays(days: number): Date {
        return new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() + days, 12);
    }

    /**
     * Name of the holiday a number of days from today, always calculated with the year of that date
     *
     * @param days - days from today, negative for the past
     * @param lang - language, default is the system language
     */
    private getHolidayInDays(days: number, lang: ioBroker.Languages = this.lang): string {
        const date = this.getDateInDays(days);
        const year = date.getFullYear();
        const day = this.getDayOfYear(year, date.getMonth(), date.getDate());
        return this.getHoliday(day, this.getIsLeap(year), this.getEastern(year), this.getAdvent4(year), year, lang);
    }

    /**
     * Day of the year (1 = 1st of January), independent of time zone and clock change
     *
     * @param year - full year
     * @param month - month, 0 = January
     * @param day - day of the month
     */
    private getDayOfYear(year: number, month: number, day: number): number {
        return (Date.UTC(year, month, day) - Date.UTC(year, 0, 1)) / ONE_DAY_MS + 1;
    }

    /**
     * Name of a holiday with its comment, with "hideComments" without any text in brackets.
     * Texts exist in English, German and Russian only.
     *
     * @param h - key of the holiday
     * @param lang - language
     */
    private getName(h: string, lang: ioBroker.Languages): string {
        const holiday = holidays[h];
        const textLang: TextLanguage = (lang === 'de' || lang === 'ru') && holiday[lang] ? lang : 'en';
        const comment = holiday[`comment_${textLang}`];
        const name = holiday[textLang] + (comment ? ` ${comment}` : '');
        return this.config.hideComments ? name.replace(/ \(.*\)$/, '') : name;
    }

    /** Take over the selection from the settings. Returns false if no holiday is enabled. */
    private readSettings(): boolean {
        let isOneEnabled = false;

        for (const h in holidays) {
            const value = this.config[`enable_${h}`];
            if (value !== undefined) {
                holidays[h].enabled = value === true || value === 'true';
            }

            if (holidays[h].enabled) {
                isOneEnabled = true;
            }
        }

        return isOneEnabled;
    }

    /**
     * Name of the first enabled holiday on a day of the year, empty if there is none
     *
     * @param day - day of the year
     * @param isLeap - 1 in a leap year, otherwise 0
     * @param easter - Easter Sunday as day of the year
     * @param advent4 - 4th Sunday in Advent as day of the year
     * @param year - full year
     * @param lang - language of the name
     */
    private getHoliday(
        day: number,
        isLeap: number,
        easter: number,
        advent4: number,
        year: number,
        lang: ioBroker.Languages,
    ): string {
        for (const h in holidays) {
            const { enabled, offset, easterOffset, advent4Offset, april30Offset, michaelisOffset } = holidays[h];
            if (!enabled) {
                continue;
            }
            let match: number | undefined;
            if (offset !== undefined) {
                match = 1 + offset + (offset >= 59 ? isLeap : 0);
            } else if (easterOffset !== undefined) {
                match = easter + easterOffset;
            } else if (advent4Offset !== undefined) {
                match = advent4 + advent4Offset;
            } else if (april30Offset !== undefined) {
                match = this.getDayOfYear(year, 3, 30) - new Date(year, 3, 30).getDay() + april30Offset;
            } else if (michaelisOffset !== undefined) {
                match = this.getDayOfYear(year, 8, 29) - new Date(year, 8, 29).getDay() + michaelisOffset;
            }
            if (match === day) {
                return this.getName(h, lang);
            }
        }

        return '';
    }

    private getIsLeap(year: number): number {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 1 : 0;
    }

    private getEastern(year: number): number {
        // The modified Gauss-Formula to calculate catholic eastern, valid till 2048
        const A = 120 + ((19 * (year % 19) + 24) % 30);
        const B = (A + Math.floor((5 * year) / 4)) % 7;
        // Easter sunday: day of the year
        return A - B - 33 + this.getIsLeap(year);
    }

    private getAdvent4(year: number): number {
        // 4th advent (sunday before first christmas day)
        return this.getDayOfYear(year, 11, 25) - (new Date(year, 11, 25).getDay() || 7);
    }

    private onUnload(callback: () => void): void {
        try {
            this.log.debug('cleaned everything up...');
            callback();
        } catch {
            callback();
        }
    }
}

if (require.main !== module) {
    // Export the constructor in compact mode
    module.exports = (options: Partial<utils.AdapterOptions> | undefined) => new Feiertage(options);
} else {
    // otherwise start the instance directly
    (() => new Feiertage())();
}
