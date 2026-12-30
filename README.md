# 2027 అదృష్ట క్యాలెండర్ · Telugu Fortune Calendar 2027

A free Telugu calendar for 2027 that shows good and careful days **based on your own birthday**, for one person or a whole family. It is made to be easy for every age group: big dates, clear colours and simple words, in Telugu and English.

Every result says whose fortune it is based on, for example "This is shown based on the fortunes of your Amma, Nanna and you".

**Open the calendar: <https://thisisshivasai.github.io/telugu-fortune-calendar-2027/>**

It is a plain website. There is no sign-up, no server program and no database. Birth details stay in the visitor's own browser.

| The page | Wall calendar | Day card | Birthday card |
|---|---|---|---|
| <img src="images/today.jpg" width="190" alt="Today page with the date, result and times to avoid"> | <img src="images/wall-october.jpg" width="210" alt="October page of the printed wall calendar"> | <img src="images/day-card.jpg" width="200" alt="Picture of one day's fortune"> | <img src="images/birthday-card.jpg" width="200" alt="Birthday wishes card with a cake"> |

All names and birthdays in these pictures are made up.

## Contents

- [What it can do](#what-it-can-do)
- [How to use it](#how-to-use-it)
- [How it works](#how-it-works)
- [Run it on your computer](#run-it-on-your-computer)
- [Put it online for free](#put-it-online-for-free)
- [Files in this project](#files-in-this-project)
- [Changing things](#changing-things)
- [Privacy](#privacy)
- [Limits](#limits)
- [Credits](#credits)

## What it can do

### The five pages

| Page | What it shows |
|---|---|
| **Today** (ఈ రోజు) | A tear-off sheet for the day: date, tithi, nakshatram, good / ordinary / careful result, short advice, and the times to avoid. Swipe or use the arrows to change the day. |
| **Month** (నెల) | The whole month in colour, with festivals and family days. |
| **Good day** (మంచి రోజు) | Finds days that suit everyone you choose, with a good time on each day. |
| **Family** (కుటుంబం) | Add, change or remove family members and family dates. |
| **Chart** (జాతకం) | Rasi, nakshatram, pada, lagnam, tithi birthday, lucky number, colour and day, and what Jupiter, Saturn and Rahu mean for the year. |

### Birthdays and birthplaces

- About 38,000 places in Telangana and Andhra Pradesh, and about 47,000 more in the rest of India and the world.
- Search in English or Telugu letters. Common spelling differences are accepted.
- Works without a birth time. Lagnam needs the time, so it is left empty if the time is not known.
- **Birth-time warning:** if the nakshatram changed close to the birth time, the page says so and shows what the star or rasi would be on the other side of the change.

### Family

- Save each person with their relation (Amma, Nanna, wife, husband, children, grandparents and more).
- See results for one person or for everyone together.
- Add wedding anniversaries, birthdays, yearly pujas and taddinams, by calendar date or by masam and tithi.

### Daily panchangam

- Sunrise, sunset, tithi, nakshatram, masam, tara and Moon position.
- Rahu kalam, yamagandam, varjyam and durmuhurtham, worked out for the town you live in.
- 35 festival and special-day entries for 2027.

### Good-day finder

Choose a purpose: buy a vehicle, buy gold, travel, start a business, puja or function at home, or start studies.

It checks the traditional stars and weekdays for that purpose and everyone's result, then suggests the longest clear time outside rahu kalam, yamagandam, varjyam and durmuhurtham. If no day suits everyone, it shows the closest ones and says who should be careful.

### Cards for WhatsApp

- **Day card:** one day's fortune as a picture.
- **Festival wishes cards**, with your name on them.
- **Birthday and anniversary cards:** choose who it is for, the picture and the name.

### Printable wall calendar

The page makes an A3 PDF inside the browser, using your own details:

- a cover with each person's rasi and nakshatram
- 12 month pages with a festival picture, good and careful days, family days, rahu kalam and durmuhurtham
- a page with the year's results and all festivals
- two pages with varjyam for every day of the year

That is 16 pages, or 17 for families of four or more.

<img src="images/wall-cover.jpg" width="300" alt="Wall calendar cover with the zodiac wheel and family cards"> <img src="images/wall-october-english.jpg" width="300" alt="October page of the wall calendar in English">

## How to use it

1. Open the page and enter a birth date, the birth time if known, and the birthplace.
2. Read today's result, or open the month.
3. Add family members on the **Family** page.
4. Choose the town where you live now. Rahu kalam and festival times follow it.
5. Make a card for WhatsApp, or tap **Print a wall calendar** for the PDF. For a big calendar, ask a print shop for A3. At home, choose "Fit to page" on A4.

Use the button at the top to switch between Telugu and English.

## How it works

Everything is calculated in the browser with plain JavaScript. There are no libraries to install.

```text
birth date, time, place ──► Moon's star and sign at birth ──┐
                                                            ├──► good / ordinary / careful
each day of 2027 + your town ──► that day's star and sign ──┘
```

### 1. Panchangam (`site/panchang.js`)

- Positions of the Sun and Moon come from the formulas in Jean Meeus's *Astronomical Algorithms*, changed to the sidereal zodiac with the Lahiri ayanamsa.
- **Tithi** is the angle between the Moon and the Sun, in steps of 12°.
- **Nakshatram** is the Moon's position in 27 equal parts. **Rasi** is the same in 12 parts.
- **Lagnam** is the sign rising in the east at the birth time and place.
- The day's tithi and nakshatram are those at sunrise in your town.
- Lunar festivals are placed where the tithi runs at the right part of the day, for example noon for Vinayaka Chavithi and evening for Deepavali. Sankranti follows the Sun entering Makara.

### 2. Rating a day (`site/family.js`)

Two traditional checks are added together:

**Chandra balam:** the Moon's place that day, counted from your birth rasi.

| Moon's place | Points |
|---|---|
| 1, 3, 6, 7, 10, 11 | +1 |
| 2, 5, 9 | +1 in the bright fortnight, 0 in the dark fortnight |
| 4, 12 | −1 |
| 8 (Chandrashtamam) | −2 |

**Tara balam:** the day's star, counted from your birth star in groups of nine.

| Tara | Points |
|---|---|
| 2, 4, 6, 8, 9 | +1 |
| 1 | 0 |
| 3, 5, 7 | −1 |

| Total | Result | Mark |
|---|---|---|
| 1 or more | Good day | green ✓ |
| 0 | Ordinary day | – |
| Below 0 | Be careful | red ! |

**For a family:** a day is *careful* when half or more of the people have a careful day. It is *good* when nobody has a careful day and at least half have a good one. Any other day is *ordinary*.

### 3. Times to avoid

- **Rahu kalam and yamagandam:** the time from sunrise to sunset is cut into eight parts, and the weekday decides which part.
- **Durmuhurtham:** fixed fifteenths of the day for each weekday. Tuesday also has one at night.
- **Varjyam:** 4 ghatis of each nakshatram, starting at the traditional point for that star.

### 4. Pictures and PDF

- All the art is drawn in code as SVG (`scenes.js`, `wishes.js`), so there are no image downloads.
- Cards are painted on a canvas and saved as PNG.
- For the wall calendar, `wall.js` lays out the pages and `print.js` paints each one and writes the PDF itself.

## Run it on your computer

You need Python 3. In the project folder:

```bash
python3 -m http.server 8765 --directory docs
```

Then open <http://localhost:8765>. Opening `index.html` by double-clicking does not work fully, because the browser will not load the place lists that way.

## Put it online for free

The finished website is in the `docs` folder and can go on any static host.

**GitHub Pages:** open the repository's **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/docs`. On GitHub's free plan the repository has to be public for this.

**Other hosts:** upload the contents of `docs`.

Once you know the address, rebuild with it so shared links show a picture:

```bash
python3 website.py https://your-address
```

## Files in this project

| Path | What it is |
|---|---|
| `docs/` | The finished website. Built by `website.py`, so do not edit it by hand. |
| `site/` | The source files of the page. |
| `site/index.html` | The page. Built by `page.py`, so do not edit it by hand. |
| `site/panchang.js` | Panchangam calculations and festivals. |
| `site/family.js` | Day ratings, times to avoid and the good-day finder. |
| `site/fortunes.js` | Most of the fortune wording, as Telugu and English pairs. |
| `site/dates.js` | Anniversaries, pujas and taddinams. |
| `site/places.js`, `places-*.csv` | Place search and its data. |
| `site/card.js`, `wishes.js`, `scenes.js` | Day cards, wishes cards and festival pictures. |
| `site/wall.js`, `print.js` | Wall calendar design and the PDF maker. |
| `page.py`, `page-parts.html` | Build `site/index.html`. |
| `website.py`, `web-assets/` | Build `docs/`, and its icons and share picture. |
| `build_places.py` | Makes the place lists from GeoNames files. |
| `wall/` | Tools to make and check a wall calendar from a JSON file. |
| `wording/` | Tools for the numbered list of Telugu text used for proofreading. |

## Changing things

Edit the files in `site/` or `page.py`, then rebuild:

```bash
python3 page.py
```

```bash
python3 website.py https://thisisshivasai.github.io/telugu-fortune-calendar-2027
```

To make a wall calendar page from a JSON file (needs Node.js), here with a made-up family:

```bash
node wall/make.js wall/sample-family.json calendar.html
```

Add `en` at the end for English. `wall/check.sh` uses Google Chrome on a Mac to look for text that overlaps or runs off a page; `CHK0` means it found none.

## Privacy

- Names, birthdays and family dates are kept only in the browser's own storage on that device. The page does not send them anywhere.
- Clearing the browser's data removes them.
- The page loads its fonts from Google Fonts, so Google sees that request, as on any site that uses them.

## Limits

- **2027 only.** Birth years from 1900 to 2027 are accepted.
- These are traditional readings, not certain predictions. For health or money decisions, ask an expert.
- Festival dates can differ by a day between panchangams. For a wedding, gruhapravesam or taddinam, confirm with your priest.
- Good and careful days use the Moon's sign and star only. This is not a full horoscope.
- The Telugu wording has not yet been checked by a fluent Telugu reader.
- Tested in Chrome and in Safari's engine on a Mac. Not yet tested on a real phone or printed on paper.

## Credits

- Place data: [GeoNames](https://www.geonames.org/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shortened and with some spellings added.
- Fonts: [Anek Telugu](https://fonts.google.com/specimen/Anek+Telugu) and [Ramabhadra](https://fonts.google.com/specimen/Ramabhadra), loaded from Google Fonts.
- Built with [Claude Code](https://claude.com/claude-code).
