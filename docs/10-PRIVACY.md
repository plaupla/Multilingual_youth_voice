# 10. Privacy and data protection

*Status: draft, 13 December 2026. Not legal advice; to be reviewed with BASAibu and, where needed, a lawyer before any live pilot.*

## Summary

Multilingual Youth Voice processes young people's writing, some of them under 18. It sends only the text and language code to the drafting step of BASAibu's wiki, which passes it to the model BASAibu chose, stores nothing extra unless the writer consents, and keeps any research data anonymised.

## Legal context

Indonesia's Personal Data Protection Law (Law No. 27 of 2022) applies. Points that matter here ([FPF overview](https://fpf.org/blog/indonesias-personal-data-protection-bill-overview-key-takeaways-and-context/)):

- **Children's data** is "specific" personal data and needs consent from a parent or guardian. The law sets no age threshold, so treat everyone under 18 as a child.
- Data subjects can access, correct and delete their data, withdraw consent, and object to decisions based solely on automated processing.
- A **data protection impact assessment** is required for high-risk processing, including children's data and new technology.
- Breaches must be notified to data subjects and the authority within **three days**.

BASAibu's existing privacy policy and consent at sign-up remain the base; Multilingual Youth Voice adds a specific notice for drafting and logging.

## Data inventory

| Data | Where | Purpose | Kept |
| --- | --- | --- | --- |
| Entry text (all three versions), username | Wiki database (as today) | Publishing the entry | As per BASAibu policy |
| Text sent for drafting | Wiki server and model provider memory | Producing drafts | Not stored by default |
| Draft vs final text (correction log) | Wiki database | Measuring and improving quality | Only with consent; 24 months, then deleted or anonymised |
| Language, dialect, field name, timestamps | Correction log | Evaluation by dialect | With the above |
| Interview and workshop recordings | Encrypted research storage | User research | Deleted after transcription and checking |
| Research notes and transcripts | Encrypted research storage | Analysis | Pseudonymised; 5 years or per ethics approval |

Never sent to the model: usernames, emails, phone numbers, school names, IP addresses.

## Consent

- **Drafting:** using the *Draft* button is optional. A short notice explains that the text goes to the model service BASAibu chose (named in the notice, such as BASAibu's own machine or a hosted SEA-LION provider under a data agreement) and is not stored unless the writer agrees.
- **Correction log:** a separate, unticked check box: "My corrections may be used, anonymously, to improve this tool." Under-18s: covered by parental consent collected through BASAibu's school and programme processes **(to confirm with BASAibu)**, plus the young person's own choice.
- **Research participation:** separate written consent; parent or guardian consent and child assent for under-18s (see `02-USER-RESEARCH-PLAN.md`).
- Withdrawal at any time, by contacting BASAibu or the project; logged data is then deleted.

## Data minimisation and security

- Text only, no identifiers, sent to the service.
- Service and logs on infrastructure BASAibu controls, in Indonesia where possible.
- HTTPS; access limited to named project and BASAibu staff; encryption at rest for logs and research data.
- No third-party analytics or trackers in the gadget.

## Releasing the dataset

The author-corrected dataset is a key output, so release is cautious:

1. Only entries whose writers consented, and for under-18s whose parents also consented.
2. Remove names, schools, places smaller than a regency, and any personal details in the text; manual review of every record.
3. Release draft and corrected text pairs with language, dialect and register labels only.
4. Licence agreed with BASAibu and the Youth Design Council; withdrawn records removed from later versions.
5. A data statement describing who wrote the data and its limits.

## Rights requests

Requests to access, correct or delete data go to BASAibu's existing contact, forwarded to the project within two working days. Target response: within the timeframes the law requires.

## Impact assessment

Before the Java pilot, complete a data protection impact assessment with BASAibu covering: children's data, the new AI processing, the correction log, and the dataset release.

## Breach response

1. Contain and assess within 24 hours.
2. Notify BASAibu immediately.
3. With BASAibu, notify affected people and the authority within three days.
4. Publish a short incident note once safe.
