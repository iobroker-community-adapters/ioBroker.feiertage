'use strict';

const utils = require('@iobroker/adapter-core');
const holidays = require('./admin/holidays').holidays; // Get common adapter utils
const adapterName = require('./package.json').name.split('.').pop();

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

class Feiertage extends utils.Adapter {
    constructor(options) {
        super({
            ...options,
            name: adapterName,
            useFormatDate: true,
        });

        this.lang = 'de';
        this.today = new Date();

        this.on('ready', this.onReady.bind(this));
        this.on('unload', this.onUnload.bind(this));
    }

    async onReady() {
        const data = await this.getForeignObjectAsync('system.config');
        if (data && data.common) {
            this.lang = data.common.language;
            this.log.debug(`Using language "${this.lang}" from system config`);
        }

        await this.checkHolidays();
        this.stop();
    }

    // check the holidays
    async checkHolidays() {
        // One reference date for the whole run, so all states fit together even if the run crosses midnight
        this.today = new Date();

        if (!this.readSettings()) {
            this.log.warn('No holiday is enabled');
            await this.clearStates();
            return false;
        }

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
     * @param {string} idDe - German channel
     * @param {string} idEn - English channel
     * @param {number} days - days from today
     */
    async writeDay(idDe, idEn, days) {
        const name = this.getHolidayInDays(days);
        await this.setState(`${idDe}.Name`, this.getHolidayInDays(days, 'de'), true);
        await this.setState(`${idDe}.boolean`, !!name, true);
        await this.setState(`${idEn}.name`, name, true);
        await this.setState(`${idEn}.boolean`, !!name, true);
    }

    // Without any selected holiday the values of the last run must not stay
    async clearStates() {
        for (const id of ['heute', 'morgen', 'uebermorgen']) {
            await this.setState(`${id}.Name`, '', true);
            await this.setState(`${id}.boolean`, false, true);
        }
        for (const id of ['today', 'tomorrow', 'aftertomorrow']) {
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
     * @param {number} days - days from today
     */
    getDateInDays(days) {
        return new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() + days, 12);
    }

    /**
     * Name of the holiday a number of days from today, always calculated with the year of that date
     *
     * @param {number} days - days from today
     * @param {string} [lang] - language, default is the system language
     */
    getHolidayInDays(days, lang) {
        const date = this.getDateInDays(days);
        const year = date.getFullYear();
        const day = this.getDayOfYear(year, date.getMonth(), date.getDate());
        return this.getHoliday(day, this.getIsLeap(year), this.getEastern(year), this.getAdvent4(year), year, lang);
    }

    /**
     * Day of the year (1 = 1st of January), independent of time zone and clock change
     *
     * @param {number} year - full year
     * @param {number} month - month, 0 = January
     * @param {number} day - day of the month
     */
    getDayOfYear(year, month, day) {
        return (Date.UTC(year, month, day) - Date.UTC(year, 0, 1)) / ONE_DAY_MS + 1;
    }

    /**
     * Name of a holiday with its comment. Texts exist in English, German and Russian only.
     *
     * @param {string} h - key of the holiday
     * @param {string} lang - language
     */
    getName(h, lang) {
        const name = holidays[h][lang];
        const comment = holidays[h][`comment_${name ? lang : 'en'}`];
        return (name || holidays[h].en) + (comment ? ` ${comment}` : '');
    }

    readSettings() {
        let isOneEnabled = false;

        for (const h in holidays) {
            holidays[h].enabled =
                this.config[`enable_${h}`] !== undefined
                    ? this.config[`enable_${h}`] === true || this.config[`enable_${h}`] === 'true'
                    : holidays[h].enabled;

            if (holidays[h].enabled) {
                isOneEnabled = true;
            }
        }

        return isOneEnabled;
    }

    // Get the name of holiday for the day of the year
    getHoliday(day, isLeap, easter, advent4, year, _lang) {
        for (const h in holidays) {
            const { enabled, offset, easterOffset, advent4Offset, april30Offset, michaelisOffset } = holidays[h];
            if (!enabled) {
                continue;
            }
            let match;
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
                return this.getName(h, _lang || this.lang);
            }
        }

        return '';
    }

    getIsLeap(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 1 : 0;
    }

    getEastern(year) {
        // The modified Gauss-Formula to calculate catholic eastern, valid till 2048
        const A = 120 + ((19 * (year % 19) + 24) % 30);
        const B = (A + Math.floor((5 * year) / 4)) % 7;
        // Easter sunday: day of the year
        return A - B - 33 + this.getIsLeap(year);
    }

    getAdvent4(year) {
        // 4th advent (sunday before first christmas day)
        return this.getDayOfYear(year, 11, 25) - (new Date(year, 11, 25).getDay() || 7);
    }

    onUnload(callback) {
        try {
            this.log.debug('cleaned everything up...');
            callback();
        } catch {
            callback();
        }
    }
}

// @ts-expect-error parent is a valid property on module
if (module.parent) {
    // Export the constructor in compact mode
    /**
     * @param {Partial<utils.AdapterOptions>} [options] - The adapter options
     */
    module.exports = options => new Feiertage(options);
} else {
    // otherwise start the instance directly
    new Feiertage();
}
