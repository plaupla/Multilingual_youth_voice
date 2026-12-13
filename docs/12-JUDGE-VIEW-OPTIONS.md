# 12. Judge view: options for volume and linguistic diversity

*Status: draft for discussion, 13 December 2026. The screens below are from a clickable draft in the prototype (Judges tab). All answers are made up.*

## The problem

BASAibu's challenge says that the **volume and linguistic diversity** of responses make it hard for contributors, staff and judges to **fully comprehend each proposal** or **see patterns emerging across them**.

A chart of topic counts does not help with this. It shows *what* people wrote about, but it hides *who wrote in which language*, and it does nothing to help a judge understand a Banyumasan answer. That leaves three separate needs:

| Need | Question a judge or staff member asks |
|---|---|
| **Patterns across languages** | "Which ideas keep coming up, whatever language they were written in?" |
| **Whose voice is heard** | "Are some language groups missing, or raising different issues?" |
| **Understanding the original** | "What does this dialect word actually mean here?" |

Each option below answers one of these. They are tabs in the same judge page, so they can be built one at a time.

The judge first ticks the languages they read. Labels and translations then follow the interface language if the judge reads it. A judge who ticks only Indonesian sees a translation under every Javanese quote.

<img src="screenshots/judge/header.png" alt="Judge page header with language checkboxes and four tabs" width="640">

---

## A. Ideas across languages

**What it shows.** Answers are grouped by similar idea, not by preset topic. Each group card shows:

- a short name and a one-line summary in the judge's language;
- dialect chips with counts, for example *Banyumasan × 2, Indonesian × 1*;
- the **writer's own sentence** for that idea, in the original language;
- a translation beneath, with its status badge, only if the judge does not read the original;
- *AI suggestion* or *Confirmed by staff*, with a **Confirm** button for staff.

<img src="screenshots/judge/a-ideas-1.png" alt="Idea group 'Counsellors who visit and listen' with three quotes from two Banyumasan writers and one Indonesian writer" width="640">

**How to read it.** In the card above, two Banyumasan writers and one Indonesian writer arrive at the same idea, counsellors who ask rather than punish, from different experiences. A judge sees the pattern and the voices together, and can open any answer in full.

**Helps with:** patterns across languages, and understanding each proposal, because it shows one sentence instead of a whole page.

**How the groups would be made for real.**

1. Group similar ideas using the checked Indonesian versions, so dialect spelling does not split them.
2. The model suggests a name and summary for each group, and picks the matching sentence from each answer.
3. Staff confirm, rename, merge or split the groups before judges see them. The AI suggests; people decide.

| Good | Risks and costs |
|---|---|
| Directly answers "see patterns emerging across them" | Grouping can be wrong or flatten nuance, so staff confirmation is essential |
| Keeps writers' own words visible, not just a summary | Needs a model step after the wikithon closes, plus staff time to review |
| Works for any number of answers; scales better than reading everything | One answer can sit in several groups, which can make counts look bigger |
| Groups emerge from what youth wrote, not from a preset list | Summaries are AI-written; they must be labelled as such |

**Effort:** medium. The interface is simple. The grouping step is the new part. For a pilot with fewer than 50 answers, staff could even group by hand, with the AI as an assistant.

---

## B. Languages and dialects

**What it shows.**

- How many answers came in each language and dialect.
- A grid of **ideas × dialects**: which ideas came from which language groups.

<img src="screenshots/judge/b-languages.png" alt="Bars by dialect and a grid of ideas by dialect" width="640">

**How to read it.** In the example, transport and flexible-school ideas come only from Banyumasan writers. Mentoring comes from Ngoko and Indonesian writers. Nobody wrote in Krama, and there is no English. That is a prompt to ask why: whether a group was not reached, or felt unwelcome, or simply has different concerns.

**Helps with:** whose voice is heard. It turns linguistic diversity into something staff can see and act on, for example by doing outreach before the next wikithon.

| Good | Risks and costs |
|---|---|
| Makes diversity itself visible, which no other view does | Numbers are small; easy to over-read. The page says "for spotting gaps, not statistics" |
| Cheap to build once groups (A) exist | Dialect is self-reported or inferred; labels must be agreed with BASAibu |
| Useful for BASAibu's reporting and for the research | Could expose very small groups (one writer); hide cells below a threshold in public views |

**Effort:** small, once A exists. Without A, it could cross dialects with tags instead.

---

## C. Local words glossary

**What it shows.** Every dialect word that a writer confirmed while checking their drafts, with:

- its dialect;
- its meaning in the judge's language;
- links to the answers that use it.

<img src="screenshots/judge/c-glossary.png" alt="Glossary table of Banyumasan and Ngoko words with meanings and links" width="640">

**How to read it.** Before reading Banyumasan answers, a judge can scan the dozen words that caused uncertainty, such as *cilik-cilikan* (small amounts), *kesusu* (in a hurry) and *inyong* (I). The meanings come from the writers, not from a dictionary or the AI.

**Helps with:** understanding the original. Over several wikithons it becomes a **community-made dialect glossary**, which serves BASAibu's language mission well beyond judging.

| Good | Risks and costs |
|---|---|
| Meanings are confirmed by native-speaker writers | Only covers words the model flagged; misses words it got confidently wrong |
| Grows automatically from the drafting step; no extra work for writers | Needs light moderation (spelling variants, duplicates) |
| A lasting output for BASAibu and the language community | Writers must agree that their confirmed meanings can be reused (consent text) |

**Effort:** small. The data already exists in the drafting step.

---

## D. All answers, with tags as filters

**What it shows.** Every answer as a card with the writer's chosen version, the original and the judge's language. Above the list, tag chips can be clicked to filter:

- staff-set common tags;
- writers' own tags, shown dashed.

<img src="screenshots/judge/d-all-answers.png" alt="Tag filter chips and the list of answers" width="640">

**Helps with:** reading each proposal fully when judging. Tags are useful for finding answers, but they are not the overview.

**Effort:** done in the prototype.

---

## Recommendation

1. **Build A first.** It is the only view that directly shows patterns across languages, which is the core of BASAibu's challenge. For the pilot, staff group the answers with AI help rather than fully automatically.
2. **Add C next.** It is cheap, it helps judges read originals, and it creates something lasting for BASAibu.
3. **Add B when there are enough answers** for gaps to be meaningful (two or more wikithons, or more than about 30 answers).
4. **Keep D** as the reading list, with tags as filters only.

**Built in the prototype (version 3):** all four tabs, and a **staff review** mode. Staff can rename a group, merge groups, move an answer to another group or a new one, and confirm or undo a confirmation; any change clears the confirmation, and a history records who did what. On the wiki only a staff user group would see these tools. Screenshots: `screenshots/judge/e-staff-review.png` and `f-staff-history.png`.

## Questions to test with judges and staff (R1 co-design, R2 usability)

- Do judges trust a group summary, or do they always open the full answers? What would make them trust it?
- Who should confirm groups: staff, judges, or the writers themselves? Letting writers say "yes, that is what I meant" about their group would extend author checking from translations to grouping, which most related tools (where moderators confirm matches after submission) do not do. It also adds a step to the writer flow, so test it before building.
- Is the dialect grid useful, or uncomfortable (does it feel like ranking languages)?
- Would writers be happy for their confirmed word meanings to go into a public glossary?

## About the working name

Earlier names were Tulis Sekali ("write once") and, briefly, "Multi-language Policy Competition". The second described BASAibu's event rather than the tool, and sat close to the already-submitted "Local Language Policy Commons". **Multilingual Youth Voice** is the name used for the project and the repository. It may still change after co-design with young writers.
