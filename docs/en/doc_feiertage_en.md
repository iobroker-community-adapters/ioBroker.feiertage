![Logo](../../admin/feiertage.png)

# Holidays

The adapter shows whether today, tomorrow or the day after tomorrow is a holiday
and when the next one is. This makes it possible, for example, to control alarm
clocks, heating or shutters differently on holidays than on working days.

The days that count as holidays are selected in the settings. There are 55 days
from Germany, Austria, Switzerland and Italy to choose from. Everything is
calculated on your own computer. No account and no online service is needed.

## Setup in three steps

1. Click **Adapters** on the left side of the admin and search for "feiertage". On the
   tile **feiertage**, click the three dots and then the plus sign. This adds an
   instance and opens its settings. An instance is an adapter that has been set up,
   with its own settings.
2. In the settings, tick all days that should count as holidays. Remove the tick
   from the other days. Click on the heading of a closed group to open it. Some days
   are already ticked there, too.
3. Click **Save and close**. The adapter calculates the days at once and then again
   every night.

The results are shown in the admin on the left side under **Objects**, in the
folder `feiertage` and there in the folder `0`.

## Settings

![Settings of the adapter](img/settings.png)

To open the settings again later, click **Instances** on the left side of the admin
and then the wrench in the row `feiertage.0`.

The days are sorted into groups by topic. The first group is always open. The others are
closed at first. Click on the heading of a group to open or close it. The heading also
shows how many days of the group are ticked. These days also count when the group is
closed.

Below every day you can see when it is. Public holidays also show where they are
valid. "Partly" means: not everywhere, it depends on the municipality or canton. Days
without a tick are ignored.

### Check the preselection

Some days are already ticked when the settings are opened for the first time, most of
them in the closed groups. This selection rarely fits exactly:

- **Ascension of Christ** and **Christmas Day** are not ticked, although they are
  holidays in all of Germany, Austria and Switzerland. Of these two, only Christmas
  Day is a holiday in Italy.
