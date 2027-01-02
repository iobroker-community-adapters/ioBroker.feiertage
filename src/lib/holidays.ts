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

/** All holidays by their key. If two enabled holidays fall on the same day, their names are shown in this order. */
export const holidays: Record<string, Holiday> = {
    neujahr: {
        enabled: true,
        en: "New Year's Day",
        de: 'Neujahr',
        ru: 'Новый Год',
        offset: 0,
    },
    dreikoenige: {
        enabled: true,
        en: 'Epiphany',
        de: 'Heilige Drei Könige',
        ru: 'День трёх Королей',
        offset: 5,
        comment_en: '(BW, BY, ST)',
        comment_de: '(BW, BY, ST)',
        comment_ru: '(BW, BY, ST)',
    },
    weiberfastnacht: {
        enabled: true,
        en: "Old Maids' Day",
        de: 'Weiberfastnacht',
        ru: 'ба́бий четве́рг',
        easterOffset: -52,
    },
    wfbrueckentag: {
        enabled: false,
        en: 'Bridge Day after holiday',
        de: 'Brückentag nach Weiberfastnacht',
        easterOffset: -51,
    },
    rosenmontag: {
        enabled: true,
        en: 'Rose Monday',
        de: 'Rosenmontag',
        ru: 'Розовый понедельник',
        easterOffset: -48,
    },
    faschingsdienstag: {
        enabled: true,
        en: 'Mardi Gras',
        de: 'Faschingsdienstag',
        ru: '???',
        easterOffset: -47,
    },
    aschermittwoch: {
        enabled: true,
        en: 'Ash Wednesday',
        de: 'Aschermittwoch',
        ru: 'Пе́пельная среда́',
        easterOffset: -46,
    },
    valentinstag: {
        enabled: false,
        en: "Valentine's Day",
        de: 'Valentinstag',
        ru: 'Валенти́нов день',
        offset: 44,
    },
    weltfrauentag: {
        enabled: false,
        en: "International Women's Day",
        de: 'Weltfrauentag',
        ru: 'междунаро́дный же́нский день',
        offset: 66,
    },
    palmsonntag: {
        enabled: false,
        en: 'Palm Sunday',
        de: 'Palmsonntag',
        ru: 'Ве́рбное Воскресе́нье',
        easterOffset: -7,
    },
    gruendonnerstag: {
        enabled: false,
        en: 'Holy Thursday',
        de: 'Gründonnerstag',
        ru: 'Вели́кий четве́рг',
        easterOffset: -3,
    },
    karfreitag: {
        enabled: true,
        en: 'Good Friday',
        de: 'Karfreitag',
        ru: 'Великая пятница',
        easterOffset: -2,
    },
    karsamstag: {
        enabled: false,
        en: 'Holy Saturday',
        de: 'Karsamstag',
        ru: 'Великая суббота',
        easterOffset: -1,
    },
    ostersonntag: {
        enabled: true,
        en: 'Easter Sunday',
        de: 'Ostersonntag',
        ru: 'Католическая пасха - Воскресение',
        easterOffset: 0,
    },
    ostermontag: {
        enabled: true,
        en: 'Easter Monday',
        de: 'Ostermontag',
        ru: 'Католическая пасха - Понедельник',
        easterOffset: 1,
    },
    itatderbefreiung: {
        enabled: false,
        en: 'Liberation Day Italy',
        de: 'Tag der Befreiung in Italien',
        ru: 'день освобождения (Италия)',
        offset: 114,
    },
    walpurgisnacht: {
        enabled: false,
        en: 'Walpurgis Night',
        de: 'Walpurgisnacht',
        ru: '???',
        offset: 119,
    },
    maifeiertag: {
        enabled: true,
        en: 'Labour Day',
        de: 'Tag der Arbeit',
        ru: 'День Труда',
        offset: 120,
    },
    tderbefreiung: {
        enabled: false,
        en: 'Liberation Day (new federal countries)',
        de: 'Tag der Befreiung (neue Bundesländer)',
        ru: 'день освобождения (новые федеральные страны)',
        offset: 127,
    },
    chimmelfahrt: {
        enabled: false,
        en: 'Ascension of Christ',
        de: 'Christi Himmelfahrt (Vatertag)',
        ru: 'Католическое Вознесение ',
        easterOffset: 39,
    },
    chbrueckentag: {
        enabled: false,
        en: 'Bridge Day after holiday',
        de: 'Brückentag nach Chr. Himmelfahrt',
        easterOffset: 40,
    },
    muttertag: {
        enabled: false,
        en: "Mother's Day",
        de: 'Muttertag',
        ru: 'День ма́тери',
        april30Offset: 14,
    },
    kindertag: {
        enabled: false,
        en: "Kid's Day",
        de: 'Kindertag',
        ru: '???',
        offset: 151,
    },
    itanationalday: {
        enabled: false,
        en: 'National Day Italy',
        de: 'Tag der Republik in Italien',
        ru: 'Национальный день Италии',
        offset: 152,
    },
    pfingstsonntag: {
        enabled: true,
        en: 'Whitsunday',
        de: 'Pfingstsonntag',
        ru: 'Католическая Троица - Воскресение',
        easterOffset: 49,
    },
    pfingstmontag: {
        enabled: true,
        en: 'Whit Monday',
        de: 'Pfingstmontag',
        ru: 'Католическая Троица - Понедельник',
        easterOffset: 50,
    },
    siebenschlaefer: {
        enabled: false,
        en: "St Swtithin's Day",
        de: 'Siebenschläfertag',
        ru: 'сеногно́й',
        offset: 177,
    },
    fronleichnam: {
        enabled: false,
        en: 'Corpus Christi',
        de: 'Fronleichnam',
        ru: 'Праздник Тела и Крови Христовых',
        easterOffset: 60,
        comment_en: '(BW, BY, HE, NW, RP, SL(SN, TH not everywhere))',
        comment_de: '(BW, BY, HE, NW, RP, SL(SN, TH nicht überall))',
        comment_ru: '(BW, BY, HE, NW, RP, SL(SN, TH не везде))',
    },
    flbrueckentag: {
        enabled: false,
        en: 'Bridge Day after holiday',
        de: 'Brückentag nach Fronleichnam',
        easterOffset: 61,
    },
    suinationaltag: {
        enabled: false,
        en: 'National Day Switzerland',
        de: 'Nationalfeiertag in der Schweiz',
        ru: 'национальный праздник в швейцарии',
        offset: 212,
    },
    friedensfest: {
        enabled: false,
        en: 'Peace Festival',
        de: 'Friedensfest',
        ru: '???',
        offset: 219,
    },
    mhimmelfahrt: {
        enabled: false,
        en: 'Assumption of Mary',
        de: 'Mariä Himmelfahrt',
        ru: 'Вознесение Девы Марии',
        offset: 226,
        comment_en: '(BY (not everywhere), SL)',
        comment_de: '(BY (nicht überall), SL)',
    },
    wkinder: {
        enabled: false,
        en: "World Children's Day",
        de: 'Weltkindertag',
        ru: 'Всемирный день защиты детей',
        offset: 262,
        comment_en: '(Thuringia)',
        comment_de: '(Thüringen)',
        comment_ru: '(Тюрингия)',
    },
    michaelistag: {
        enabled: false,
        en: 'Michaelmas',
        de: 'Michaelistag',
        ru: '???',
        offset: 271,
    },
    erntedankfest: {
        enabled: false,
        en: 'Harvest festival',
        de: 'Erntedankfest',
        ru: 'пра́здник урожа́я',
        michaelisOffset: 7,
    },
    einheitstag: {
        enabled: true,
        en: 'Day of German unity',
        de: 'Tag der deutschen Einheit',
        ru: 'День объединения Германии',
        offset: 275,
    },
    itafranziskus: {
        enabled: false,
        en: 'Saint Francis Day Italy',
        de: 'Tag des Franz von Assisi in Italien',
        ru: 'День святого Франциска Ассизского (Италия)',
        offset: 276,
    },
    autnationaltag: {
        enabled: false,
        en: 'National Day Austria',
        de: 'Nationalfeiertag in Österreich',
        ru: 'Австрийский национальный день',
        offset: 298,
    },
    reformationstag: {
        enabled: false,
        en: 'Reformation Day',
        de: 'Reformationstag',
        ru: 'День Реформации (Хэллоуин)',
        offset: 303,
        comment_en: '(BB, HB, HH, MV, NI, SN, SH, ST, TH)',
        comment_de: '(BB, HB, HH, MV, NI, SN, SH, ST, TH)',
        comment_ru: '(BB, HB, HH, MV, NI, SN, SH, ST, TH)',
    },
    allerheiligen: {
        enabled: true,
        en: "All Saints' Day",
        de: 'Allerheiligen',
        ru: 'День всех святых (Хэллоуин)',
        offset: 304,
        comment_en: '(BW, BY, NW, RP, SL)',
        comment_de: '(BW, BY, NW, RP, SL)',
        comment_ru: '(BW, BY, NW, RP, SL)',
    },
    allerseelen: {
        enabled: false,
        en: "All Souls' Day",
        de: 'Allerseelen',
        ru: 'День Всех Душ',
        offset: 305,
    },
    martinstag: {
        enabled: true,
        en: "Saint Martin's Day",
        de: 'Martinstag',
        ru: '???',
        offset: 314,
    },
    volkstrauertag: {
        enabled: false,
        en: 'Remembrance Day',
        de: 'Volkstrauertag',
        ru: '???',
        advent4Offset: -35,
    },
    bussbettag: {
        enabled: true,
        en: 'Penance Day',
        de: 'Buß- und Bettag',
        ru: 'день покая́ния и моли́твы',
        advent4Offset: -32,
        comment_en: '(Saxony)',
        comment_de: '(Sachsen)',
        comment_ru: '(SN)',
    },
    totensonntag: {
        enabled: true,
        en: 'Sunday of the Dead',
        de: 'Totensonntag',
        ru: '???',
        advent4Offset: -28,
    },
    nikolaustag: {
        enabled: true,
        en: "St Nicholas' Day",
        de: 'Nikolaustag',
        ru: 'День Свято́го Никола́я',
        offset: 339,
    },
    mempfaengnis: {
        enabled: true,
        en: 'Feast of the Immaculate Conception',
        de: 'Mariä Empfängnis',
        ru: 'Праздник Непорочного Зачатия',
        offset: 341,
    },
    advent1: {
        enabled: false,
        en: '1st Advent',
        de: '1. Advent',
        ru: '1. адве́нт',
        advent4Offset: -21,
    },
    advent2: {
        enabled: false,
        en: '2nd Advent',
        de: '2. Advent',
        ru: '2. адве́нт',
        advent4Offset: -14,
    },
    advent3: {
        enabled: false,
        en: '3rd Advent',
        de: '3. Advent',
        ru: '3. адве́нт',
        advent4Offset: -7,
    },
    advent4: {
        enabled: false,
        en: '4th Advent',
        de: '4. Advent',
        ru: '4. адве́нт',
        advent4Offset: 0,
    },
    heiligabend: {
        enabled: true,
        en: 'Christmas Eve',
        de: 'Heiligabend',
        ru: 'Католическое Рождество',
        offset: 357,
    },
    weihnachtstag1: {
        enabled: false,
        en: 'Christmas Day',
        de: '1. Weihnachtstag',
        ru: 'Католическое Рождество - Первый день',
        offset: 358,
    },
    weihnachtstag2: {
        enabled: true,
        en: '2nd Christmas Day',
        de: '2. Weihnachtstag',
        ru: 'Католическое Рождество - Второй день',
        offset: 359,
    },
    silvester: {
        enabled: true,
        en: "New Year's Eve",
        de: 'Silvester',
        ru: 'Новый год',
        offset: 364,
    },
};
