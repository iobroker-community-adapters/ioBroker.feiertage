![Logo](../../admin/feiertage.png)

# Feiertage

Der Adapter zeigt an, ob heute, morgen oder übermorgen ein Feiertag ist und wann
der nächste kommt. Damit lassen sich zum Beispiel Wecker, Heizung oder Rollläden
an Feiertagen anders steuern als an Werktagen.

Welche Tage als Feiertag zählen, wird in den Einstellungen ausgewählt. Zur Wahl
stehen 55 Tage aus Deutschland, Österreich, der Schweiz und Italien. Alles wird
auf dem eigenen Rechner berechnet. Ein Konto oder ein Online-Dienst ist nicht
nötig.

## Einrichtung in drei Schritten

1. Im Admin links auf **Adapter** klicken und nach „feiertage“ suchen. Auf der Kachel
   **feiertage** erst auf die drei Punkte und dann auf das Pluszeichen klicken. Damit
   wird eine Instanz hinzugefügt, und ihre Einstellungen öffnen sich. Eine Instanz ist
   ein eingerichteter Adapter mit eigenen Einstellungen.
2. In den Einstellungen alle Tage ankreuzen, die als Feiertag zählen sollen. Bei
   den anderen Tagen den Haken entfernen. Ein Klick auf die Überschrift öffnet eine
   geschlossene Gruppe. Auch dort sind schon Tage angekreuzt.
3. Auf **Speichern und schließen** klicken. Der Adapter rechnet sofort und danach
   jede Nacht neu.

Die Ergebnisse stehen im Admin links unter **Objekte**, dort im Ordner
`feiertage` und darin im Ordner `0`.

## Einstellungen

![Einstellungen des Adapters](img/settings.png)

So öffnen sich die Einstellungen später wieder: im Admin links auf **Instanzen**
klicken und dann in der Zeile `feiertage.0` auf den Schraubenschlüssel.

Die Tage sind nach Themen in Gruppen sortiert. Die erste Gruppe ist immer offen. Die
anderen sind anfangs geschlossen. Sie öffnen und schließen sich mit einem Klick auf die
Überschrift. Dort steht auch, wie viele Tage der Gruppe angekreuzt sind. Diese Tage
zählen auch, wenn die Gruppe geschlossen ist.

Unter jedem Tag steht, wann er ist. Bei gesetzlichen Feiertagen steht auch dabei, wo
sie gelten. „Teilweise“ bedeutet: nicht überall, sondern je nach Gemeinde oder Kanton
verschieden. Tage ohne Haken werden ignoriert.

### Vorauswahl prüfen

Beim ersten Öffnen sind schon einige Tage angekreuzt, die meisten davon in den
geschlossenen Gruppen. Diese Auswahl passt selten genau:

- **Christi Himmelfahrt** und der **1. Weihnachtstag** sind nicht angekreuzt,
  obwohl sie in ganz Deutschland, Österreich und der Schweiz Feiertage sind. In
  Italien gilt davon nur der 1. Weihnachtstag.
