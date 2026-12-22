# Harry Potter research addendum

Audited research `c1323c2b2b46d0078e33299a45d42b1494fab90a` · 2026-12-22 UTC. Claude can reconcile these items against the bounded book-canon build. Source keys below are local to this addendum.

## 1. Scope

Seven novels. The amendments below span the first four books and a later disclosure about Hedwig. Each entry identifies its own first chapter. The book 4 opening explicitly switches between an investigation roughly fifty years earlier and Frank’s last night. Preserve that distinction when rendering the events together.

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

| `world-cup-portkey-arrivals` | 4.7 | An unnamed stretch of moor where officials receive arriving Portkey parties and direct them to the campsites. The landing and the gate at Roberts’s cottage are separate places. [Rowling, Goblet of Fire, ch. 7, arrival and registration](https://webapi.entab.info/api/image/TAFS/public/pdf/book16.pdf#page=74) | `world-cup-field-assignments` |

## 4. Events

| ID | Gate and anchor | Atlas description |
|---|---|---|
| `vernon-overhears-potters` | 1.1 · `bakery-near-grunnings` | Returning with his lunch, Vernon hears the group mention the Potters and their son Harry. Back in the office, he hesitates to call home. [HP-A] |
| `vernon-office-door-encounter` | 1.1 · `grunnings` | As Vernon leaves at five, he bumps into a stranger who hugs him in celebration and uses the word Muggle. Leave the stranger unnamed at this disclosure. [HP-A] |
| `cook-reports-arrest` | 4.1 · `hanged-man-pub` | In the earlier investigation, the cook tells the villagers of Frank’s arrest. The report fuels speculation about the gardener. [HP-B, HP-C] |
| `bryce-questioned` | 4.1 · `great-hangleton-police-station` | The next morning Frank maintains his innocence and describes a boy he saw. Distinguish his testimony from the police response and villagers’ judgment. [HP-B] |

### First-year events omitted from chapters 10 and 13

| ID | Chapter and place | Evidence for the build |
|---|---|---|
| `first-levitation-lesson` | 1.10 · Charms lesson, within `hogwarts-castle` | Hermione lifts a feather during Flitwick’s lesson. Ron uses the same charm in the later bathroom rescue. Preserve the order and the separate rooms. [Novel, PDF p. 131](https://canonburyprimaryschool.co.uk/wp-content/uploads/2016/01/Joanne-K.-Rowling-Harry-Potter-Book-1-Harry-Potter-and-the-Philosophers-Stone-EnglishOnlineClub.com_.pdf#page=131), [official charm entry](https://www.harrypotter.com/fact-file/spells/the-levitation-charm) |
| `flamel-card-recognized` | 1.13 · `gryffindor-common-room` | A Chocolate Frog card brings Flamel’s name back to Harry. Hermione then supplies the explanation from a book. Add a link from the common room and distinguish this discovery from the library search. [Novel, PDF pp. 163–165](https://canonburyprimaryschool.co.uk/wp-content/uploads/2016/01/Joanne-K.-Rowling-Harry-Potter-Book-1-Harry-Potter-and-the-Philosophers-Stone-EnglishOnlineClub.com_.pdf#page=164), [official account](https://www.harrypotter.com/features/every-time-books-were-the-real-heroes) |
| `forest-conversation-overheard` | 1.13 · `forbidden-forest` | After the match, Harry follows Snape by broom and listens from a beech tree while Snape and Quirrell speak below. Harry hears only part of the conversation. His conclusion about Snape is an inference. Update the first-year forest card and §2 era description. [Novel, PDF pp. 169–170](https://canonburyprimaryschool.co.uk/wp-content/uploads/2016/01/Joanne-K.-Rowling-Harry-Potter-Book-1-Harry-Potter-and-the-Philosophers-Stone-EnglishOnlineClub.com_.pdf#page=169), [chapter 13 guide](https://www.hp-lexicon.org/source/the-harry-potter-novels/ps/ps13/) |

**`world-cup-field-assignments` · 4.7 · `world-cup-portkey-arrivals`.** Basil checks his list. He directs the Weasleys to Mr Roberts in the first field and the Diggorys to Mr Payne in the second. The parties walk across the moor together and take leave at the first gate. The instructions establish two campsites, without establishing coordinates for either. [Rowling, Goblet of Fire, ch. 7, arrival and registration](https://webapi.entab.info/api/image/TAFS/public/pdf/book16.pdf#page=74)

## 5. Journeys

`world-cup-outward` · Distinguish the boot’s landing from the subsequent walk. The seven travelers from the Burrow meet Amos and Cedric on Stoatshead Hill. All nine share the boot. The return in chapter 10 uses an old tyre and ends on the hill. Keep the two Diggorys off the return passenger list unless separately evidenced. [Scholastic ch. 6](https://www.scholastic.com/hpread/HP_Book4_Chapter_Excerpt.pdf#page=89), [Rowling, Goblet of Fire, ch. 7, arrival and registration](https://webapi.entab.info/api/image/TAFS/public/pdf/book16.pdf#page=74), [ch. 10 return](https://webapi.entab.info/api/image/TAFS/public/pdf/book16.pdf#page=134).

**`detention-unicorn-trail` · book 1 chapter 15.** At a fork in the forest, Hagrid leads Hermione and Harry one way, while Malfoy and Neville take Fang the other way. After Neville’s false alarm, Hagrid switches Harry and Neville. Harry, Malfoy and Fang reach the dead unicorn. Firenze intervenes after Malfoy and Fang flee. Use the forest as the parent for this schematic journey. Do not reuse the later Aragog hollow for its clearing. [Novel, PDF pp. 187–192](https://canonburyprimaryschool.co.uk/wp-content/uploads/2016/01/Joanne-K.-Rowling-Harry-Potter-Book-1-Harry-Potter-and-the-Philosophers-Stone-EnglishOnlineClub.com_.pdf#page=187), [chapter 15 guide](https://www.hp-lexicon.org/source/the-harry-potter-novels/ps/ps15/), [official Firenze entry](https://www.harrypotter.com/fact-file/characters-and-pets/firenze).


Preserve `harry-to-privet-drive` as two modes. Hagrid reports flying over Bristol. The motorbike lands on the road and Dumbledore carries Harry over the low garden wall to the doorstep. The book supplies neither a continuous flight path nor an exact landing pin. [HP-A, HP-D]

### Hedwig’s actual travel party

| Existing journey | Amendment and evidence |
|---|---|
| `summer-car-rescue` (2.3) | Harry passes Hedwig’s cage through the window before leaving. After the car is airborne, Ron opens it and she flies alongside. [Scholastic, chapter 3](https://www.scholastic.com/hpread/HP_Book2_Chapter_Excerpt.pdf#page=43) |
| `second-year-school-trip` (2.5) | Harry and Ron are the only **students** aboard the flying car after King’s Cross. Hedwig is in her cage; when the car ejects its contents near the Willow the cage opens and she flies toward the castle. [Book 2, chapter 5](https://mylor-bridge.eschools.co.uk/storage/secure_download/cXNRQU5iV3QzS2RzMGpDdWZyai9udz09) |
| `knight-bus-to-london` (3.3) | Harry and his luggage ride the bus. Tom reports Hedwig arrived at the Leaky Cauldron a few minutes after Harry. The cage travels with Harry; the owl has a separate arrival. The US text spells the waypoint **Anglesea**, while the British text spells it **Anglesey**. The independent location reference identifies the Welsh island. Preserve the edition alias on `anglesea-waypoint`; the island is the geographic referent, with no exact bus stop or path supplied. [Scholastic ch. 3](https://www.scholastic.com/hpread/HP_Book3_Chapter_Excerpt.pdf#page=54), [British spelling](https://webapi.entab.info/api/image/TAFS/public/pdf/book15.pdf#page=36), [Lexicon place reference](https://www.hp-lexicon.org/place/great-britain-united-kingdom/wales/anglesey/) |

## 6. Codex

**`hedwig` · first 1.5, name at 1.6.** Hagrid buys Harry a snowy owl for his birthday. Harry takes the name from a book he has been reading. Keep the gift at Eeylops; the name need only appear in the following chapter. In 7.4 Hedwig dies in her cage during the aerial escape. Keep that event off the birthday and early journey cards. [Book 1, ch. 6](https://canonburyprimaryschool.co.uk/wp-content/uploads/2016/01/Joanne-K.-Rowling-Harry-Potter-Book-1-Harry-Potter-and-the-Philosophers-Stone-EnglishOnlineClub.com_.pdf#page=71), [official Hedwig entry](https://www.harrypotter.com/fact-file/characters-and-pets/hedwig), [Lexicon on the name](https://www.hp-lexicon.org/thing/a-history-of-magic/), [book 7, ch. 4](https://kvongcmehsanalibrary.wordpress.com/wp-content/uploads/2021/07/harry-potter-and-the-deathly-hallows-j.k.-rowling.pdf#page=53).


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
