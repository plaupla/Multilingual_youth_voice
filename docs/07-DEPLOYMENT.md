# 7. Deployment guide

*Status: draft, 13 December 2026. Part A and the standalone server work today. The MediaWiki extension runs on a test wiki (MediaWiki 1.43, PHP 8.3). Parts C–E describe the planned pilot and are untested.*

## Part A. Prototype on GitHub Pages

Requirements: a GitHub account. No build step.

1. Create a **public** repository named `multilingual-youth-voice`.
2. Upload every file in this folder (keep `docs/` and `pipeline/`).
3. **Settings → Pages** → Source: *Deploy from a branch* → `main`, `/ (root)` → Save.
4. Open `https://<your-username>.github.io/multilingual-youth-voice/` after about a minute.

To run locally: open `index.html` in a browser, or run `python3 -m http.server 8000` in the folder and open `http://localhost:8000`.

## Part A2. Standalone server (no MediaWiki, no database)

Requirements: PHP 7.4 or newer with the `json`, `mbstring` and `curl` extensions. No Composer, no database.

1. In the project folder run `php -S localhost:8000 server/router.php` and open `http://localhost:8000`.
2. Without a model, the page works like the GitHub Pages version, but entries and the staff review are saved in `server/data/` as JSON files.
3. To draft the writer's own text, copy `server/config.example.php` to `server/config.php` and set `endpoint`, `api_key` and `model` (for example the SEA-LION API, or Ollama on the same computer). Settings can also come from environment variables such as `MYV_ENDPOINT`.
4. On a shared server, set `staff_key`, and put `data_dir` outside the web folder. The included `.htaccess` files block the data folder and settings on Apache.

## Part B. Local development on Windows

No Linux server and no Docker are needed. All development runs on a Windows laptop with plain PHP.

1. Install PHP for Windows (or use XAMPP's PHP) and Git for Windows.
2. Install MediaWiki with SQLite, Page Forms and ParserFunctions as in `extension/README.md`, then import the question page, form and templates from `extension/wiki-pages/wiki-pages.xml`. Later, copy the Java wiki's real entry template and form (export them with Special:Export, with BASAibu's agreement).
3. Model for development: use a SEA-LION API trial key on synthetic text, or install Ollama for Windows and pull a small open model to work offline.
4. Put the extension in `extensions/MultilingualYouthVoice`, add `wfLoadExtension( 'MultilingualYouthVoice' );` to `LocalSettings.php`, and add the settings below.
5. Run the offline test script (Python, works on Windows):

   ```
   python pipeline\draft_translation.py samples.jsonl drafts.jsonl --base-url https://api.sea-lion.ai/v1 --model <model-name>
   ```

Without Docker, XAMPP (Apache, PHP and MySQL) with a MediaWiki download also works. It is fine for development but slower to reset.

## Part C. What runs where in the pilot

| Piece | Where it runs | Who sets it up |
| --- | --- | --- |
| Gadget (JavaScript, CSS) | The writer's browser; stored as wiki pages | A wiki administrator |
| MultilingualYouthVoice extension (PHP) | BASAibu's existing MediaWiki server, whatever its operating system | BASAibu IT, with me |
| Model endpoint | Option A, B or C below | BASAibu decides |

| Model option | Hardware | Cost | Privacy |
| --- | --- | --- | --- |
| A. SEA-LION API (AI Singapore) | None | Free trial key, 10 requests a minute | Text goes to AI Singapore. For development and tests |
| B. Cloudflare Workers AI, SEA-LION v4 27B | None | About US$0.35 per million input tokens and US$0.56 per million output; a few dollars for a 1,000-entry pilot | Text goes to Cloudflare; needs a data agreement |
| C. Self-hosted Ollama or vLLM | A BASAibu machine with a GPU (Windows or Linux), or a rented GPU | Hardware or rental | Best: text stays with BASAibu |

Settings in `LocalSettings.php`:

| Setting | Meaning |
| --- | --- |
| `$wgMultilingualYouthVoiceEndpoint` | Model URL, for example `https://api.sea-lion.ai/v1` or `http://localhost:11434/v1` |
| `$wgMultilingualYouthVoiceApiKey` | The model key; stays on the server and is never sent to the browser |
| `$wgMultilingualYouthVoiceModels` | Model per language, for example `jv` and `ban` |
| `$wgMultilingualYouthVoiceRateLimit` | Drafts per user per hour |
| `$wgMultilingualYouthVoiceLogEnabled` | `true` only after the consent notice is live |

## Part D. Wiki changes (pilot, needs an administrator)

1. Check `Special:Version` for the MediaWiki version, Page Forms, Gadgets and Echo.
2. **Extension:** BASAibu IT copies `MultilingualYouthVoice` into `extensions/`, loads it in `LocalSettings.php` with the settings above, and checks `Special:Version` lists it.
3. **Template:** add the fields `main_ask_local`, `main_ask_id`, `main_ask_en`, `tags`, `own_tags`, `main_version`, `status_id`, `status_en`, `draft_model` to the entry template, and matching inputs to the Page Forms form. Existing fields stay.
4. **Gadget:** create `MediaWiki:Gadget-MultilingualYouthVoice.js` and `MediaWiki:Gadget-MultilingualYouthVoice.css`, then add this line to `MediaWiki:Gadgets-definition`:

   ```
   * MultilingualYouthVoice[ResourceLoader|dependencies=mediawiki.api]|MultilingualYouthVoice.js|MultilingualYouthVoice.css
   ```

   Start with the gadget **off by default** and turn it on for test accounts only.
5. **Consent notice:** add the drafting and data-use notice to the form, naming where the model runs (see `10-PRIVACY.md`).
6. **Judge view:** `Special:MultilingualYouthVoiceJudge`, given to the wiki's jury user group.

## Part E. Pilot rollout and rollback

| Step | Check |
| --- | --- |
| 1. Internal test with BASAibu staff | Drafts appear; saving works with drafting off |
| 2. Youth Design Council test on a practice question | Usability and consent wording |
| 3. Enable for one live mini wikithon | Monitor errors and response time daily |
| 4. Review with BASAibu after the round | Decide whether to continue |

**Rollback:** turn off drafting in the settings, or remove the gadget from `MediaWiki:Gadgets-definition` (or set it to off). The form returns to its current behaviour immediately; saved entries keep their fields.

## Hardening checklist

- HTTPS on the wiki; model key only in server settings; data agreement in place if the model is hosted outside BASAibu
- Rate limits per user through MediaWiki
- Correction log off until consent text is live; encrypted at rest; retention as in `10-PRIVACY.md`
- Model and extension updates tested on synthetic data first
- Daily backup of the correction log; documented switch-off
