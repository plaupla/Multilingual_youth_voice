# 11. Prototype v2: options and recommendations

This document goes through rin's review of the HTML prototype (13 Dec 2026). Each point has the options, the trade-offs and a recommendation.

**Status:** built into the HTML prototype as version 2, then revised. In review, version 2 was overwhelming: every label in two or three languages and all three boxes at once left a young writer unsure which language to write in. **Version 3 changes point 2 to option B** (interface in one language at a time, Javanese by default, with a switch; content stays trilingual) and **point 4 to "write first, then choose"** (only the writing step is shown at first; the Indonesian and English boxes appear after the writer picks "draft them for me" or "I'll write them myself"). See doc 03. Point 7 defaults to "language choice does not affect marks" until BASAibu confirms. The MediaWiki extension has not been changed yet.

**Summary of recommendations**

| # | Question | Recommendation | Effort |
|---|---|---|---|
| 1 | Use the real Javanese question | Yes, and rewrite the example answers to fit it | Small |
| 2 | Interface language | Short labels in all three languages, Javanese first. Longer help in Javanese and Indonesian, with English behind a toggle | Medium |
| 3 | Topics in three languages | Store a language-neutral key and show the label in each language. Topics are set per question | Small |
| 3.1 | "Other" topic | Yes. Free text in any language, drafted into the other two like the rest of the entry | Small |
| 4 | Three boxes shown from the start | Show all three, but the two you did not write in are labelled "will be drafted, or write it yourself" | Medium |
| 5 | Write yourself or AI draft | Yes, per language. Every box is editable; the button drafts only empty boxes | Medium |
| 6 | Flow change | Write → for each other language choose self or draft → check → topics and main version → save | See diagram |
| 7 | Youth chooses the version judges read first | Yes, as "the version that says it best", default the original. Judges always see the original beside it | Small |
| 7b | Judge view shows the original | Yes. Original plus the judge's reading language side by side, with flagged words marked | Medium |
| 8 | Topic chart when topics are not preset | Keep sorted bars, add an "Other" bar that opens the free-text topics. No word cloud | Small |

---

## 1. Use the real active mini wikithon question

The question from the active Java mini wikithon:

- **Javanese:** Akeh bocah ing Banyumas sing metu sekolah amarga maneka warna alesan. Miturut panemumu, langkah apa sing bisa ditindakake supaya bocah-bocah Banyumas tetep semangat lan bisa nerusake pendhidhikane?
- **English (from the wiki):** Many children in Banyumas drop out of school for various reasons. In your opinion, what steps can we take to keep the children of Banyumas motivated and enable them to continue their education?
- **Indonesian:** copy the wiki's own wording. Until then, the working translation is: *Banyak anak di Banyumas putus sekolah karena berbagai alasan. Menurutmu, langkah apa yang bisa diambil agar anak-anak Banyumas tetap semangat dan bisa melanjutkan pendidikannya?*

This needs no trade-off. Two things follow from it:

- **The example answers must change.** The current three examples answer a different question (what village governments should do). New examples should be about staying in school: cost, distance and transport, helping parents at work, early marriage, motivation and mentors. Keep one in Banyumasan (ngapak) and one in standard ngoko, because the question is written in standard Javanese but many Banyumas youth will answer in ngapak. That difference is itself something to test.
- **Use the real question in the extension test pages too.** The extension's question page currently uses my translation into Banyumasan; replace it with this wording.

## 2. Interface language

Today almost all instructions in the prototype are English. The BASAibu page shows Javanese, Indonesian and English together.

| Option | Good | Bad |
|---|---|---|
| A. Everything in all three, stacked (like BASAibu) | Consistent with the wiki. Nobody is left out | Three times the text. Long on a phone. Instructions get skipped |
| B. One language at a time, with a switcher (default Javanese) | Clean. MediaWiki already does this (`uselang`, and the extension can ship `jv.json`) | Looks different from BASAibu pages. Judges and staff must switch |
| C. Mixed: short labels in all three; long help in Javanese and Indonesian; English behind a toggle | Matches BASAibu where it matters (labels, question, buttons). Keeps the page short | Needs care to decide what is "short" |

**Recommendation: C.** Labels and buttons appear as "Javanese / Indonesian / English" on one line, with Javanese first and larger. Help sentences appear in Javanese with Indonesian beneath; English sits behind a small "English" link, because the writers are Javanese youth and English mainly serves judges and partners.

Use **ngoko** for youth-facing text. Krama reads as formal and distant for 15 to 24 year olds, and the question itself is ngoko. All Javanese text must be written or checked by you or a native speaker, not by me. The labels below are starting drafts only.

| Element | Javanese (draft, to check) | Indonesian | English |
|---|---|---|---|
| Step 1 | Tulisen nganggo basamu | Tulis dengan bahasamu | Write in your language |
| Title | Irah-irahan | Judul | Title |
| Main ask | Panjaluk utama (siji ukara) | Permintaan utama (satu kalimat) | Main ask (one sentence) |
| Draft button | Gawekna draf | Buatkan draf | Draft for me |
| Check | Aku wis maca lan isine pas karo karepku | Saya sudah membaca dan isinya sesuai maksud saya | I read it and it says what I mean |
| Save | Simpen | Simpan | Save |

