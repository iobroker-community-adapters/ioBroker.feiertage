import assert from 'node:assert/strict';
import Module from 'node:module';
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
const defaults = Object.keys(holidays).filter(key => holidays[key].enabled);

/**
 * Run the adapter on a date (local time) with only the given holidays enabled and return the states
 *
 * @param date - YYYY-MM-DD
 * @param enabled - keys of the enabled holidays
 * @param lang - system language
 * @param time - time of the start
 * @param msPerState - time that passes with each written state
 */
async function runOn(date: string, enabled: string[], lang = 'de', time = '00:00:05', msPerState = 0): Promise<States> {
    mock.timers.reset();
    mock.timers.enable({ apis: ['Date'], now: new Date(`${date}T${time}`) });
    const adapter = createAdapter();
    adapter.lang = lang;
    adapter.msPerState = msPerState;
    for (const key of Object.keys(holidays)) {
        adapter.config[`enable_${key}`] = enabled.includes(key);
    }
    await adapter.checkHolidays();
    return adapter.states;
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
                ostersonntag: '03-31',
                muttertag: '05-12',
                erntedankfest: '10-06',
                advent1: '12-01',
                advent4: '12-22',
            },
            2025: {
                rosenmontag: '03-03',
                ostersonntag: '04-20',
                muttertag: '05-11',
                erntedankfest: '10-05',
                advent1: '11-30',
                advent4: '12-21',
            },
            2026: {
                rosenmontag: '02-16',
                ostersonntag: '04-05',
                muttertag: '05-10',
                erntedankfest: '10-04',
                advent1: '11-29',
                advent4: '12-20',
            },
            // Dec 25 is a Sunday
            2033: {
                rosenmontag: '02-28',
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

        it('never contains "undefined"', async () => {
            for (const lang of ['de', 'en', 'ru', 'fr']) {
                for (const key of Object.keys(holidays)) {
                    const states = await runOn('2026-06-15', [key], lang);
                    const name = String(states['next.name']);
                    assert.ok(name && !name.includes('undefined'), `${key} in ${lang}`);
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
});
