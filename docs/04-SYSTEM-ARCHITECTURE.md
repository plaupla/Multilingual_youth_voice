# 4. System architecture

*Status: proposed design, 13 December 2026. Nothing here is deployed yet.*

## Principles

1. **Add, don't replace.** Extend BASAibu's existing Page Forms entry form; keep the stored page format.
2. **Community-controlled AI.** Open-weight Southeast Asian models (SEA-LION first). BASAibu chooses where the model runs, the consent notice names it, and youth writing never goes to a provider that trains on it.
3. **Switch-off-able.** If drafting is down or turned off, the form works exactly as today.
4. **Inside BASAibu's own stack.** A gadget for the interface and a small PHP MediaWiki extension for the server side. No separate service or Linux server to run: the extension lives on the wiki server BASAibu already has.
5. **No new database.** Entries stay ordinary wiki pages. The extension adds no tables of its own; the consented correction log is a file. The standalone version stores everything as JSON files.

## Two ways to run it

| | MediaWiki extension (`extension/`) | Standalone server (`server/`) |
| --- | --- | --- |
| Who it is for | BASAibu's live wikis: the real integration path | Reviewers, co-design sessions and other communities without MediaWiki |
| Requirements | MediaWiki 1.39+ with Page Forms (BASAibu already runs MediaWiki and its database) | PHP 7.4+ with the `json`, `mbstring` and `curl` extensions. No Composer, no database |
| Where entries are saved | Normal wiki pages through the existing form | One JSON file per entry in `server/data/entries/` |
| Staff review | Planned special page, staff user group only | Saved to `server/data/review.json`; optional staff key |
| Model | Any OpenAI-compatible endpoint; demo mode without one | The same; without one, only the built-in examples get drafts |
| Start it | Copy into `extensions/`, one line in `LocalSettings.php` | `php -S localhost:8000 server/router.php` |

Both use the same prompt and the same rule: the model drafts Indonesian and English, never the local language, and nothing it writes is saved until the writer has checked it.

## Components

Read from top to bottom: the writer's browser, BASAibu's wiki server, and the model the wiki calls.

```mermaid
flowchart TB
    subgraph Browser["1. Writer's browser, phone or laptop"]
      direction TB
      F["Existing entry form<br/>Page Forms"]
      G["Multilingual Youth Voice gadget<br/>JavaScript and CSS, stored as wiki pages"]
    end
    subgraph Wiki["2. BASAibu MediaWiki server, PHP, already running"]
      direction TB
      API["api.php<br/>the wiki's own API"]
      EXT["MultilingualYouthVoice extension, PHP<br/>draft API, dictionary glosses,<br/>rate limit, keeps the model key"]
      JP["Judge view<br/>special page in the extension"]
      DB[("Wiki pages, existing database<br/>entries with new fields;<br/>consented correction log as a file")]
    end
    subgraph Model["3. Model endpoint, BASAibu picks one"]
      direction TB
      M["A. SEA-LION API<br/>B. Cloudflare Workers AI<br/>C. Self-hosted Ollama or vLLM"]
    end
    G -- "adds Draft button" --> F
    F -- "draft requests and page saves" --> API
    API --> EXT
    EXT -- "OpenAI-compatible call" --> M
    EXT -- "saves pages and consented log" --> DB
    DB -- "judges read checked asks" --> JP
```

| Component | Role | Technology (proposed) |
| --- | --- | --- |
| Entry form | The three-box form writers already use | Page Forms (exists) |
| Gadget | Adds the main-ask box, *Draft* button, flags, check boxes and status badges | MediaWiki Gadgets; plain JavaScript and CSS |
| Form template | Stores new fields: main ask, tags, per-language status | Wiki template edit |
| MultilingualYouthVoice extension | API module that takes the local-language text, adds dictionary glosses, calls the model and returns drafts and flags; judge view; correction log | PHP MediaWiki extension on BASAibu's existing wiki server |
| Model endpoint | Runs the open model | SEA-LION API, Cloudflare Workers AI, or self-hosted Ollama or vLLM; all OpenAI-compatible, chosen by one setting |
| Dictionary lookup | Adds glosses for known local words to the prompt | Export from BASAibu's dictionary pages |
| Correction log | Draft against final text, only with consent | A JSON-lines file on the wiki server; no new database tables |
| Jury page | Ideas across languages, languages and dialects, local words, all answers with tag filters | Special page in the extension |
| Staff review | Rename, merge, move and confirm idea groups, with a history of who did what | Same special page, visible to a staff user group only |

