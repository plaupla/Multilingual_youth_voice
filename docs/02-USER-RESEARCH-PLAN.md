# 2. User research plan: interviews and co-design

*Status: draft, 13 December 2026. Lead researcher: Ulfa Octaviani. Months are counted from the start of fieldwork (Month 1), because the start date is not fixed yet. To be refined with BASAibu in the first weeks of the fellowship.*

## Purpose

Understand how young people write wikithon entries today and how judges read them, then design the write-once form and checking step **with** young writers rather than for them. Fieldwork runs on the Java wiki first (Banyumas and Wonosobo), where I can work in Javanese; Bali follows as a check in Months 10–11.

## Research questions

| # | Question | Goal it serves |
| --- | --- | --- |
| RQ1 | How do young people write an entry today: in which language first, on which device, with what help? | 1 |
| RQ2 | What makes writing in the local language easy or hard (register, dialect, spelling, confidence)? | 1 |
| RQ3 | How do judges read, compare and score entries, and where do they get stuck? | 2 |
| RQ4 | How should an AI draft be shown so young writers feel in control, not corrected? | 1, 2 |
| RQ5 | What do young people think the community's rules for AI on the wiki should be? | All |
| RQ6 | What would help staff and judges see shared priorities without losing small voices? | 3 |

## Participants

| Group | Where | Number | Recruitment |
| --- | --- | --- | --- |
| Young writers, 15–18 (SMA/SMK) | Banyumas and Wonosobo | 8–10 | Through BASAibu, partner schools and teachers (MGMP) |
| Young writers, 19–30 (students, working youth) | Banyumas and Wonosobo | 4–6 | BASAibu community, campus groups |
| Judges | Government, universities, NGOs | 4–6 on the Java wiki; 3–4 on the Bali wiki in Months 10–11 | Through BASAibu |
| BASAibu staff and IT team | Java team; Bali team (remote) | 3–5 | Direct |
| Youth Design Council | Banyumas and Wonosobo | 8–10 (from the writers above) | Invitation after interviews, paid |
| Balinese co-researchers | Bali | 2–3 native speakers | Through BASAibu, paid; Months 10–11 only |

Aim for balance by gender, school type, urban or rural, and comfort with the local language (confident, unsure, rarely used).

## Methods

### Phase 1. Understand, round R0 (Months 1–2)

1. **Contextual interviews with writers (45 min).** Ideally at school or home, on their own phone. Ask them to show how they wrote a past entry.
2. **Think-aloud on the current form (20 min).** Write a short response to a practice question while talking through decisions.
3. **Judge interviews (45 min) and observation** of a judging session if BASAibu allows.
4. **Staff interviews** on running wikithons, moderation and reporting to government, including 2 Bali staff by video call.
5. **Entry analysis.** With permission, review 100–200 past Java-wiki entries: languages used, empty boxes, length, how much the versions differ.

### Phase 2. Co-design, round R1 (Month 3)

Three in-person workshops with the Youth Design Council, 2 hours each:

| Workshop | Activities | Output |
| --- | --- | --- |
| W1. Writing today | Journey mapping; "worst and best moment" cards; sort pain points | Shared journey map and priorities |
| W2. What the AI should do | The current prototype on phones, plus paper versions to cut up; role-play writer and judge; rank options for flagging uncertain words | Interaction design choices |
| W3. Rules for AI on our wiki | Scenario cards (wrong translation, offensive draft, data reuse); vote and discuss | Draft community AI rules (see the Responsible AI document) |

### Phase 3. Test and iterate (Months 5–11)

| Round | Month | Who | What is tested |
| --- | --- | --- | --- |
| R2 Usability test | 5 | 10–12 Java writers who were not in the workshops; 4 judges | The working tool on a test wiki. Each writer writes one entry on today's form and one with Multilingual Youth Voice; judges read entries with and without checked main asks |
| R3 Live pilot | 7–9 | Everyone in one live Java mini wikithon who opts in; its judges and staff | The full flow in real conditions |
| R4 Bali check | 10–11 | Balinese co-researchers and 3–4 Bali judges, on 30 consented past entries | Balinese drafting and the judge view in a language I don't speak |

What is measured in each round, the go or no-go rule, and the analysis are in the Evaluation and dissemination document.

## Getting insights quickly

Design decisions cannot wait for a full thematic analysis, so each round uses rapid methods, and the academic analysis comes later.

