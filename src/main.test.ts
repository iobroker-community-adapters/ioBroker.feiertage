import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import Module from 'node:module';
import { join } from 'node:path';
import { mock } from 'node:test';
import { holidays } from './lib/holidays';

type States = Record<string, ioBroker.StateValue>;

/** What the tests use of the adapter */
interface TestAdapter {
    config: Record<string, boolean>;
    states: States;
    msPerState: number;
    lang: string;
    checkHolidays(): Promise<boolean>;
}

// Minimal adapter that only keeps the written states, so no js-controller is needed
class AdapterMock {
    config = {};
    states: States = {};
    msPerState = 0;
    log = { debug() {}, info() {}, warn() {}, error() {} };
    on(): void {}
    setState(id: string, val: ioBroker.StateValue, ack: boolean): Promise<void> {
        assert.equal(ack, true, `${id} must be written with ack`);
        this.states[id] = val;
        mock.timers.tick(this.msPerState);
        return Promise.resolve();
    }
    formatDate(date: Date): string {
        const pad = (n: number): string => String(n).padStart(2, '0');
        return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
    }
}

function loadAdapter(): () => TestAdapter {
    const loader = Module as unknown as { _load(request: string, ...args: unknown[]): unknown };
    const load = loader._load;
    loader._load = function (request, ...args) {
        return request === '@iobroker/adapter-core' ? { Adapter: AdapterMock } : load.call(this, request, ...args);
    };
    try {
        // An import would load the adapter before the mock is in place
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('./main');
    } finally {
        loader._load = load;
    }
}

const createAdapter = loadAdapter();