## Draft-and-check flow

Blue steps are the writer, grey steps are the wiki, purple is the model.

```mermaid
flowchart TB
    s1["1. Writer writes title, main ask and response<br/>in their own language"]:::writer
    s2["2. Writer presses<br/>Draft Indonesian and English"]:::writer
    s3["3. Wiki checks login and rate limit,<br/>adds dictionary glosses"]:::wiki
    s4["4. Model drafts Indonesian and English<br/>and lists words it is unsure about"]:::model
    q1{"Draft came back?"}:::wiki
    s5["5. Writer sees drafts,<br/>fixes flagged words, edits freely"]:::writer
    s5b["Writer translates themselves,<br/>as today"]:::writer
    s6["6. Writer ticks<br/>I checked the Indonesian"]:::writer
    s7["7. Page saved with all three versions<br/>and a badge on each"]:::wiki
    q2{"Writer agreed to<br/>share corrections?"}:::wiki
    s8["Draft and final text<br/>saved to the correction log"]:::wiki
    s9["Nothing else is stored"]:::wiki
    s1 --> s2 --> s3 --> s4 --> q1
    q1 -- yes --> s5 --> s6 --> s7
    q1 -- "no, or too slow" --> s5b --> s7
    s7 --> q2
    q2 -- yes --> s8
    q2 -- no --> s9
    classDef writer fill:#cce3fd,stroke:#1565c0,color:#1b1b1b
    classDef wiki fill:#e0e0e0,stroke:#616161,color:#1b1b1b
    classDef model fill:#e4deff,stroke:#5e35b1,color:#1b1b1b
```

Behind step 3, the gadget calls `api.php?action=youthvoice-draft` with the language, dialect, title, main ask and text. The extension sends the prompt to the model; the key never reaches the browser. The correction log uses `action=youthvoice-log`.

## Data model (added template fields)

| Field | Values | Notes |
| --- | --- | --- |
| `main_ask_local` | text | New, optional, under 25 words suggested |
| `main_ask_id`, `main_ask_en` | text | Drafted, then checked |
| `tags` | common tags set per question by staff | Optional |
| `own_tags` | the writer's own tags, comma-separated | Optional |
| `main_version` | `jv` / `id` / `en` | Which version judges read first; does not affect marks |
| `status_id` | `author` / `checked` / `edited` / `unchecked` | Shown as a badge |
| `status_en` | same | |
| `draft_model` | model name and version | For transparency |

Existing fields (title and response in three languages, affiliation/category) stay unchanged.

## Model choice

- Shortlist: SEA-LION and Sahabat-AI (open, Southeast Asian focus), plus one general multilingual open model as a baseline. Wikimedia MinT as a non-LLM baseline.
- Pick per language using the evaluation plan. Different languages may use different models.
- Prompting: faithful translation, no summarising, list uncertain words with options, output JSON. See `pipeline/draft_translation.py`.

## Model hosting options

| Option | Hardware | Cost | Privacy | Best for |
| --- | --- | --- | --- | --- |
| A. SEA-LION API (AI Singapore) | None | Free trial key, 10 requests a minute | Text goes to AI Singapore; check their terms and name them in the consent notice | Development and offline tests |
| B. Cloudflare Workers AI, SEA-LION v4 27B | None | About US$0.35 per million input tokens and US$0.56 per million output; a 1,000-entry pilot costs a few dollars | Text goes to Cloudflare; needs a data agreement | The pilot, if BASAibu has no suitable machine |
| C. Self-hosted Ollama or vLLM | A BASAibu machine with a GPU, Windows or Linux, or a rented GPU in Indonesia | Hardware or rental | Best: text stays with BASAibu | Long term |

The choice is BASAibu's, made before the pilot together with the data protection impact assessment. Switching is one setting, so the pilot can start on B and move to C later.

## Failure handling

| Failure | Behaviour |
| --- | --- |
| Model down or slow | Gadget shows "Drafting is unavailable, you can translate yourself"; form works as today |
| Model returns malformed output | Retry once, then no draft |
| Draft contains unsafe content | Not shown; logged for moderators |
| Unsupported language or dialect | No draft; writer translates manually; gap logged |

## Security

- Drafting goes through the wiki's own API, so only logged-in users can call it, with MediaWiki's rate limits.
- The model key stays in the server settings and is never sent to the browser.
- No account data goes to the model; only the text and language code.
- HTTPS everywhere; logs rotated; correction log encrypted at rest.
