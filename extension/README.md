# Multilingual Youth Voice MediaWiki extension (working prototype)

This folder has a working MediaWiki extension. It adds a **"Draft Indonesian and English"** panel to the wikithon response form. A young person writes in Javanese (for example Banyumasan). The extension asks an AI model for Indonesian and English drafts. The writer reads them, fixes them, ticks "I read the Indonesian", and saves. The saved page records how each translation was made.

It runs on Windows with plain PHP. You do not need Docker or Linux.

**Do I need a database?** Not a new one. The extension saves nothing itself: entries are saved as normal wiki pages through the existing form, so they live in the database MediaWiki already uses (SQLite is fine for testing). The extension adds no tables. If you want to try the flow without MediaWiki at all, use the standalone server in `../server/` (PHP 7.4+, no database).

**How it relates to the prototype page.** The extension shows the core step, draft and check, inside BASAibu's existing three-box form, so nothing about how pages are stored changes. The prototype's one-step-at-a-time layout, tags and jury page are the design to build into the extension after co-design with young writers and staff.

```
extension/
├── MultilingualYouthVoice/          the extension (copy this into mediawiki\extensions\)
│   ├── extension.json    settings, API action, script and messages
│   ├── includes/         PHP: API action, model client, demo drafts, hooks
│   ├── modules/          the panel script and styles
│   └── i18n/             English and Indonesian text
├── wiki-pages/           question page, form and templates
│   ├── *.wiki            readable copies of each page
│   └── wiki-pages.xml    the same pages, ready to import
└── screenshots/
```

## What you see

| Question page | Panel after drafting | Saved entry |
|---|---|---|
| <img src="screenshots/1-question-page.png" width="260"> | <img src="screenshots/3-panel-drafted.png" width="260"> | <img src="screenshots/4-saved-entry.png" width="260"> |

The question is a real BASAibu Java wiki question: *"Many children in Banyumas drop out of school for various reasons. In your opinion, what steps can we take to keep the children of Banyumas motivated and enable them to continue their education?"* The Indonesian and Banyumasan versions on the page are working translations, so check them with a native speaker. The sample answer in demo mode is illustrative Banyumasan written for testing, not a real participant's answer.

## How it works

```mermaid
flowchart TB
  A["Young person writes in Javanese<br/>on Form:Respons Wikithon"] --> B["Presses 'Draft Indonesian and English'"]
  B --> C["Browser script calls the wiki's own API<br/>action=youthvoice-draft (logged-in users, rate limited)"]
  C --> D["PHP extension sends the text to the model<br/>the key stays on the server"]
  D --> E["Model returns Indonesian, English<br/>and words it is unsure about"]
  E --> F["Drafts fill the Indonesian and English boxes<br/>unsure words shown with options"]
  F --> G["Writer fixes, ticks 'I read the Indonesian'<br/>and saves the page as usual"]
  G --> H["Page stores status_id / status_en<br/>author, checked, edited or unchecked"]
```

Nothing is saved by the API action. The page is saved only through the normal form, after the writer checks it. If the writer does not tick the Indonesian box, the form will not save.

## Run it on Windows (about 30 minutes)

### 1. Get PHP

Pick one.

- **Plain PHP (recommended).**
  1. Download the PHP 8.3 "VS16 x64 Thread Safe" zip from <https://windows.php.net/download/>.
  2. Unzip it to `C:\php` and add `C:\php` to your PATH.
  3. Copy `php.ini-development` to `php.ini`.
  4. In `php.ini`, remove the `;` in front of these lines: `extension_dir = "ext"`, `extension=curl`, `extension=fileinfo`, `extension=intl`, `extension=mbstring`, `extension=openssl`, `extension=pdo_sqlite`, `extension=sqlite3`.
- **XAMPP.** If you already have XAMPP, use its `C:\xampp\php\php.exe`. In `C:\xampp\php\php.ini`, remove the `;` before `extension=intl`.

You also need a certificate file so PHP can call HTTPS model endpoints. Windows PHP does not ship one.

1. Download `cacert.pem` from <https://curl.se/docs/caextract.html> to `C:\php\cacert.pem`.
2. Set these two lines in `php.ini`:

```ini
curl.cainfo = "C:\php\cacert.pem"
openssl.cafile = "C:\php\cacert.pem"
```

Check that everything is loaded. This command should list all six:

```powershell
php -m | findstr /i "curl intl mbstring openssl pdo_sqlite sqlite3"
```

### 2. Get MediaWiki 1.43 (LTS)

1. Download the latest `mediawiki-1.43.x.tar.gz` from <https://releases.wikimedia.org/mediawiki/1.43/>. The tarball already includes the vendor libraries and ParserFunctions, so you do not need Composer.
2. Unpack it in PowerShell:

```powershell
cd C:\
# use the exact file name you downloaded, e.g. mediawiki-1.43.6.tar.gz
tar -xzf $HOME\Downloads\mediawiki-1.43.6.tar.gz
Rename-Item C:\mediawiki-1.43.6 C:\mediawiki
```

### 3. Add Page Forms and Multilingual Youth Voice