// Names in the states: German | Russian | English. Scripts and other adapters compare them, so they must not change.
const names = `
neujahr | Neujahr | Новый Год | New Year's Day
dreikoenige | Heilige Drei Könige (BW, BY, ST) | День трёх Королей (BW, BY, ST) | Epiphany (BW, BY, ST)
weiberfastnacht | Weiberfastnacht | ба́бий четве́рг | Old Maids' Day
wfbrueckentag | Brückentag nach Weiberfastnacht | Bridge Day after holiday | Bridge Day after holiday
rosenmontag | Rosenmontag | Розовый понедельник | Rose Monday
faschingsdienstag | Faschingsdienstag | ??? | Mardi Gras
aschermittwoch | Aschermittwoch | Пе́пельная среда́ | Ash Wednesday
valentinstag | Valentinstag | Валенти́нов день | Valentine's Day
weltfrauentag | Weltfrauentag | междунаро́дный же́нский день | International Women's Day
palmsonntag | Palmsonntag | Ве́рбное Воскресе́нье | Palm Sunday
gruendonnerstag | Gründonnerstag | Вели́кий четве́рг | Holy Thursday
karfreitag | Karfreitag | Великая пятница | Good Friday
karsamstag | Karsamstag | Великая суббота | Holy Saturday
ostersonntag | Ostersonntag | Католическая пасха - Воскресение | Easter Sunday
ostermontag | Ostermontag | Католическая пасха - Понедельник | Easter Monday
itatderbefreiung | Tag der Befreiung in Italien | день освобождения (Италия) | Liberation Day Italy
walpurgisnacht | Walpurgisnacht | ??? | Walpurgis Night
maifeiertag | Tag der Arbeit | День Труда | Labour Day
tderbefreiung | Tag der Befreiung (neue Bundesländer) | день освобождения (новые федеральные страны) | Liberation Day (new federal countries)
chimmelfahrt | Christi Himmelfahrt (Vatertag) | Католическое Вознесение  | Ascension of Christ
chbrueckentag | Brückentag nach Chr. Himmelfahrt | Bridge Day after holiday | Bridge Day after holiday
muttertag | Muttertag | День ма́тери | Mother's Day
kindertag | Kindertag | ??? | Kid's Day
itanationalday | Tag der Republik in Italien | Национальный день Италии | National Day Italy
pfingstsonntag | Pfingstsonntag | Католическая Троица - Воскресение | Whitsunday
pfingstmontag | Pfingstmontag | Католическая Троица - Понедельник | Whit Monday
siebenschlaefer | Siebenschläfertag | сеногно́й | St Swtithin's Day
fronleichnam | Fronleichnam (BW, BY, HE, NW, RP, SL(SN, TH nicht überall)) | Праздник Тела и Крови Христовых (BW, BY, HE, NW, RP, SL(SN, TH не везде)) | Corpus Christi (BW, BY, HE, NW, RP, SL(SN, TH not everywhere))
flbrueckentag | Brückentag nach Fronleichnam | Bridge Day after holiday | Bridge Day after holiday
suinationaltag | Nationalfeiertag in der Schweiz | национальный праздник в швейцарии | National Day Switzerland
friedensfest | Friedensfest | ??? | Peace Festival
mhimmelfahrt | Mariä Himmelfahrt (BY (nicht überall), SL) | Вознесение Девы Марии | Assumption of Mary (BY (not everywhere), SL)
wkinder | Weltkindertag (Thüringen) | Всемирный день защиты детей (Тюрингия) | World Children's Day (Thuringia)
michaelistag | Michaelistag | ??? | Michaelmas
erntedankfest | Erntedankfest | пра́здник урожа́я | Harvest festival
einheitstag | Tag der deutschen Einheit | День объединения Германии | Day of German unity
itafranziskus | Tag des Franz von Assisi in Italien | День святого Франциска Ассизского (Италия) | Saint Francis Day Italy
autnationaltag | Nationalfeiertag in Österreich | Австрийский национальный день | National Day Austria
reformationstag | Reformationstag (BB, HB, HH, MV, NI, SN, SH, ST, TH) | День Реформации (Хэллоуин) (BB, HB, HH, MV, NI, SN, SH, ST, TH) | Reformation Day (BB, HB, HH, MV, NI, SN, SH, ST, TH)
allerheiligen | Allerheiligen (BW, BY, NW, RP, SL) | День всех святых (Хэллоуин) (BW, BY, NW, RP, SL) | All Saints' Day (BW, BY, NW, RP, SL)
allerseelen | Allerseelen | День Всех Душ | All Souls' Day
martinstag | Martinstag | ??? | Saint Martin's Day
volkstrauertag | Volkstrauertag | ??? | Remembrance Day
bussbettag | Buß- und Bettag (Sachsen) | день покая́ния и моли́твы (SN) | Penance Day (Saxony)
totensonntag | Totensonntag | ??? | Sunday of the Dead
nikolaustag | Nikolaustag | День Свято́го Никола́я | St Nicholas' Day
mempfaengnis | Mariä Empfängnis | Праздник Непорочного Зачатия | Feast of the Immaculate Conception
advent1 | 1. Advent | 1. адве́нт | 1st Advent
advent2 | 2. Advent | 2. адве́нт | 2nd Advent
advent3 | 3. Advent | 3. адве́нт | 3rd Advent
advent4 | 4. Advent | 4. адве́нт | 4th Advent
heiligabend | Heiligabend | Католическое Рождество | Christmas Eve
weihnachtstag1 | 1. Weihnachtstag | Католическое Рождество - Первый день | Christmas Day
weihnachtstag2 | 2. Weihnachtstag | Католическое Рождество - Второй день | 2nd Christmas Day
silvester | Silvester | Новый год | New Year's Eve
`;
const defaults = Object.keys(holidays).filter(key => holidays[key].enabled);

/**
 * Run the adapter on a date (local time) with only the given holidays enabled and return the states
 *
 * @param date - YYYY-MM-DD
 * @param enabled - keys of the enabled holidays
 * @param lang - system language
 * @param time - time of the start
 * @param msPerState - time that passes with each written state
 * @param hideComments - setting "Hide additions in brackets"
 */
async function runOn(
    date: string,
    enabled: string[],
    lang = 'de',
    time = '00:00:05',
    msPerState = 0,
    hideComments = false,
): Promise<States> {
    mock.timers.reset();
    mock.timers.enable({ apis: ['Date'], now: new Date(`${date}T${time}`) });
    const adapter = createAdapter();
    adapter.lang = lang;
    adapter.msPerState = msPerState;
    for (const key of Object.keys(holidays)) {
        adapter.config[`enable_${key}`] = enabled.includes(key);
    }
    adapter.config.hideComments = hideComments;
    await adapter.checkHolidays();
    return adapter.states;
}

/** Element of the settings page */
interface PageItem {
    type: string;
    title?: string;
    label?: string;
    text?: string;
    help?: string;
    href?: string;
    collapsable?: boolean;
    items?: Record<string, PageItem>;
}

