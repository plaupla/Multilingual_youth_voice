# 1. Research and current experience

*Status: draft, 13 December 2026. Items marked **(check)** need confirming with BASAibu.*

## Summary

BASAibu's wikithons ask young people a policy question, collect hundreds of entries in about two weeks, and send only the winners on to policy dialogues with government. The entry form asks for every field three times (local language, Indonesian, English), so young writers translate themselves. That burden, and the drift between versions, is the main finding behind Multilingual Youth Voice.

The three goals this project works toward:

1. Make it easier for young people to write clearly and concisely.
2. Help judges and staff understand each entry.
3. Show the patterns and shared priorities across entries.

## 1. The host: BASAibu

| Fact | Detail | Source |
| --- | --- | --- |
| Origin | Started 2011 as a Balinese dictionary wiki (BASAbali), became a civic participation platform | [Wikipedia](https://en.wikipedia.org/wiki/BASABali) |
| Regions | Bali, South Sulawesi, South Kalimantan, NTB, and Java (launched 2026) | [GlobalGiving, June 2026](https://www.globalgiving.org/projects/help-young-people-keep-democracy-strong/reports/) |
| Reach | Over 6 million users since 2014; more than 153,000 young people in dialogues and wikithons; about 60% young women | GlobalGiving, June 2026 |
| Platform | Customised MediaWiki with its own extensions; has asked for MediaWiki programming help | [MIT Solve](https://solve.mit.edu/solutions/74367) |
| Evaluation | SMERU endline study, 30 wikithon series in Bali and South Sulawesi, 6,577 entries | [SMERU](https://basabali.org/wp-content/uploads/2024/10/FINAL-ENDLINE-REPORT-SMERU-ENGLISH.pdf) |
| Policy reach | Over 15 government programmes reflect youth proposals, e.g. Bilik Bakisah safe space (Banjarbaru), a village library (NTB) | GlobalGiving, June 2026 |

## 2. Current website architecture

```mermaid
flowchart TB
    M["basaibu.org<br/>main site in Indonesian and English<br/>about, team, news, links to the wikis"]
    subgraph R["Regional wikis, one per region"]
      direction TB
      B["Wiki Bali<br/>Balinese"]
      S["Wiki Sulsel<br/>Makassarese, Buginese"]
      K["Wiki Kalimantan<br/>Banjar"]
      N["Wiki NTB<br/>Sasak (check)"]
      J["Wiki Jawa<br/>Javanese: Banyumas, Wonosobo"]
      B ~~~ S ~~~ K ~~~ N ~~~ J
    end
    subgraph W["Inside each regional wiki (MediaWiki)"]
      direction TB
      H["Header<br/>interface language, dictionary search,<br/>Create account, Log in"]
      P2["Mini Wikithons<br/>Respond! · Vote and comment ·<br/>Suggest a Question"]
      P1["Past Public Participation Wikithons"]
      P3["Dictionary<br/>local word to Indonesian"]
      P4["Community Spaces"]
      P5["Word Games"]
      P6["About and Our Policies"]
      H ~~~ P2 ~~~ P1 ~~~ P3 ~~~ P4 ~~~ P5 ~~~ P6
    end
    subgraph E["Entry pages"]
      direction TB
      E1["Wikithon: page<br/>the question"]
      E2["WikithonResponse: page<br/>one young person's entry,<br/>title and response in 3 languages"]
      E1 --> E2
    end
    M --> R
    R --> W
    W --> E
```

Observed on the Java wiki (December 2026):

- Header: language selector for the interface (English) and for dictionary search (Javanese → Bahasa Indonesia); Create account; Log in.
- Each mini wikithon shows its question with buttons: **Respond!**, **Vote and comment on response**, **Suggest a Question**, **See Mini Wikithons**.
- Entries use a dedicated page type (`Wikithon:` and `WikithonResponse:` pages seen on Bali and Sulsel).
- Editing is limited to the groups Users, Administrators, trustededitors, jury and privileged. The wiki's own judging group is called "jury".

## 3. How a wikithon runs today

```mermaid
flowchart TB
    A["1. Pick the question<br/>BASAibu, government needs,<br/>youth conference"] --> B["2. Promote<br/>schools, teachers, social media, workshops"]
    B --> C["3. Contest window, about 2 weeks<br/>entries, comments, votes"]
    C --> D["4. Judges score entries<br/>after the window closes"]
    D --> E["5. Winners named<br/>categories, most liked, best comment"]
    E --> F["6. Policy dialogue 1<br/>50+ people, 5 groups, 9 policy tools"]
    F --> G["7. Policy dialogue 2<br/>brief refined, agency commitment"]
    G --> H["8. Implementation"]
```

Recent rounds in Bali: *Aguron-guron* (AI and literacy), 8–20 May 2026, 850 entries ([Makepung Pedia](https://www.makepungpedia.id/pemuda-bali-bahas-pemanfaatan-ai-secara-bijak-dalam-dialog-kebijakan-wikithon-aguron-guron-oleh-basaibu-wiki-bali/)); *Ngirangin Malanjaran* (reducing smoking), 23 July–7 August 2026, 629 entries ([ANTARA Bali](https://bali.antaranews.com/berita/412775/basaibu-wiki-bali-gelar-dialog-kebijakan-i-wikithon-ngirangin-malanjaran)). Judges come from government, universities, practitioners, NGOs and influencers; some Sulsel rounds shortlisted 10 entries for in-person presentations (SMERU).

## 4. Current user flow

### Young person

```mermaid
flowchart TB
    Y1["Hears about the wikithon<br/>Instagram, school, teacher"] --> Y2["Opens the question page"]
    Y2 --> Y3{"Has an account?"}
    Y3 -- no --> Y4["Create account<br/>username + email or phone,<br/>reCAPTCHA, privacy consent"]
    Y4 --> Y5["Confirm email"]
    Y5 --> Y6
    Y3 -- yes --> Y6["Press Respond!"]
    Y6 --> Y7["Title: local language required,<br/>Indonesian optional, English required"]
    Y7 --> Y8["Response: local language required,<br/>Indonesian and English optional"]
    Y8 --> Y9{"Translate it yourself?"}
    Y9 -- yes --> Y10["Write two more versions"]
    Y9 -- no time --> Y11["Leave boxes empty"]
    Y10 --> Y12["Save page"]
    Y11 --> Y12
    Y12 --> Y13["Share for votes, comment on others"]
    Y13 --> Y14["Wait for results"]
```

### Judge and staff

```mermaid
flowchart TB
    J1["Invited to judge"] --> J2["Waits for the contest to close"]
    J2 --> J3["Gets entries<br/>on the wiki or as a file (check)"]
    J3 --> J4["Reads hundreds of entries<br/>in whichever language exists"]
    J4 --> J5["Scores against criteria (check)"]
    J5 --> J6["Shortlist and winners"]
    J6 --> J7["Staff run the policy dialogue with winners"]
```

## 5. Current user journey

Each box is one moment. The colour and the number show how it feels, from 1 (bad) to 5 (good).

```mermaid
flowchart TB
    subgraph D["1. Discover"]
      direction TB
      d1["Sees the question on Instagram or at school<br/>feeling 4 of 5"]:::good
      d2["Opens the wiki on a phone<br/>feeling 3 of 5"]:::mid
      d1 --> d2
    end
    subgraph S["2. Sign up"]
      direction TB
      s1["Creates an account and confirms email<br/>feeling 2 of 5"]:::bad
    end
    subgraph W["3. Write"]
      direction TB
      w1["Writes in everyday Javanese<br/>feeling 4 of 5"]:::good
      w2["Must write an English title<br/>feeling 2 of 5"]:::bad
      w3["Translates to Indonesian and English, or skips<br/>feeling 1 of 5"]:::bad
      w1 --> w2 --> w3
    end
    subgraph A["4. After"]
      direction TB
      a1["Shares for likes and comments<br/>feeling 3 of 5"]:::mid
      a2["Waits; most entries get no feedback<br/>feeling 2 of 5"]:::bad
      a1 --> a2
    end
    D --> S --> W --> A
    classDef good fill:#caecc8,stroke:#2e7d32,color:#1b1b1b
    classDef mid fill:#f9dca4,stroke:#b26a00,color:#1b1b1b
    classDef bad fill:#f9bebe,stroke:#c62828,color:#1b1b1b
```

*Young writer, current wikithon on the Java wiki.*

```mermaid
flowchart TB
    subgraph B["1. Before"]
      direction TB
      b1["Agrees to judge<br/>feeling 4 of 5"]:::good
    end
    subgraph R["2. Reading"]
      direction TB
      r1["Opens hundreds of entries<br/>feeling 2 of 5"]:::bad
      r2["Finds some with no Indonesian version<br/>feeling 1 of 5"]:::bad
      r3["Versions say slightly different things<br/>feeling 2 of 5"]:::bad
      r1 --> r2 --> r3
    end
    subgraph C["3. Deciding"]
      direction TB
      c1["Compares entries without a shared view of themes<br/>feeling 2 of 5"]:::bad
      c2["Picks winners for the dialogue<br/>feeling 4 of 5"]:::good
      c1 --> c2
    end
    B --> R --> C
    classDef good fill:#caecc8,stroke:#2e7d32,color:#1b1b1b
    classDef mid fill:#f9dca4,stroke:#b26a00,color:#1b1b1b
    classDef bad fill:#f9bebe,stroke:#c62828,color:#1b1b1b
```

*Judge, current wikithon.*

Scores are working estimates from the walkthrough and published reports, to be replaced with findings from the user research plan.

## 6. Pain points

| # | Pain point | Who | Evidence |
| --- | --- | --- | --- |
| P1 | Writing three versions of every field | Youth | Entry form on Java and Bali wikis |
| P2 | Versions drift; judges read different content depending on language | Judges | Bali entry *Sampah Upacara*: Balinese, Indonesian and English differ in detail |
| P3 | Unsure of written local language, especially formal register | Youth | SMERU: many young Balinese are not used to speaking Balinese in public |
| P4 | Hundreds of entries in two weeks | Judges, staff | 629–850 entries per Bali round |
| P5 | Themes from non-winning entries disappear | Staff, government | Only winners reach policy dialogues |
| P6 | Entries often similar | Staff | SMERU notes similar entries may reflect the theme or briefing |
| P7 | Short window clashes with exams and holidays | Youth | SMERU |

## 7. Language landscape

- Indonesian local languages are under-resourced in NLP ([Aji et al., 2022](https://arxiv.org/pdf/2203.13357)).
- Models do worse on local languages than Indonesian; Buginese is among the hardest; casual Javanese (Ngoko) is handled better than formal Krama ([LoraxBench, 2025](https://arxiv.org/html/2508.12459v1)).
- Zero-shot LLMs identify Javanese speech levels at only 28–54% accuracy; Javanese→Indonesian works better than the reverse ([Unggah-Ungguh study, 2025](https://arxiv.org/html/2502.20864v2)).
- The Java wiki's questions concern **Banyumas** and **Wonosobo**. Banyumasan ("ngapak") differs from the Solo–Yogya standard most data comes from, so it is the first dialect to test.

## 8. Prior work and related tools

| Tool or work | What it does | Gap for BASAibu |
| --- | --- | --- |
| Polis / [LLM-assisted Polis](https://arxiv.org/html/2306.11932v1) | Clusters opinions by votes on short statements | Not built for long local-language entries or MediaWiki |
| Talk to the City | LLM claim extraction and clustering | Conflates similar ideas ([IE University](https://www.ie.edu/cgc/news-and-events/news/using-ai-to-inform-policymaking-what-we-can-learn-from-3-use-cases-of-talk-to-the-city/)); English-centric |
| Jigsaw Sensemaker | Summarised ~8,000 residents' ideas in Bowling Green | Cloud model; no local-language support |
| [Zhu et al., 2025](https://digitaleconomy.stanford.edu/publication/can-ai-truly-represent-your-voice-in-deliberations-a-comprehensive-study-of-large-scale-opinion-aggregation-with-llms) | 18 LLMs underrepresent minority positions in summaries | Argues for keeping authors in the loop |
| [Benang Merah](https://github.com/bernanda0/benang-merah) | Embeddings group proposals; MediaWiki extension shows similar proposals | Acts after submission; synthetic data |
| [Local Language Policy Commons](https://github.com/ArkFunDev/local-language-policy-commons) | Standalone PHP app; word-overlap matches confirmed by moderators | Acts after submission; staff confirm; synthetic data |
| Wikimedia [MinT](https://www.mediawiki.org/wiki/MinT) | Open machine translation inside MediaWiki | Translation only; no author check |

## 9. Approaches considered

| Approach | Idea | Verdict |
| --- | --- | --- |
| A. Priorities map | Cluster all entries and show themes | Useful later; crowded space; does not help writers |
| B. Reading cards | AI summary card per entry, checked by author | Good, but adds a step after writing |
| C. Sensemaking circles | Trained youth synthesise entries | Strong on power, weak as a tool |
| **D. Write once, check the rest** | **Author writes once; AI drafts Indonesian and English; author confirms** | **Chosen.** Fixes P1–P3 at the source, makes B and A cheaper and more reliable |

## 10. Open questions

1. How do judges receive and score entries today?
2. Which language do writers draft in first: local language or Indonesian?
3. What share of entries leave the Indonesian and English boxes empty?
4. Can BASAibu share past entries for evaluation, and under what consent?
5. Which MediaWiki version and extensions run (see `Special:Version`)?