- **Corpus Christi, Reformation Day** and most other holidays that are only valid in
  some regions are not ticked either. The same applies to the national days of
  Austria, Switzerland and Italy. The [tables](#which-holidays-apply-where-i-live)
  show which days are needed.
- **Women's Carnival Day, Rose Monday, Mardi Gras, Ash Wednesday, Saint Martin's
  Day, Sunday of the Dead, St Nicholas' Day** and **Christmas Eve** are ticked,
  although they are not public holidays. **New Year's Eve** is one only in the
  canton of Geneva.
- **Epiphany, All Saints' Day** and **Day of Repentance and Prayer** are ticked, but
  in Germany they are only valid in some states. **Feast of the Immaculate
  Conception** is not a public holiday in Germany.
- **Easter Sunday** and **Whitsunday** are ticked. In Germany only the law of
  Brandenburg names them as public holidays.

### Which holidays apply where I live?

There are two tables:

- [Germany](#germany)
- [Austria, Switzerland, Italy and South Tyrol](#austria-switzerland-italy-and-south-tyrol)

#### Germany

The nine days of the first group "Public holidays in all of Germany" are valid
everywhere in Germany. The days in this table are added. They are in the
second group, only Easter Sunday and Whitsunday are in the group "Church days". For
public holidays only, remove all other ticks, also in the closed groups.

| State                              | Tick additionally                                   | Only in parts of the state                         |
|------------------------------------|-----------------------------------------------------|----------------------------------------------------|
| Baden-Württemberg (BW)             | Epiphany, Corpus Christi, All Saints' Day           |                                                    |
| Bavaria (BY)                       | Epiphany, Corpus Christi, All Saints' Day           | Assumption of Mary, Peace Festival (only Augsburg) |
| Berlin (BE)                        | International Women's Day                           |                                                    |
| Brandenburg (BB)                   | Easter Sunday, Whitsunday, Reformation Day          |                                                    |
| Bremen (HB)                        | Reformation Day                                     |                                                    |
| Hamburg (HH)                       | Reformation Day                                     |                                                    |
| Hesse (HE)                         | Corpus Christi                                      |                                                    |
| Lower Saxony (NI)                  | Reformation Day                                     |                                                    |
| Mecklenburg-Western Pomerania (MV) | International Women's Day, Reformation Day          |                                                    |
| North Rhine-Westphalia (NW)        | Corpus Christi, All Saints' Day                     |                                                    |
| Rhineland-Palatinate (RP)          | Corpus Christi, All Saints' Day                     |                                                    |
| Saarland (SL)                      | Corpus Christi, Assumption of Mary, All Saints' Day |                                                    |
| Saxony (SN)                        | Reformation Day, Day of Repentance and Prayer       | Corpus Christi                                     |
| Saxony-Anhalt (ST)                 | Epiphany, Reformation Day                           |                                                    |
| Schleswig-Holstein (SH)            | Reformation Day                                     |                                                    |
| Thuringia (TH)                     | World Children's Day, Reformation Day               | Corpus Christi                                     |

Easter Sunday and Whitsunday are always on a Sunday. In Germany only the law of
Brandenburg names them as public holidays.

#### Austria, Switzerland, Italy and South Tyrol

This table contains all public holidays that can be ticked. In the settings they are
in the first three groups, only New Year's Eve is in the group "Advent and end of the
year". An empty field means: not a public holiday there.

| Day                                | Date                     | Austria | Switzerland           | Italy            |
|------------------------------------|--------------------------|---------|-----------------------|------------------|
| New Year's Day                     | 1 January                | yes     | yes                   | yes              |
| Epiphany                           | 6 January                | yes     | varies by canton      | yes              |
| Good Friday                        | Friday in March or April |         | varies by canton      |                  |
| Easter Monday                      | Monday in March or April | yes     | varies by canton      | yes              |
| Liberation Day Italy               | 25 April                 |         |                       | yes              |
| Labour Day                         | 1 May                    | yes     | varies by canton      | yes              |
| Ascension of Christ                | Thursday in May or June  | yes     | yes                   |                  |
| Whit Monday                        | Monday in May or June    | yes     | varies by canton      | only South Tyrol |
| National Day Italy                 | 2 June                   |         |                       | yes              |
| Corpus Christi                     | Thursday in May or June  | yes     | varies by canton      |                  |
| National Day Switzerland           | 1 August                 |         | yes                   |                  |
| Assumption of Mary                 | 15 August                | yes     | varies by canton      | yes              |
| Saint Francis Day Italy            | 4 October                |         |                       | yes, since 2026  |
| National Day Austria               | 26 October               | yes     |                       |                  |
| All Saints' Day                    | 1 November               | yes     | varies by canton      | yes              |
| Feast of the Immaculate Conception | 8 December               | yes     | varies by canton      | yes              |
| Christmas Day                      | 25 December              | yes     | yes                   | yes              |
| 2nd Christmas Day                  | 26 December              | yes     | varies by canton      | yes              |
| New Year's Eve                     | 31 December              |         | only canton of Geneva |                  |

Easter Sunday and Whitsunday are always on a Sunday and are therefore not in the
table.

For public holidays only, remove all other ticks, also in the closed groups. These days
are ticked at first, although they are not valid there:

- **Day of German Unity** and **Day of Repentance and Prayer** in all three countries
- **Good Friday** in Austria and Italy
- **Whit Monday** in Italy outside South Tyrol
- the days that are public holidays almost nowhere, see
  [Check the preselection](#check-the-preselection)

In Switzerland every canton has its own holidays. They are in the
[official list of all cantons](https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf)
(PDF, the names of the days are in German, French and Italian).

Example: In the canton of Zurich these are nine days, namely New Year's Day, Good
Friday, Easter Monday, Labour Day, Ascension of Christ, Whit Monday, National Day
Switzerland, Christmas Day and 2nd Christmas Day.

Some holidays are not available in the adapter, for example:

- Berlin: 17 June 2028, a holiday in this year only
- several cantons: Berchtold's Day (2 January) and Saint Joseph's Day (19 March)
- single cantons: 1 March (Neuchâtel), Fahrtsfest (Glarus), Jeûne genevois (Geneva)
  and Lundi du Jeûne fédéral (Vaud)

### Hide additions in brackets

This option is at the bottom of the page. Some names in the states have an addition
in brackets, mostly the abbreviations of German states. ST, for example, is
Saxony-Anhalt, all abbreviations are in the [table](#germany). With this option there
is only the name:

| Without a tick          | With a tick   |
|-------------------------|---------------|
| `Epiphany (BW, BY, ST)` | `Epiphany`    |
| `Penance Day (Saxony)`  | `Penance Day` |

Austria, Switzerland and Italy are never named in the additions. It makes sense to
hide them there.

Scripts that compare a name with its addition have to be changed afterwards.

### More than one selection

For a second selection, for example for a person who works in another region, add
another instance. Its states are in the folder `feiertage` and there in the folder
`1`. In scripts they start with `feiertage.1` instead of `feiertage.0`.

## States

A state contains exactly one value that scripts and visualizations can read. This is
what the states look like on a 25th of December if both Christmas days are ticked:

![States of the adapter](img/states.png)

Every value exists twice: once with a German and once with an English ID. Both are
always updated together.

| English                 | German                | Content                                                          |
|-------------------------|-----------------------|------------------------------------------------------------------|
| `yesterday.boolean`     | `gestern.boolean`     | `true` if yesterday was a holiday, otherwise `false`             |
| `yesterday.name`        | `gestern.Name`        | Name of the holiday, empty on other days                         |
| `today.boolean`         | `heute.boolean`       | `true` if today is a holiday, otherwise `false`                  |
| `today.name`            | `heute.Name`          | Name of the holiday, empty on other days                         |
| `tomorrow.boolean`      | `morgen.boolean`      | `true` if tomorrow is a holiday, otherwise `false`               |
| `tomorrow.name`         | `morgen.Name`         | Name of the holiday, empty on other days                         |
| `aftertomorrow.boolean` | `uebermorgen.boolean` | `true` if the day after tomorrow is a holiday, otherwise `false` |
| `aftertomorrow.name`    | `uebermorgen.Name`    | Name of the holiday, empty on other days                         |
| `next.name`             | `naechster.Name`      | Name of the next holiday                                         |
| `next.date`             | `naechster.Datum`     | Date of the next holiday                                         |
| `next.duration`         | `naechster.Dauer`     | Number of days until the next holiday                            |

- "Holiday" always means a ticked day here.
- The next holiday is always in the future, tomorrow at the earliest.
- The German states contain the German name. The English states contain the name in
  the system language if it is German, English or Russian, otherwise in English.
- The date has the format selected in the system settings of ioBroker, for example
  `26.12.2026`.
- Some names differ from the settings page. For example, Women's Carnival Day is
  `Old Maids' Day` in the states, and all bridge days are called
  `Bridge Day after holiday`. For scripts, `today.boolean` is therefore the better
  choice.

## Examples

### Shutters with a script

The script opens the shutters from Monday to Friday at 6:30, but not on holidays.
To use it, install the adapter JavaScript, create a new JavaScript script under
**Scripts** on the left side of the admin, save it and start it.
`0_userdata.0.shutter` is only a placeholder for the state of your own shutter.

```js
schedule('30 6 * * 1-5', () => {
    if (!getState('feiertage.0.today.boolean').val) {
        setState('0_userdata.0.shutter', 100); // 100 = fully open
    }
});
```

Some shutters expect a different value, for example `true`. To find the right one,
open the shutter and look at its state under **Objects**.

The same works in Blockly: use an "if" block in the schedule and check whether
`feiertage.0.today.boolean` is `false`.

### Detect bridge days

A bridge day is between a holiday and the weekend. The group "Bridge days" in the
settings contains only three of them. A script detects all others like this:

```js
const isHoliday = day => getState(`feiertage.0.${day}.boolean`).val;

schedule('30 6 * * 1-5', () => {
    const weekday = new Date().getDay(); // 1 = Monday, 5 = Friday
    const isBridgeDay =
        (weekday === 1 && isHoliday('tomorrow')) || (weekday === 5 && isHoliday('yesterday'));
    if (!isHoliday('today') && !isBridgeDay) {
        setState('0_userdata.0.shutter', 100); // 100 = fully open
    }
});
```

This script replaces the one from the first example. The shutters then stay closed at
6:30 on holidays and on bridge days.

All ticked days count here, for example also St Nicholas' Day.

### Shutters with the adapter Shuttercontrol

No script is needed with the adapter
[Shuttercontrol](https://github.com/simatec/ioBroker.shuttercontrol/blob/master/docs/en/shuttercontrol.md#extra-settings).
An instance of this adapter can be selected in its extra settings. On holidays the
shutters then move at the times set for the weekend.

## Frequently asked questions

### The instance is not running. Is it broken?

No, this is normal. The adapter starts once a day at midnight, writes the values
and stops again. It also starts after the settings were saved and after a restart
of ioBroker.

### The value is not correct right at midnight

The adapter needs a moment after 0:00. Scripts should therefore react to the change
of the state or run a few minutes later. The clock of the computer on which
ioBroker is running counts.

### A holiday is not reported

It is probably not ticked, see [Settings](#settings).

### All names are empty and nothing is reported

Not a single day is ticked. Names and date are empty then, the duration has no
value (`null`), and the other states are `false`. The log contains "No holiday is
enabled".

### Two ticked days are on the same date

Both names are in the state then, separated by a slash. On 3 October 2027, for
example, this is `Harvest festival / Day of German unity`. Scripts that compare a
name should therefore split the text at the slash first:

```js
const names = getState('feiertage.0.today.name').val.split(' / ');
const isUnityDay = names.includes('Day of German unity');
```

The whole name must match, including an addition in brackets such as
`Epiphany (BW, BY, ST)` if it is not hidden.

### A day is missing

You cannot add your own days. If a day is missing, please open an
[issue on GitHub](https://github.com/iobroker-community-adapters/ioBroker.feiertage/issues).
