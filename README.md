# Field first aid manual

> [!WARNING]
> **This is not an official first aid manual.** It was made out of need, in the field, by someone with no medical training, with help from an AI. No doctor has reviewed it.
>
> - No government, hospital, Red Cross or Red Crescent society, health agency or training body wrote, approved or endorsed it. Naming a source means the text was compared with it, not that the source agrees.
> - It can be wrong, incomplete or out of date, and some steps can cause harm if they are done badly or on the wrong person.
> - Call emergency services first. Use this only until trained help takes over. If a doctor, medic, first aid instructor or emergency operator tells you something different, do what they say.
> - It is not medical advice. It doesn't replace a doctor or a hands-on first aid course.
> - It comes with no guarantee. You use it at your own risk. Laws on giving first aid differ from place to place.
>
> If you share, print or translate this manual, keep this warning with it.

First aid steps for one rescuer with little training, little signal and no ambulance close by. It was put together in December 2026 in a remote part of the Philippines, where hurt people came for help and trained care was far away. It also covers injuries in painting work.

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

The English text is in `content.mjs` and `ui.mjs`. Each file in `tr/` holds the same lines in the same order. The warning text is the last block in `ui.mjs`; new lines go before it. After changing the English, run `node extract.mjs` and update every language.

## Sources

Each topic names the guidelines it was checked against, and the full list with links is at the end of the manual. The people in the pictures are computer models made with [MakeHuman](http://www.makehumancommunity.org/), not real patients.
