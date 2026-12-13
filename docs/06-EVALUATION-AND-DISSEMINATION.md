# 6. Evaluation and dissemination plan

*Status: draft, 13 December 2026. Months are counted from the start of fieldwork.*

## Evaluation questions

| # | Question | Goal |
| --- | --- | --- |
| E1 | How accurate are model drafts, per language, dialect and register? | 2 |
| E2 | Does write-once reduce effort and keep the local text primary? | 1 |
| E3 | Do writers feel in control of their meaning? | 1, 2 |
| E4 | Do judges understand entries faster and more accurately? | 2 |
| E5 | Does the ideas-across-languages view help staff and judges see shared priorities, including ones from smaller dialect groups? | 3 |
| E6 | Can BASAibu run and maintain it? | All |

## Methods and metrics

| Question | Method | Metric | Target (to confirm with BASAibu) |
| --- | --- | --- | --- |
| E1 | Offline test on 50–100 consented past entries per language; native speakers rate each field | Fields rated correct / partly / wrong, by dialect and register | Know where it fails; at least 70% correct for a language before piloting it |
| E1 | Live pilot logs (consented) | Share of draft fields accepted unchanged; edit size; flags used | Tracked per dialect |
| E2 | A/B rounds or before/after: current form vs Multilingual Youth Voice | Time to complete; share of entries with Indonesian filled in; local-text length | Indonesian present in 95%+ of entries; writing time down |
| E3 | Post-task survey and interviews | "The Indonesian version says what I meant" (1–5); System Usability Scale | Median 4+; SUS 70+ |
| E4 | Judge comprehension test: read entries with and without checked main asks, then state each entry's ask | Correct asks; minutes per entry | Fewer misreadings; less time |
| E5 | Staff workshop with the ideas view and staff review after a round | Themes found that were not among winners; usefulness ratings | Qualitative |
| E6 | Handover review with BASAibu IT | Can they deploy, switch off and update it alone? | Yes, documented |

Baselines: the current form, and Wikimedia MinT as a non-LLM translation baseline for E1.

## Test rounds

Months are counted from the start of fieldwork. Java goes first and Bali second. I speak Javanese, so I can run sessions and judge drafts myself, and the Java wiki is the newest, so changes are cheapest there. Bali has the most entries and experienced judges, so it is the right place to check whether the tool works for a language I don't speak, with Balinese co-researchers.

| Round | Month | Where and who | What is tested | Evaluates | Decision it informs |
| --- | --- | --- | --- | --- | --- |
| R0 Understand | 1–2 | Java wiki: 6–8 past writers (Banyumas, Wonosobo), 3 judges, 2 staff. Bali: 2 judges, 2 staff, remote | Nothing new. Today's form and judging, observed with 10 real past entries | Baseline for E2 and E4: writing time, how judges read; pain points | Which problems the build solves first |
| R0b Offline model test | 2–3 | 50–100 consented past Java-wiki entries; 2 native raters (Banyumasan; Ngoko and Krama) | Model drafts against MinT; prompt and dictionary versions | E1 | Which model and prompt; whether Banyumasan is good enough to pilot (70% rule) |
| R1 Co-design | 3 | Youth Design Council: 8–10 writers aged 15–24 from Banyumas and Wonosobo; 3 in-person workshops | The current prototype and paper versions: main-ask box, flags, badges, consent wording, tag list | Early E3; which flags and words help | Gadget v1 specification |
| R2 Usability test | 5 | 10–12 writers who were not council members, and 4 judges; Java, in person; test wiki | Working gadget and judge view. Each writer writes one entry on today's form and one with Multilingual Youth Voice, order swapped. Judges read entries with and without checked main asks | E1, E2, E3, E4 (comparison) | Fixes before going live; go or no-go for the pilot |
| R3 Live pilot | 7–9, timed with a Java mini wikithon | Everyone in one live Java mini wikithon who opts in (expect 50–150 entries); its judges and staff | The full flow in real conditions | E1 from logs, E2, E3 survey, E4 judge interviews, E5 staff ideas workshop | Keep, change or stop; what goes into v1.0 |
| R4 Bali check (should, not must) | 10–11 | Bali: 2–3 Balinese co-researchers, 3–4 judges; 30 consented past entries; a small mini wikithon only if BASAibu schedules one | Balinese drafting with Balinese dictionary glosses; judge view on Bali entries | E1 for Balinese including Alus; E4; E6 | Whether to switch it on for the Bali wiki; what other wikis need |

Go or no-go before the live pilot: the form saves normally with drafting switched off; at least 70% of draft fields rated correct for the dialect; writers' median rating of "the Indonesian says what I meant" is 4 or more in R2. A dialect that misses the bar is piloted with drafting off and flagged as a gap.