- **Fronleichnam, Reformationstag** und die meisten anderen Feiertage, die nur in
  manchen Regionen gelten, sind auch nicht angekreuzt. Das gilt ebenso für die
  Nationalfeiertage von Österreich, der Schweiz und Italien. Welche Tage nötig sind,
  steht in den [Tabellen](#welche-feiertage-gelten-bei-mir).
- **Weiberfastnacht, Rosenmontag, Faschingsdienstag, Aschermittwoch, Martinstag,
  Totensonntag, Nikolaustag** und **Heiligabend** sind angekreuzt, obwohl sie
  keine gesetzlichen Feiertage sind. **Silvester** ist es nur im Kanton Genf.
- **Heilige Drei Könige, Allerheiligen** und **Buß- und Bettag** sind angekreuzt,
  gelten in Deutschland aber nur in manchen Bundesländern. **Mariä Empfängnis** ist
  in Deutschland kein gesetzlicher Feiertag.
- **Ostersonntag** und **Pfingstsonntag** sind angekreuzt. In Deutschland nennt sie
  nur das Gesetz in Brandenburg ausdrücklich als Feiertage.

### Welche Feiertage gelten bei mir?

Dafür gibt es zwei Tabellen:

- [Deutschland](#deutschland)
- [Österreich, Schweiz, Italien und Südtirol](#österreich-schweiz-italien-und-südtirol)

#### Deutschland

Überall in Deutschland gelten die neun Tage der ersten Gruppe „Gesetzliche
Feiertage in ganz Deutschland“. Dazu kommen die Tage aus dieser Tabelle. Sie stehen
in der zweiten Gruppe, nur Ostersonntag und Pfingstsonntag stehen in der Gruppe
„Kirchliche Tage“. Wer nur gesetzliche Feiertage möchte, entfernt alle anderen Haken,
auch in den geschlossenen Gruppen.

| Bundesland                  | Zusätzlich ankreuzen                             | Nur in Teilen des Landes                       |
|-----------------------------|--------------------------------------------------|------------------------------------------------|
| Baden-Württemberg (BW)      | Heilige Drei Könige, Fronleichnam, Allerheiligen |                                                |
| Bayern (BY)                 | Heilige Drei Könige, Fronleichnam, Allerheiligen | Mariä Himmelfahrt, Friedensfest (nur Augsburg) |
| Berlin (BE)                 | Weltfrauentag                                    |                                                |
| Brandenburg (BB)            | Ostersonntag, Pfingstsonntag, Reformationstag    |                                                |
| Bremen (HB)                 | Reformationstag                                  |                                                |
| Hamburg (HH)                | Reformationstag                                  |                                                |
| Hessen (HE)                 | Fronleichnam                                     |                                                |
| Mecklenburg-Vorpommern (MV) | Weltfrauentag, Reformationstag                   |                                                |
| Niedersachsen (NI)          | Reformationstag                                  |                                                |
| Nordrhein-Westfalen (NW)    | Fronleichnam, Allerheiligen                      |                                                |
| Rheinland-Pfalz (RP)        | Fronleichnam, Allerheiligen                      |                                                |
| Saarland (SL)               | Fronleichnam, Mariä Himmelfahrt, Allerheiligen   |                                                |
| Sachsen (SN)                | Reformationstag, Buß- und Bettag                 | Fronleichnam                                   |
| Sachsen-Anhalt (ST)         | Heilige Drei Könige, Reformationstag             |                                                |
| Schleswig-Holstein (SH)     | Reformationstag                                  |                                                |
| Thüringen (TH)              | Weltkindertag, Reformationstag                   | Fronleichnam                                   |

Ostersonntag und Pfingstsonntag fallen immer auf einen Sonntag. In Deutschland
nennt sie nur das Gesetz in Brandenburg ausdrücklich als Feiertage.

#### Österreich, Schweiz, Italien und Südtirol

Diese Tabelle enthält alle gesetzlichen Feiertage, die sich ankreuzen lassen. In den
Einstellungen stehen sie in den ersten drei Gruppen, nur Silvester steht in der Gruppe
„Advent und Jahresende“. Ein leeres Feld bedeutet: dort kein gesetzlicher Feiertag.

| Tag                                 | Datum                       | Österreich | Schweiz         | Italien       |
|-------------------------------------|-----------------------------|------------|-----------------|---------------|
| Neujahr                             | 1. Januar                   | ja         | ja              | ja            |
| Heilige Drei Könige                 | 6. Januar                   | ja         | je nach Kanton  | ja            |
| Karfreitag                          | Freitag im März oder April  |            | je nach Kanton  |               |
| Ostermontag                         | Montag im März oder April   | ja         | je nach Kanton  | ja            |
| Tag der Befreiung in Italien        | 25. April                   |            |                 | ja            |
| Tag der Arbeit                      | 1. Mai                      | ja         | je nach Kanton  | ja            |
| Christi Himmelfahrt                 | Donnerstag im Mai oder Juni | ja         | ja              |               |
| Pfingstmontag                       | Montag im Mai oder Juni     | ja         | je nach Kanton  | nur Südtirol  |
| Tag der Republik in Italien         | 2. Juni                     |            |                 | ja            |
| Fronleichnam                        | Donnerstag im Mai oder Juni | ja         | je nach Kanton  |               |
| Nationalfeiertag in der Schweiz     | 1. August                   |            | ja              |               |
| Mariä Himmelfahrt                   | 15. August                  | ja         | je nach Kanton  | ja            |
| Tag des Franz von Assisi in Italien | 4. Oktober                  |            |                 | ja, seit 2026 |
| Nationalfeiertag in Österreich      | 26. Oktober                 | ja         |                 |               |
| Allerheiligen                       | 1. November                 | ja         | je nach Kanton  | ja            |
| Mariä Empfängnis                    | 8. Dezember                 | ja         | je nach Kanton  | ja            |
| 1. Weihnachtstag                    | 25. Dezember                | ja         | ja              | ja            |
| 2. Weihnachtstag                    | 26. Dezember                | ja         | je nach Kanton  | ja            |
| Silvester                           | 31. Dezember                |            | nur Kanton Genf |               |

Ostersonntag und Pfingstsonntag fallen immer auf einen Sonntag und stehen deshalb
nicht in der Tabelle.

Wer nur gesetzliche Feiertage möchte, entfernt alle anderen Haken, auch in den
geschlossenen Gruppen. Diese Tage sind anfangs angekreuzt, obwohl sie dort nicht
gelten:

- **Tag der Deutschen Einheit** und **Buß- und Bettag** in allen drei Ländern
- **Karfreitag** in Österreich und Italien
- **Pfingstmontag** in Italien außerhalb von Südtirol
- die Tage, die fast nirgends gesetzliche Feiertage sind, siehe
  [Vorauswahl prüfen](#vorauswahl-prüfen)

In der Schweiz hat jeder Kanton eigene Feiertage. Sie stehen in der
[amtlichen Liste aller Kantone](https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf)
(PDF). Christi Himmelfahrt heißt dort Auffahrt, der Nationalfeiertag heißt
Bundesfeiertag und der 2. Weihnachtstag heißt Stephanstag.

Beispiel: Im Kanton Zürich sind es neun Tage, nämlich Neujahr, Karfreitag,
Ostermontag, Tag der Arbeit, Christi Himmelfahrt, Pfingstmontag, Nationalfeiertag in
der Schweiz, 1. Weihnachtstag und 2. Weihnachtstag.

Einige Feiertage gibt es im Adapter nicht, zum Beispiel:

- Berlin: 17. Juni 2028, nur in diesem Jahr Feiertag
- mehrere Kantone: Berchtoldstag (2. Januar) und Josefstag (19. März)
- einzelne Kantone: 1. März (Neuenburg), Fahrtsfest (Glarus), Genfer Bettag (Genf)
  und Bettagsmontag (Waadt)

### Zusätze in Klammern ausblenden

Diese Option steht ganz unten auf der Seite. In den Datenpunkten haben manche
Namen einen Zusatz in Klammern, meist die Kürzel deutscher Bundesländer. ST ist zum
Beispiel Sachsen-Anhalt, alle Kürzel stehen in der [Tabelle](#deutschland). Mit der
Option steht dort nur der Name:

| Ohne Haken                         | Mit Haken             |
|------------------------------------|-----------------------|
| `Heilige Drei Könige (BW, BY, ST)` | `Heilige Drei Könige` |
| `Buß- und Bettag (Sachsen)`        | `Buß- und Bettag`     |
| `Christi Himmelfahrt (Vatertag)`   | `Christi Himmelfahrt` |

Österreich, die Schweiz und Italien kommen in den Zusätzen nicht vor. Dort ist es
sinnvoll, sie auszublenden.

Skripte, die einen Namen mit Zusatz vergleichen, müssen danach angepasst werden.

### Mehrere Auswahlen

Für eine zweite Auswahl, etwa für eine Person mit anderem Arbeitsort, einfach eine
weitere Instanz hinzufügen. Ihre Datenpunkte liegen im Ordner `feiertage` und darin
im Ordner `1`. In Skripten beginnen sie mit `feiertage.1` statt `feiertage.0`.

## Datenpunkte

Ein Datenpunkt enthält genau einen Wert, den Skripte und Visualisierungen lesen
können. So sehen die Datenpunkte an einem 25. Dezember aus, wenn beide
Weihnachtstage angekreuzt sind:

![Datenpunkte des Adapters](img/states.png)

Jeden Wert gibt es doppelt: einmal mit deutscher und einmal mit englischer
Bezeichnung. Beide werden immer zusammen aktualisiert.

| Deutsch               | Englisch                | Inhalt                                                  |
|-----------------------|-------------------------|---------------------------------------------------------|
| `gestern.boolean`     | `yesterday.boolean`     | `true`, wenn gestern ein Feiertag war, sonst `false`    |
| `gestern.Name`        | `yesterday.name`        | Name des Feiertags, leer an anderen Tagen               |
| `heute.boolean`       | `today.boolean`         | `true`, wenn heute ein Feiertag ist, sonst `false`      |
| `heute.Name`          | `today.name`            | Name des Feiertags, leer an anderen Tagen               |
| `morgen.boolean`      | `tomorrow.boolean`      | `true`, wenn morgen ein Feiertag ist, sonst `false`     |
| `morgen.Name`         | `tomorrow.name`         | Name des Feiertags, leer an anderen Tagen               |
| `uebermorgen.boolean` | `aftertomorrow.boolean` | `true`, wenn übermorgen ein Feiertag ist, sonst `false` |
| `uebermorgen.Name`    | `aftertomorrow.name`    | Name des Feiertags, leer an anderen Tagen               |
| `naechster.Name`      | `next.name`             | Name des nächsten Feiertags                             |
| `naechster.Datum`     | `next.date`             | Datum des nächsten Feiertags                            |
| `naechster.Dauer`     | `next.duration`         | Anzahl der Tage bis zum nächsten Feiertag               |

- „Feiertag“ bedeutet hier immer: ein angekreuzter Tag.
- Der nächste Feiertag liegt immer in der Zukunft, frühestens morgen.
- In den deutschen Datenpunkten steht der deutsche Name. In den englischen steht er
  in der Systemsprache, wenn sie Deutsch, Englisch oder Russisch ist, sonst auf
  Englisch.
- Das Datum hat das Format, das in den Systemeinstellungen von ioBroker gewählt
  ist, zum Beispiel `26.12.2026`.
- Einzelne Namen weichen etwas von der Einstellungsseite ab, zum Beispiel
  `Brückentag nach Chr. Himmelfahrt`. Für Skripte ist deshalb `heute.boolean` die
  bessere Wahl.

## Beispiele

### Rollläden mit einem Skript

Das Skript öffnet die Rollläden von Montag bis Freitag um 6:30 Uhr, aber nicht an
Feiertagen. Dafür den Adapter JavaScript installieren, im Admin links unter
**Skripte** ein neues JavaScript-Skript anlegen, speichern und starten.
`0_userdata.0.rollladen` ist nur ein Platzhalter für den Datenpunkt des eigenen
Rollladens.

```js
schedule('30 6 * * 1-5', () => {
    if (!getState('feiertage.0.heute.boolean').val) {
        setState('0_userdata.0.rollladen', 100); // 100 = ganz offen
    }
});
```

Manche Rollläden erwarten einen anderen Wert, zum Beispiel `true`. Welcher Wert
passt, zeigt der Datenpunkt des Rollladens unter **Objekte**, wenn der Rollladen offen
ist.

In Blockly geht das genauso: im Zeitplan mit einem „falls“-Baustein prüfen, ob
`feiertage.0.heute.boolean` den Wert `falsch` hat.

### Brückentage erkennen

Ein Brückentag liegt zwischen einem Feiertag und dem Wochenende. Die Gruppe
„Brückentage“ in den Einstellungen enthält nur drei davon. Alle anderen erkennt ein
Skript so:

```js
const isHoliday = day => getState(`feiertage.0.${day}.boolean`).val;

schedule('30 6 * * 1-5', () => {
    const weekday = new Date().getDay(); // 1 = Montag, 5 = Freitag
    const isBridgeDay =
        (weekday === 1 && isHoliday('morgen')) || (weekday === 5 && isHoliday('gestern'));
    if (!isHoliday('heute') && !isBridgeDay) {
        setState('0_userdata.0.rollladen', 100); // 100 = ganz offen
    }
});
```

Dieses Skript ersetzt das Skript aus dem ersten Beispiel. Die Rollläden bleiben damit
an Feiertagen und an Brückentagen um 6:30 Uhr geschlossen.

Dabei zählen alle angekreuzten Tage, also zum Beispiel auch der Nikolaustag.

### Rollläden mit dem Adapter Shuttercontrol

Ganz ohne Skript geht es mit dem Adapter
[Shuttercontrol](https://github.com/simatec/ioBroker.shuttercontrol/blob/master/docs/de/shuttercontrol.md#extra-einstellungen).
In seinen Extra-Einstellungen lässt sich eine Instanz des Feiertage-Adapters
auswählen. Die Rollläden fahren dann an Feiertagen zu den Zeiten vom Wochenende.

## Häufige Fragen

### Die Instanz läuft nicht. Ist sie kaputt?

Nein, das ist normal. Der Adapter startet einmal am Tag um Mitternacht, schreibt
die Werte und beendet sich wieder. Er startet außerdem nach dem Speichern der
Einstellungen und nach einem Neustart von ioBroker.

### Direkt um Mitternacht stimmt der Wert noch nicht

Der Adapter braucht nach 0:00 Uhr einen Moment. Skripte sollten deshalb auf die
Änderung des Datenpunkts reagieren oder ein paar Minuten später laufen. Es zählt
die Uhrzeit des Rechners, auf dem ioBroker läuft.

### Ein Feiertag wird nicht gemeldet

Er ist vermutlich nicht angekreuzt, siehe [Einstellungen](#einstellungen).

### Alle Namen sind leer und nichts wird gemeldet

Es ist kein einziger Tag angekreuzt. Dann sind Namen und Datum leer, die Dauer hat
keinen Wert (`null`), und die übrigen Datenpunkte sind `false`. Im Protokoll steht
„No holiday is enabled“.

### Zwei angekreuzte Tage fallen auf dasselbe Datum

Dann stehen beide Namen im Datenpunkt, getrennt durch einen Schrägstrich. Am
3. Oktober 2027 ist das zum Beispiel `Erntedankfest / Tag der deutschen Einheit`.
Skripte, die einen Namen vergleichen, sollten den Text deshalb zuerst am Schrägstrich
teilen:

```js
const names = getState('feiertage.0.heute.Name').val.split(' / ');
const isUnityDay = names.includes('Tag der deutschen Einheit');
```

Es zählt der ganze Name, auch ein Zusatz in Klammern wie bei
`Heilige Drei Könige (BW, BY, ST)`, wenn er nicht ausgeblendet ist.

### Ein Tag fehlt

Eigene Tage lassen sich nicht hinzufügen. Wenn ein Tag fehlt, bitte ein
[Issue auf GitHub](https://github.com/iobroker-community-adapters/ioBroker.feiertage/issues) anlegen.
