# 3. Wireframes, screens and prototype

*Status: version 3, 13 December 2026.*

The clickable prototype is in the repository root (`index.html`) and runs on GitHub Pages. This is **version 3**. Version 2 (built from [doc 11](11-PROTOTYPE-V2-OPTIONS.md)) put every label in two or three languages and showed all three boxes at once; in review it was overwhelming for a young Javanese writer, who could not tell which language to write in. Version 3 keeps the same features but shows **one task at a time** and the interface in **one language at a time**.

It uses the real question from the active Java mini wikithon. The example answers are made up, and no model runs in the page: the drafts were written in advance. The interface Javanese is a draft that needs checking by native speakers.

## Design rules (from the review)

1. **The interface speaks one language at a time.** Javanese by default; *Jawa · Indonesia · English* switch at the top. The question and every saved answer stay in all three languages, as on BASAibu's pages. Trilingual content, single-language interface.
2. **One task per step, revealed in order.** The writer sees only "write your answer" until they press *Next*.
3. **The page follows the chosen language.** The big question and step 1 ("write your answer in …") use the interface language: Javanese by default, Indonesian or English if switched. Step 2 then offers the other two languages. A small link lets the writer answer in another language. The AI never writes the Javanese version.
4. **One short help line per step.** No help text that repeats the label.
5. **Required fields are marked.** Title and answer are required to continue; the main ask is optional but encouraged. In step 2 the other boxes may stay empty, except that a drafted Indonesian version must be ticked as read before saving. Tags are optional.
6. **Each box's labels are in that box's language.** In step 2 the English box says *Title / Main ask / Your answer*, the Indonesian box says *Judul / Permintaan utama / Jawabanmu*, and the interface language sits underneath in small grey text. The writer always knows which language a box is for.
7. **Later steps are visible but greyed out.** Steps 2 and 3 show their names from the start ("Finish: pick tags, or add your own, and save"), so nothing is hidden, but only the current step can be used.

## Screen map

```mermaid
flowchart TB
    Q["Question in Javanese<br/>'See in Indonesian and English' (folded)"] --> W["Step 1: Write your answer in Javanese<br/>title, main ask, answer<br/>small link: easier in Indonesian?"]
    W -->|"Next"| C{"Step 2: Indonesian and English versions"}
    C -->|"Draft them for me, I'll check"| A["Drafts appear with unsure words<br/>tick 'I've read it' (Indonesian required)"]
    C -->|"I'll write them myself"| M["Empty boxes; may stay empty"]
    A -->|"Next"| F["Step 3: Finish<br/>common tags + own tags, which version judges read first"]
    M -->|"Next"| F
    F --> S["Saved answer<br/>three versions side by side with badges"]
    S --> JV["Jury page<br/>Ideas · Languages and dialects · Local words · All answers"]
    JV --> SR["Staff review (staff accounts only)<br/>rename, merge, move, confirm, history"]
```

## Screenshots of the prototype

Taken at phone width (400 px) with the first example (Dewi, *Bis Sekolah Gratis*). The files are in `docs/screenshots/`.

### What the writer sees first

<img src="screenshots/0-start.png" alt="Question and the first step only" width="320">

### Step 1. Write your answer

<img src="screenshots/1-write.png" alt="Javanese title, main ask and answer, with a link to switch to Indonesian" width="320">

### Step 2. Choose how to do the other languages

<img src="screenshots/2-choose.png" alt="Two choices: draft them for me, or write them myself" width="320">

### Step 2. Check the drafts

<img src="screenshots/3-check-drafts.png" alt="Drafts with an unsure word fixed and the Indonesian ticked" width="320">

### Step 3. Finish

<img src="screenshots/4-finish.png" alt="Common tags, own tags, the version judges read first, and Save" width="320">

### Saved answer

<img src="screenshots/5-saved-entry.png" alt="Saved answer with three versions and the mismatch button" width="320">

### Jury page

<img src="screenshots/6-judge-view.png" alt="Jury page, Ideas tab: answers grouped by idea across languages" width="320">

### Staff review

<img src="screenshots/judge/e-staff-review.png" alt="Staff review of one idea group: group name, quotes with Move to, Confirm and Merge into" width="480">

<img src="screenshots/judge/f-staff-history.png" alt="Staff review history" width="480">

## Step 1. Write your answer

```
+--------------------------------------------------------------+
| Pitakonan: Akeh bocah ing Banyumas ...                       |
| > Deleng nang Basa Indonesia lan Inggris                     |
+--------------------------------------------------------------+
| (1) Tulisen jawabanmu nganggo Basa Jawa                      |
| Nganggo basa sing biasa kokanggo saben dina.                 |
| Judul           [_______________________________]            |
| Panjaluk utama  [_______________________________]  12 / 25   |
| Jawabanmu       [                               ]  57 / 200  |
| Luwih kepenak nganggo Basa Indonesia?                        |
| [ Terus -> ]                                                 |
+--------------------------------------------------------------+
```

