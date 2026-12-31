# الحروف القبطية · Coptic Letters

A static, offline-first PWA that teaches children (4–10) the 32 letters of the Coptic alphabet with the Bohairic (Greco-Bohairic) church pronunciation. No accounts, no ads, no tracking, no external links.

**Status: first preview.** One letter is complete (Ⲁ alpha) so the look and the content model can be approved before the other 31 are built.

## Structure (flat by design)

| File | What it is |
| --- | --- |
| `index.html` | Home: the letter strip and the entry point |
| `letter.html` | One letter screen (`letter.html?l=alpha`) |
| `review.html` | Teacher review list: every item with its source and an approve toggle |
| `record.html` | Teacher recording page, for replacing an AI clip |
| `letters.json` | All content. Every item carries `source` and `reviewed` |
| `app.css`, `app.js` | Styles and logic |
| `manifest.webmanifest`, `sw.js` | PWA install and offline cache |
| `NotoSansCoptic-Regular.ttf`, `NotoSansArabic-var.ttf` | Local fonts (SIL OFL 1.1, licences included) |
| `audio-<letter>-<key>.m4a` | Audio. Keys: `name`, `sound`, `word-1` … `word-3` |

## Content rules

- Nothing is invented. Every item in `letters.json` has a `source` URL and `reviewed: false`.
- A field that could not be sourced stays `null` and is listed as needing review. Empty means unknown, never a guess.
- The app shows a `مسودة / draft` badge until a teacher approves the item.
- Audio is AI-generated, and it is generated from the **Arabic transliteration** recorded in `letters.json` (the way church books write the pronunciation), not from a guess at English spelling.
- If an audio file is missing, the button says `قريب / Soon` instead of playing something wrong.

## Review workflow

1. Open `review.html` and listen to each item.
2. Approve or leave it as a draft.
3. Press `نزّل letters.json`, which downloads the file with the approvals applied.
4. Commit that file to the repo. The draft badge clears for approved items.

## Sources for the first letter

- Letter name and sound: Tibaki (Bohairic Coptic course, Polis Institute) letter table, `ⲁ | ⲁⲗⲫⲁ | /a/`.
- Arabic letter name: St-Takla, *لغتنا القبطية المصرية*, alphabet table.
- Greco-Bohairic vowel value: Wikipedia, *Coptic script*.
- Words: Wiktionary Coptic entries (ⲁⲗⲟⲩ "child", ⲁⲅⲁⲡⲏ "love", ⲁⲃⲃⲁ "father"), which cite Crum and Černý.

## Fonts

Noto Sans Coptic and Noto Sans Arabic, SIL Open Font License 1.1. The licence texts are in `OFL-NotoSansCoptic.txt` and `OFL-NotoSansArabic.txt`.