In the extension this becomes `i18n/jv.json` plus a template that prints all three, so the wiki can use either B or C.

## 3. Topics in three languages

Today the topics are English or Indonesian labels hard-coded in the prototype.

**Recommendation:** store each topic as a **key** (for example `cost`), and keep a label in each language. The writer sees "Ragad sekolah · Biaya sekolah · School costs" (or only the interface language, under option B). The judge chart counts keys, so a Javanese writer and an Indonesian writer choosing the same topic count together. The current prototype already does this halfway (`themes.cost.id/en`); it only needs a `jv` label.

**Topics should be set per question by BASAibu staff**, not fixed in the code. For this question a starting list could be:

| Key | Javanese (draft) | Indonesian | English |
|---|---|---|---|
| cost | Ragad sekolah | Biaya sekolah | School costs |
| distance | Adoh lan transportasi | Jarak dan transportasi | Distance and transport |
| work | Ngewangi wong tuwa nyambut gawe | Membantu orang tua bekerja | Helping parents work |
| marriage | Nikah enom | Pernikahan dini | Early marriage |
| motivation | Semangat lan mentor | Motivasi dan mentor | Motivation and mentors |
| school | Kualitas sekolah lan guru | Kualitas sekolah dan guru | School and teacher quality |
| other | Liyane… | Lainnya… | Other… |

Early marriage is included because it is a known driver of school drop-out in Central Java; check the list with BASAibu and in the co-design round (R1).

### 3.1 "Other: write your own"

**Yes.** Choosing "Other" opens a short text box. The writer types the topic in any language, and it goes through the same draft-and-check step as the rest of the entry, so it is stored in all three languages.

The trade-off is that free-text topics split the counts ("ongkos", "biaya", "duit sekolah" are the same thing). Three ways to deal with that:

| Option | Good | Bad |
|---|---|---|
| a. Show free-text topics as they are, under "Other" | Honest, simple | Duplicates in the list |
| b. AI suggests "this looks like *School costs*, use that?" and the writer decides | Fewer duplicates, still the writer's choice | One more step; may nudge writers away from their own framing |
| c. Staff merge "Other" topics after the wikithon and promote frequent ones to the list for the next question | Keeps writers' words; builds a better list over time | Needs staff time |

**Recommendation: a + c** for the pilot. Leave b as a "could": it saves work but nudges writers, which matters in a youth-voice project.

## 4. Showing all three boxes from the start

Today the prototype shows only the Javanese boxes. The Indonesian and English boxes appear after drafting. rin's idea is to show all three boxes from the start, empty, filled only once the writer is happy with their own text.

| Option | Good | Bad |
|---|---|---|
| A. Only the original first; the others appear after drafting (today) | Focus on writing in your own language. Feels like one task | Different from BASAibu's form. Writers may not realise the entry ends up trilingual |
| B. All three boxes visible and empty from the start | Same as BASAibu's form; the end result is clear; easy to write Indonesian yourself | Three empty boxes look like three tasks, which is the burden we are trying to remove |
| C. All three visible; the two other boxes are greyed and say "will be drafted from your writing, or write it yourself" | Clear end result, familiar layout, no pressure | Slightly more to explain |

**Recommendation: C.** This combines your point with the aim of the project.

**"The original language" should be a choice:** Javanese or Indonesian. Some youth write more comfortably in Indonesian. In that case the AI drafts English only, and the Javanese box stays theirs to fill or leave empty. **Do not let the AI write the local-language version.** Models are weakest in that direction, and putting machine Javanese under a young person's name works against BASAibu's aim of supporting the language.

## 5. Write it yourself or let the AI draft

**Yes, this should be in the writer's hands.** It is better for agency and consent, and it matches the responsible AI plan (doc 09).

| Option | Good | Bad |
|---|---|---|
| a. One choice at the start: "I'll translate myself" or "Help me draft" | Simple | All or nothing. Many will want to write Indonesian themselves but get help with English |
| b. Per language: every box is always editable; one button "Draft the empty boxes" | Flexible; never overwrites the writer's own text; works with option 4C | The button's behaviour must be clear |
| c. Manual by default, AI hidden behind a link | Strong signal that AI is optional | Fewer people find it, which weakens the test |

**Recommendation: b.** The extension already records per language whether the text was written by the author, checked, corrected or not checked, so this needs only a small change (draft only empty boxes). For the research, writers choosing their own mix gives useful data on who uses the AI for what. Report it as self-selected, not as an experiment.

## 6. How the flow changes