1. Download the Page Forms branch for 1.43: <https://github.com/wikimedia/mediawiki-extensions-PageForms/archive/refs/heads/REL1_43.zip>.
2. Unzip it, rename the folder to `PageForms`, and put it in `C:\mediawiki\extensions\`.
3. Copy this repo's `extension\MultilingualYouthVoice` folder to `C:\mediawiki\extensions\MultilingualYouthVoice`.

### 4. Install the wiki (SQLite, no database server)

```powershell
cd C:\mediawiki
mkdir C:\mw-data
php maintenance\run.php install --dbtype=sqlite --dbpath=C:\mw-data --server="http://localhost:8080" --scriptpath="" --lang=en --pass="choose-a-long-password" "BASAibu Test Wiki" "Admin"
```

This creates `C:\mediawiki\LocalSettings.php`. Open it and add these lines at the end:

```php
wfLoadExtension( 'ParserFunctions' );
wfLoadExtension( 'PageForms' );
wfLoadExtension( 'MultilingualYouthVoice' );

// Start in demo mode: canned drafts, no model, no key.
$wgMultilingualYouthVoiceEndpoint = 'demo';
```

Then update the database and import the question page, form and templates:

```powershell
php maintenance\run.php update --quick
php maintenance\run.php importDump C:\path\to\multilingual-youth-voice\extension\wiki-pages\wiki-pages.xml
php maintenance\run.php rebuildrecentchanges
```

### 5. Start it

```powershell
cd C:\mediawiki
php -S localhost:8080
```

1. Open <http://localhost:8080> and log in as `Admin`.
2. Open **Wikithon:Anak Banyumas tetap sekolah** from the Main Page and press **Respond!**.
3. Paste the demo text from `MultilingualYouthVoice\includes\DemoDrafts.php` (`SAMPLE_TEXT`) into "Respons lengkap", then press **Draft Indonesian and English**. You get full sample drafts with two unsure words to choose between. Any other text gives placeholder drafts in demo mode.
4. Try **Save page** without ticking the Indonesian box. The form stops you. Tick it and save.

Stop the server with Ctrl+C.

### 6. Connect a real model

**SEA-LION API (free trial key).**

1. Get a key from <https://playground.sea-lion.ai>.
2. Replace the demo line in `LocalSettings.php` with:

```php
$wgMultilingualYouthVoiceEndpoint = 'https://api.sea-lion.ai/v1';
$wgMultilingualYouthVoiceApiKey = 'paste-your-key-here';
$wgMultilingualYouthVoiceModel = 'aisingapore/Qwen-SEA-LION-v4.5-27B-IT';
```

To see which model names your key can use, run in PowerShell:

```powershell
curl.exe -H "Authorization: Bearer paste-your-key-here" https://api.sea-lion.ai/v1/models
```

The trial key allows about 10 requests a minute. That is fine for testing, and the "busy" message appears if you go over it.

**Other endpoints.** Any OpenAI-compatible endpoint works by changing the three settings, for example:

- Cloudflare Workers AI (`.../ai/v1`, model `@cf/aisingapore/gemma-sea-lion-v4-27b-it`).
- Ollama on your own machine (`http://localhost:11434/v1`, no key needed for localhost). A 27B model needs a strong GPU, so a small model is only good for testing the plumbing.

**Optional settings.**

```php
$wgMultilingualYouthVoiceTimeout = 90;                 // seconds to wait for the model
$wgMultilingualYouthVoiceLanguageName = 'Javanese';    // used in the prompt
$wgMultilingualYouthVoiceGlossary = [                  // community words the model should know
	'nyong' => 'saya (Banyumasan)',
	'ora' => 'tidak',
];
$wgDebugLogGroups['MultilingualYouthVoice'] = 'C:\mw-data\youthvoice.log'; // model errors
```

Never commit `LocalSettings.php` with a real key to GitHub.

## What the status values mean

| Value | Shown on the page | When |
|---|---|---|
| `author` | ✍ Written by the author | The writer typed that language themselves, with no AI draft |
| `checked` | ✓ AI draft, checked by the author | AI draft, writer ticked the box and changed nothing |
| `edited` | ✎ AI draft, corrected by the author | AI draft, writer ticked the box and changed something, including picking another meaning for an unsure word |
| `unchecked` | ⚠ AI draft, not checked by the author | English only: AI draft and the writer did not tick the English box |

`draft_model` records which model made the drafts, so judges and researchers can compare later.

## How it fits BASAibu's real wiki

- The field names (`title_local`, `main_ask_local`, `response_local`, `_id`, `_en`) are our guesses. BASAibu's real form uses its own names, so the script's field names and the template need to match theirs (one find-and-replace in `modules/ext.youthVoice.js`).
- The panel goes wherever the form has `<div id="multilingual-youth-voice-panel"></div>`. If that div is missing, the panel appears under the local-language box.
- The script loads only on Special:FormEdit and action=formedit pages, and does nothing on forms without these fields.
- It needs MediaWiki 1.39 or newer.

## Tested

Tested here on MediaWiki 1.43.13 with PHP 8.3 and Page Forms REL1_43, using SQLite and `php -S`. The tests were:

- the demo mode;
- a stand-in OpenAI-compatible server, which checked the request format, Bearer key, JSON parsing with code fences, unsure-word swaps, the save block and the saved status values;
- the API refusing logged-out users.

It has **not** yet been run against the real SEA-LION API (no key here) or on Windows. Those are your first two tests.

## Not built yet

- A judge view (`Special:MultilingualYouthVoiceJudge`) listing entries by status. The template already stores what it needs.
- A per-wiki consent notice page and an opt-out.
- Logging drafts for research (off by design until the consent and privacy plan in docs 09 and 10 is agreed with BASAibu).
