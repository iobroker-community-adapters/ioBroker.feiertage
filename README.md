![Logo](admin/feiertage.png)
# ioBroker.feiertage

![Number of Installations](http://iobroker.live/badges/feiertage-installed.svg) ![Number of Installations](http://iobroker.live/badges/feiertage-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.feiertage.svg)](https://www.npmjs.com/package/iobroker.feiertage)
[![Downloads](https://img.shields.io/npm/dm/iobroker.feiertage.svg)](https://www.npmjs.com/package/iobroker.feiertage)
[![NPM](https://nodei.co/npm/iobroker.feiertage.png?downloads=true)](https://nodei.co/npm/iobroker.feiertage/)

**Tests:** [![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.feiertage/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/iobroker-community-adapters/ioBroker.feiertage/actions/workflows/test-and-release.yml)

This adapter shows whether today, tomorrow or the day after tomorrow is a holiday in Germany, Austria, Switzerland or Italy, and when the next one is. This way, alarm clocks, heating or shutters can behave differently on holidays than on working days. All days are calculated locally, without any online service or account.

## Documentation

- :de: [Anleitung auf Deutsch](docs/de/doc_feiertage_de.md)
- :uk: [User guide in English](docs/en/doc_feiertage_en.md)

## Setup

1. Click **Adapters** in the admin and search for "feiertage". On the tile **feiertage**, click the three dots and then the plus sign. This adds an instance and opens its settings.
2. Tick all days that should count as holidays, and remove the tick from the other days. Click on the heading of a closed group to open it. Some days are already ticked there, too.
3. Save. The states are updated at once and then every night.

The wrench under **Instances** opens the settings again later.

Please check the preselection: Ascension of Christ, Christmas Day and many regional holidays, such as Corpus Christi, are not ticked at first, and some ticked days, such as Rose Monday, are not public holidays. The user guide shows [which holidays apply where you live](docs/en/doc_feiertage_en.md#which-holidays-apply-where-i-live), with tables for Germany, Austria, Switzerland and Italy.

![Settings](docs/en/img/settings.png)

## States

Every value exists with an English and with a German ID.

| State                   | German ID             | Type    | Description                                                            |
|-------------------------|-----------------------|---------|------------------------------------------------------------------------|
| `yesterday.boolean`     | `gestern.boolean`     | boolean | `true` if yesterday was a holiday, otherwise `false`                   |
| `yesterday.name`        | `gestern.Name`        | string  | Name of the holiday, empty on other days                               |
| `today.boolean`         | `heute.boolean`       | boolean | `true` if today is a holiday, otherwise `false`                        |
| `today.name`            | `heute.Name`          | string  | Name of the holiday, empty on other days                               |
| `tomorrow.boolean`      | `morgen.boolean`      | boolean | `true` if tomorrow is a holiday, otherwise `false`                     |
| `tomorrow.name`         | `morgen.Name`         | string  | Name of the holiday, empty on other days                               |
| `aftertomorrow.boolean` | `uebermorgen.boolean` | boolean | `true` if the day after tomorrow is a holiday, otherwise `false`       |
| `aftertomorrow.name`    | `uebermorgen.Name`    | string  | Name of the holiday, empty on other days                               |
| `next.name`             | `naechster.Name`      | string  | Name of the next holiday, not counting today                           |
| `next.date`             | `naechster.Datum`     | string  | Date of the next holiday in the format of the ioBroker system settings |
| `next.duration`         | `naechster.Dauer`     | number  | Number of days until the next holiday                                  |

The states with a German ID always contain the German holiday name. The others use the system language if it is German, English or Russian, otherwise English.

## Good to know

- The adapter starts once a day at midnight, after the settings were saved and after a restart of ioBroker. It writes the states and stops again, so it is normal that the instance is not running the rest of the day.
- Some names contain an addition in brackets, for example `Epiphany (BW, BY, ST)`. The option "Hide additions in brackets" removes it.
- If two ticked days are on the same date, both names are shown, for example `Harvest festival / Day of German unity`.
- If no day is ticked, the names and dates are empty and the number of days is `null`.
- For a second selection of days, add another instance.
- You cannot add your own days. If a day is missing, please open an [issue](https://github.com/iobroker-community-adapters/ioBroker.feiertage/issues).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (Schimi1983) New day for Italy: Saint Francis Day on the 4th of October, a public holiday since 2026. It is not ticked at first [#478]
- (Schimi1983) New day: Holy Saturday. It is not ticked at first
- (Schimi1983) New states for yesterday: `yesterday.boolean`, `yesterday.name`, `gestern.boolean` and `gestern.Name` [#325]
- (Schimi1983) If two ticked days are on the same date, both names are shown now, for example `Harvest festival / Day of German unity` [#57]

### 1.7.0 (2027-01-02)
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (Schimi1983) New settings page in all languages: the days are sorted into groups that can be opened and closed, and show when they are and where they are valid [#435, #276, #171]
- (Schimi1983) New option to hide the additions in brackets in the holiday names [#188]
- (Schimi1983) The user guides in German and English have been rewritten
- (Schimi1983) Dependencies have been updated

### 1.6.0 (2027-01-01)
- (copilot) Adapter requires node.js >= 22.22.2 now
- (Schimi1983) The adapter is written in TypeScript now. It can only be installed from npm, no longer directly from GitHub

### 1.5.0 (2026-12-28)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (Schimi1983) On the 30th of December the 1st of January is reported as the day after tomorrow again [#505]
- (Schimi1983) The next holiday is calculated correctly if it is in the following year [#505]
- (Schimi1983) Holiday names are shown in English if there is no text for the system language, instead of "undefined" [#505]
- (Schimi1983) States are cleared if no holiday is enabled [#413]
- (Schimi1983) All states have a valid role now. The unit of the days until the next holiday is "d" instead of "Tage" and "days" [#477]

### 1.4.0 (2026-05-04)
- (copilot) Adapter requires node.js >= 22 now
- (copilot) Adapter requires admin >= 7.7.22 now
- (mcm1957) Dependencies have been updated

### 1.3.0 (2026-02-16)
- (mcm1957) Adapter requires node.js >= 20 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (copilot) Adapter requires admin >= 7.6.17 now
- (mcm1957) Dependencies have been updated

[Older changelogs can be found there](CHANGELOG_OLD.md)

## License

Copyright (c) 2016-2027 iobroker-community-adapters <iobroker-community-adapters@gmx.de>

The MIT License (MIT)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---
*Logo is crafted by CHALLENGER*

*Thanks to paul53 for the inspiration and thanks to jens-maus for his support!*
