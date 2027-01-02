# Bible Plus — 典外書卷來源與資料說明

以下保留 Bible Extension 的來源、版本及翻譯覆蓋說明。Bible Plus 的使用與測試指令請參閱 [README.md](README.md)。

## Rights and software-license boundary

The application-code license does not license the bundled scripture texts. See [NOTICE.md](NOTICE.md). Source credits do not by themselves authorize full-text redistribution. Existing public-domain status and third-party rights remain unchanged.

Edition copyright notices and permission-record limitations for CUV, RCUV and
CNV are detailed in [NOTICE.md](NOTICE.md#chinese-bible-edition-notices) and shown
in the Info dialog using `static/js/content-rights.js`. The inherited files have
not been modified or authenticated against original copyright pages. This
project has no documented full-text redistribution grant for RCUV or CNV.
Each bundled extension language file has a `source.rightsNotice`; the validator
requires it. Info displays the notice with translator/edition credits and
available rights links. Unprepared titles do not claim a content licence.

## Dropdown catalog

The extension dropdown follows the user-requested categories and the main book
lists in Wikipedia’s [聖經](https://zh.wikipedia.org/zh-tw/聖經), [次經](https://zh.wikipedia.org/wiki/次經) and
[偽典](https://zh.wikipedia.org/wiki/偽典), consulted 2026-10-26.

- 天主教及東正教增收書卷: 12 entries for shared additional books and separately navigable additions (including the Letter of Jeremiah, incorporated into Catholic Baruch).
- 東正教增收書卷: five additional entries — 1 Esdras, 3 and 4 Maccabees, Psalm 151 and the Prayer of Manasseh. Orthodox traditions differ; 4 Maccabees can be an appendix.
- 舊約次經: the remaining 2 Esdras entry. This is a navigation placement, not a claim that every Orthodox tradition excludes it.
- 新約次經: the nine listed works/collections, retaining the seven Ignatian letters as one collection.
- 典外書卷 / 偽經: 22 entries, retaining existing readable works and adding the named works in the main pseudepigrapha lists. The War Scroll represents the explicitly named Dead Sea Scrolls example; the whole manuscript collection is not duplicated as a book.

The source’s 黑馬福音 link redirects to 黑馬牧人書, so it appears only once under
新約次經. 水徒行紀採 Dowling 1908 年英文版；埃及人福音採希臘文作品的歷史引文殘篇。Baruch and 2 Baruch,
and the Epistle of Barnabas and Gospel of Barnabas, remain distinct works.
These are navigation categories, not a universal judgment of canonical status.
The two denominational groups precede the remaining apocrypha groups and are
relative to the existing 66-book collection, not complete denominational Bibles.
Shared books appear once. No texts were downloaded for this regrouping.

### Ordering review (2026-10-26)

- Shared additional books follow the relative order in the [Catholic canon list](https://www.usccb.org/sites/default/files/flipbooks/catechism/36/index.html): Tobit, Judith, Esther additions, 1–2 Maccabees, Wisdom, Sirach, Baruch (followed here by the separately selectable Letter of Jeremiah), then Daniel additions. Daniel additions follow the Catholic sequence: Prayer/Song in chapter 3, Susanna in 13, Bel and the Dragon in 14; Greek arrangements can differ.
- The Orthodox group is an editorial history → psalm/prayer → appendix sequence, not a universal Orthodox table of contents. [OCA’s canon discussion](https://www.oca.org/questions/scripture/canon-of-scripture) and [Essential Orthodox Christian Beliefs, pp. 100–102](https://www.oca.org/cdn/PDFs/2023-0609-EOCB.pdf) document the broader collection and variations. 4 Maccabees is marked as an appendix and placed last. Keeping 2 Esdras under 舊約次經 does not imply it is absent from every Orthodox Bible; Esdras numbering also varies by tradition.
- The nine 新約次經 entries are principally [Apostolic Fathers writings](https://www.oca.org/orthodoxy/the-orthodox-faith/church-history/second-century/the-apostolic-fathers), not additional Catholic/Orthodox New Testament canonical books. The list groups Clement together, Ignatius and Polycarp next (with Polycarp’s martyrdom), then Didache, Barnabas, Hermas and Papias. This is editorial navigation, not a prescribed reading sequence or chronological order.
- Pseudepigrapha keep Enoch 1–3 together, then related patriarchal narratives/testaments, prophetic material, psalms/oracles/War Scroll, and gospels. 水徒行紀 remains last as a modern work. This broad category includes writings from different periods and traditions, not a single canon or literary series.

There are 49 readable extension entries. The 2026-10-27 import added 30 English works and six existing Chinese editions, without generating translations. See [the per-book source audit](CONTENT_STATUS.md) for all 49 entries.

## Current translation coverage

**Seventeen bundled extension books have Traditional Chinese AI/machine-translation drafts matching the available text of the bundled English sections.** Structural validation passes, but the full bilingual completeness check does not: 26 readable books still lack Chinese. This confirms coverage and passage alignment, not independent scholarly review. The reader retains its missing-content fallback if a translation cannot be loaded.

| Work                                               | English sections | Chinese sections saved |
| -------------------------------------------------- | ---------------: | ---------------------: |
| Tobit / 多比傳                                     |               14 |                     14 |
| Judith / 猶滴傳                                    |               16 |                     16 |
| Additions to Esther / 以斯帖記補編                 |                6 |                      6 |
| 1 Maccabees / 馬加比一書                           |               16 |                     16 |
| 2 Maccabees / 馬加比二書                           |               15 |                     15 |
| Wisdom of Solomon / 所羅門智訓                     |               19 |                     19 |
| Sirach / 便西拉智訓                                |               51 |                     51 |
| Book of Jubilees / 禧年書                          |               50 |                     50 |
| 1 Enoch / 以諾一書                                 |              109 |                    109 |
| 2 Enoch / 以諾二書                                 |               68 |                     68 |
| 3 Enoch / 以諾三書                                 |               54 |                     54 |
| Apocalypse of Abraham / 亞伯拉罕啟示錄             |               33 |                     33 |
| Life of Adam and Eve / 亞當和夏娃生平              |               64 |                     64 |
| Testaments of the Twelve Patriarchs / 十二族長遺訓 |              142 |                    142 |
| 1 Esdras / 以斯拉續篇上卷                          |                9 |                      9 |
| 2 Esdras / 以斯拉續篇下卷                          |               16 |                     16 |
| 2 Baruch / 巴錄二書                                |               87 |                     87 |

The machine-readable current counts are in `static/data/coverage.json`. Sections are not always canonical chapter numbers: see edition notes below. The seventeen existing Chinese drafts are AI translations of the cited English, **not** a published translation, not translated directly from ancient manuscripts, and not independently scholarly reviewed. Proper-name transliterations and difficult textual readings need review.

## Sources and editions

Eight English works were extracted from [StudyLight's Pseudepigrapha collection](https://www.studylight.org/historical-writings/pseudepigrapha.html), retaining only the historical translation and its source attribution in the distributable JSON, not the site's modern introductions. Each book JSON carries its exact URL, edition credit, retrieval date and raw source SHA-256.

| Work                  | English edition                                                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| Tobit                 | [World English Bible Classic, Tobit 1–14](https://ebible.org/eng-web/TOB01.htm)                            |
| Judith                | [World English Bible Classic, Judith 1–16](https://ebible.org/eng-web/JDT01.htm)                           |
| Additions to Esther   | [World English Bible Classic, Esther (Greek), extracted additions A–F](https://ebible.org/eng-web/ESG.htm) |
| 1 Maccabees           | [WEB Classic, 1 Maccabees 1–16](https://ebible.org/eng-web/1MA01.htm)                                      |
| 2 Maccabees           | [WEB Classic, 2 Maccabees 1–15](https://ebible.org/eng-web/2MA01.htm)                                      |
| Wisdom of Solomon     | [WEB Classic, Wisdom 1–19](https://ebible.org/eng-web/WIS01.htm)                                           |
| Sirach                | [WEB Classic, Sirach 1–51 with prologue](https://ebible.org/eng-web/SIR01.htm)                             |
| Jubilees              | R. H. Charles, APOT vol. 2, 1913                                                                           |
| 1 Enoch               | R. H. Charles, APOT vol. 2, 1913                                                                           |
| 2 Enoch               | W. R. Morfill, edited by R. H. Charles, 1896                                                               |
| 3 Enoch               | Hugo Odeberg, 1928                                                                                         |
| Apocalypse of Abraham | G. H. Box with J. I. Landsman, 1918                                                                        |
| Life of Adam and Eve  | L. S. A. Wells, APOT vol. 2, 1913                                                                          |
| Twelve Patriarchs     | R. H. Charles, APOT vol. 2, 1913                                                                           |
| 1 Esdras              | [World English Bible Classic, 1 Esdras 1–9](https://ebible.org/eng-web/1ES01.htm)                          |
| 2 Esdras              | [World English Bible Classic, 2 Esdras 1–16](https://ebible.org/eng-web/2ES01.htm)                         |
| 2 Baruch              | R. H. Charles, APOT vol. 2, 1913                                                                           |

The historical English editions are presented by the hosts as public domain; that designation should not be read as a worldwide rights opinion. In particular, the 1928 Odeberg edition can have different status in countries using the translator's life plus a term. [WEB's publisher explicitly dedicates its text to the public domain](https://ebible.org/eng-web/copyright.htm); the new Chinese translation is not called the World English Bible.

Published Traditional Chinese editions were found in Christian Literature Council's _基督教典外文獻：舊約篇_, including [volume 1 (Enoch)](https://www.cclc.org.hk/product/基督教典外文獻：舊約篇-第一冊/) and [volume 4 (Jubilees and Testaments)](https://www.cclc.org.hk/product/基督教典外文獻：舊約篇-第四冊/). No permission to reproduce those modern translations was established, so their full text is not bundled. The user's approved fallback is an explicitly labelled AI translation.

### Editorial details and known limitations

- 1 Enoch follows the source's split 91a / 91b, so it has 109 reader sections covering the 108 numbered chapters.
- 2 Enoch uses the 68-chapter Morfill text as transcribed by the host, not later 73-chapter arrangements. The original 1896 edition places 22:1–3 in manuscript A’s apparatus on printed page 27, so the main text begins chapter 22 at verse 4. This is an editorial arrangement, not a lost download; see the [original edition](https://archive.org/details/bookofsecretsofe00morf/page/27). Other gaps and manuscript distinctions remain as printed, not silently renumbered.
- 3 Enoch includes lettered sections and 48 A–D. All 54 sections (408 passages, including headings) now have Chinese drafts. Source order, repeated verse numbers, and the alternative passages in 48 C are retained. The divine-name lists in 48 B and 48 D retain their source transliterations, with surrounding explanations translated. Conflicting numerical readings are not silently reconciled. The host transcription is not Odeberg’s entire critical apparatus.
- Apocalypse of Abraham includes a title section plus chapters 1–32. Its source is unversed prose; the reader labels it as text, not invented Bible verse numbers.
- Life of Adam and Eve is the 51-chapter **Latin Life** plus the source's Slavonic appendix, chapters 28–40. It is not the distinct _Conflict of Adam and Eve with Satan_. Some source combined verse numbers remain within a passage.
- The Twelve Patriarchs have twelve separately titled testaments with their own chapter numbering. Source manuscript gaps in Zebulun 4, Gad 2 and Joseph 19 are retained. Benjamin 5:5's truncated ending was restored from the [parallel Charles transcription](https://www.earlychristianwritings.com/text/patriarchs-charles.html) and recorded in `source.repairs`.
- 1 Esdras is a separate nine-chapter work (448 verses), not the canonical book of Ezra. Its own wording, names and verse divisions are preserved rather than harmonized with Ezra, Nehemiah or Chronicles.
- 2 Esdras combines the existing 5 Ezra (chapters 1–2), 4 Ezra (3–14) and 6 Ezra (15–16) files in chapter order, preserving every English and Chinese passage unchanged, including all 140 verses of chapter 7. The old book IDs redirect to the corresponding chapter of `2-esdras`. These naming conventions do not rename canonical Ezra or Nehemiah. Source URLs, credits and original download hashes remain in the reading JSON files. Downloaded source snapshots have been removed; the app uses the prepared reading files.
- 2 Baruch includes all 87 source chapters, including the letter.
- Source headings, bracketed readings and editorial marks are retained where available. These editions differ from modern critical editions. Structural validation is not a scholarly verification of every reading.

## Data and maintenance

`static/data/<book>.en.json` and `<book>.zh-Hant.json` contain:

- `id`, bilingual `title`, `language`, and `source` provenance;
- `chapters`: ordered objects with stable `id`, display `label`, `section`, and `verses`;
- `verses`: source `number` and plain `text`; `preface` and `paragraph` are special labels, not invented verse numbers.

Chinese chapter IDs and passage numbers must match the corresponding English chapter exactly. Partial translations include only finished chapters and carry `translationStatus`; never insert empty placeholders. The JSON files in `static/data/` are the authoritative saved translation progress. Resume missing chapters by comparing Chinese chapter IDs with the English files; retain existing translated chapters.

```sh
python3 scripts/validate_data.py
node --check static/js/main.js
# Release gate: deliberately fails while any Chinese book is incomplete.
python3 scripts/validate_data.py --require-complete
```

Temporary HTML downloads, translation batch copies, and one-time import/assembly scripts were removed after verifying that every saved translation passage was already present in `static/data/`. Source URLs, edition credits, original download hashes, and documented corrections remain in the book JSON files. Keep `scripts/validate_data.py` for ongoing data and translation checks.

Browser visual/interaction testing has not been completed: the Browser runtime reported no connected browsers. JavaScript syntax and corpus alignment checks are available independently.

## Canonical English translation: WEB British Edition

The 66 canonical books use World English Bible British Edition (WEBPB), the
Protestant edition distributed by [eBible.org](https://ebible.org/find/show.php?id=engwebpb).
The publisher dedicates the text to the public domain and permits redistribution.
The World English Bible name remains a trademark identifying faithful copies.

The official verse-per-line archive was downloaded on 2026-10-25. Its source
notice identifies the 2020 stable text edition. Source metadata and SHA-256
checksums remain in each reading file under `static/data/web/`; the downloaded
archive and publisher-page snapshot have been removed. For archive verification
or reimport, supply an official [WEBPB VPL archive](https://ebible.org/Scriptures/engwebpb_vpl.zip)
to `scripts/import_web.py --archive /path/to/engwebpb_vpl.zip` (add `--check`
to verify without writing). The importer checks the retained hashes.
All 66 books and 1,189 chapters are included. The 31,103 verse entries preserve
five blank source entries (Luke 17:36; Acts 8:37, 15:34, 24:7; Romans 16:25),
which the app marks as unavailable rather than filling or silently renumbering.
The VPL export excludes notes, formatting and noncanonical headings.

Chapter-picker labels in `static/data/chapter-labels.zh-Hant.json` are Bible+
editorial navigation summaries for all 1,189 canonical chapters, not headings
from the Bible editions. Related chapters may share a topic label. Extension
books store their concise navigation labels in chapter `shortSection` metadata;
these labels do not replace or modify scripture text or source headings.

Chinese and English passages are paired by chapter/verse identifier, with a
union of references so neither edition's extra verses disappear. Identical
reference numbers do not guarantee identical verse boundaries across editions.
WEB is an independent English translation, not an English edition of CUV, RCUV,
or CNV. Extension-book English editions remain unchanged. NIV is not bundled.

## Tobit / 多比傳 (2026-10-27)

Added all 14 chapters and 244 verses from the [official WEB Classic verse-per-line archive](https://ebible.org/Scriptures/eng-web_vpl.zip), preserving every English verse verbatim. Per-chapter verse counts: 22, 14, 17, 21, 22, 17, 18, 21, 6, 12, 19, 22, 18, 15. Archive and extracted-text SHA-256 values are stored in both reading files. The source text is [public domain](https://ebible.org/eng-web/copyright.htm); WEB branding identifies only the unchanged English. The import excludes footnotes.

The Traditional Chinese text is a new AI translation draft of this specific English edition, not the Sigao Bible or another published Chinese translation. Its 244 verses align one-to-one with the English, with short editorial Chinese chapter headings for navigation. Source wording, names, numbers, and narrative differences are retained rather than silently harmonized to other Tobit editions. Independent scholarly review remains outstanding. Both language files include source, edition and rights notices displayed in Info. No separate content licence is granted for the Chinese draft.

## Judith / 猶滴傳 (2026-10-27)

English: all 16 chapters and 339 verses are imported verbatim from the [official WEB Classic verse-per-line archive](https://ebible.org/Scriptures/eng-web_vpl.zip). The [publisher dedicates this translation to the public domain](https://ebible.org/eng-web/copyright.htm); the WEB name identifies the unchanged English only. The source archive and text hashes are stored in both JSON files. Footnotes are not included. Per-chapter verse counts: 16, 28, 10, 15, 24, 21, 32, 36, 14, 23, 23, 20, 20, 19, 13, 25.

Chinese-source search found the [online Sigao text, 友弟德傳](https://www.ccreadbible.org/chinesebible/sigao/Judith_bible_Ch_1_.html) and the [Catholic Taiwan PDF](https://www.catholic.org.tw/about/Bible/Old/Giuditta_zh-t.pdf). No clear permission for this project to redistribute that full Chinese book was established, so neither Chinese text was imported or used as the translation base. The bundled Traditional Chinese is a new AI translation draft from the cited public-domain English, aligned verse by verse. It is not the Sigao version or an independently scholarly-reviewed translation. Short Chinese chapter headings are editorial navigation aids. Both files carry edition and rights notices for Info; no separate content licence is granted for the Chinese draft.

## Additions to Esther / 以斯帖記補編 (2026-10-27)

English is excerpted from the public-domain [WEB Classic Esther (Greek)](https://ebible.org/eng-web/ESG.htm) in the official `eng-web_vpl.zip` archive. The unchanged English excerpts are regrouped as six additions, in narrative order A–F. [USCCB’s introduction and mapping](https://bible.usccb.org/bible/esther/0) were consulted for the arrangement only; no USCCB translation text is bundled. The edition includes the expanded royal-audience narrative and the final translator’s colophon. It does not duplicate the complete ten-chapter Esther narrative.

| Reader chapter | Addition | WEB ESG source location                                                        | Reader paragraphs |
| -------------- | -------- | ------------------------------------------------------------------------------ | ----------------: |
| 1              | A / 甲   | Bracketed text within 1:1                                                      |                21 |
| 2              | B / 乙   | Bracketed text within 3:13, followed by the speech beginning “Remember” in 4:8 |                 6 |
| 3              | C / 丙   | 4:18–47                                                                        |                30 |
| 4              | D / 丁   | Expanded narrative in 5:1–2                                                    |                18 |
| 5              | E / 戊   | Bracketed text within 8:13                                                     |                15 |
| 6              | F / 己   | 10:4–14, including the final colophon                                          |                11 |

The 101 paragraph numbers are editorial reading aids, **not** WEB, Sigao, Vulgate, or standard A–F verse numbers. Long source entries in A, B, D, and E are split at sentence boundaries; C and F preserve source-entry boundaries. Joining each source-reference group with a space reconstructs the corresponding English excerpt verbatim, including punctuation and source brackets. Each paragraph stores `sourceReference`; chapter metadata and `source.sectionMappings` retain the mapping. Both files retain the archive and full VPL-text SHA-256 values. Footnotes are not imported.

Chinese sources located include [the Sigao text](https://www.ccreadbible.org/chinesebible/sigao/Esther_bible_Ch_1_.html) and [the Vatican-hosted Traditional Chinese PDF](https://www.vatican.va/chinese/bibbia/antico-testamento/Ester_zh-t.pdf). [The online Sigao edition’s copyright notice](https://www.ccreadbible.org/chinesebible/otherbible-1/htmtr/bible_21_Ch_2_esther.html) reserves rights. No full-text redistribution permission for this project was established, so these Chinese texts were not imported or used as the translation base.

Chinese is a new Traditional Chinese AI translation draft of the selected WEB excerpts, with short editorial headings. It is not a published Chinese edition and has not received independent scholarly review. The unusual English word `affection` in ESG 1:1 is retained in English; the Chinese draft provisionally interprets it as 苦況 in the calamity context, explicitly flagged for review in `source.translationNote`. English-source public-domain status and trademark conditions, Chinese draft status, and the numbering explanation appear in Info. The project grants no separate content licence for the Chinese draft.

## 1–2 Maccabees, Wisdom of Solomon, and Sirach

English is imported verbatim from the [official WEB Classic verse-per-line archive](https://ebible.org/Scriptures/eng-web_vpl.zip), whose [publisher dedicates the translation to the public domain](https://ebible.org/eng-web/copyright.htm). Original chapter/verse numbers and wording are retained. The JSON metadata records the download date, archive/text SHA-256 hashes, rights notice, and source links. Footnotes are not included. Chinese short chapter headings are editorial navigation aids, not part of the source scripture.

| Work              | Chapters | Numbered verse entries | Nonempty numbered verses |
| ----------------- | -------: | ---------------------: | -----------------------: |
| 1 Maccabees       |       16 |                    924 |                      924 |
| 2 Maccabees       |       15 |                    555 |                      555 |
| Wisdom of Solomon |       19 |                    436 |                      436 |
| Sirach            |       51 |                  1,383 |                    1,359 |

Chinese editions were found in the [Chinese Bible Reading Association's Sigao collection](https://www.ccreadbible.org/chinesebible/sigao), including [Wisdom](https://www.ccreadbible.org/chinesebible/sigao/Wisdom_bible_Ch_1_.html) and [Sirach](https://www.ccreadbible.org/chinesebible/sigao/Sirach_bible_Ch_1_.html); the Vatican also hosts [2 Maccabees in Chinese](https://www.vatican.va/chinese/bibbia/antico-testamento/II-Maccabei_zh-t.pdf). Availability online is not permission to redistribute these modern translations. No suitable permission was established, so none of their Chinese text is bundled.

Instead, these four Chinese texts are new **machine-translation drafts from the cited public-domain English**, produced sequentially with Google Translate, normalized to Traditional Chinese with OpenCC, and edited with AI assistance. Wisdom 1–4 and the Sirach prologue were translated directly by AI. Checks cover reference alignment, missing content, chapter counts, and selected corrections to dates, names, and wording; they do **not** constitute a full independent translation or scholarly review. Difficult readings and translation errors may remain. This provenance and draft status are included in each book's Info metadata. The Chinese drafts are not Sigao, not an official Chinese WEB edition, and not translations directly from ancient manuscripts. The software AGPL does not automatically license these content files.

Sirach also includes the ancient translator's prologue from the [official first-chapter page](https://ebible.org/eng-web/SIR01.htm), with that HTML's hash recorded separately. It appears before chapter 1 as `preface`, outside numbered verse counts and numeric input choices; the publisher's modern introductory note is not imported.

The WEB Classic verse-per-line source has 24 empty Sirach references: 1:5, 1:7, 1:21, 3:19, 10:21, 11:15, 13:14, 16:15, 17:5, 17:9, 17:16, 17:18, 17:21, 18:3, 19:18, 19:21, 20:3, 20:32, 22:9, 23:28, 24:18, 24:24, 25:12, 26:19. Both language files retain these as empty strings, so the reader displays its missing-text message. They are not invented or filled from another edition. Validation explicitly allows only this exact set and checks that Chinese preserves the same gaps.

Sirach also omits 12 verse entries entirely: 11:16, 16:16, 19:19, 22:10, and 26:20–27. These are recorded as `source.omittedVerses`; both files preserve the source numbering gaps without manufacturing text or renumbering. They are distinct from the 24 explicit empty entries above. Validation checks the exact expected numbering including these gaps.

## Letter of Jeremiah / 耶利米書信

English: all 73 verses of [WEB Classic Baruch 6](https://ebible.org/eng-web/BAR06.htm), extracted unchanged from the official VPL archive already used above. The app presents the independently selectable letter as chapter 1; each verse retains a `sourceReference` to BAR 6 and its source verse. Archive and text hashes are recorded. The short chapter title is editorial.

Chinese: all 73 verses of the 1933 Chinese Anglican edition hosted by [FHL](https://bible.fhl.net/new/readsub.php?chineses=%E8%80%B6%E4%BF%A1&chap=1&VERSION1=c1933&TABFLAG=0), imported unchanged. The source text and verse references were checked against the downloaded page. This replaces the earlier metadata-only Chinese file, without generating a translation.

## 2026-10-27 imported editions

The [source audit](CONTENT_STATUS.md) lists every current source. Six missing Chinese works use the 1933 Chinese Anglican edition hosted by FHL, whose [source notice](https://fhl.net/main/fhl/fhl8.html) identifies that edition as out of copyright. Chinese is copied unchanged, not generated. The Prayer of Azariah has 68 Chinese source verses against 67 WEB verses: reordered praise lines are aligned by subject, Chinese 47–48 share reading entry 49, and every original reference is retained in `sourceReferences`. The editions differ in wording; this alignment is not a claim of textual identity.

New English editions include WEB Classic, Lightfoot’s Apostolic Fathers, historical Charles/ANF/James/Terry/Ragg translations, Dowling’s 1908 work, and Mattison’s explicitly public-domain gospel translations. Psalms of Solomon uses the Wesley Center transcription and retains its noncommercial reuse notice; it is not represented as unrestricted modern text. Source hashes and edition limits are stored per book. `import-manifest.json` records the imported editions’ chapter IDs and entry counts; counts alone do not establish fidelity.

The War Scroll is now imported from a user-supplied HTML file, with 19 columns and 362 line entries. Text and gaps are preserved; two apparent source numbering errors are normalized for navigation with the original numbers recorded. No new translation was produced and no public-domain or redistribution grant is asserted. Modern Chinese source links are recorded where found, without bundling protected full translations. Existing AI drafts remain identified as such; none were newly generated in this import.

## Short navigation titles for imported books

Added concise Traditional Chinese `shortSection` labels for 689 sections across 19 previously unlabeled books. These are editorial navigation summaries of the bundled text or its source headings, not translated scripture or claims of canonical authority. Original source headings, verse text, references, numbering and gaps are preserved. The Info dialog identifies their editorial status.

## 中文翻譯狀態（2026-10-31）

依使用者最新指示，開始逐卷製作缺少的正體中文，並保留原英文。《馬加比三書》（7 章、228 節）、《詩篇第 151 篇》（7 節）及《馬加比四書》（18 章、484 節）已依 App 所收錄的公版 WEB Classic 英文逐節翻譯。中文為 AI 初稿，尚待獨立學術審校，並非官方中文 WEB 或既有出版譯本，也不是從古代原文直接翻譯。資料 source 欄位及 Info 均提供此說明；底本網址與版本記錄保留。

目前 49 部擴充書卷均已有完整對應中文（6 部現成舊譯、43 部 AI 初稿），《巴拿巴福音》已完成序言及全部 222 章，《水徒行紀》已完成全部 182 章、5343 節。AI 初稿尚待獨立審校；底本原有缺文保留。詳見 [來源及缺文盤點](CONTENT_STATUS.md)。

《革利免前書》（65 章及序文）亦已完成正體中文 AI 初稿，直接依 App 收錄的 J. B. Lightfoot《使徒教父》英文、CCEL 轉錄本逐段翻譯。中文不是既有出版譯本，也不是希臘原文直譯；尚待獨立學術審校。原段落定位、底本引文差異及方括號保留；資料中的英文底本雜湊另標為 `englishBaseSha256`，不作中文檔案雜湊使用。

《革利免後書》（20 章、118 段）已依同一 Lightfoot／CCEL 英文底本完成正體中文 AI 初稿，尚待獨立審校，並非已出版中文譯本或希臘原文直譯。第 13 章第 4 段英文句意不完整，中文及 Info 明示；第 11 章第 7 段重複語句保留，第 14 章第 4 段及第 16 章第 4 段的 HTML 殘留標記不當作正文翻譯。英文檔案未改動。

《依格那丟七書》（7 封信、91 個閱讀章、206 段，含序文）已依 App 所收錄 Lightfoot／CCEL 英文逐段完成正體中文 AI 初稿，非既有出版中文譯本或希臘原文直譯，尚待獨立學術審校。七封信的原章號、序文及段落對應均保留。閱讀章 30 第 2 段的英文語句缺誤、閱讀章 73 第 2 段的未閉合方括號均已註明；英文正文未修改。

《波利甲書》（14 章、38 段，含序文）已依 App 收錄的 Lightfoot／CCEL 英文完成正體中文 AI 初稿，非既有出版中文譯本或古代原文直譯，尚待獨立學術審校。原章序、序文及段落對應均保留；第 12 章第 2 段英文轉錄未閉合的方括號已註明。英文正文未修改。

《波利甲殉道記》（22 章，含序文）、《十二使徒遺訓》（16 章）及《巴拿巴書》（21 章）的中文，按本地收錄的 Lightfoot 英文底本逐段翻譯，為尚待獨立審校的 AI 初稿；英文及段落定位保留原狀。異讀、傳抄題記與需註明的轉錄問題記於各書來源說明。

《黑馬牧人書》中文已完成 27 個閱讀單元、723 段（五個異象、十二誡命、十個比喻），按收錄的 Lightfoot 英文逐段製作 AI 初稿，尚待獨立審校。

《帕皮亞殘篇》已依收錄的 Roberts、Donaldson 歷史英譯完成十則殘篇的中文 AI 初稿（12 個閱讀段），保留編者轉述、異讀標記與未完句；尚待獨立審校，不代表失傳原著五卷全文。

2026-10-29：依使用者指定，完成《以賽亞殉道記》（Charles，4 章／42 段）、《西卜神諭篇卷三》（Terry，986 行）、《多馬福音》（Mattison，序言及 114 則）、《猶大福音》（Mattison，7 單元／66 段）、《埃及人福音》（James，14 段引文與說明）、《抹大拉的馬利亞福音》（Mattison，5 單元／35 段）的正體中文 AI 初稿。均依本地收錄英文翻譯，未改動英文；保留缺文、手稿頁碼及特殊章序，尚待獨立審校。來源及版本限制亦記於各卷 Info。

2026-10-29：完成《亞伯拉罕遺訓》正體中文 AI 初稿，依本地 W. A. Craigie／Ante-Nicene Fathers 英文底本翻譯，共 35 個閱讀單元（長本 20 章、短本 15 單元）。保留短本重複及移位章號、英文缺詞及末尾省略號；英文未改動，中文尚待獨立審校。

2026-10-29：完成《摩西遺訓》正體中文 AI 初稿，依本地收錄的 R. H. Charles（1913）英文底本逐段翻譯，共 12 章、134 個編號段落。保留校勘符號、缺文、底本年代及殘缺結尾，未改動英文或補寫佚失內容；中文尚待獨立審校。

2026-10-29：完成《所羅門詩篇》正體中文 AI 初稿，依本地 G. Buchanan Gray（1913）／Wesley Center（George Lyons，2000）英文轉錄本翻譯，共 18 篇、605 個編號段落。保留來源節號、缺文及版本標記；英文和原有來源使用條件保留，中文尚待獨立審校。

2026-10-29：完成《戰卷》正體中文 AI 初稿，依使用者提供 HTML 所匯入的本地英文逐行翻譯，共 19 欄、362 個編號行（含純缺文行）。保留欄號、原行號、來源定位與缺文、補字標記；兩處先前修正的閱讀定位及原印號不變。中文不是希伯來文原卷直譯，尚待獨立審校；原英文及權利說明保留。

《腓力福音》（Mattison，18 單元／103 段）及《彼得福音》（Robinson，14 個現存殘篇單元）已完成正體中文 AI 初稿，保留英文、缺文、手稿頁碼及來源說明，尚待獨立審校。

《巴拿巴福音》已完成序言及全部 222 章、669 個編號段落的正體中文 AI 初稿。依本地 Lonsdale 與 Laura Ragg（1907）英文底本逐段翻譯，保留序言目錄、段號、敘事差異、補字標記與來源資訊，不以其他聖經版本改寫。第 135 章誤植 pound 依上下文翻譯並保留註記；其他轉錄問題見各卷 Info。中文尚待獨立審校。

《水徒行紀》已完成全部 182 章、5343 節的正體中文 AI 初稿，依本地 Levi H. Dowling（1908）英文正文逐節翻譯。保留原敘事、括注、章節中繼資料、節號及本書特有觀念，不以正典經文改寫；Holy Breath 統一譯為「聖息」。英文底本未改動，中文尚待獨立審校。

## 歷史參考書：猶太古史

《猶太古史》（Antiquities of the Jews），作者 Flavius Josephus，已收錄 William Whiston 英譯本 20 卷、256 章及作者序言，共 1434 個閱讀條目。來源：[Project Gutenberg #2848](https://www.gutenberg.org/ebooks/2848)。正文只合併換行與空白，保留用字、括注和原段號；不含目錄及譯者註腳，原註號可於來源查閱。第 2 卷第 6 章原段號由 8 跳至 10，照錄不補造；八個未印首段號的章以 1 作閱讀定位。章欄採 1–256 連續閱讀編號，標題及選章標籤保留原卷、章。序言附在第一章之前。

[信心聖經神學院](https://fbny.org/seminary/publishing)有出版中文《猶太古史記》，但尚未取得完整可匯入文本，未收錄該出版譯本。2026-11-08：依使用者指示，直接按本地 Whiston 英文開始製作正體中文 AI 初稿。2026-11-12 進度：已完成作者序言及第 1–20 卷全部 256 章（256/256 章，含序言共 1434 個閱讀條目）；全書中文 AI 初稿已齊，尚待獨立學術審校。 中文尚待獨立學術審校，不是希臘原文直譯。保留底本敘述、數字、括注及章段定位；內嵌註號以「〔原註 n〕」標示，註文見英文來源。全部章段已有中文對應。此書獨立歸於「歷史參考書」，不計入已完成雙語的 49 部擴充書卷；此書與 49 部擴充書卷的中英章段對應均已齊備。

可用 `python3 scripts/import_antiquities.py --source /path/to/2848.txt --check` 核對原始下載檔與閱讀資料。來源 SHA-256 及版本說明保存在 JSON 的 source 欄位。

## 埃塞俄比亞正典待補書目

2026-11-12：新增 13 個僅列書目的待補項目，當時依使用者要求未下載正文。2026-12-25 已開始匯入《教誨書》首批，2026-12-26 已補齊《誡命書》Horner 1904 年版英文正文，其餘 11 項仍待正文或版本核對。詳見 [內容盤點](CONTENT_STATUS.md#埃塞俄比亞正典待補清單2026-11-12)。書目辨識依據存於 `source-audit.json` 各項的 `canonReferences`；這些連結不是正文來源。尚未匯入的項目維持 `available: false`，不請求正文檔案。

### 埃塞俄比亞教誨書：分批匯入（2026-12-25）

底本為 Thomas Pell Platt 編譯，*The Ethiopic Didascalia*（London: Richard Bentley, 1834），[Internet Archive 加州大學藏本掃描](https://archive.org/details/ethiopicdidascal00platrich)。[Wikimedia Commons 公版標示](https://commons.wikimedia.org/wiki/File:The_Ethiopic_Didascalia;_or,_the_Ethiopic_version_of_the_Apostolical_constitutions,_received_in_the_church_of_Abyssinia_(IA_ethiopicdidascal00platrich).pdf)列明出版日期與譯者生卒年。這是埃塞俄比亞文本的歷史英譯，不是《十二使徒遺訓》。

首批範圍為印刷頁 1–15 的正文導言及第 I–II 節，分為 3 個閱讀單元、40 個編輯編號段落；中英逐段對齊。未收錄出版者序言、目錄、吉茲文及校勘附註。英文以同一掃描逐頁核對 OCR，移除頁眉頁碼、合併跨頁句與斷行，修正辨識誤字；原書措辭不以現代譯文改寫。另一網站的掃描在第 9–10 頁等處措辭不同，因此未混入本批。來源及檔案雜湊保存在閱讀檔 `source` 和稽核記錄，匯入程式鎖定 OCR 雜湊並保留修正表。

第 6 頁原印「hair o thy head」照錄，中文依上下文譯出；第 II 節引經中的「知識」「嘴唇」「丈夫」等異於常見箴言譯文的詞語同樣保留。中文是 Bible+ 根據此英文製作的正體中文 AI 初稿，不是吉茲文直譯，未經獨立學術審校。

續批補入第 III 節（印刷頁 16–34），新增 51 段中英對照，累計 4 個閱讀單元、91 段；首批 40 段及定位保持不變。新增英文依同一掃描核對；Ozias 的名稱與年齡、「imagination of the House of Israel」等措辭照底本保留。印刷頁 23 末尾「Remove from yourselves all evil」沒有句末標點，英文照錄；不自行補字。

本版現已匯入全部現存英文，第 IV–XXII 節（頁 34–131）的 OCR 校對及中文仍待補；Platt 序言第 ix 頁說明其抄本末尾缺損，故完成此版也不等於完整收錄埃塞俄比亞《教誨書》。`import-manifest.json` 另外列出導言及 22 節的預期定位；`--require-complete` 仍會因中文未齊而失敗。

### 約翰密傳：英文先行（2026-12-25）

採 [Other Gospels 的 Zinner／Mattison 英譯](https://othergospels.com/john/)下載快照，依[公版計畫說明](https://othergospels.com/about/#mission)收錄。選取 Codex II 欄（部分為來源共用的 II & IV 欄），21 個編輯單元、279 段；未採用 Davies 保留權利譯本。原始 JSON 與權利頁快照存於 `sources/pending-english`；匯入程式以 SHA-256 鎖定來源。

來源第 10 單元第一欄有七個空白對照位置（2、3、16–20），閱讀檔略過空白並保留原跳號；同單元第三欄重複標為 codex-ii，記錄為來源標籤疑點，不與第一欄混合。保留方括號、圓括號、缺文及 «頁碼»，移除呈現用標記，註腳留於來源；不自行修補正文。來源章節為網站編輯編排，仍在修訂；本專案只重建已鎖定快照。中文依使用者指示後補，不建立虛構中文內容。

重建：`python3 scripts/import_apocryphon_of_john.py`；核對：加上 `--check`。英文完整度僅指所選來源欄已匯入，並非古抄本無缺文或四份抄本均已收錄。

### 教誨書：Harden 1920 年版（2026-12-26）

底本為 J. M. Harden, *The Ethiopic Didascalia*（SPCK / Macmillan, 1920），[Internet Archive 掃描](https://archive.org/details/cu31924096083336)；[Commons 公版記錄](https://commons.wikimedia.org/wiki/File:The_Ethiopic_Didascalia_(IA_cu31924096083336).pdf)。本批核對印刷頁 1–12，第 I–III 章，24 段英文。原始 OCR 的腳註及正文混排，故依掃描製作人工校對轉錄，保留省略號、括號、《使徒憲章》對照標記及版本措辭，排除腳註與上標註號；合併斷行及跨頁句，統一引號，不按現代聖經改寫。

校對稿存於 `sources/reviewed-english/ethiopic-didascalia-harden-1920-I-III.txt`；來源 OCR、掃描及校對稿各有 SHA-256，見閱讀檔 source。`python3 scripts/import_ethiopic_didascalia_harden.py --check` 可核對校對稿與閱讀檔。這是 AI 輔助逐頁校對，未經獨立學術審校。

續批補入第 IV 章（印刷頁 12–24），新增 28 段英文，累計 52 段。第 IV 章校對稿另存 `sources/reviewed-english/ethiopic-didascalia-harden-1920-IV.txt`，有獨立雜湊；保留原版 † Joash †、† their †、† when †、† Achan † 校勘標記，不以 Platt 版替換。

全版共 43 章，現已匯入全部章節（VIII–XLIII 轉錄待校對）；與 Platt 1834 年殘本使用不同閱讀 ID，保留既有譯文與定位。Harden 第 I 章包括本書正文導言，不可按章號直接套用 Platt 版中文。中文依使用者指示後補。

## Sinodos《誡命書》Horner 1904 英文正文（2026-12-26）

採 George Horner《The Statutes of the Apostles》1904 年版的埃塞俄比亞文本英譯，[原書掃描](https://archive.org/details/statutesapostle00unkngoog)印刷頁 127–232，開首、第 1–72 條（含 40a、40b）及末尾 13 篇禱文；75 個閱讀單元、227 個編輯段落。依掃描核對，不混入同冊阿拉伯或撒希迪文本。人名略去長音及附加符號，保留基本拉丁字母與撇號。中文後補；尚未經獨立學術審校。

原版頁 162、178 均標第 40 條，預期定位分為 40a、40b；末號為 72，共 73 條，加開首共 74 單元。末尾 13 篇未編號禱文以 closing-prayers 合為 1 個單元，75 單元已全部匯入；本版英文已齊，中文後補。轉錄及雜湊鎖定見 `scripts/import_sinodos_tizaz.py`；來源頁碼及 OCR／PDF／轉錄 SHA-256 見閱讀檔 `source` 欄位。

Harden 1920 續補第 V 章（印刷頁 24–27），新增 7 個編輯閱讀段，累計 59 段。保留 † hath clothed † 校勘標記；頁 27 註明引文疑因同尾脫漏，不據其他聖經補寫。章題保留，原文長段按內容劃分閱讀段，並非原書節號。中文後補。

### 巴錄四書：亞美尼亞短傳本（Issaverdens 1901）

底本為 Jacques Issaverdens, *The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus*（Venice, 1901），[原版掃描](https://archive.org/details/cu31924091353445)。採第一篇 *Concerning the Prophet Jeremiah from the Book of Baruch*，序言頁 252 指明 MS 345（1220 年抄寫），正文只在偶數印刷頁 254–280／PDF 零起算頁 276–302 的左側。對頁為不同傳本，並未混合。完整收錄該短篇，56 個編輯閱讀段，中文後補；不代表埃塞俄比亞傳本已補齊。

逐頁對照掃描，合併跨頁句、斷行及空白，正規化引號，斜體轉純文字，排除腳註與註號。保留原版缺少閉引號及 sixty／sixty-six 年數差異；頁 276 的疑難措辭沿用原譯，未採腳註推測替換。AI 輔助校對，未經獨立學術審校。使用 1901 年公版英譯，不使用 CATSS 現代譯文。OCR、掃描及轉錄稿 SHA-256 記於閱讀檔 source；執行 `python3 scripts/import_4_baruch_armenian.py --check` 可核對重建結果。

### 耶利米對巴施戶珥的預言：James 1920

M. R. James, *The Lost Apocrypha of the Old Testament: Their Titles and Fragments*（SPCK / Macmillan, 1920），印刷頁 62（[掃描 PDF](https://earlychurch.gospelstudies.org.uk/pdf/e-books/james_m-r/lost-apocrypha-of-the-ot_translations-of-early-document_james.pdf)，PDF 零起算第 74 頁）。僅匯入該頁 A Prophecy of Jeremiah 的完整引文，1 段英文；不混入前後學術評論。作者 1936 年逝世，採歷史公版英譯。

James 指明這是埃塞俄比亞《耶利米書》的短篇附錄，並引 Dillmann 的 Chrestomathia Æthiopica 頁 viii；此處保留 James 的歷史英譯，不據其他現代英譯改寫。全段保留為一個閱讀單元／段落；保留題名、for (into) 括注，合併斷行與空白，正規化撇號，去掉外層引用符號。中文後補；原文與現行編排尚待核對。AI 輔助校對，未經獨立學術審校。

來源文字層已保存為 `sources/pending-english/lost-apocrypha-james-1920.txt`，全書其餘文字未校對。來源、掃描及校對稿各自雜湊記於閱讀檔；`python3 scripts/import_prophecy_of_jeremiah.py --check` 驗證重建一致。此短篇引文的完整匯入不表示全部失傳耶利米文獻已重建。

### 摩西故事：亞美尼亞傳本（Issaverdens 1901）

Jacques Issaverdens, *The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus*（Venice, 1901），*The History of Moses*，正文頁 165–175；導言頁 162–163。[原版掃描](https://archive.org/details/cu31924091353445)。PDF 零起算頁 186 僅取右側，頁 188、190、192、194、196 各取左右兩側，按印刷頁順序閱讀。導言另述相關亞美尼亞抄本，未混入正文。

本版完整英文 22 段，章段號為編輯導覽，中文後補。合併跨頁句、斷行與空白，正規化引號及撇號，斜體轉純文字；保留 Mahri、Thesbi、Eleazar、roes 及年數等原譯，不按其他聖經改寫。使用歷史公版英譯，AI 輔助逐頁校對，未經獨立學術審校。來源 OCR 與《巴錄四書》亞美尼亞參考版共用，來源／掃描／轉錄稿雜湊記於閱讀檔；`python3 scripts/import_history_of_moses.py --check` 可重驗。本作品與既有《摩西遺訓》分開，不作埃塞俄比亞正典缺卷的替代。

### 女王與所羅門問答：亞美尼亞傳本（Issaverdens 1901）

Jacques Issaverdens, *The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus*（Venice, 1901），*Questions Addressed by the Queen, and Answers Given by Solomon, Son of David*，印刷頁 211–215（[原版掃描](https://archive.org/details/cu31924091353445)）；導言頁 205–207。PDF 零起算頁 232 只取右側頁 211；頁 234、236 取左右頁並按印刷頁順序閱讀。

全部可見正文匯入 27 段英文。原版五處省略以 […] 標示，分別位於編輯段 9、10、11、19、20，不按省略點數猜測缺文長度，也不補寫。導言說明英譯納入較晚版本異文；這是歷史編輯版本，不代表單一抄本逐字翻譯。合併斷行、跨頁句，正規化空白及撇號，保留對話標籤。中文後補；AI 輔助逐頁對照掃描，未經獨立學術審校。原始 OCR 與同書其他篇章共用，雜湊見閱讀檔；`python3 scripts/import_queen_solomon.py --check` 可核對重建。

### 所羅門書卷記：亞美尼亞傳本（Issaverdens 1901）

Jacques Issaverdens, *The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus*（Venice, 1901），*Concerning the Books of Solomon* Part I、II，印刷頁 216–220（[原版掃描](https://archive.org/details/cu31924091353445)）。PDF 零起算頁 238 包含印刷頁 216–217，頁 240 包含 218–219，頁 242 左側為頁 220，右側已是下一篇。全文 2 部分、14 段英文。

保留原有 I、II 部分，段號為編輯閱讀編號；合併跨頁句、斷行及空白，正規化引號與撇號，排除頁眉、頁碼。採歷史公版英譯，中文後補；AI 輔助逐頁對照掃描，尚待獨立學術審校。它與《所羅門詩篇》《所羅門智訓》不同，不計作埃塞俄比亞正典待補卷。OCR 與同書其他篇目共用，來源／掃描／轉錄雜湊記於閱讀檔。`python3 scripts/import_books_of_solomon.py --check` 可核對重建。

### 所羅門王記：亞美尼亞短篇（Issaverdens 1901）

Jacques Issaverdens, *The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus*（Venice, 1901），*Concerning King Solomon*，正文印刷頁 209–210（[原版掃描](https://archive.org/details/cu31924091353445)；PDF 零起算頁 230 取右側、頁 232 取左側）。頁 204–207 是抄本與作品介紹，未混入正文。全文 3 段英文；跨頁續句合併，清理斷行與空白，正規化引號。歷史公版譯文，中文後補；AI 輔助掃描核對，尚待獨立學術審校。與同卷其他所羅門篇目分開。OCR 及掃描雜湊見閱讀檔；`python3 scripts/import_king_solomon.py --check` 可核對轉錄稿。

### 先知以利亞小史：亞美尼亞傳本（Issaverdens 1901）

Jacques Issaverdens, *The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus*（Venice, 1901），*A Short History of the Prophet Elias*，正文印刷頁 225–240（[原版掃描](https://archive.org/details/cu31924091353445)；PDF 零起算頁 246 右側為無印頁碼的開篇，頁 248–260 包含印刷頁 226–239，頁 262 左側為頁 240）。下一篇《約拿在尼尼微的講道》從頁 241 開始，沒有混入。

完整英文匯入 69 個編輯段落，原文不分章節；合併跨頁續句，清理斷行與空白，正規化引號。保留 Elias、Ason、Soupakah、Jubaal 等人名與原版用語／數字差異，包括頁 230 印作 “But she aware” 的措辭，未據現代譯本改寫。歷史公版譯文，中文後補；AI 輔助逐頁對照，尚待獨立學術審校。此參考作品不計作埃塞俄比亞正典待補卷。

OCR 與同卷其他篇目共用，來源、掃描及校對稿 SHA-256 記於閱讀檔。`python3 scripts/import_short_history_elias.py --check` 可重建並核對閱讀資料。

Harden 1920 續補第 VI 章（印刷頁 27–37），按原版 [ii., 15.] 至 [ii., 21.] 分成 7 個閱讀段，累計 6 章、66 段英文。逐頁核對 PDF 零起算 54、56、58、60、62、64；排除腳註，保留原版省略號及不尋常措辭（如 hath committeth）。第 VII–XLIII 章待補，中文後補；尚待獨立學術審校。

Harden 1920 續補第 VII 章（印刷頁 37–47），新增 10 個編輯閱讀段，累計 7 章、76 段英文。已核對 PDF 零起算 64–74 的偶數雙頁掃描；保留 [made himself like an ass]、† from the land † 及頁 46 方括號插文，亦保留 fifty shekels 等原版措辭，不以其他譯本校改。第 VIII–XLIII 章待補，中文後補；尚待獨立學術審校。

## 埃塞俄比亞馬加比一、二、三書：英文工作／社群譯本

2026-12-28：三卷採 **CC BY-SA 4.0** 授權，非公版；各自來源授權獨立於程式碼 AGPL。三卷所選快照全部章均已匯入，中文後補、英文待審校；不以匯入完成表示底本完整或翻譯已核定。

- **1 Meqabyan**：[The Biblical Record](https://www.biblicalrecord.com/bsb/1-meqabyan/)，AI 輔助工作譯稿，36 章、756 條目。來源署名其 Geʽez 底本為 Universität Hamburg 的 Beta maṣāḥǝft。來源聲明未經學者審校，章節沿用阿姆哈拉語 81 卷聖經；曾按上下文修復數碼化損壞的數字。保留 2:2、2:27、3:28、3:31、4:5、4:8、4:26、8:24、25:18、28:34、30:11 共 11 處節末缺文提示。網址 bsb 不表示本卷是 Berean Standard Bible 的翻譯。未混入先前 Wikisource 第一卷 7 章候選稿。
- **2 Meqabyan**：[Wikisource contributors，固定修訂 16044810](https://en.wikisource.org/w/index.php?title=Translation:2_Meqabyan&oldid=16044810)，21 章、421 條目。[貢獻者歷史](https://en.wikisource.org/w/index.php?title=Translation:2_Meqabyan&action=history)。來源沒有 16:9、21:9，保留跳號；不能斷言缺文還是編號問題。
- **3 Meqabyan**：[Wikisource contributors，固定修訂 16044811](https://en.wikisource.org/w/index.php?title=Translation:3_Meqabyan&oldid=16044811)，10 章、208 條目。[貢獻者歷史](https://en.wikisource.org/w/index.php?title=Translation:3_Meqabyan&action=history)。

Wikisource [刪除提議](https://en.wikisource.org/wiki/Wikisource:Proposed_deletions#Post-2013_Bible_translations_with_no_scan_on_the_appropriate_language_Wikisource)的理由是未提供適當語言 Wikisource 的原文掃描；此核查不等於逐節審校或證明作者歸屬。保存討論快照，三卷仍明示待審校。

改動限於擷取正文、移除 HTML／Wiki 標記、合併空白、轉成閱讀 JSON。保留原用字、括注、省略與節號，不擅自補文。改作及本批擷取文本依 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享，須保留各來源署名及授權。來源 HTML、固定版 Wiki 原文及 SHA-256 見 `sources/pending-english/meqabyan-import-sources.json`；可用 `python3 scripts/import_meqabyan.py --check` 重建核對。

## 埃塞俄比亞四項英文工作／來源版本：Aingel Chronicles

2026-12-28 保存 Cory Brent 的 [Aingel Chronicles Standard 版](https://ucbf-aether.github.io/aingel-chronicles-/standard/)與[來源說明](https://ucbf-aether.github.io/aingel-chronicles-/sources/)。[首頁](https://ucbf-aether.github.io/aingel-chronicles-/)明示取得副本後可自由散布；這是來源的散布允許，不是本專案替新英譯宣稱公版或 AGPL，也不假定授權新的中文翻譯。網站自述以 Muse AI 建立；來源聲稱的抄本比對尚未由本專案獨立核實。

- [4 Baruch](https://ucbf-aether.github.io/aingel-chronicles-/standard/4bar/)：9 章、142 編輯段號。來源自述從 IAM Geʽez 數碼文本新譯；底本署名 IAM — Divine Word Restoration Project，所列來源 Beta maṣāḥəft TEI XML（Universität Hamburg）。原網站明列此底本 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)，此項保留非商業、署名及相同方式分享限制；不可當作已取得商用權。與現有亞美尼亞 1901 版分開。
- [Josippon](https://ucbf-aether.github.io/aingel-chronicles-/standard/josip/)：75 編輯章、637 編輯段。採來源在 2026-12-15 更正後自述的 British Library Or. 824 ff. 3r–135r 工作譯稿，參照 Strasbourg Éthiop. 5、Or. 822；舊 104 章 Sawiros 神學文集未匯入。來源承認第 60–65 章曾替換首輪填充文字、f. 67v 附近可能有抄寫跳頁，完整逐句校勘仍欠缺。此風險保存在讀者來源說明，不當作可靠性已核定。
- [1 Covenant](https://ucbf-aether.github.io/aingel-chronicles-/standard/cov1/)：來源稱 BnF d’Abbadie 51 ff. 78ra–113va 底本，參照 90、199，60 章 Geʽez 形式的新英譯，保留 237 個 [?]。第 32 章僅有來源編輯註，說明正文在第 31 章；匯入為標有 `editorial: true` 的註，並非第 32 章經文。合計 534 正文段、1 項註。未混入先前在該網站同位置使用的 74 章敘利亞版本。
- [2 Covenant](https://ucbf-aether.github.io/aingel-chronicles-/standard/cov2/)：62 章、212 來源段。前 11 章來源稱從 Guerrier／Grébaut 1913《Le Testament en Galilée》法文新譯；後 51 章稱採 M. R. James 1924《Epistle of the Apostles》，涉及科普特及埃塞俄比亞傳本。此合編與埃塞俄比亞《盟約書》下卷的完整對應仍待核實，不能說成 62 章全部直接譯自 Geʽez。

只擷取 Standard 版正文與原版標題，移除 HTML、合併空白；不現代化、不補造缺文，不用讀來更流暢但刪去疑讀標記的 Modern 版。英文待獨立審校，中文後補；以上章數為所選來源編排。原始頁面、來源及散布聲明的 SHA-256 見 `sources/pending-english/aingel-ethiopic/manifest.json`；匯入器為 `scripts/import_ethiopic_working_editions.py`。下載僅為文字頁面，未執行其內嵌程式，亦未下載來源網站的音樂或其他媒體。

## 餘下埃塞俄比亞英文來源：Sinodos、Gitsew、Qalementos、Harden（2026-12-28）

採 [Aingel Chronicles Standard](https://ucbf-aether.github.io/aingel-chronicles-/standard/) 的文字頁及其[來源說明](https://ucbf-aether.github.io/aingel-chronicles-/sources/)，以工作譯稿／待校對轉錄呈現，不宣稱獨立驗證其抄本辨識或譯文。

| 閱讀項目 | 所選來源範圍 | 條目與限制 |
| --- | --- | --- |
| 錫安規章 | Sinodos 38–42，5 單元 | 72 段；來源稱含 30 條規章；Beta maṣāḥǝft LIT2673CanonsAscension 新譯 |
| 規章釋義（Gitsew） | Gessew 1–57 | 165 段；來源稱由 Fell 1871 Geʽez 新譯，非 Schodde 1885 英譯 |
| 教會法規（Abtilis） | Sinodos 43–49，7 單元 | 83 段；來源稱含 81 條規條；Beta maṣāḥǝft LIT2677ACABt1 新譯 |
| 埃塞俄比亞革利免書 | Qalementos 1–94 | 1150 條目，含三段抄寫跋語；正文 1028 處 `[?]`；來源編排與七卷原文尚待核對 |
| 教誨書 Harden 1920 | 保留既有 I–VII；新增 VIII–XLIII | 76 + 794 = 870 段；新增部分仍有 OCR 疑誤，未經本專案逐頁校對 |

Sinodos 的兩份新譯保留 Cory Brent / Aingel Chronicles 與 Beta maṣāḥǝft（Hiob-Ludolf-Zentrum für Äthiopistik, Universität Hamburg）署名及 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。Gitsew 及 Qalementos 44–94 依 Aingel 首頁允許自由散布副本的聲明收錄；不是公版，不推定允許另譯中文。Qalementos 1–43 為 Verses Across 從 Grébaut 法文作的 AI 英譯，按其[固定版本 LICENSES.md](https://github.com/sknapp1991/snoopwiggy/blob/feb126dd5de51eb58c0e56bf28d26c9e460668a5/LICENSES.md) 為 CC0 1.0；保留 Verses Across、Skylar Knapp / Michael Knapp 署名。CC0 不延伸至 44–94。Harden 原版為 1920 年公版歷史英譯；現代轉錄來源另明示。

僅擷取文字正文、段號及章內未編號說明；HTML 標記去除、空白合併，措辭及疑讀不補寫。Qalementos 94 原號為 1–7 後重啟 1–3；後三項是抄寫跋語，以 8–10 供閱讀定位，原號存 `sourceNumber`，章首顯示說明。來源 44–94 的編輯警語以章首說明保留，不計經文條目或疑讀總數。

`aingel-remaining/manifest.json` 記錄 206 個閱讀頁與四份來源／授權檔的 URL、大小、SHA-256。`scripts/import_remaining_ethiopic.py --check` 及 Harden 原匯入器的 `--check` 可重建核對。既有 Platt 1834 版前 91 段中英對照不變，IV–XXII 現已另由 Platt 原掃描匯入英文，OCR 校對及中文待補。

### Platt IV–XXII 英文 OCR（2026-12-28）

沿用 `ethiopicdidascal00platrich` 同一掃描（SHA-256 `8d7577a564a8ca96095f7cc3c6d6a085a64874e52615a50e0bddf8c0c1b72dbf`），擷取印刷頁 34–131 英文區域，排除上半部 Geʽez OCR 及頁碼／印張記號。原始 IA 文字另存 `sources/pending-english/ethiopic-didascalia-platt-1834.txt`，與原匯入器的固定雜湊相同。英文區域快照、頁索引及來源雜湊見 `sources/pending-english/platt-1834/manifest.json`。

已目視核對 19 個節標題及分界，修正標題 OCR；正文保持待校對，僅合併空白與排版斷字、保留 lexical hyphens（peace-makers、judgment-seat）。新增 113 個閱讀條目按頁及節界分段；跨頁斷字合併並記錄相關頁碼，不代表原書有這些節號。末頁最後一句省略點在 OCR 遺失，按掃描恢復，統一為 `…`，沒有補寫結尾。

98 頁英文區域與原始 IA OCR 的字母序列完全相符（忽略空白、標點），這只證明擷取一致，不證明 OCR 準確。`python3 scripts/import_ethiopic_didascalia.py --check` 可驗證完整英文及原有 91 段中文；新增部分仍標「英文待審校；中文後補」。

Platt 後續校對：XIII、XIV、XVII、XIX、XXI、XXII 六節的 12 個閱讀片段已逐段對照同一掃描，修正 18 處 OCR 字詞、大小寫及標點；記錄在 `sources/reviewed-english/platt-1834-short-sections.json`，含原文雜湊與校正全文。原始 OCR 快照不變。其餘新增 13 節仍待校對，所有中文後補；這是 AI 輔助掃描校對，仍待獨立學術審校。

Platt 第二批續校：IX、XI、XV、XVI、XVIII 已核對，連同首批共 11 節、27 個閱讀片段，尚餘 IV–VIII、X、XII、XX 八節待校對。已恢復頁 120 原印六個星號缺文標記並移除頁 89 的印張記號 N；保留原印 dose、atisfy。另修正首批頁 116 Institution 的大小寫及頁 125 Amen 前標點。最新校對檔共 41 項有效修改，來源雜湊同步更新；原始 OCR、閱讀定位及中文正文不變。

### Platt 第三批掃描校對（2026-12-29）

本批核對 IV–VIII（印刷頁 34–88），共 57 個閱讀片段，記錄 135 項修正，包括 OCR 誤字、引語標點，以及混入正文的印張記號。頁 83 的 believe 曾被誤讀為 behave；依掃描恢復原文。保留頁 50 原印 against m 及頁 88 的 much more then our friends，不補寫或現代化原版措辭。

新增部分累計 16 節、84 個閱讀片段完成 AI 輔助掃描校對，校對檔共 176 項修改；尚餘 X、XII、XX 三節（29 個閱讀片段）待核對。全版仍為 23 個閱讀單元、204 條目，原有 91 段中文與閱讀定位保留，新增中文後補。原版缺文標記保留，仍待獨立學術審校；不表示其他版本或全庫已校對完成。

### Platt 餘下三節掃描校對（2026-12-29）

已核對 X、XII、XX（印刷頁 90–103、105–114、125–129），共 29 個閱讀片段、59 項修正。修正 Church、likeness、service、appointed、trust、publicans、wizards、widow、Elias、labour、barns 等 OCR 誤讀與引語標點，移除頁 113 混入正文的印張記號 Q。保留原版 Fifteen Prophets、Adonias、Elias / Hazael 等歷史措辭，未以其他聖經版本改寫。

至此新增 IV–XXII 共 19 節、113 個閱讀片段均完成 AI 輔助逐頁掃描校對，累計 235 項修正；原有導言及 I–III 的 91 段校對稿保留。全版仍為 23 個閱讀單元、204 條目，閱讀定位及原有中文正文不變，新增中文後補。原版缺文標記保留，獨立學術審校仍待完成。Harden 版 VIII–XLIII 及其他待審譯本仍未完成校對，不能視為全庫英文校對完成。

### Harden 第 VIII 章掃描校對（2026-12-29）

已依原版印刷頁 47–52 核對 VIII 的 29 個閱讀片段，修訂其中 17 個片段。補回原來源轉錄漏掉的整頁 48 及頁 49 前半正文，加入原有第 1 段；修復頁 52 Moses was called the god of Pharaoh 一句的錯置次序，以及跨頁斷字、腳註號污染與 OCR 標點。保留全部 29 個段號，片段仍可跨句閱讀；復原 [ii., 26.]–[ii., 30.] 對照標記、(?) 及 † He †，不補入腳註內容或改寫原版措辭。

目前 I–VIII 共 8 章、105 段已有掃描校對稿，尚餘 IX–XLIII 共 35 章、765 段。全版仍為 43 章、870 段，原 I–VII 及其他章的正文未改動。AI 輔助掃描校對不等於獨立學術或 Geʽez 原文審校；中文後補。原始來源快照保留，修正記錄及來源頁碼見 `sources/reviewed-english/harden-1920-additional-sections.json`。

### Harden 第 IX 章掃描校對（2026-12-29）

已按印刷頁 52–58 核對第 IX 章全部 37 個閱讀片段，修訂其中 24 個片段。移除誤作正文的腳註殘字 threaten, 及 them,，將相鄰正文重新分配至原有第 14、22 段，保留全部段號。補回 to-day I have begotten you 的 I、問號、[ii., 31.]–[ii., 37.] 對照標記，以及 creatures (?) 的原版疑問標記；清除上標腳註號污染並統一引號，沒有改寫歷史措辭。

I–IX 累計 9 章、142 段已有掃描校對稿，尚餘 X–XLIII 共 34 章、728 段。全版保持 43 章、870 段；本批只改第 IX 章，其他章正文及定位保留。這是 AI 輔助掃描校對，獨立學術審校及中文翻譯仍待完成。修正及頁碼記錄於 `sources/reviewed-english/harden-1920-additional-sections.json`。

### Harden 第 X 章掃描校對（2026-12-29）

已核對印刷頁 58–70 的第 X 章，57 個閱讀片段中修訂 36 個。按掃描補回五處來源轉錄缺漏：頁 59–60 的馬太自述及接納悔改者、頁 61 浪子比喻及其後教導、頁 63 論量度的句尾、頁 65 主教與執事職責，以及頁 68 審理爭議與蘇撒拿段落。補入原有第 9、13、24、32、48 段，不新增或改動閱讀段號。另修正 OCR、腳註號污染、引號及標題末尾誤逗號。

保留原版 berries、[slain]、Christian Sabbath、關於偷竊的方括號句，以及跳過 [ii., 48.]、[ii., 52.] 的對照編號；沒有以其他版本補寫原文或重編原版標記。I–X 累計 10 章、199 段已有掃描校對稿，尚餘 XI–XLIII 共 33 章、671 段。全版仍為 43 章、870 段。AI 輔助掃描校對不等於獨立學術審校；中文後補。

### Harden 第 XI 章掃描校對（2026-12-29）

已按印刷頁 70–71 核對第 XI 章全部 6 個閱讀片段，修訂其中 5 個及章標題，清除上標腳註號污染，補回 [ii., 54.] 對照標記。頁 70 耶利米引語後的原印省略點統一為 …，標記 sourceIncomplete；腳註提及的其他版本引語不補入正文。

I–XI 累計 11 章、205 段已有掃描校對稿，尚餘 XII–XLIII 共 32 章、665 段。全版仍為 43 章、870 段，其他章與全部閱讀段號不變。AI 輔助掃描校對不等於獨立學術審校；中文後補。

### Harden 第 XII 章掃描校對（2026-12-29）

已按頁 71–82 核對第 XII 章全部 58 個閱讀片段，修訂其中 29 個及章標題。補回頁 72 全頁正文與頁 80 大部分正文，分別加入原有第 2、50 段。移除誤作正文的腳註殘字 wickedly. 及 the deacons.，重新分配相鄰正文至原有第 30、37 段；58 個段號保持不變。

恢復 [ii., 55.]–[ii., 61.] 對照標記，以及 may glorify、after they have read、And when the catechumens ... departed、ye who 的 † 校勘標記。標題末尾原印省略點統一為 …。保留重複的 Abel、fifteen prophets 等原版措辭，不作猜測補寫。I–XII 累計 12 章、263 段已有掃描校對稿，尚餘 XIII–XLIII 共 31 章、607 段。全版維持 43 章、870 段；獨立學術審校及中文翻譯仍待完成。

### Harden 第 XIII 章掃描校對（2026-12-29）

已按頁 82–84 核對第 XIII 章全部 10 個閱讀片段，修訂其中 7 個。補回 [ii., 62.]、[ii., 63.] 對照標記，清除腳註號污染並統一引號，恢復 advanced (?) 的原印疑問標記。保留 salutations、He appeared wise unto himself、Fear Him 等原版措辭，不以其他版本改寫。

I–XIII 累計 13 章、273 段已有掃描校對稿，尚餘 XIV–XLIII 共 30 章、597 段。全版仍為 43 章、870 段，全部閱讀段號及其他章正文保留。這是 AI 輔助掃描校對；獨立學術審校及中文翻譯仍待完成。

### Harden 第 XIV 章掃描校對（2026-12-29）

已按頁 84–91 核對第 XIV 章全部 40 個閱讀片段，修訂其中 27 個。補回三處漏文：頁 85 的寡婦事例、頁 87 的周濟及寡婦教導、頁 90 的寡婦品格與兩個小錢段落。第 5、6 段原為誤混入的腳註，已以缺漏正文取代；第 22、23 段依掃描修復亂碼並接回下文，第 36 段補回被截去的續文。

保留全部 40 個段號，恢復 [iii., 1.]–[iii., 8.]、appoint (?) 及原印 † 校勘標記，保留 Magdelene 等原版拼字。I–XIV 累計 14 章、313 段已有掃描校對稿，尚餘 XV–XLIII 共 29 章、557 段。全版維持 43 章、870 段；中文後補，獨立學術審校仍待完成。

### Harden 第 XV–XVI 章掃描校對（2026-12-29）

已按頁 91–92 核對 XV、XVI 兩章共 10 個閱讀片段，修訂其中 6 個及第 XV 章標題。清除腳註號污染、修正標點，恢復 [iii., 9.]–[iii., 12.] 對照標記；保留原版措辭及兩章各 5 個段號。

I–XVI 累計 16 章、323 段已有掃描校對稿，尚餘 XVII–XLIII 共 27 章、547 段。全版維持 43 章、870 段；其他章正文及定位不變。AI 輔助掃描校對不等於獨立學術審校；中文後補。

### Harden 第 XVII 章掃描校對（2026-12-30）

已按頁 92–98 核對第 XVII 章全部 36 個閱讀片段，修訂其中 23 個。移除第 19、20 段誤入的腳註文字，將第 21 段開首正文重分至原有段號，修復句子銜接；按頁 96 補回第 22 段漏掉的 Christ.。恢復 name (?)、[iii., 13.]–[iii., 20.]，修正腳註號污染及 OCR；保留 bason 與原版禱文措辭。腳註所述 Platt 抄本缺文不當作 Harden 正文缺文。

I–XVII 累計 17 章、359 段已有掃描校對稿，尚餘 XVIII–XLIII 共 26 章、511 段。全版維持 43 章、870 段，所有段號及其他章正文不變。中文後補，獨立學術審校仍待完成。

### Harden 第 XVIII–XIX 章掃描校對（2026-12-30）

已按頁 98–100 核對兩章共 8 個閱讀片段，修訂其中 7 個。第 XIX 章第 5 段補回頁 100 開首漏掉的正文，使原先被截斷的句子及全章結尾恢復完整。清除腳註號污染、修正 ar → or，恢復 [iv., 1.]–[iv., 4.] 對照標記。第 XVIII 章保留原印 Syrians，未以腳註的 Assyrians 改寫正文。

保留 XVIII 的 3 個及 XIX 的 5 個段號。I–XIX 累計 19 章、367 段已有掃描校對稿，尚餘 XX–XLIII 共 24 章、503 段。全版仍為 43 章、870 段；中文後補，獨立學術審校仍待完成。

### Harden 第 XX–XXI 章掃描校對（2026-12-30）

已按頁 100–104 核對兩章共 22 個閱讀片段，修訂其中 17 個。修正 Ler → Let、ar → or 等 OCR 誤字、漏掉的問號及腳註號污染，恢復 [iv., 5.]–[iv., 10.]。第 XXI 章第 3 段原為誤混入的腳註，已用第 4 段開首正文重新分配取代，保留全部段號。原版 living、liberty to servants、Adonias、liers in wait、vexeth him that feedeth 等措辭保留，不以腳註異文或其他版本改寫。

I–XXI 累計 21 章、389 段已有掃描校對稿，尚餘 XXII–XLIII 共 22 章、481 段。全版維持 43 章、870 段；中文後補，獨立學術審校仍待完成。

### Harden 第 XXII 章掃描校對（2026-12-30）

已按原版頁 105 核對全部 4 段，恢復 [iv., 11.]，清除腳註號污染並修正引號。保留原版措辭及段號。累計 22 章、393 段已校對；尚餘 XXIII–XLIII 共 21 章、477 段。中文後補，獨立學術審校仍待完成。

### Harden XXIII–XXIV 掃描校對（2026-12-30）

按原版頁 106–107 核對 7 段，恢復比較章號及 (?)、清除腳註號污染、接合跨頁斷詞 themselves，保留全部段號。累計 24 章、400 段；餘下 XXV–XLIII 共 19 章、470 段仍待校對。中文後補，獨立審校待完成。

### Harden XXV–XXVIII 掃描校對（2026-12-30）

按原版頁 107–122 核對 4 章共 96 段。補回頁 113 的 v.7 段落及頁 116 鳳凰敘述漏句，清除腳註污染，修正誤字、標點、斷詞與引文次序。保留全部段號及原版疑讀標記。累計 28 章、496 段；餘下 XXIX–XLIII 共 15 章、374 段。中文後補，獨立審校待完成。

### Harden XXIX–XXXIII 掃描校對（2026-12-30）

按原版頁 122–166 核對 5 章共 235 段，修訂 133 段。補回頁 128、132、144、165 漏文，修正第 XXX 章標題尾句混入正文、誤字、標點及腳註污染，恢復比較章號。第 XXIX.5、XXXI.6 原版省略號標記 sourceIncomplete，不以其他版本補寫。全部閱讀段號保留。累計 33 章、731 段；餘下 XXXIV–XLIII 共 10 章、139 段。中文後補，獨立學術審校待完成。

### Harden XXXIV–XXXVIII 掃描校對（2026-12-30）

按原版頁 166–182 核對 5 章共 96 段，修訂 55 段。補回 XXXVIII.14 的 David／Esther 漏句；以相鄰正文重新分配取代 XXXVIII.12 腳註污染，保留全部段號。修正斷詞、誤字及標點，恢復比較章號與疑讀標記；XXXIV.4、XXXVI.9 原版缺文標記 sourceIncomplete，未以其他版本填補。累計 38 章、827 段；尚餘 XXXIX–XLIII 共 5 章、43 段。中文後補，獨立學術審校待完成。

### Harden XXXIX–XLIII 及正文掃描校對完成（2026-12-30）

按頁 182–188 核對最後 5 章共 43 段，修訂 20 段。補回 XL.2 漏句，修復 XLI.9 亂碼及 XLII.1 漏字，恢復對照章號與校勘標記。全部閱讀段號保留。正文全 43 章、870 段已有 AI 輔助掃描校對稿，待掃描校對章數為 0。原版缺文仍保留；獨立學術審校及中文翻譯未完成。範圍為 43 章正文；序言、腳註、Additional Notes 及頁 188 獨立抄寫跋語未計入正文，不能將本狀態理解為全書所有附屬材料均已收錄。

### Harden 中文翻譯首批（2026-12-30）

未找到可確認下載及收錄條件的中文譯本，依本專案已校對的 Harden 1920 公版英譯自行轉譯 XXXIX–XLIII，共 5 章、43 段。全部標示 AI 中文初稿、待人工審校；不是直接由吉茲文翻譯，也不是教會核定譯本。保留段號與校勘標記，罕見人名暫譯。I–XXXVIII 共 38 章、827 段仍中文後補。每段記錄英文 SHA-256，英文更新後須重新核對譯稿。

查找線索： https://betamasaheft.awhamburg.de/works/LIT1309Didesq/main （版本目錄）；https://www.lojs.org/ethiopic-didascalia-the-apostolic-constitutions-as-translated-by-j-m-harden/ （英文版）。搜尋未發現合適中文不等於不存在中文譯本。

### 短篇中文翻譯首批（2026-12-30）

依已校對公版英譯自行翻譯五篇：耶利米對巴施戶珥的預言（1 段）、所羅門王記（3 段）、所羅門書卷記（14 段）、摩西故事（22 段）、女王與所羅門問答（27 段），共 67 段。全部為 AI 中文初稿，待人工審校，未直接核對原語抄本。保留中英章段 ID 及每段英文 SHA-256。女王問答五處 […] 保留；古代宇宙觀、異常措辭及摩西故事的人名、年數按來源保留。翻譯已齊只指選定來源已收錄正文，不代表失傳文獻完整重建。清單改標「中文初稿待審校」，不再標這五篇「中文後補」。

### 短篇中文翻譯第二批（2026-12-30）

完成《巴錄四書》（亞美尼亞 Issaverdens 1901 傳本）56 段及《先知以利亞小史》69 段，共 125 段中文 AI 初稿，待人工審校。保持原章段 ID 及每段英文 SHA-256。巴錄傳本六十／六十六年、我父裝飾的那位及原版未閉合引語保留；以利亞傳本八百／八百五十、四百加四百等數字不調和。非吉茲文或亞美尼亞原文直譯，不與埃塞俄比亞《巴錄四書》混用。清單已改標中文初稿待審校。

### 錫安規章中文初稿（2026-12-31）

完成 sinodos-sirate-tsion 全部 5 個來源閱讀單元（38–42）、72 段中文 AI 初稿，其中規章一至三十位於 39–41。未直接核對 Geʽez，英文工作譯稿和中文均待獨立審校。保留來源人地名、規章、曆法敘述及段號。每段記錄英文 SHA-256。依本地來源聲明快照 sources/pending-english/aingel-remaining/sources.html 的明示 share-alike，保留 Cory Brent / Aingel Chronicles 與 Beta maṣāḥǝft（Hiob-Ludolf-Zentrum für Äthiopistik, Universität Hamburg；LIT2673CanonsAscension）署名，中文衍生文本採 CC BY-SA 4.0：https://creativecommons.org/licenses/by-sa/4.0/ 。本次嘗試線上開啟來源失敗，授權依據是先前已保存的來源聲明，不宣稱本日已重新核實線上條款。

### 教會法規中文初稿（2026-12-31）

完成 sinodos-abtilis 全部 7 個來源閱讀單元（43–49）、83 段中文 AI 初稿，包含開首、81 條法規及結語。保留章段 ID、每段英文 SHA-256 及第 3 條來源斷文；語意不明的英文暫譯並保留疑義，未直接核對 Geʽez，英文和中文均待獨立審校。資訊視窗已同步翻譯狀態，書名清單不附審校標籤。

授權依據為已保存的 sources/pending-english/aingel-remaining/sources.html 明示 share-alike；保留 Cory Brent / Aingel Chronicles 及 Beta maṣāḥǝft（Hiob-Ludolf-Zentrum für Äthiopistik, Universität Hamburg；LIT2677ACABt1）署名。中文衍生文本採 CC BY-SA 4.0：https://creativecommons.org/licenses/by-sa/4.0/ 。本次依本地來源快照，未重新核實線上條款。

### Platt 教誨書第 IV 節中文初稿（2026-12-31）

新增第 IV 節 13 個閱讀片段（印刷頁 34–46），依所收錄 1834 年公版英譯製作正體中文 AI 初稿，待人工審校，未直接核對 Geʽez。保留跨頁未完句、原引文異讀與段號，每個新增片段記錄英文 SHA-256。中文累計導言及 I–IV：104/204 片段；V–XXII 共 18 節、100 片段待補。保留原有授權說明，未混用 Harden 版。

### Platt 教誨書第 V 節中文初稿（2026-12-31）

新增第 V 節 13 個閱讀片段，依所收錄 1834 年公版英譯製作正體中文 AI 初稿，待人工審校，未直接核對 Geʽez。保留跨頁分段、異讀、段號及每段英文 SHA-256；「使自己像驢」、贖價五十舍客勒與二十俄波勒不按常見聖經版本改寫。against m、游離符號及孤立 I 的處理已記於中文 translationNote，英文未改。中文累計導言及 I–V：117/204 片段；VI–XXII 共 17 節、87 片段待補。沿用原有授權說明，未混用 Harden 版。

### Platt 教誨書第 VI 節中文初稿（2027-01-01）

新增第 VI 節 7 個閱讀片段，依所收錄 1834 年公版英譯製作正體中文 AI 初稿，待人工審校，未直接核對 Geʽez。保留跨頁分段、段號及每段英文 SHA-256。Iota 數目象徵、主教稱謂、引語人稱轉換及代詞指涉含混按底本保留，已記於 translationNote。中文累計導言及 I–VI：124/204 片段；VII–XXII 共 16 節、80 片段待補。沿用原有授權說明，未混用 Harden 版。

### Platt 教誨書第 VII 節中文初稿（2027-01-01）

新增第 VII 節 8 個閱讀片段，依所收錄 1834 年公版英譯製作正體中文 AI 初稿，待人工審校，未直接核對 Geʽez。保留跨頁分段、段號及每段英文 SHA-256；關於主教權柄、財務問責和審判權的歷史規定依底本翻譯，不改寫引文。中文累計導言及 I–VII：132/204 片段；VIII–XXII 共 15 節、72 片段待補。沿用原有授權說明，未混用 Harden 版。

### Platt 教誨書第 VIII–XII 節中文初稿（2027-01-01）

依本次「5 節」要求，新增 VIII–XII 共 5 節、45 個閱讀片段（16＋2＋14＋3＋10），依所收錄 1834 年公版英譯製作正體中文 AI 初稿，待人工審校，未直接核對 Geʽez。保留跨頁分段、段號、來源頁碼及每段英文 SHA-256；原版異讀、曆法與詩篇編號、年數、再婚規定的張力未與其他版本調和，具體疑義記於 translationNote。歷史宗教論戰及性別規定依底本轉譯。中文累計導言及 I–XII：177/204 片段；XIII–XXII 共 10 節、27 片段待補。沿用原有授權說明，未混用 Harden 版。

### Platt 教誨書現存正文中文初稿補齊（2027-01-01）

新增 XIII–XXII 共 10 節、27 個閱讀片段，依所收錄 1834 年公版英譯製作正體中文 AI 初稿，待人工審校，未直接核對 Geʽez。保留段號、來源頁碼及每個新增片段的英文 SHA-256。第 XVI:3 的六個星號與第 XXII:2 末尾省略號原樣保留，沒有補寫缺文；原版人名異讀及小量排印雜訊的翻譯處理記於 translationNote。

本版現存正文中文累計導言及 I–XXII：23 個閱讀單元、204/204 片段，中文待補數為零；此為 AI 初稿完成，並非人工審校完成，也不是失傳內容重建。資訊視窗同步顯示初稿已齊、待審校，書名清單保持簡潔。沿用原有授權說明，未混用 Harden 版；其他書卷及 Harden 版仍有中文待補。

### Harden 第 I–III 章中文初稿（2027-01-01）

新增 I–III 共 3 章、24 段（10＋8＋6），依本專案所收錄 Harden 1920 年公版英譯掃描校對稿獨立翻譯，未套用 Platt 版，仍待人工審校。保留段號、來源欄位、每段英文 SHA-256、第 I:2 的省略號和 AC 對照標記；特異引經措辭記於 translationNote。中文累計 I–III 及 XXXIX–XLIII：8/43 章、67/870 段；IV–XXXVIII 共 35 章、803 段待補。

### Harden 較短 20 章中文初稿（2027-01-01）

依「短篇先做」按未譯章節的英文詞數選取 20 章：V、XI、XIII、XV–XVI、XVIII–XXIV、XXVI–XXVIII、XXXIV–XXXVIII，共 194 段。中文依 Harden 1920 年公版英譯獨立轉譯，待人工審校，未直接核對 Geʽez；未套用 Platt 版。保留全部原段號、來源欄位及每段英文 SHA-256，AC 對照、†、(?) 及省略號；XXXIV:4 及 XXXVI:9 的缺文未補寫，具體異讀記於 translationNote。章序保持原樣。

中文累計 28/43 章、261/870 段；尚欠 IV、VI–X、XII、XIV、XVII、XXV、XXIX–XXXIII，共 15 章、609 段。初稿完成不代表人工審校完成。

### Harden 餘下 15 章的續譯批次（2027-01-01）

本批完成 VI–IX、XIV、XVII、XXIX–XXXII 共 10 章、287 段 AI 中文初稿；原先要求的 15 章尚未全部補齊。依 Harden 1920 年英譯逐段轉譯，不混用 Platt 版，仍待人工審校。段號、來源欄位、英文 SHA-256、AC 對照、†、(?) 和原有省略號保留；特殊人名、年數、逾越節日期矛盾及原版論戰措辭的處理記於 translationNote。

目前中文 38/43 章、548/870 段；IV（28 段）、X（57 段）、XII（58 段）、XXV（72 段）、XXXIII（107 段），共 5 章、322 段仍待補。資訊表維持部分中文／AI 初稿待審校，不標為全書翻譯完成。

### Harden 第 IV 章中文初稿（2027-01-01）

新增第 IV 章 28 段 AI 中文初稿，依 Harden 1920 年公版英譯獨立轉譯，未套用 Platt 版，仍待人工審校。保留段號、來源欄位、每段英文 SHA-256、AC 對照及四處成對 † 校勘記號；原版人名和年數讀法保留。中文累計 39/43 章、576/870 段；尚欠 X（57 段）、XII（58 段）、XXV（72 段）、XXXIII（107 段），共 4 章、294 段。

### Harden 第 X 章中文初稿（2027-01-01）

新增第 X 章 57 段 AI 中文初稿，依 Harden 1920 年公版英譯轉譯，仍待人工審校。保留段號、來源欄位、每段英文 SHA-256、AC 對照及方括號補文；第 13–14 段的 [slain]、第 52 段補文和原版特殊讀法均保留，未以其他版本替換。中文累計 40/43 章、633/870 段；尚欠 XII（58 段）、XXV（72 段）、XXXIII（107 段），共 3 章、237 段。

### Harden 第 XII 章中文初稿（2027-01-01）

新增第 XII 章 58 段 AI 中文初稿，依 Harden 1920 年公版英譯轉譯，仍待人工審校。保留段號、來源欄位、每段英文 SHA-256、AC 對照、章題末尾省略號及四組成對 † 校勘記號，包括第 23–24 段的跨段標記。詩篇編號及原版特殊讀法依英文保留。中文累計 41/43 章、691/870 段；尚欠 XXV（72 段）、XXXIII（107 段），共 2 章、179 段。

### Harden 第 XXV、XXXIII 章中文初稿／全版初稿完成（2027-01-01）

新增第 XXV 章 72 段及第 XXXIII 章 107 段，共 179 段，依 Harden 1920 年公版英文逐段轉譯。現存正文累計 43/43 章、870/870 段中文 AI 初稿，待翻譯章節清單已清空；仍待人工及獨立學術審校。保留原版缺文、疑讀、AC 對照、†、(?)、⟨⟩、方括號補文及跨段分界，每段附英文 SHA-256。XXV 的鳳凰敘述、XXXIII:53 的 [烏西雅]／[約珥]、XXXIII:66 的 [不]、XXXIII:72 的再來與 XXXIII:75 的怒氣讀法均按底本保留，不以通行經文或 Platt 版替換。歷史論戰與刑罰規定按文獻翻譯，不作當代行為指引。初稿已齊不等於原版失落文字已補全；序言、腳註等仍依既定正文收錄範圍處理。已同步書目、來源審校資訊及書卷資訊表，保留中文初稿及英文待獨立審校標記。

### 埃塞俄比亞馬加比三書第 1–3 章中文初稿（2027-01-01）

按短篇優先，接續具有明示改作授權的《3 Meqabyan》Wikisource 社群英譯（revision 16044811）。新增第 1 章 24 節、第 2 章 23 節、第 3 章 11 節，共 58 節正體中文 AI 初稿；累計 3/10 章、58/208 節，尚欠第 4–10 章 150 節。由現有英文轉譯，未核對 Geʽez，英文及中文均待獨立審校。保留章節號、來源省略號和特殊讀法，未以通行經文調和；每節附英文 SHA-256。中文衍生譯文採 CC BY-SA 4.0，保留 Wikisource contributors、修訂版來源及貢獻者歷史署名，並記錄翻譯修改。

來源：https://en.wikisource.org/w/index.php?title=Translation:3_Meqabyan&oldid=16044811
貢獻者：https://en.wikisource.org/w/index.php?title=Translation:3_Meqabyan&action=history
授權：https://creativecommons.org/licenses/by-sa/4.0/

### 埃塞俄比亞馬加比三書第 4–10 章／全書中文初稿完成（2027-01-01）

新增第 4–10 章共 150 節正體中文 AI 初稿；連同第 1–3 章，現有 10/10 章、208/208 節，待翻譯章節清單已清空，中文仍待人工審校，英文仍待獨立審校。保留逐節英文 SHA-256、章節號及來源省略標記；第 4 章 18 節所羅門創世前受造、第 4 章 21 節妾的懷抱、第 5 章 10 節財富敘述、第 9 章 28 節腎臟、第 10 章血與靈魂的特殊讀法按所存英譯處理，未以通行經文調和，語意疑點仍須原語審校。中文衍生譯文繼續採 CC BY-SA 4.0，保留 Wikisource contributors、revision 16044811、來源及貢獻者歷史署名與修改說明。同步書目、來源審校資訊及書卷資訊表，移除中文後補狀態，保留初稿及審校標記。

### 約翰密傳第 1–3 單元中文初稿（2027-01-01）

新增 54 段正體中文 AI 初稿，累計 3/21 單元、54/279 段，尚欠第 4–21 單元 225 段。依所存 Other Gospels 公版計畫的 Samuel Zinner 英譯、Mark M. Mattison 編輯及 Rachel Bousfield 技術編輯版本轉譯，採 Codex II 第一欄及來源合列 II & IV 的段落，未直接核對科普特文，待人工審校。保留補文括號（中文語序必要時分拆）、缺文及抄本頁碼，每段附英文 SHA-256。第 3 單元 23 段雙重否定保留為待核疑點；不以其他抄本補寫。來源與授權沿用英文已保存的 Other Gospels 公版計畫聲明，不使用 Davies 譯本。

### 約翰密傳第 4–21 單元／所選版本中文初稿完成（2027-01-01）

新增 18 單元、225 段正體中文 AI 初稿；累計 21/21 單元、279/279 段，待翻譯清單已清空，仍待人工及原語審校。依所存 Other Gospels 公版計畫英譯第一欄（Codex II，含來源共用 II & IV 段落），不混入其他欄或 Davies 譯本。保留方括號補文、[...] 缺文、‹字母／詞語› 補文、«抄本頁碼»、第 10 單元跳號及逐段英文 SHA-256。第 13 單元長名錄逐項翻譯身體部位，罕見名稱保留來源拉丁字母拼寫；原文稱七位卻列四名、數目計算不一致及特殊部位不自行修正。第 16 單元 4 段 mother or the living 暫作直譯並列入來源 metadata 待核記錄。已更新書目、來源審校資訊及書卷資訊表為中文初稿已齊；抄本缺文未補寫，翻譯完成不代表獨立學術審校完成。

### 埃塞俄比亞馬加比二書第 1–3 章中文初稿（2027-01-01）

新增第 1 章 13 節、第 2 章 11 節、第 3 章 29 節，共 53 節正體中文 AI 初稿；累計 3/21 章、53/421 節，尚欠第 4–21 章 368 節。依所存 Wikisource contributors《Translation:2 Meqabyan》revision 16044810 英文社群譯本轉譯，未直接核對 Geʽez，英文及中文均待獨立審校。第 3 章七代／萬代、九條律法、鋪蓋及清真寺等特殊讀法依英文保留，不用其他譯本調和；人地名暫譯，Re`ay／Ra`ay 拼寫供審校。每節附英文 SHA-256，保留章節定位。中文衍生譯文採 CC BY-SA 4.0，保留來源、Wikisource contributors、修訂號、貢獻者歷史與修改說明。

來源：https://en.wikisource.org/w/index.php?title=Translation:2_Meqabyan&oldid=16044810
貢獻者：https://en.wikisource.org/w/index.php?title=Translation:2_Meqabyan&action=history
授權：https://creativecommons.org/licenses/by-sa/4.0/

### 埃塞俄比亞馬加比二書第 4–21 章／全書中文初稿完成（2027-01-01）

新增 18 章、368 節正體中文 AI 初稿；連同第 1–3 章，現有 21/21 章、421/421 節，待翻譯章節清單已清空。依所存 Wikisource contributors《Translation:2 Meqabyan》revision 16044810 英文社群譯本轉譯，中文仍待人工審校，英文仍待獨立審校。保留 16:9、21:9 來源跳號、所有省略號、章節定位及逐節英文 SHA-256，沒有補寫缺文。第 8 章地理與數字、第 11 章亞薩／可拉、第 13 章會眾復活、第 14 章鼓聲與七重肉身、第 19 章小提琴、第 21 章霧狀尿液和庇護城等讀法依英文保留，列作原語審校事項。古代宗教論戰及暴力敘述按文獻翻譯。中文衍生譯文繼續採 CC BY-SA 4.0，保留來源、貢獻者、修訂號、歷史連結及修改說明。同步書目、來源審校資訊與書卷資訊表為中文初稿已齊；初稿已齊不代表來源已核定或缺失原文已補全。

### Sinodos 誡命書開首及第 1–13 條中文初稿（2027-01-01）

依 George Horner 1904 年公版《The Statutes of the Apostles》埃塞俄比亞文本英譯，新增開首問候及第 1–13 條，共 14/75 個閱讀單元、15/227 段中文 AI 初稿；尚欠 61 單元、212 段。保留來源段號、來源欄位，每段附英文 SHA-256，未直接核對 Geʽez，中文待人工審校，英文待獨立學術審校。開首人名附原拼寫，彼得與磯法按來源分列；第 2、6、7、12 條特殊語意保留並列為待核。不混用其他 Sinodos 或同冊其他語文文本。同步書卷資訊及待翻譯章節清單。

### Sinodos 誡命書餘下 61 單元中文初稿（2027-01-02）

依 George Horner 1904 年公版《The Statutes of the Apostles》埃塞俄比亞文本英譯，補齊第 14–72 條（兩處第 40 條分列）及末尾 13 篇禱文，共新增 61 個閱讀單元、212 段。全書現有 75/75 單元、227/227 段中文 AI 初稿，待人工審校；英文仍待獨立學術審校，未直接核對 Geʽez。保留來源段號、頁碼、方括號及第 72 條缺文／省略；原版 etc. 以「……等語」保留，不補造未印出的禱文。每段附英文 SHA-256，來源資料附全英文檔案 SHA-256。第 47、49、50、52、58、69、72 條疑義、權限規定差異與禱文疑讀依底本保留，列為人工複核事項。版本資訊設為中文初稿已齊但審校未完成，待譯單元清單清空；書名選單與分類排序不變。

### 埃塞俄比亞馬加比一書第 1–3 章中文初稿（2027-01-02）

依所存 The Biblical Record《1 Meqabyan》AI 輔助英文工作譯稿，新增第 1–3 章 94 節（28＋28＋38）正體中文 AI 初稿；累計 3/36 章、94/756 節，餘下 33 章、662 節待補。英文及中文仍待獨立審校，未直接核對 Geʽez；保留 2:2、2:27、3:28、3:31 的缺文標記，不補造失落文字。保留逐節編號、來源欄位和英文 SHA-256。人名暫譯附原拼寫，3:35 aflatis 物料身分及代詞疑義列為待核。衍生譯文採 CC BY-SA 4.0，保留 The Biblical Record 署名、來源及授權連結，記錄中文翻譯修改。同步書目、版本資訊與待翻譯清單。

來源：https://www.biblicalrecord.com/bsb/1-meqabyan/
授權：https://creativecommons.org/licenses/by-sa/4.0/

### 埃塞俄比亞馬加比一書第 4–23 章中文初稿（2027-01-02）

按本次 20 章要求，依所存 The Biblical Record《1 Meqabyan》AI 輔助英文工作譯稿，新增第 4–23 章，共 20 章、421 節正體中文 AI 初稿；累計第 1–23 章，23/36 章、515/756 節。尚欠第 24–36 章，共 13 章、241 節。保留 4:5、4:8、4:26、8:24 四處缺文提示，不重建失落文字；保留全部節號、來源欄位及逐節英文 SHA-256。英譯特有的引經、人名、敘事和代詞疑義按底本處理，具體事項記於中文 translationNote。未直接核對 Geʽez，英文及中文仍待獨立審校。中文衍生譯文繼續採 CC BY-SA 4.0，保留 The Biblical Record 署名、來源及授權連結、翻譯修改說明。同步書目、來源審校資料與書卷資訊表；書名清單及分類排序不變。

### 埃塞俄比亞馬加比一書第 24–36 章中文初稿（2027-01-02）

依所存 The Biblical Record《1 Meqabyan》AI 輔助英文工作譯稿，新增餘下 13 章、241 節；全書現存中文 AI 初稿已齊，36/36 章、756/756 節，待翻譯清單清空。新增部分保留 25:18、28:34、30:11 缺文提示；連同前文，共 11 處底本缺文，並未補造失落文字。保留節號、來源欄位、36:21–22 跨節引文及逐節英文 SHA-256。特殊地理、人名、敘事次序、代詞與海沙／天星解釋按英文保留，具體疑義記於 translationNote。中文仍待人工及原語審校，英文仍待獨立審校；未直接核對 Geʽez，初稿已齊不代表底本缺文已補全。衍生譯文繼續採 CC BY-SA 4.0，保留 The Biblical Record 署名、來源網址、授權連結及修改說明。同步書目、來源審校及書卷資訊，清除中文後補狀態，保留中文初稿待審校標記。

### 埃塞俄比亞革利免書第 1–3 章中文初稿（2027-01-02）

新增 3 個編輯章、24 段正體中文 AI 初稿（6＋9＋9），累計 3/94 章、24/1150 段；餘下 91 章、1126 段中文後補。採現存第 1–43 章 Verses Across CC0 英譯範圍，保留 Skylar Knapp / Michael Knapp 及 Grébaut 法文底本署名，章段編排沿用 Aingel Standard。CC0 不延伸至第 44–94 章，該部分中文改作授權待釐清。未直接核對法文或 Geʽez，英文中文均待獨立審校。保留節號及每段英文 SHA-256；天使品秩、三時、十五肘與各各他敘述按底本處理，圓括號補充融入句法，相關疑義記於 translationNote。同步書卷版本及來源審校資訊。

### 埃塞俄比亞革利免書第 4–6 章中文初稿（2027-01-02）

新增 3 個編輯章、16 段（6＋3＋7），累計 6/94 章、40/1150 段，尚欠 88 章、1110 段。沿用第 1–43 章 Verses Across CC0 英譯範圍及既有署名，未涉及第 44–94 章。保留 4:1、4:4 共四個 [] 缺文標記及逐段英文 SHA-256，不補造原文；時辰、皮衣、雙德拉克馬、婚配人物關係和亞當 950 歲依底本處理，疑義記於 translationNote。未直接核對法文及 Geʽez，中文待人工審校，英文待獨立審校。同步書目及來源版本資訊。

### 埃塞俄比亞革利免書第 7–43 章中文初稿（2027-01-02）

本次原擬繼續 40 章（第 7–46 章）；使用者確認改為先完成第 7–43 章共 37 章，最後第 44–46 章翻譯授權待確認。已新增 512 段正體中文 AI 初稿，累計 43/94 個編輯章、552/1150 段；尚欠第 44–94 章共 51 章、598 段。已涵蓋全部第 1–43 章 Verses Across CC0 英譯範圍，保留 Verses Across、Skylar Knapp / Michael Knapp 與 Grébaut 底本署名。CC0 不延伸至 Aingel 第 44–94 章新譯；該部分未翻譯，資料及版本表明示授權待確認。

逐段保留英文章段號、空白缺文 []、方括號補充和英文 SHA-256；未補造缺文。日期與年數缺漏加編輯註，33:21 中斷句、33:22 列表起於 35、43:53 殘詞 []cian 依底本保留。第 38–42 章人物關係、敘事混合、跳過第七日及安息日解釋等疑義，以及文獻涉及族群和教規的歷史觀點，記於 translationNote。中文尚待獨立人工與原語審校，英文亦未因此取得學術審校認證。同步書目、來源審核資料及資訊對話框的版本表，書名列表不加狀態字樣。

### 盟約書下卷來源版第 12–21 章中文初稿（2027-01-02）

新增 10 個閱讀章、24 段正體中文 AI 初稿，累計 10/62 章、24/212 段；尚欠 52 章、188 段。本批採來源第 12–62 章所用 M. R. James 1924 年《使徒書信》公版英譯，未翻譯授權待確認的第 1–11 章現代英譯；第 22–62 章可繼續翻譯。與埃塞俄比亞《盟約書》下卷的完整對應仍待核對，不能以編輯書名代替傳本認定。

保留來源章段號、異讀、方括號與尖括號補字，每段附英文 SHA-256。第 15 章跨段編者註和第 17:2 文本起點註明示為編者說明；第 19–20 章跨章句連讀；人物列法、地點及埃塞俄比亞傳本異讀不調和。中文為待人工及原語審校的 AI 初稿。同步書目、來源審核與資訊對話框版本表。

### 盟約書下卷來源版第 22–31 章中文初稿（2027-01-02）

依所存 M. R. James 1924 年《使徒書信》公版英譯，新增 10 個閱讀章、42 段，累計第 12–31 章共 20/62 章、66/212 段中文 AI 初稿；尚欠 42 章、146 段。第 1–11 章仍為翻譯授權待確認，第 32–62 章待續譯。保留章段號、來源欄位和逐段英文 SHA-256；跨段／跨章的異讀及編者註依來源保留並明示。第 28 章年數差異、缺詞與語法殘缺，第 29 章科普特缺葉，以及第 30 章缺文均未補造；特殊敘事按底本處理，詳見 translationNote。中文尚待獨立人工及原語審校。同步書目、來源審核與書卷版本表。

### 盟約書下卷來源版第 32–42 章中文初稿（2027-01-02）

按本次指定範圍，依所存 M. R. James 1924 年《使徒書信》公版英譯，新增 11 個閱讀章、37 段，累計第 12–42 章共 31/62 章、103/212 段中文 AI 初稿；尚欠 31 章、109 段。第 1–11 章仍為翻譯授權待確認，第 43–62 章待續譯。保留章段號、來源欄位及逐段英文 SHA-256；第 32–33 章科普特文本缺文／恢復、第 41 章缺六葉及尖括號補字疑讀照錄，跨段編者註明示並須連讀。第 38 章拉撒路所在之處及第 42 章掃羅／保羅、醫治異讀等特殊敘述不作調和，疑義記於 translationNote。中文仍待獨立人工及原語審校。同步書目、來源審核與書卷版本表。

### 盟約書下卷來源版第 43–50 章中文初稿（2027-01-02）

按本次指定範圍，依所存 M. R. James 1924 年《使徒書信》公版英譯，新增 8 個閱讀章、32 段，累計第 12–50 章共 39/62 章、135/212 段中文 AI 初稿；尚欠 23 章、77 段。第 1–11 章仍為翻譯授權待確認，第 51–62 章待續譯。保留章段號、來源欄位及逐段英文 SHA-256；第 45、48 章傳本異讀、第 49 章科普特文本恢復說明、第 50 章原編者所指問句與否定詞疑誤均保留，不以推測改訂正文。特殊敘事及未明抄本標號記於 translationNote。中文仍待獨立人工及原語審校。同步書目、來源審核與書卷版本表。

### 盟約書下卷來源版第 51–62 章／公版英譯部分中文初稿完成（2027-01-02）

按本次指定範圍，依所存 M. R. James 1924 年《使徒書信》公版英譯，新增 12 個閱讀章、37 段。第 12–62 章公版英譯部分中文 AI 初稿已齊，累計 51/62 章、172/212 段；全書仍欠第 1–11 章共 11 章、40 段，該部分翻譯授權待確認，translationComplete 保持 false。中文仍待獨立人工及原語審校。

保留章段號、來源欄位及逐段英文 SHA-256；第 52 章跨段異讀、第 54–56 章疑讀及尖括號補字、第 59 章科普特文本殘缺說明照錄。童女比喻的特殊德目解釋與第 62 章升天時序、祭司稱呼不調和其他經書。同步書目、來源審核、待譯清單與書卷版本表。

### 盟約書下卷第 1–3 章：改採公版法文底本（2027-01-02）

新增 3 章、6 段中文 AI 初稿，直接譯自 Guerrier（與 Grébaut 合作）1913 年《Le Testament en Galilée》法譯，使用 Verses Across 的法文轉錄欄，保存法文段落、來源頁網址及下載頁面雜湊。並非翻譯 App 現有的 Aingel 現代英譯，該英譯改作授權仍未確認。法文第 2 章按句界拆成四段以對齊 App；保存法文底本 SHA-256 及另列的英文對照 SHA-256。尚未核對印刷影像及 Geʽez，中文待人工審校。

累計第 1–3、12–62 章，共 54/62 章、178/212 段；尚欠第 4–11 章、34 段，可另依法譯續譯。全書中文仍未完成。更新版本表，清楚區分法文直譯與既有 James 英譯轉譯範圍。來源：https://versesacross.com/read/galilee/gal/1 ；書目：https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp88445 。

### 盟約書下卷第 4–11 章／中文初稿已齊（2027-01-03）

新增 8 章、34 段，直接依 Guerrier／Grébaut 1913 年公版法譯的 Verses Across 法文轉錄，保存完整法文與段落雜湊。累計 62/62 個閱讀章、212/212 段中文 AI 初稿，待譯清單清空；第 1–11 章為法文直譯，第 12–62 章為 James 1924 年英文轉譯。現有 Aingel 第 1–11 章英譯改作授權仍未確認，沒有把該英譯當作新增中文的底本。

法文缺文 […]、疑讀 [?] 和 pastophores 方括號異讀保留。4:4 同一張床、6:1 不潔者、8:1 恨惡、10:1 持守等與現有英譯不同，均依法文；疑義詳記 translationNote。法文按句／分句邊界對齊既有閱讀段號，無刪文；既有中文未改。尚未逐頁校合 1913 年印刷影像或 Geʽez，初稿完成不代表學術審校或傳本範圍核定。同步書目、來源審核與版本表，保留中文待審校狀態。

### Sinodos 規章釋義第 1–5 條中文初稿（2027-01-03）

新增開首及第 1–5 條，5/57 個閱讀單元、13/165 段中文 AI 初稿，尚欠 52 單元、152 段。改採 Verses Across《五十六條使徒規章》CC BY-SA 4.0 AI 英譯，底本署名 Beta maṣāḥǝft（Universität Hamburg），LIT2670AC56；中文衍生文本同採 CC BY-SA 4.0，保留署名、授權及修改說明。不是現有 Aingel 英譯的中文改作。

另存開首及五條完整英文，條號移至章標籤，按句／分句對齊 App 閱讀段號，無刪文；實際底本及 App 對照英文各附不同名目的 SHA-256。第 1 條主教許可、第 2 條革除、第 3、5 條停職及開首革利免代詞等按所選英譯保留，差異記於版本說明。尚未直接核對 Geʽez，也未核定兩版本全書對應；中文與英文仍待獨立審校。同步書目、來源審核及資訊對話框。來源：https://versesacross.com/read/sinodos/sin-56/1 ；授權：https://creativecommons.org/licenses/by-sa/4.0/ 。

### Sinodos 規章釋義第 6–15 條中文初稿（2027-01-03）

依 Verses Across 開放授權英譯新增 10 條、22 段，累計開首及第 1–15 條，15/57 個閱讀單元、35/165 段；尚欠 42 單元、130 段。延續 CC BY-SA 4.0，保留 Verses Across、Beta maṣāḥǝft（Universität Hamburg，LIT2670AC56）署名及翻譯修改說明。保存本批完整英文及實際底本／App 英文對照兩套雜湊，不將現有 Aingel 英譯當作中文底本。第 6、7、11、12、13 條句法及讀法差異記於 translationNote；補字方括號照錄。第 13、15 條歷史教規依底本翻譯，尚待原語及人工審校。同步書目、來源審核與版本表。

### Sinodos 規章釋義第 16–25 條中文初稿（2027-01-03）

依 Verses Across CC BY-SA 4.0 英譯新增 10 條、31 段，累計開首及第 1–25 條，25/57 個閱讀單元、66/165 段；尚欠 32 單元、99 段。保留 Verses Across、Beta maṣāḥǝft（Universität Hamburg，LIT2670AC56）署名、相同授權及修改說明。完整另存本批英文，按句／分句對齊 App 段號；保留補字方括號及實際底本／App 對照英文兩套雜湊。第 17 條婚姻與按立次序、第 24 條外來聖職接納及第 25 條職銜等差異記於版本說明，不調和不同英譯。中文仍待人工及原語審校。同步書目、來源審核及版本表。

### Sinodos 規章釋義第 26–35 條中文初稿（2027-01-03）

依 Verses Across CC BY-SA 4.0 英譯新增 10 條、26 段，累計開首及第 1–35 條，35/57 個閱讀單元、92/165 段；尚欠 22 單元、73 段。保留 Verses Across、Beta maṣāḥǝft（Universität Hamburg，LIT2670AC56）署名、相同授權及修改說明。另存本批完整英文、補字方括號及實際底本／App 對照英文兩套雜湊。第 27 條節期與月份、第 28 條代詞、第 30 條本版較長的財產規定、第 31 條供養規定等差異記於 translationNote；不以現有 Aingel 英文刪減所選底本。中文仍待人工及原語審校。同步書目、來源審核及版本表。

### Sinodos 規章釋義第 36–45 條中文初稿（2027-01-03）

依 Verses Across CC BY-SA 4.0 英譯新增 10 條、20 段，累計開首及第 1–45 條，45/57 個閱讀單元、112/165 段；尚欠 12 單元、53 段。延續 Verses Across 與 Beta maṣāḥǝft（Universität Hamburg，LIT2670AC56）署名及相同授權。另存完整英文、補字方括號、實際翻譯底本與 App 英文對照雜湊。第 41 條婚姻讀法及第 44 條節期用語依底本；第 45 條另含毆打致死與強暴童女規定，與現有 Aingel 同號條文範圍不同，中文完整保留並於版本說明明示，未宣稱傳本完全對應。歷史規定不是現行指引；中文仍待獨立人工及原語審校。同步書目、來源審核和版本表。
