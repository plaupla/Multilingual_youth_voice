# Multilingual Youth Voice

**Write once in your own language. Be understood in all three.**

Multilingual Youth Voice is a prototype for youth policy wikithons run in Indonesian local languages, designed around BASAibu's regional wikis.

Live demo: `https://<your-username>.github.io/multilingual-youth-voice/`

<img src="docs/screenshots/0-start.png" alt="The writing page in Javanese, with the question and step 1" width="300">

## The problem

On BASAibu's wikis, young people answer policy questions in Javanese, Balinese, Buginese and other local languages. The entry form asks for every field **three times**: in the local language, in Indonesian and in English.

- Young writers translate themselves if they have time. Versions drift apart, and writing in your mother tongue costs three times the effort.
- Judges read whichever version exists. With hundreds of entries in many dialects, staff and judges struggle to understand each proposal and to see patterns across them.

## The idea

Two changes, one for each side of the wikithon:

1. **Young writers write once, then check.** They write in the language they use every day. For the other two versions they choose: write them themselves, or let an open model, run under the community's control, draft them. The model never writes the local-language version. It flags words it is unsure about, often dialect words, and the writer fixes them and confirms before saving.
2. **Juries see ideas across languages.** Answers are grouped by idea across languages and dialects, each in the writer's own words next to a translation the writer checked. Staff review the AI's groups before juries rely on them.

## How it works

```mermaid
flowchart TB
    Q["Question in the writer's interface language<br/>Javanese, Indonesian or English"] --> W["1. Write your answer<br/>in the language you use every day"]
    W --> C{"2. The other two versions"}
    C -->|"Draft them for me, I'll check"| A["Model drafts Indonesian and English<br/>never the local language<br/>unsure words flagged"]
    C -->|"I'll write them myself"| M["Writer fills the boxes<br/>or leaves them empty"]
    A --> K["Writer fixes flagged words<br/>and ticks 'I've read the Indonesian'"]
    K --> F["3. Finish<br/>tags (common + own), which version judges read first"]
    M --> F
    F --> S["Saved entry<br/>each version labelled: original, written by the author,<br/>AI draft checked, AI draft corrected"]
    S --> G["AI suggests idea groups across languages"]
    G --> R["Staff review<br/>rename, merge, move, confirm"]
    R --> J["Jury page<br/>Ideas · Languages and dialects · Local words · All answers"]
```

## Screenshots

### Young writer

| 1. Write once | 2. Choose how to do the other versions | 2. Check the drafts |
| --- | --- | --- |
| <img src="docs/screenshots/1-write.png" alt="Step 1: title, main ask and answer in Javanese" width="250"> | <img src="docs/screenshots/2-choose.png" alt="Step 2: draft them for me, or write them myself" width="250"> | <img src="docs/screenshots/3-check-drafts.png" alt="Drafts with a flagged dialect word fixed and the Indonesian ticked" width="250"> |

| 3. Finish | Saved entry |
| --- | --- |
| <img src="docs/screenshots/4-finish.png" alt="Common tags, own tags and the version judges read first" width="250"> | <img src="docs/screenshots/5-saved-entry.png" alt="Three versions side by side with how each was made" width="250"> |

### Jury and staff

**Ideas across languages.** Each group shows the writers' own words in their dialect, with a checked translation.

<img src="docs/screenshots/judge/a-ideas-1.png" alt="An idea group with quotes from Banyumasan and Indonesian writers" width="600">

| Languages and dialects | Local words glossary |
| --- | --- |
| <img src="docs/screenshots/judge/b-languages.png" alt="Answers by dialect and an ideas by dialect grid" width="380"> | <img src="docs/screenshots/judge/c-glossary.png" alt="Dialect words with meanings writers confirmed" width="380"> |

**Staff review.** Staff check the AI's groups before juries see them as confirmed. Every change is recorded.

| Review a group | History |
| --- | --- |
| <img src="docs/screenshots/judge/e-staff-review.png" alt="Group name, quotes with Move to, Confirm and Merge into" width="420"> | <img src="docs/screenshots/judge/f-staff-history.png" alt="Staff review history" width="340"> |

## Try it

The page uses the real question from BASAibu's active Java mini wikithon, about school drop-out in Banyumas. The interface starts in Javanese; switch to Indonesian or English at the top.

1. Pick **Dewi** under *Coba conto* (Try an example) and press *Terus* (Next).
2. Choose *Draft them for me, I'll check*. The draft misreads *cilik-cilikan* ("small", as in small grants) as "young children": pick the right meaning and tick the Indonesian.
3. Pick tags, choose which version judges read first, and save.
4. Open **Juri** to see ideas across languages, then switch *Viewing as* to *Staff* to review groups.

## Three ways to run it

| | What it is | Needs | Start |
| --- | --- | --- | --- |
| **Static demo** | The prototype page. Built-in examples only; everything stays in the browser | A browser | Open `index.html`, or GitHub Pages |
| **Standalone server** (`server/`) | The same page, drafting the writer's own text with a real model and saving entries and staff review as JSON files | PHP 7.4+ with `json`, `mbstring`, `curl`. No Composer, no database | `php -S localhost:8000 server/router.php` |
| **MediaWiki extension** (`extension/`) | Adds draft-and-check to BASAibu's existing Page Forms entry form; entries stay normal wiki pages, no new tables | MediaWiki 1.39+ with Page Forms | See `extension/README.md` |

All three use the same rule: the model drafts Indonesian and English from the writer's text, never the local language, and nothing it writes is saved until the writer has checked it. The model can be any OpenAI-compatible endpoint, such as the SEA-LION API or a self-hosted Ollama.

## Repository

| Path | What it is |
| --- | --- |
| `index.html`, `style.css`, `app.js`, `data.js` | The prototype page, with the real question and made-up example entries. No build step |
| `server/` | Standalone PHP server: `api.php`, `lib.php`, `router.php`, `config.example.php`. Saved data goes in `server/data/`, which git ignores |
| `extension/` | MediaWiki extension, plus the question page, form and templates to import |
| `pipeline/draft_translation.py` | Untested sketch for drafting past entries in bulk, for model evaluation |
| [`docs/`](docs/README.md) | Research, user research plan, wireframes, architecture, evaluation, deployment, roadmap, responsible AI, privacy, and review notes |

## Honest limits

- The question is real; the example entries are made up for this demo.
- The interface Javanese and the example Javanese are drafts that need checking by native speakers.
- The static demo runs no model: its drafts, including their deliberate mistakes, were written by hand. The server and extension have been tested with a stand-in model, not yet with SEA-LION on real entries.
- The idea groups in the demo were made by hand to show what AI-suggested groups would look like.
- Not affiliated with BASAibu or any other organisation yet.

## Publish on GitHub

1. Create a new **public** repository named `multilingual-youth-voice`.
2. Upload every file and folder in this folder, keeping the structure.
3. **Settings → Pages**: *Deploy from a branch*, `main`, `/ (root)`, Save.
4. After a minute the demo is live at `https://<your-username>.github.io/multilingual-youth-voice/`.

Never commit `server/config.php`; it holds the model key. `.gitignore` already excludes it.

## Licence

Code: GPL-2.0-or-later, to match MediaWiki. Documentation: CC BY-SA 4.0.