| When | Method | Who | Output |
| --- | --- | --- | --- |
| After every session | 20-minute debrief on a fixed template: surprises, problems seen on the prototype, best quotes, ideas | Me and the research assistant | One debrief sheet per session |
| During each round | Insight log in a shared spreadsheet: insight, evidence (which sessions, how many people), confidence (seen once, several times, by most), prototype element it affects, decision, status | Me | A living list of insights tied to decisions |
| During usability tests | Issue tracker spreadsheet: one row per problem, one column per participant, severity 1–3 | Me and the research assistant | Ranked list of usability problems |
| End of each round | Half-day affinity mapping of debrief sheets, with council members and BASAibu staff when possible | Everyone involved | Clustered findings and agreed design changes |
| Within a week of each round | Two-page top-line findings note in Indonesian and English | Me | Shared with BASAibu; starts the next build round |
| After Month 12 | Reflexive thematic analysis of all transcripts for the academic paper | Me, with a second coder on 20% | Paper themes; not needed for design decisions |

Recordings are transcribed during the fellowship by the research assistant, so the full analysis can start right after Month 12.

## From findings to design

Each part of today's prototype has a question attached. The answer decides whether it stays, changes or goes in the next build round.

| Prototype element now | What we need to learn | Rounds | If we find… | …we change |
| --- | --- | --- | --- | --- |
| Write screen in the local language, with "everyday language is fine" | Do writers start in the local language or in Indonesian? | Phase 1, W1 | Most draft in Indonesian first | Allow writing in Indonesian and drafting the local version, with the local text still author-written |
| Main-ask box (one sentence) | Can writers state their ask in one sentence? Does it help judges? | W2, R2 | Writers find it hard | Add examples and a sentence starter; make it optional |
| Draft button and drafts | Are drafts good enough per dialect? Do writers read them? | R0b, R2, R3 | Banyumasan drafts often wrong | Pilot Banyumasan with drafting off; add dictionary glosses first |
| Flagged words with options | Which flags help; how many before it feels like a test? | W2, R2 | Too many flags overwhelm | Show the top 3, as in the prototype's "states to design" |
| "I checked" tick | Do writers tick without reading? | R2 think-aloud | Ticking without reading | Ask the writer to confirm the main ask in Indonesian instead of a bare tick |
| Status badges | Do judges notice and trust them? | R2, R3 | Judges ignore them | Simplify to two states: checked, not checked |
| Judge view with topic counts | Does it change how judges read and shortlist? | R2, R3 | Judges still open every entry | Make the main-ask list the default first pass; keep full entries one tap away |
| Topic list | Are the topics the ones young people would use? | W1, W2 | Topics don't fit | Co-design the topic list per question with the council |
| Consent notice | Do young people and parents understand it? | W3, R2 | Confusion about where text goes | Rewrite with the council; add a picture of where the text goes |

Findings can also change the wikithon itself. Changes to discuss with BASAibu: asking the question in the local language first; adding the main ask to the judging criteria; giving every writer short feedback, not only winners; and leaving room around exams in the contest window.

## Accessibility and inclusion

- Materials in Indonesian and the local language; sessions in the participant's preferred language.
- Plain-language consent forms and visual summaries, drawing on accessible-information practice from the Dara project.
- Phone-first activities; data costs covered.
- Mixed-confidence groups with care, so less confident speakers are not silenced.

## Ethics and consent

- Ethics review before fieldwork (through a university partner or an independent review board) and agreement with BASAibu.
- Participants under 18: written consent from a parent or guardian plus the young person's own assent.
- Voluntary; can stop at any time; no effect on wikithon judging.
- Recordings only with consent; stored encrypted; deleted after transcription and checking. Transcripts are pseudonymised. See the Privacy document.
- Compensation: a fair payment or phone credit per session, agreed with BASAibu.

## Before the LOI deadline: a mini study

Five 20-minute conversations with young people who write in a local language.

1. Have you ever written something online in your local language? How did it feel?
2. If you had to write a policy idea in Javanese, would you start in that language or in Indonesian? Why?
3. *(Show the current three-box form.)* What would you do here?
4. *(Show the Multilingual Youth Voice prototype.)* Try the first example and fix the flagged word. What did you think?
5. Would you trust the Indonesian draft? What would make you trust it more?

Record only notes, with consent, and report only what was actually said.

## Outputs

- Top-line findings notes after each round
- Research report with journey maps and personas
- Co-designed interaction patterns for the write-once form
- Draft community rules for AI on the wiki
- Anonymised, consented transcripts for the paper, analysed after Month 12
