# 8. Roadmap, timeline and milestones

*Status: draft, 13 December 2026. Months are counted from the start of the fellowship work (Month 1). Milestones will be revised with BASAibu and Mozilla in the first weeks.*

## Timeline

Research rounds (R), development rounds (D) and analysis, month by month. Each development round finishes just before the research round that tests it.

```mermaid
gantt
    title Multilingual Youth Voice, Months 1 to 12
    dateFormat  YYYY-MM-DD
    axisFormat  M%-m
    tickInterval 1month
    section Research
    R0 Understand                 :r0, 2001-01-01, 2001-02-28
    R0b Offline model test        :r0b, 2001-02-01, 2001-03-31
    R1 Co-design workshops        :r1, 2001-03-01, 2001-03-31
    R2 Usability test             :r2, 2001-05-01, 2001-05-31
    R3 Live Java pilot            :r3, 2001-07-01, 2001-09-30
    R4 Bali check                 :r4, 2001-10-01, 2001-11-30
    section Development
    D0 Local wiki, test script    :d0, 2001-01-01, 2001-02-28
    D1 Gadget, PHP extension v1   :d1, 2001-03-15, 2001-04-30
    D2 Fixes, consent, judge view :d2, 2001-06-01, 2001-06-30
    D3 Pilot support              :d3, 2001-07-01, 2001-09-30
    D4 Balinese setup, v1.0       :d4, 2001-10-01, 2001-11-30
    section Analysis
    Quick analysis R0, R0b        :a0, 2001-03-15, 14d
    Quick analysis R2             :a2, 2001-06-01, 14d
    Quick analysis R3             :a3, 2001-10-01, 21d
    Report, dataset, handover     :a4, 2001-12-01, 2001-12-31
    Handover                      :milestone, m1, 2001-12-31, 0d
```

The years in the code are placeholders so the chart can count months; the axis shows M1 to M12.

## Milestones and deliverables

| Months | Milestone | Deliverables | Done when |
| --- | --- | --- | --- |
| 1–3 | Understand and co-design, in Java | R0 findings, offline model results per dialect, Youth Design Council formed, gadget v1 specification | Top-line findings shared with BASAibu |
| 4–6 | Build and usability test | Gadget and PHP extension v1, R2 results, install on BASAibu's test wiki | BASAibu signs off the test wiki |
| 7–9 | Live Java pilot | One Java mini wikithon using it, judge view used by judges, draft community AI rules | Pilot ran without data loss; results published |
| 10–12 | Bali check, release and handover | Balinese setup and R4 findings, v1.0 release, evaluation report, consented dataset, MozFest session | BASAibu IT can install and switch it off alone |
| After 12 | Academic paper | Full thematic analysis and paper submission | Paper submitted |

## Development plan by round

| Round | Months | What I build | Ready when | Tested in |
| --- | --- | --- | --- | --- |
| D0 Setup | 1–2 | Local MediaWiki on my Windows laptop (Docker Desktop) with Page Forms and a copy of the Java entry form. Offline drafting script: prompt, dictionary glosses, JSON output, run against the SEA-LION API and MinT. Banyumasan word list v1 | The script drafts 100 past entries and fills the raters' spreadsheet | R0b |
| D1 Core | 3–4 | Gadget v1 (JavaScript and CSS): main-ask box, Draft button, flagged words with options, "I checked" ticks, status badges. PHP extension v1: an API module that calls the chosen model, keeps the key on the server, and applies a rate limit and timeout. New template and form fields | A full entry can be drafted, checked and saved on the local wiki, and the form still saves with drafting off | R2 |
| D2 Pilot-ready | 6 | Fixes from R2. Consent notice. Opt-in correction log (a file, no new database tables). Jury page v1: ideas across languages with staff review, all answers with badges and tag filters. Interface messages in Indonesian and English. Install on BASAibu's test wiki | BASAibu staff sign off on the test wiki | R3 |
| D3 Pilot support | 7–9 | Bug fixes only, a daily error check, and an export script for anonymised logs | The pilot ends without data loss | R3 |
| D4 Release | 10–11 | Balinese settings and dictionary glosses, checked with Balinese co-researchers. Judge view v2 from pilot findings. Tests, README, release v1.0 on GitHub, handover runbook | BASAibu IT installs it and switches it off alone | R4, E6 |

## Scope and capacity

Twelve months is tight for research, building and analysis together, so the scope is set in tiers.

- **Must:** R0 to R3 on the Java wiki; gadget and PHP extension; evaluation report; handover.
- **Should:** R4 in Bali; languages-and-dialects view and local-words glossary; consented dataset release.
- **Could, only if ahead:** speech input; more languages.
- **Later, after Month 12:** full thematic analysis and the academic paper.
- **Won't:** Sundanese (BASAibu has no Sundanese wiki), a separate app, fine-tuning a model.

Rough split of my time: about 35% research sessions and recruitment, 35% building, 20% quick analysis and reporting, 10% Mozilla cohort and sharing. A part-time Javanese-speaking research assistant (about one day a week, from the project budget) helps with recruitment, transcription and debriefs.

If I am behind at the end of R2: R4 becomes a desk review of 30 Bali entries with Balinese co-researchers, and the judge view stays a simple sorted list.

## After the fellowship

- BASAibu runs the tools on its wikis, with the extension maintained alongside its other custom extensions.
- Offer the extension to other MediaWiki-based language communities and Wikimedia affiliates.
- Grow the dataset with each wikithon, with consent.
- Seek follow-on funding for more languages (Buginese, Makassarese, Banjar, Sasak) and for speech input.

## Dependencies

| Dependency | Needed by | Owner |
| --- | --- | --- |
| Ethics approval | Month 1 | Lead researcher |
| Access to past entries, with consent | Month 1 | BASAibu |
| Admin access on a test wiki | Month 4 | BASAibu IT |
| Choice of model hosting and a data agreement with the provider | Month 6 | BASAibu, lead researcher |
| A Java mini wikithon scheduled in Months 7–9 | Month 5 | BASAibu |