function readJson(file: string): any {
    return JSON.parse(readFileSync(join(__dirname, '..', file), 'utf8'));
}

describe('feiertage', () => {
    const timeZone = process.env.TZ;

    afterEach(() => {
        mock.timers.reset();
        if (timeZone === undefined) {
            delete process.env.TZ;
        } else {
            process.env.TZ = timeZone;
        }
    });

    describe('year change', () => {
        for (const year of [2024, 2025, 2026, 2027]) {
            it(`finds New Year's Day from Dec 30, ${year} to Jan 2, ${year + 1}`, async () => {
                let states = await runOn(`${year}-12-30`, ['neujahr']);
                assert.equal(states['morgen.boolean'], false);
                assert.equal(states['uebermorgen.boolean'], true);
                assert.equal(states['uebermorgen.Name'], 'Neujahr');
                assert.equal(states['aftertomorrow.boolean'], true);
                assert.equal(states['naechster.Dauer'], 2);
                assert.equal(states['naechster.Datum'], `01.01.${year + 1}`);

                states = await runOn(`${year}-12-31`, ['neujahr']);
                assert.equal(states['morgen.Name'], 'Neujahr');
                assert.equal(states['uebermorgen.boolean'], false);

                states = await runOn(`${year + 1}-01-01`, ['neujahr']);
                assert.equal(states['heute.Name'], 'Neujahr');
                assert.equal(states['today.boolean'], true);
                assert.equal(states['naechster.Datum'], `01.01.${year + 2}`);

                states = await runOn(`${year + 1}-01-02`, ['neujahr']);
                assert.equal(states['heute.boolean'], false);
            });
        }

        it('finds holidays of the last year as yesterday', async () => {
            // Dec 31 is a different day of the year in the leap year 2028
            for (const year of [2027, 2028, 2029]) {
                let states = await runOn(`${year}-01-01`, ['silvester', 'neujahr']);
                assert.equal(states['gestern.boolean'], true);
                assert.equal(states['gestern.Name'], 'Silvester');
                assert.equal(states['yesterday.boolean'], true);
                assert.equal(states['yesterday.name'], 'Silvester');

                states = await runOn(`${year}-01-02`, ['silvester', 'neujahr']);
                assert.equal(states['gestern.Name'], 'Neujahr');

                states = await runOn(`${year}-01-03`, ['silvester', 'neujahr']);
                assert.equal(states['gestern.boolean'], false);
                assert.equal(states['yesterday.name'], '');
            }
        });

        it('uses Easter of the next year for the next holiday', async () => {
            const states = await runOn('2026-04-04', ['karfreitag']);
            assert.equal(states['naechster.Name'], 'Karfreitag');
            assert.equal(states['naechster.Datum'], '26.03.2027');
            assert.equal(states['naechster.Dauer'], 356);
        });

        it('uses the leap year of the next year for the next holiday', async () => {
            const states = await runOn('2027-05-02', ['maifeiertag']);
            assert.equal(states['next.date'], '01.05.2028');
            assert.equal(states['next.duration'], 365);
        });
    });

    it('uses one date for all states if the run crosses midnight', async () => {
        const states = await runOn('2026-12-31', ['neujahr', 'silvester'], 'de', '23:59:59.980', 5);
        assert.equal(states['heute.Name'], 'Silvester');
        assert.equal(states['morgen.Name'], 'Neujahr');
        assert.equal(states['naechster.Datum'], '01.01.2027');
        assert.equal(states['naechster.Dauer'], 1);
    });

    describe('movable holidays', () => {
        const dates = {
            2024: {
                rosenmontag: '02-12',
                karsamstag: '03-30',
                ostersonntag: '03-31',
                muttertag: '05-12',
                erntedankfest: '10-06',
                advent1: '12-01',
                advent4: '12-22',
            },
            2025: {
                rosenmontag: '03-03',
                karsamstag: '04-19',
                ostersonntag: '04-20',
                muttertag: '05-11',
                erntedankfest: '10-05',
                advent1: '11-30',
                advent4: '12-21',
            },
            2026: {
                rosenmontag: '02-16',
                karsamstag: '04-04',
                ostersonntag: '04-05',
                muttertag: '05-10',
                erntedankfest: '10-04',
                advent1: '11-29',
                advent4: '12-20',
            },
            // Dec 25 is a Sunday
            2033: {
                rosenmontag: '02-28',
                karsamstag: '04-16',
                ostersonntag: '04-17',
                muttertag: '05-08',
                erntedankfest: '10-02',
                advent1: '11-27',
                advent4: '12-18',
            },
        };
        for (const [year, days] of Object.entries(dates)) {
            it(`are on the right day in ${year}`, async () => {
                for (const [key, day] of Object.entries(days)) {
                    const states = await runOn(`${year}-${day}`, [key]);
                    assert.equal(states['heute.boolean'], true, `${key} on ${year}-${day}`);
                }
            });
        }
    });

    it('finds Saint Francis Day on Oct 4, also in a leap year', async () => {
        for (const year of [2026, 2027, 2028]) {
            const states = await runOn(`${year}-10-03`, ['itafranziskus']);
            assert.equal(states['heute.boolean'], false);
            assert.equal(states['naechster.Datum'], `04.10.${year}`);
        }
    });

    describe('time zones', () => {
        for (const zone of ['Europe/Berlin', 'UTC', 'Australia/Sydney', 'America/New_York']) {
            it(`calculates the same days in ${zone}`, async () => {
                process.env.TZ = zone;
                for (const date of ['2026-05-01', '2026-10-03', '2026-12-25']) {
                    const states = await runOn(date, ['maifeiertag', 'einheitstag', 'weihnachtstag1']);
                    assert.equal(states['heute.boolean'], true, date);
                }
            });
        }
    });

    describe('compatibility', () => {
        it('writes exactly the states of io-package.json with the right type', async () => {
            const objects: ioBroker.StateObject[] = readJson('io-package.json').instanceObjects;
            const expected = objects
                .filter(({ type }) => type === 'state')
                .map(({ _id, common }) => `${_id}: ${common.type}`);
            const states = await runOn('2026-12-31', defaults);
            assert.deepEqual(
                Object.entries(states)
                    .map(([id, val]) => `${id}: ${typeof val}`)
                    .sort(),
                expected.sort(),
            );
        });

        it('has the known name of each holiday', async () => {
            const written: string[] = [];
            for (const key of Object.keys(holidays)) {
                const de = await runOn('2026-06-15', [key], 'de');
                const en = await runOn('2026-06-15', [key], 'en');
                const ru = await runOn('2026-06-15', [key], 'ru');
                assert.equal(en['naechster.Name'], de['next.name']);
                written.push([key, de['next.name'], ru['next.name'], en['next.name']].join(' | '));
            }
            assert.deepEqual(written, names.trim().split('\n'));
        });
    });

    describe('names', () => {
        it('falls back to English if there is no text for the language', async () => {
            for (const lang of ['fr', 'it', 'es', 'pl', 'nl', 'pt', 'uk', 'zh-cn']) {
                const states = await runOn('2026-12-31', ['neujahr'], lang);
                assert.equal(states['tomorrow.name'], holidays.neujahr.en);
                assert.equal(states['morgen.Name'], 'Neujahr');
            }
        });

        it('adds the comment in the language of the name', async () => {
            const { de, comment_de, en, comment_en } = holidays.dreikoenige;
            const states = await runOn('2026-01-06', ['dreikoenige'], 'fr');
            assert.equal(states['heute.Name'], `${de} ${comment_de}`);
            assert.equal(states['today.name'], `${en} ${comment_en}`);
        });

        it('have both names if two holidays are on the same day', async () => {
            const keys = ['einheitstag', 'erntedankfest'];
            let states = await runOn('2027-10-03', keys, 'en');
            assert.equal(states['heute.Name'], 'Erntedankfest / Tag der deutschen Einheit');
            assert.equal(states['today.name'], 'Harvest festival / Day of German unity');
            assert.equal(states['today.boolean'], true);

            states = await runOn('2027-10-01', keys);
            assert.equal(states['uebermorgen.Name'], 'Erntedankfest / Tag der deutschen Einheit');
            assert.equal(states['naechster.Name'], 'Erntedankfest / Tag der deutschen Einheit');
            assert.equal(states['naechster.Datum'], '03.10.2027');
            assert.equal(states['naechster.Dauer'], 2);

            // each name loses its own addition with "hideComments"
            for (const [hideComments, name] of [
                [false, 'Tag der Befreiung (neue Bundesländer) / Muttertag'],
                [true, 'Tag der Befreiung / Muttertag'],
            ] as const) {
                states = await runOn('2033-05-08', ['tderbefreiung', 'muttertag'], 'de', undefined, 0, hideComments);
                assert.equal(states['heute.Name'], name);
            }
        });

        it('never contains "undefined"', async () => {
            for (const lang of ['de', 'en', 'ru', 'fr']) {
                for (const key of Object.keys(holidays)) {
                    const states = await runOn('2026-06-15', [key], lang);
                    const name = String(states['next.name']);
                    assert.ok(name && !name.includes('undefined'), `${key} in ${lang}`);
                }
            }
        });

        it('have no text in brackets with "hideComments"', async () => {
            const run = (date: string, key: string, lang: string): Promise<States> =>
                runOn(date, [key], lang, undefined, undefined, true);

            let states = await run('2026-01-05', 'dreikoenige', 'en');
            assert.equal(states['morgen.Name'], 'Heilige Drei Könige');
            assert.equal(states['tomorrow.name'], 'Epiphany');
            assert.equal(states['naechster.Name'], 'Heilige Drei Könige');
            assert.equal(states['next.name'], 'Epiphany');

            // the addition contains brackets itself
            states = await run('2026-06-04', 'fronleichnam', 'de');
            assert.equal(states['heute.Name'], 'Fronleichnam');

            for (const lang of ['de', 'en', 'ru', 'fr']) {
                for (const key of Object.keys(holidays)) {
                    const name = String((await run('2026-06-15', key, lang))['next.name']);
                    const fullName = String((await runOn('2026-06-15', [key], lang))['next.name']);
                    assert.ok(name && !/[()]/.test(name) && fullName.startsWith(name), `${key} in ${lang}: ${name}`);
                }
            }
        });
    });

    describe('settings', () => {
        it('clears all states if no holiday is enabled', async () => {
            const written = Object.keys(await runOn('2026-12-31', defaults)).sort();
            const states = await runOn('2026-12-31', []);
            assert.deepEqual(Object.keys(states).sort(), written);
            for (const [id, val] of Object.entries(states)) {
                assert.ok(!val, `${id} is ${val}`);
            }
        });
    });

    describe('settings page', () => {
        const page: Record<string, PageItem> = readJson('admin/jsonConfig.json').items;
        // the checkboxes of a group that can be closed are inside of its panel
        const entries = Object.entries(page).flatMap(([id, item]) => [
            [id, item] as const,
            ...Object.entries(item.items ?? {}),
        ]);
        const items = Object.fromEntries(entries);
        const native: Record<string, boolean> = readJson('io-package.json').native;
        const holidayIds = entries.map(([id]) => id).filter(id => id.startsWith('enable_'));
        const languages = ['en', 'de', 'ru', 'pt', 'nl', 'fr', 'it', 'es', 'pl', 'uk', 'zh-cn'];

        /**
         * Date of a holiday and the days until then. On Dec 31 the next one is always in the following year.
         *
         * @param id - id of the checkbox
         * @param year - full year
         */
        async function getDate(id: string, year = 2027): Promise<{ date: Date; day: number }> {
            const states = await runOn(`${year - 1}-12-31`, [id.replace('enable_', '')]);
            const [day, month] = String(states['next.date']).split('.').map(Number);
            return { date: new Date(year, month - 1, day), day: Number(states['next.duration']) };
        }

        it('has exactly one checkbox for each holiday', () => {
            const expected = Object.keys(holidays).map(key => `enable_${key}`);
            assert.deepEqual([...holidayIds].sort(), expected.sort());
            for (const id of [...holidayIds, 'hideComments']) {
                assert.equal(items[id].type, 'checkbox', id);
            }
        });

        it('has the defaults of the holiday list', () => {
            const expected = Object.keys(holidays).map(key => [`enable_${key}`, defaults.includes(key)]);
            assert.deepEqual(native, { ...Object.fromEntries(expected), hideComments: false });
        });

        it('has all texts in all languages', () => {
            const files = readdirSync(join(__dirname, '../admin/i18n')).sort();
            assert.deepEqual(files, languages.map(lang => `${lang}.json`).sort());

            const used = new Set(Object.values(items).flatMap(item => [item.title, item.label, item.text, item.help]));
            used.delete(undefined);
            for (const file of files) {
                const texts: Record<string, string> = readJson(`admin/i18n/${file}`);
                assert.deepEqual(Object.keys(texts).sort(), [...used].sort(), file);
                assert.ok(!Object.values(texts).includes(''), file);
            }
        });

        it('counts the ticked days of each closed group in its heading', () => {
            const groups = Object.values(page).filter(item => item.items);
            // admin shows the heading of a panel only if it can be closed
            assert.ok(groups.length > 0 && groups.every(group => group.collapsable));
            for (const lang of languages) {
                const texts: Record<string, string> = readJson(`admin/i18n/${lang}.json`);
                for (const { label, items } of groups) {
                    const ids = Object.keys(items!);
                    const count = `\${[${ids.map(id => `data.${id}`).join(', ')}].filter(Boolean).length}`;
                    const [, end] = texts[label!].split(count);
                    assert.equal(end?.match(/\d+/)?.[0], String(ids.length), `${lang}: ${texts[label!]}`);
                }
            }
        });

        it('links to a heading of the German and of the English guide', () => {
            const links = [...items._guide.href!.matchAll(/'([^'#]+)#([^']+)'/g)];
            assert.deepEqual(
                links.map(([, file]) => file),
                ['de/doc_feiertage_de.md', 'en/doc_feiertage_en.md'],
            );
            for (const [, file, anchor] of links) {
                const headings = readFileSync(join(__dirname, '../docs', file), 'utf8').match(/^#+ .+$/gm) ?? [];
                // GitHub makes the anchor of a heading in this way
                const anchors = headings.map(heading =>
                    heading
                        .replace(/^#+ /, '')
                        .toLowerCase()
                        .replace(/[^\p{L}\p{N} -]/gu, '')
                        .replace(/ /g, '-'),
                );
                assert.ok(anchors.includes(anchor), `${file}#${anchor}`);
            }
        });

        it('shows the days of each group in calendar order', async () => {
            let lastDay = 0;
            for (const [id, { type }] of entries) {
                if (type === 'header' || type === 'panel') {
                    lastDay = 0;
                }
                if (holidayIds.includes(id)) {
                    const { day } = await getDate(id);
                    assert.ok(day >= lastDay, `${id} is not in calendar order`);
                    lastDay = day;
                }
            }
        });

        for (const lang of languages) {
            it(`shows the right date or weekday and month under each day in ${lang}`, async () => {
                // "en" alone would be the American "January 1"
                const locale = lang === 'en' ? 'en-GB' : lang;
                // "1er janvier" and "1° gennaio" are the same as "1 ...", and so are all kinds of apostrophes
                const plain = (text: string): string =>
                    text
                        .toLowerCase()
                        .replace(/^1(er|°|º) /, '1 ')
                        .replace(/[ʼ’]/g, "'");
                const texts: Record<string, string> = readJson(`admin/i18n/${lang}.json`);

                for (const id of holidayIds) {
                    const { offset } = holidays[id.replace('enable_', '')];
                    const { date } = await getDate(id);
                    const shown = plain(texts[items[id].help!].split(' · ')[0]);
                    if (offset !== undefined) {
                        const expected = plain(date.toLocaleDateString(locale, { day: 'numeric', month: 'long' }));
                        assert.equal(shown, expected, id);
                    } else {
                        const weekday = plain(date.toLocaleDateString(locale, { weekday: 'long' }));
                        assert.ok(shown.includes(weekday) && !/\d/.test(shown), `${id}: ${shown} is not on ${weekday}`);
                        // years with an early and a late Easter and with an early and a late Advent
                        for (const year of [2035, 2038, 2033, 2028]) {
                            const month = plain(
                                (await getDate(id, year)).date.toLocaleDateString(locale, { month: 'long' }),
                            );
                            // the ending of the month changes in a sentence in these languages
                            const stem = ['ru', 'uk', 'pl'].includes(lang) ? month.slice(0, 3).replace('й', '') : month;
                            assert.ok(shown.includes(stem), `${id}: ${shown} is not in ${month}`);
                        }
                    }
                }
            });
        }
    });
});