## Data analysis plan

Analysis runs at two speeds. During the fellowship, quick analysis after each round feeds design decisions (see "Getting insights quickly" in the User research plan). After Month 12, the full qualitative analysis feeds the academic paper.

Samples are small, so I report descriptive results with confidence intervals and effect sizes rather than chasing significance. The plan for each round is written down before it starts, and any change is logged. Every result is broken down by dialect and register.

| Question | Data | Analysis | Output | When |
| --- | --- | --- | --- | --- |
| E1 Accuracy | Rater scores (correct, partly, wrong) per field; draft and author-final pairs from R2 and R3 | Share correct per field, dialect and register, with 95% bootstrap intervals. chrF++ between draft and author-final text. Flag precision (flagged words authors changed) and recall (changed words that were flagged). Cohen's kappa on 20% double-rated entries | Per-dialect error table with real failure examples | Within 2 weeks of R0b, R2, R3, R4 |
| E2 Effort | R0 and R2 timings; which fields were filled; local-text length; pilot logs | R2 within-person comparison of today's form and Multilingual Youth Voice: median difference, Wilcoxon signed-rank test, effect size r. Pilot against the previous round on the same wiki: share of entries with Indonesian, local-text length (descriptive) | Before and after chart | Within 2 weeks of R2 and R3 |
| E3 Control | Post-task survey (meaning item 1–5, SUS); interviews | Medians and interquartile range; SUS scored the standard way; quick themes from debriefs during the fellowship, full thematic analysis after Month 12 | Scores with linked quotes | Scores within 2 weeks; themes after Month 12 |
| E4 Judge comprehension | Judges write each entry's ask in one sentence, with and without the checked main ask; minutes per entry; scores | Two raters score each written ask against the author's own ask (match, partial, miss), with Cohen's kappa. Paired comparison per judge of correct rate and time. Agreement between judges' scores (Krippendorff's alpha) with and without | Misreading rate with and without | Within 2 weeks of R2 and R3 |
| E5 Patterns | Topic tags; staff workshop notes and ratings | Topic counts per round and region, compared with the themes of winning entries | Topic view and two-page brief | Month 9 |
| E6 Handover | Handover checklist run by BASAibu IT | Pass or fail per step | Handover note | Month 12 |

**Qualitative data.** Interviews and workshops are recorded with consent, transcribed in the language spoken (Javanese or Indonesian) by the research assistant during the fellowship, and pseudonymised. After Month 12, I code them in that language using reflexive thematic analysis (Braun and Clarke): open coding, then themes organised by research question. A Javanese-speaking second coder codes 20% so we can discuss differences, not to compute agreement. Quotes are translated only for publications.

**Bringing it together.** For each evaluation question, one table puts the numbers next to the themes that explain them, for example the edit rate for Banyumasan next to what writers said about flagged words.

**Tools.** Python (pandas, scipy, sacrebleu for chrF++), a shared spreadsheet for rater scores and the insight log, and Taguette (free and open source) for coding. Scripts live in the repository; the data stays on BASAibu storage.

## Fairness checks

- Report every metric by language, dialect, register, gender and school type.
- Pay special attention to Banyumasan, Krama, Balinese Alus and Buginese, where models are known to be weaker.
- Never compare writers by how much they edited; it reflects model quality, not writer quality.

## Outputs

- Top-line findings note after each round
- Open evaluation report, per language and dialect, including failures (Month 12)
- Author-corrected dataset (consented, anonymised; see the Privacy document)
- Research paper, drafted after Month 12

## Dissemination plan

| Audience | What | Channel | When |
| --- | --- | --- | --- |
| BASAibu community and young writers | Illustrated summary in Indonesian and local languages | Wiki pages, Instagram, school sessions | After R3 and R4 |
| Indonesian government partners | Two-page brief on shared themes and on author-checked entries | Policy dialogues, Bappeda, education offices | Months 9 and 12 |
| Other civic and language communities | Open-source tools, deployment guide, how-to video | GitHub, Wikimedia mailing lists, Wikimania | Month 12 |
| NLP researchers | Dataset and per-dialect evaluation | Hugging Face or Mozilla Data Collective, NusaCrowd catalogue, a workshop such as SEALP | Months 11–12 |
| HCI and design researchers | Co-design method and findings | CHI, CSCW or DIS submission; *CoDesign* journal | After Month 12 |
| Mozilla and the cohort | Demos and lessons | Cohort calls, MozFest | Throughout |
| Public | Blog posts and a short talk | Personal site, Mozilla channels, Indonesian media | Every 3 months |

All code under GPL-2.0-or-later (matching MediaWiki), documents under CC BY 4.0, dataset licence agreed with BASAibu and participants.
