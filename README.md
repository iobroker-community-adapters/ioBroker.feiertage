![Logo](admin/feiertage.png)
# ioBroker.feiertage

![Number of Installations](http://iobroker.live/badges/feiertage-installed.svg) ![Number of Installations](http://iobroker.live/badges/feiertage-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.feiertage.svg)](https://www.npmjs.com/package/iobroker.feiertage)
[![Downloads](https://img.shields.io/npm/dm/iobroker.feiertage.svg)](https://www.npmjs.com/package/iobroker.feiertage)
[![NPM](https://nodei.co/npm/iobroker.feiertage.png?downloads=true)](https://nodei.co/npm/iobroker.feiertage/)

**Tests:** [![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.feiertage/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/iobroker-community-adapters/ioBroker.feiertage/actions/workflows/test-and-release.yml)

This adapter shows whether today, tomorrow or the day after tomorrow is a holiday in Germany, Austria, Switzerland or Italy, and when the next one is. You choose the holidays in the settings. They are calculated locally, without any online service.

## Documentation
:de: [Dokumentation](/docs/de/doc_feiertage_de.md)

:uk: [Documentation](/docs/en/doc_feiertage_en.md)

:ru: [Документация](/docs/en/doc_feiertage_en.md)

:portugal: [Documentação](/docs/en/doc_feiertage_en.md)

:netherlands: [Documentatie](/docs/en/doc_feiertage_en.md)

:fr: [Documentation](/docs/en/doc_feiertage_en.md)

:it: [Documentazione](/docs/en/doc_feiertage_en.md)

:es: [Documentación](/docs/en/doc_feiertage_en.md)

:poland: [Dokumentacja](/docs/en/doc_feiertage_en.md)

## Changelog

### **WORK IN PROGRESS**
- (copilot) Adapter requires node.js >= 22.22.2 now

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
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

### 1.2.1 (2025-01-04)
* (Diginix) 2.1. has been incorrectly considered to be an holiday. This has been fixed. [#289, #132]
* (mcm1957) Dependencies have been updated

### 1.2.0 (2024-04-05)
* (mcm1957) Adapter requires node.js 18 and js-controller >= 5 now
* (mcm1957) Dependencies have been updated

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
