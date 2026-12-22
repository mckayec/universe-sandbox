# Harry Potter research addendum

Audited research `c1323c2b2b46d0078e33299a45d42b1494fab90a` · 2026-12-22 UTC. Claude can reconcile these items against the bounded book-canon build. Source keys below are local to this addendum.

## 1. Scope

Seven novels. All additions below first appear in book 1 chapter 1 or book 4 chapter 1. The book 4 opening explicitly switches between an investigation roughly fifty years earlier and Frank’s last night. Preserve that distinction when rendering the events together.

## 2. Structure

Little Hangleton contains the village pub. The Riddle estate overlooks the village and contains the gardener’s cottage. The police station is in the neighboring town of **Great Hangleton**. The relative locations support a schematic grouping only. [HP-B]

## 3. Places

| ID | First | Place and evidence | Events |
|---|---|---|---|
| `grunnings` (correct existing card) | 1.1 | Vernon sees unusual clothes in traffic on the way to work. At lunch he goes across the road for food. A third encounter occurs outside the office building as he leaves at five. The commute sightings have no established location immediately outside Grunnings. [HP-A] | Keep `vernon-commute` as arrival context and add `vernon-office-door-encounter`. |
| `bakery-near-grunnings` | 1.1 | Unnamed bakery across the road from Vernon’s workplace. The conversation takes place outside, as he passes the group on his return. [HP-A] | `vernon-overhears-potters` |
| `hanged-man-pub` | 4.1 | The Hanged Man in Little Hangleton. Villagers hear the Riddles’ cook report Frank’s arrest during the earlier investigation. Their suspicions are attributed to them. [HP-B, HP-C] | `cook-reports-arrest` |
| `great-hangleton-police-station` | 4.1 | Police station in neighboring Great Hangleton. The questioning takes place here. No source gives the route from the estate to the station. [HP-B] | `bryce-questioned` |
| `bryce-gardeners-cottage` | 4.1 | Frank lives in a cottage on the Riddle estate. The cook’s statement about a spare key is a witness’s assertion. [HP-B] | Use as a residence. Keep the questioning at the station and Frank’s death in the main house. |

## 4. Events

| ID | Gate and anchor | Atlas description |
|---|---|---|
| `vernon-overhears-potters` | 1.1 · `bakery-near-grunnings` | Returning with his lunch, Vernon hears the group mention the Potters and their son Harry. Back in the office, he hesitates to call home. [HP-A] |
| `vernon-office-door-encounter` | 1.1 · `grunnings` | As Vernon leaves at five, he bumps into a stranger who hugs him in celebration and uses the word Muggle. Leave the stranger unnamed at this disclosure. [HP-A] |
| `cook-reports-arrest` | 4.1 · `hanged-man-pub` | In the earlier investigation, the cook tells the villagers of Frank’s arrest. The report fuels speculation about the gardener. [HP-B, HP-C] |
| `bryce-questioned` | 4.1 · `great-hangleton-police-station` | The next morning Frank maintains his innocence and describes a boy he saw. Distinguish his testimony from the police response and villagers’ judgment. [HP-B] |

## 5. Journeys

Preserve `harry-to-privet-drive` as two modes. Hagrid reports flying over Bristol. The motorbike lands on the road and Dumbledore carries Harry over the low garden wall to the doorstep. The book supplies neither a continuous flight path nor an exact landing pin. [HP-A, HP-D]

## 6. Codex

Preserve the chapter 1 introduction of Sirius as the person who lent the motorcycle. The official object retrospective describes later uses and relationships together. Apply their later book gates when reusing it. [HP-A, HP-D]

## 7. Open questions

Claude’s research-review file was absent at the check. No answer outstanding there. Retain the base packet’s unresolved schematic locations and the audit checkpoint for further prominent-claim verification.

## 8. Track A additions

Not applicable.

### Sources opened

- HP-A · Rowling, *Sorcerer’s Stone*, chapter 1, printed pages 2–5 and 14–16. [Scholastic excerpt](https://shop.scholastic.com/content/dam/scholastic/kids/pdf/Book%20Excerpts/HarryPotterSorcersStone_Excerpt.pdf)
- HP-B · Rowling, *Goblet of Fire*, chapter 1, opening historical account including the pub, cottage and police station. [BookBrowse excerpt](https://www.bookbrowse.com/excerpts/index.cfm/book_number/564/harry-potter-the-goblet-of-fire)
- HP-C · Secondary book reference for the pub, cook and villagers. Its inferred real-world map position is outside this addendum. [Harry Potter Lexicon, Hanged Man](https://www.hp-lexicon.org/place/great-britain-united-kingdom/england/yorkshire/little-hangleton/hanged-man/)
- HP-D · Official retrospective on the motorcycle’s ownership and uses. [HarryPotter.com](https://www.harrypotter.com/fact-file/objects/sirius-blacks-motorbike)