```mermaid
flowchart TB
  A["Read the question<br/>Javanese · Indonesian · English"] --> B["Choose the language you write in<br/>Javanese (and variety) or Indonesian"]
  B --> C["Write title, main ask and response<br/>in that language"]
  C --> D{"For each of the other two boxes"}
  D -->|"I'll write it"| E["Type it yourself<br/>status: written by the author"]
  D -->|"Draft for me"| F["Press 'Draft the empty boxes'<br/>(only empty boxes are filled)"]
  F --> G["Check drafts<br/>pick meanings for unsure words, edit"]
  G --> H["Tick 'I read it'<br/>Indonesian required, English optional"]
  E --> I
  H --> I["Choose topics<br/>preset list or 'Other: write your own'"]
  I --> J["Choose 'the version that says it best'<br/>default: the language you wrote in"]
  J --> K["Save<br/>page shows all three with status badges"]
```

What is new compared with today:

- **Step B.** The writer chooses the original language.
- **Step D.** Self or AI, per language.
- **Step I.** "Other" topic with free text.
- **Step J.** The main version for judges.

Step 4 in the old flow (one big "check drafts" step for everything) becomes optional: a writer who types all three versions never sees it.

## 7. The youth writer picks which version judges read first

**Yes, but frame it as "the version that says it best" rather than "the one to mark".**

| Option | Good | Bad |
|---|---|---|
| a. No choice: the original is always the main version | Simple. Strongly supports the local language | A writer who said it better in Indonesian cannot say so |
| b. Writer chooses the main version, default the original | Agency; useful when the writer fixed the Indonesian carefully | Some may pick Indonesian because they think judges prefer it, which signals Javanese is lesser |
| c. Writer ranks all three | Most information | Too much to ask |

**Recommendation: b.** The judge always sees the original next to the chosen version (see below). The judges' guide should say that the language choice does not affect marks, unless BASAibu wants to reward Javanese use. Ask them, because that is a wikithon design decision. "Which version did youth choose, and why" is a good co-design and interview question (R1, R3).

New template field: `main_version` = `jv`, `id` or `en`.

### 7b. Judge view: show the original, not only translations

You are right that showing only Indonesian or English hides the writer's own words and the places where the translation might be wrong.

| Option | Good | Bad |
|---|---|---|
| a. All three side by side in the list | Everything visible | Too wide; slow to scan 40 entries |
| b. List shows the main version, with a "show original" toggle per entry | Fast scanning | Original is one click away and easy to skip |
| c. List shows two lines per entry: the writer's main version and the judge's reading language. The entry page shows all three side by side (stacked on a phone), with unsure words highlighted | Fast to scan, original never hidden, judge decides which reads better | Judges set their reading languages once |

**Recommendation: c.** Each judge ticks the languages they read (for example Javanese and Indonesian). Also add a small button on the entry page: **"The versions don't match"**. It goes to staff, or back to the writer, and the count of mismatches is a direct measure of translation quality for the evaluation (doc 06).

## 8. Topic chart when topics are not preset

| Option | Good | Bad |
|---|---|---|
| Word cloud | Looks lively; familiar | Size is hard to compare; long words look more important; the same idea in three languages or dialects splits into separate words; no counts; poor for screen readers. Widely criticised in data-visualisation practice |
| Sorted bars with counts (today) plus an "Other" bar that opens the list of free-text topics | Accurate, readable, accessible; small numbers are honest | Free-text topics need grouping by staff (see 3.1c) |
| Treemap or bubble chart | Shows grouping | Same reading problems as a cloud, with little gain |
| AI clustering of main asks into themes | Finds topics nobody listed | Opaque. Groups can be wrong, and it moves interpretation away from writers and staff. Better kept for the research analysis after M12 |
| Ranked list of frequent words, from the Indonesian versions | Indonesian evens out dialect spelling; has counts; click to see entries | Loses Javanese words; needs stop-word lists |

**Recommendation: keep sorted bars, add an "Other (n)" bar that expands into the writers' own topics with counts, and let staff merge or promote them.** A mini wikithon has perhaps 10 to 50 entries. At that size a simple, exact chart is better than a cloud, and the main asks list is the real overview. Keep the ranked word list as a "could" for staff, not for judges.

---

## What this changes elsewhere

- **Extension** (folder `extension/`):
  - add `jv.json`;
  - add the `original_lang`, `main_version` and `topic_other` fields;
  - make "draft" fill only empty boxes and never draft into Javanese;
  - plan the judge view with an original column and a mismatch button.
- **Doc 02 (user research):** add questions on choosing self or AI, the main version, and the topic list.
- **Doc 06 (evaluation):** add the mismatch count and the share of each status per language.
- **Doc 09 (responsible AI):** add "the AI never writes the local-language version".

## Suggested build order (when you're ready)

1. Real question and new examples (1).
2. Topic keys with three labels and "Other" (3, 3.1).
3. Three visible boxes, original-language choice, per-language self or draft (4, 5, 6).
4. Trilingual labels (2), once you have checked the Javanese.
5. Main version and judge view with original (7, 7b).
6. "Other" bar in the chart (8).
