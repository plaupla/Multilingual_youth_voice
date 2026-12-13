# 5. Proposed improvements

*Status: draft, 13 December 2026. To be refined through co-design (see the User research plan).*

## Summary

Young people write once, in their own language, and confirm machine drafts of the Indonesian and English. Every entry then reaches judges with a checked Indonesian version and a one-sentence main ask, and staff can see shared themes across entries.

## Improvements by goal

| # | Improvement | Goal | Pain points addressed | Effort |
| --- | --- | --- | --- | --- |
| I1 | Write once: AI drafts Indonesian and English from the local text | 1, 2 | P1, P2 | Medium |
| I2 | Uncertain-word flags with one-tap fixes | 1, 2 | P2, P3 | Medium |
| I3 | Author check before saving, with status badges | 2 | P2 | Low |
| I4 | Main ask field (one sentence) | 1, 2 | P4 | Low |
| I5 | Gentle length guide | 1 | P4 | Low |
| I6 | Optional tags: common tags set per question, plus the writer's own tags | 3 | P5, P6 | Low |
| I7 | Jury page: ideas grouped across languages (checked by staff), languages and dialects, local-words glossary, all answers with tag filters | 2, 3 | P4 | Medium |
| I8 | Shared-priorities view across rounds and regions, with small voices kept visible | 3 | P5, P6 | Medium, later |
| I9 | Dictionary glosses for local terms | 2 | P3 | Low |

## Updated user flow: young person

```mermaid
flowchart TB
    Y1[Opens the question page] --> Y2[Press Respond!]
    Y2 --> Y3[Write title, main ask and response<br/>in own language and dialect]
    Y3 --> Y4[Optional: pick tags or add your own]
    Y4 --> Y5[Press Draft Indonesian and English]
    Y5 --> Y6{Draft available?}
    Y6 -- yes --> Y7[Review drafts and flagged words]
    Y7 --> Y8[Fix flags, edit freely]
    Y8 --> Y9[Tick: I checked the Indonesian]
    Y6 -- no --> Y10[Translate yourself, as today]
    Y10 --> Y9
    Y9 --> Y11[Save]
    Y11 --> Y12[Entry shows badges for each version]
```

## Updated user flow: judge and staff

```mermaid
flowchart TB
    J1[Contest closes] --> J2[Open the judge view]
    J2 --> J3[Read checked main asks in Indonesian]
    J3 --> J4[See ideas grouped across languages and dialects]
    J4 --> J5[Open full entries for the shortlist]
    J5 --> J6[Score and pick winners]
    J6 --> J7[Staff export themes from all entries,<br/>not just winners, for the policy dialogue]
```

## Updated user journeys

Each box is one moment. The colour and the number show how it should feel, from 1 (bad) to 5 (good).

```mermaid
flowchart TB
    subgraph W["1. Write"]
      direction TB
      w1["Writes once in everyday Javanese<br/>feeling 5 of 5"]:::good
      w2["Adds a one-sentence main ask<br/>feeling 4 of 5"]:::good
      w1 --> w2
    end
    subgraph C["2. Check"]
      direction TB
      c1["Sees Indonesian and English drafts<br/>feeling 4 of 5"]:::good
      c2["Fixes a flagged dialect word<br/>feeling 4 of 5"]:::good
      c3["Confirms the Indonesian says what they mean<br/>feeling 5 of 5"]:::good
      c1 --> c2 --> c3
    end
    subgraph A["3. After"]
      direction TB
      a1["Entry shows checked by the author<br/>feeling 4 of 5"]:::good
    end
    W --> C --> A
    classDef good fill:#caecc8,stroke:#2e7d32,color:#1b1b1b
    classDef mid fill:#f9dca4,stroke:#b26a00,color:#1b1b1b
    classDef bad fill:#f9bebe,stroke:#c62828,color:#1b1b1b
```

*Young writer with Multilingual Youth Voice.*

```mermaid
flowchart TB
    subgraph R["1. Reading"]
      direction TB
      r1["Opens the judge view<br/>feeling 4 of 5"]:::good
      r2["Reads every main ask in Indonesian<br/>feeling 5 of 5"]:::good
      r3["Sees ideas across languages<br/>feeling 4 of 5"]:::good
      r1 --> r2 --> r3
    end
    subgraph D["2. Deciding"]
      direction TB
      d1["Opens full entries for a shortlist<br/>feeling 4 of 5"]:::good
      d2["Sees which themes many entries share<br/>feeling 5 of 5"]:::good
      d1 --> d2
    end
    R --> D
    classDef good fill:#caecc8,stroke:#2e7d32,color:#1b1b1b
    classDef mid fill:#f9dca4,stroke:#b26a00,color:#1b1b1b
    classDef bad fill:#f9bebe,stroke:#c62828,color:#1b1b1b
```

*Judge with Multilingual Youth Voice.*

Scores are design targets to test in evaluation, not results.

## Before and after

| Moment | Today | With Multilingual Youth Voice |
| --- | --- | --- |
| Writing | Three versions, or empty boxes | One version plus checking |
| Indonesian version | Present only if the writer had time | Present for every entry, checked by the author |
| Dialect words | Lost or guessed by the reader | Flagged and resolved by the author |
| Judge first pass | Read long entries in mixed languages | Read one-sentence asks in Indonesian |
| Themes | Only winners reach government | Topic counts across all entries |

## What stays the same

- The wikithon cycle, judges, prizes and policy dialogues.
- The page format and past entries.
- Writers can always ignore the drafts and translate themselves.

## Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Writers accept drafts without reading | Require a tick; highlight flagged words; test with think-aloud |
| Drafts quietly shift meaning | Faithful-translation prompt; author check; evaluation per dialect |
| More AI makes local language less used | Local text stays the required, primary version |
| BASAibu cannot maintain it | Build with their IT team; small footprint; documented switch-off |