## Step 2. Indonesian and English versions

```
+--------------------------------------------------------------+
| (2) Versi Basa Indonesia lan Inggris                         |
| Wiki iki nampilna jawaban nang telung basa. Arep kepriwe?    |
| +---------------------------+ +----------------------------+ |
| | Gawekna draf, aku sing    | | Aku nulis dhewe            | |
| | ngecek                    | | Kothak kosong kanggo       | |
| | AI nggawe draf saka       | | kokisi. Oleh dikosongna.   | |
| | tulisanmu. Kowe mbenahi.  | |                            | |
| +---------------------------+ +----------------------------+ |
+--------------------------------------------------------------+
  after "draft": unsure words, Indonesian box [x] I've read it,
  English box [ ] I've read it (if you can), "Change" link

  Basa Inggris                 <- box heading in the interface language
  Title                        <- label in the box's own language
  Judul                        <- interface language, small and grey
  [_____________________]
```

Design notes:

- The choice is one decision for both languages. Every box stays editable after drafting.
- **The AI never writes Javanese.** If the writer switched to Indonesian, the AI drafts English only and the Javanese box is labelled "if you like".
- Saving needs the Indonesian tick only if the Indonesian was drafted.
- *Change* clears the drafts and returns to the two choices; text the writer typed is kept.

## Step 3. Finish

- **Tags.** Six common tags set per question by staff (cost, distance and transport, helping parents at work, early marriage, motivation and mentors, school and teacher quality), shown in the interface language. *+ Your own tags* opens a box for the writer's own tags, separated by commas. Juries see both kinds; own tags that come up often can become common tags in the next round.
- **Which version judges read first** offers only languages with text, defaulting to the original, with one line: the language you pick does not affect marks (default until BASAibu confirms).

## Saved entry

Three columns (stacked on a phone): the original first, the writer's chosen version marked ★, each with a badge: *Original writing*, *Written by the author*, *AI draft, checked by the author*, *AI draft, corrected by the author*, *AI draft, not checked*, or *Not written*. Words the AI was unsure about are highlighted in the original. A **The versions don't match** button sends a report to staff and shows a count.

## Jury page

The jury page answers BASAibu's problem that volume and linguistic diversity make it hard to understand each proposal and see patterns across them. It has four tabs; [doc 12](12-JUDGE-VIEW-OPTIONS.md) explains the options and why.

| Tab | What it shows |
| --- | --- |
| **Ideas** | Answers grouped by idea across languages. Each group has a label and summary in the reader's language, dialect chips, and one quote per answer in the original words, with the translation underneath and its badge. Groups are marked *AI suggestion* or *Confirmed by staff*. |
| **Languages and dialects** | How many answers came in each variety, and an ideas × dialect table, for spotting missing voices. |
| **Local words** | A glossary of dialect words whose meaning writers confirmed while checking drafts. |
| **All answers** | Every answer: the writer's chosen version first, the original, and the reader's language, with tag filters (common and own tags). |

At the top, the reader ticks the languages they read (*I read: Javanese, Indonesian, English*). Labels and translations follow the first language they read.

## Staff review

A switch at the top, *Viewing as: Jury / Staff (review)*, shows what each role sees. On the wiki only accounts in a staff user group would see the staff tools; juries only see the result.

- **Rename** a group (in the language being read).
- **Merge** a group into another.
- **Move** an answer to another group, to a new group (this is how a group is split), or out of all groups.
- **Confirm** a group, or undo a confirmation. Any rename, merge or move clears the group's confirmation, so a person checks it again.
- **History** lists every change with who and when.

The idea groups come from the AI; tags come from the writers. Staff review is about the groups only.

## States to design next

| State | Behaviour |
| --- | --- |
| Model unsure about many words | Show the top 3 flags; suggest a short call-out rather than a wall of yellow |
| Model fails | Empty boxes with a note; writer can translate manually |
| Offensive or unsafe draft | Never auto-filled; flagged to moderators |
| Writer edits the original after drafting | Drafts marked out of date; offer to redraft the boxes not yet edited |
| Slow connection | Draft request runs once on demand, with a progress note |
| Low-end phone | Single column, large tap targets, no heavy scripts |

## Prototype

- Code: `index.html`, `app.js`, `style.css`, `data.js`
- Live (static, everything stays in the browser): `https://<your-username>.github.io/multilingual-youth-voice/`
- With the standalone PHP server (`server/`), the same page drafts the writer's own text with a real model and saves entries and the staff review as JSON files. See the root `README.md`.
- Tested in Chrome at phone width (400 px) and desktop; the layout stacks below 720 px.
