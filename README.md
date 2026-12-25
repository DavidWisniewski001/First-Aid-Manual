# Field first aid manual

First aid steps for one rescuer with little training, little signal and no ambulance close by. It was written for a remote area in the Philippines and also covers injuries in painting work.

**If someone is hurt now, call emergency services first: 911 in the Philippines and the US.**

## Use it

- `index.html` is the whole manual in one file. Download it and open it in a phone browser. It works with no signal.
- `Field-First-Aid-Manual.pdf` is the English version for printing.

Choose the language at the top of the page: English, Español, Português, Русский, 日本語, 한국어, हिन्दी, العربية. Phrases to say to a patient stay in Tagalog.

It has a yes or no check for emergencies, 75 topics with numbered pictures, a CPR beat, a breath counter, a patient log and practice questions. The patient log stays on the phone.

## Limits

- No doctor has reviewed this manual.
- Claude, an AI, wrote the text and the translations. No native speaker or medical translator has checked any of them, including the Tagalog. English is the reference.
- Emergency numbers are for the Philippines, with US numbers in the painting section. Look up your own before you need them.
- It doesn't replace a first aid course or a doctor.

Corrections are welcome, above all from medics and native speakers. Name the topic and the language.

## Change it

Node 18 or later, no packages. Run these in `source/`:

```
node page.mjs                              # writes source/index.html; copy it over ../index.html
node page.mjs pdf                          # writes print.html, to print to PDF from Chrome
python3 tr/check.py es pt ru ja ko hi ar   # compares numbers with the English
```

The English text is in `content.mjs` and `ui.mjs`. Each file in `tr/` holds the same lines in the same order. After changing the English, run `node extract.mjs` and update every language.

## Sources

Each topic names the guidelines it was checked against, and the full list with links is at the end of the manual. The people in the pictures are computer models made with [MakeHuman](http://www.makehumancommunity.org/), not real patients.
