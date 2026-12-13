# 9. Responsible AI

*Status: draft, 13 December 2026. The community rules section will be co-written with the Youth Design Council (workshop W3).*

## What the AI does, and does not do

| Does | Does not |
| --- | --- |
| Drafts an Indonesian and English version of a writer's own text | Write, rewrite or "improve" the writer's ideas |
| Lists words it is unsure about, with possible meanings | Decide what a word means |
| Suggests a topic only if the writer asks (later) | Rank, score or judge entries |
| Runs where BASAibu chooses, named in the consent notice | Send youth writing to any service that trains on it or has no data agreement |

The writer decides what their entry means. Judges decide winners. The model only drafts.

## Principles

1. **The author confirms.** No AI text reaches judges without the author's check, and unchecked drafts are labelled as such.
2. **The local language stays primary.** The local-language text is required and displayed first. AI versions are aids, not replacements.
3. **Visible by default.** Every AI-drafted version carries a badge naming the model and whether the author checked or corrected it.
4. **Fails safe.** If drafting fails or is unsure, the writer translates as today. Nothing is filled in silently.
5. **Measured per dialect.** Quality is reported for each language, dialect and register, and a language is only switched on once it passes an agreed threshold.
6. **Community-governed.** Young people and BASAibu set the rules for AI on their wiki, and can switch it off.
7. **Open.** Code, prompts, evaluation results and failures are published.

## Known risks and mitigations

| Risk | Example | Mitigation |
| --- | --- | --- |
| Mistranslation of dialect words | Banyumasan *cilik-cilikan* ("small amounts") read as "young children" | Uncertain-word flags; dictionary glosses; author check; per-dialect evaluation |
| Register errors | Krama or Balinese Alus misread; models default to casual forms | Test registers separately; flag low-confidence passages |
| Meaning drift | Draft softens or strengthens a demand | Faithful-translation prompt; no summarising; author check |
| Automation bias | Writer ticks "checked" without reading | Highlight flagged words; usability tests with think-aloud; monitor accept-all rates |
| Unequal quality | Better drafts for Javanese than Buginese, so some writers get less help | Publish quality by language; keep manual path equal; prioritise weak languages for improvement |
| Harmful output | Model inserts offensive text | Output filter; never auto-fill flagged output; moderator review |
| Erosion of local language | Writers start drafting in Indonesian to get "better" AI | Local text required; monitor local-text length and share |
| Dependence on one vendor | Model or host disappears | Open-weight models; swappable OpenAI-compatible interface; MinT fallback |

## Human oversight

- **Writers** check and correct every draft they keep.
- **Moderators** handle flagged outputs and complaints.
- **Youth Design Council** reviews quality reports each quarter and can recommend switching a language off.
- **BASAibu** owns the switch.

## Transparency to users

- Short notice on the form, in Indonesian and the local language: what the draft is, where it runs, what is logged, and that it can be ignored.
- Badges on every saved version.
- A public page with the model names, versions, evaluation results and known weaknesses.

## Community rules for AI on the wiki (to be co-written)

Starting points for workshop W3:

1. AI may draft translations; it may not write entries.
2. Judges read author-checked versions; unchecked drafts are marked.
3. AI is never used to judge, rank or filter entries for winning.
4. Writers can ask for their corrections not to be used for improving the tool.
5. The community reviews the AI each year and can switch it off.

## Alignment

- Mozilla's questions on agency ("does it put people in control?") and commons (open infrastructure).
- Indonesia's Personal Data Protection Law on children's data and automated decisions (see `10-PRIVACY.md`).
