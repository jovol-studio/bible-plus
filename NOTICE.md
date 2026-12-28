# Bible Plus — licensing and attribution

Bible Plus (Bible+) by JovoL Studio
Copyright (c) 2026 JovoL Studio, for its copyrightable contributions.
Original source: https://github.com/jovol-studio/bible-plus

## Software license

JovoL Studio's application-code contributions are licensed under the GNU
Affero General Public License, version 3 only (AGPL-3.0-only), reproduced
unchanged in LICENSE, together with the limited attribution term below.
Existing third-party notices and licenses remain applicable to their material.

## Additional attribution term — AGPL-3.0 Section 7(b)

For material contributed by JovoL Studio for which it is authorized to impose
this term, preserve the following reasonable author attribution and source
notice in copies or modified versions containing that material, in the
material or in the Appropriate Legal Notices displayed by the containing work:

> Bible Plus (Bible+) by JovoL Studio
> Original source: https://github.com/jovol-studio/bible-plus

Where a containing work displays Appropriate Legal Notices, preserve this
attribution there; an accessible About or Credits dialog is a suitable location.
The repository address may be shown as a hyperlink or as readable text.
Equivalent wording or a faithful translation is acceptable if it preserves
both the author attribution and the original-source address. Modified versions
may use “Based on Bible Plus (Bible+) by JovoL Studio” and add their own credits.
No advertising banner, logo, endorsement, or credit on every screen is required.

This term is limited to preservation of reasonable attribution under Section
7(b). It does not prohibit commercial use, require prior permission for reuse,
or replace AGPL obligations. A link to the original repository does not replace
an obligation to offer the corresponding source of a modified version.
Previously granted licenses for earlier copies are not retroactively changed.

## Scripture and third-party content

The software license and additional attribution term do not grant rights to
third-party Bible translations, historical texts, or other third-party content.
The bundled reading corpus in static/data/ is outside this software-license
grant; its source-specific rights and any public-domain status remain unchanged.
AI-derived translations do not establish new permission to use a protected
underlying translation. See SOURCES.md and the source metadata in the data files.
An acquisition source is not evidence of permission from each translation's
copyright holder.

### Chinese Bible edition notices

- **和合本 (CUV)**: the 1919 translation is generally treated as public domain.
  [eBible.org lists its Traditional CUV edition as public domain](https://ebible.org/bible/details.php?id=cmn-cu89t).
  The inherited local file has no original copyright page; its exact electronic
  edition, punctuation and later editorial provenance have not been verified.
- **和合本修訂版 (RCUV)**: © 2006, 2010 Hong Kong Bible Society
  (香港聖經公會). See the [publisher's edition information](https://www.hkbs.org.hk/en-us/9)
  and [edition copyright notice](https://www.accordancebible.com/product/chinese-revised-union-version-traditional-and-simplified/).
- **聖經新譯本 (CNV)**: © 1976, 1992, 1999, 2001, 2005, 2010
  The Worldwide Bible Society Limited (環球聖經公會).
  凡註以「新譯本」的經文，均引自《聖經新譯本》，版權屬於環球聖經公會。
  See the [rights holder's copyright and application terms](https://www.wwbible.org/download/category/12927).

These notices identify the editions' rights, not a licence granted to Bible+.
No full-text bundling/redistribution permission records for RCUV or CNV were
found in this project. CNV's limited quotation terms do not establish permission
to bundle complete books. Do not add “used by permission” without an applicable
grant. The inherited Chinese files are unchanged; their exact editions still
need confirmation from the original copyright pages.

### English and AI translation notices

WEBPB and WEB Classic are dedicated to the public domain by their publisher.
The World English Bible name is a trademark; altered text should not retain
that name. See [WEBPB](https://ebible.org/engwebpb/copyright.htm) and
[WEB Classic](https://ebible.org/eng-web/copyright.htm).

Historical extension translations retain their named translator, edition and
source-host public-domain claim. That claim is not worldwide rights clearance;
in particular, the territorial status of Hugo Odeberg's 1928 *3 Enoch* remains
unverified. Each bundled extension file carries its own `source.rightsNotice`.
Chinese AI drafts have no separate content licence granted by this project and
remain subject to any applicable underlying-edition rights. The app's software
licence must not be presented as permission to reuse those texts.

Unprepared catalog entries contain no scripture text and have no selected
text edition or content licence. Rights information reviewed 2026-10-26.

## Warranty

The software is supplied without warranty, to the extent permitted by law,
as provided in Sections 15 and 16 of the AGPL-3.0 license.

### Meqabyan English translations

`static/data/1-meqabyan.en.json`: The Biblical Record, AI-assisted English working translation, [source](https://www.biblicalrecord.com/bsb/1-meqabyan/).
`static/data/2-meqabyan.en.json` and `3-meqabyan.en.json`: Wikisource contributors, revisions 16044810 and 16044811; attribution and contributor-history links are in each file's `source` metadata and SOURCES.md.
These texts are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), not the application's AGPL license. Bible+ extracts the text, normalizes whitespace and converts it to chapter/verse JSON; these adaptations are shared under CC BY-SA 4.0. Preserve credit, source and license links, and the stated source gaps and review limitations.

### Aingel Chronicles working/source English editions

The English in `4-baruch.en.json`, `josippon.en.json`, `ethiopic-covenant-1.en.json`, and `ethiopic-covenant-2.en.json` is credited to Cory Brent / Aingel Chronicles (Standard edition), with the historical sources identified in each file and SOURCES.md. The publisher's [home page](https://ucbf-aether.github.io/aingel-chronicles-/) permits free distribution of copies. Text is preserved with HTML removed and whitespace normalized; source uncertainties and editorial notes remain identified. This is not a blanket public-domain, Creative Commons, or AGPL grant for these new translations, nor an asserted right to create new translations.

For **4 Baruch**, the publisher additionally identifies the underlying IAM Divine Word Restoration Project Geʽez corpus (crediting Beta maṣāḥəft, Universität Hamburg) as [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Retain attribution and those noncommercial/share-alike restrictions; commercial-use permission is not established. See the source-specific notices before redistribution. All four editions remain pending independent review.

### Additional Ethiopic English working editions (2026-12-28)

Sirate Tsion (Aingel Sinodos chapters 38–42) and Abtilis (43–49): credit Cory Brent / Aingel Chronicles and Beta maṣāḥǝft, Hiob-Ludolf-Zentrum für Äthiopistik, Universität Hamburg (Geʽez works LIT2673CanonsAscension and LIT2677ACABt1). The source identifies these translations as share-alike, based on CC BY-SA 4.0 material; retain that licence: https://creativecommons.org/licenses/by-sa/4.0/ .

Gitsew/Gessew (57 reading units) and Qalementos chapters 44–94: © Cory Brent / Aingel Chronicles, redistributed under the source homepage's express permission to distribute copies. These modern working translations are not relicensed as AGPL or declared public domain. This redistribution permission is not treated as express permission to make a Chinese translation.

Qalementos chapters 1–43: Verses Across AI translation from Sylvain Grébaut's French; credit Verses Across, Skylar Knapp and Michael Knapp. Their LICENSES.md at revision `feb126dd5de51eb58c0e56bf28d26c9e460668a5` releases Qalementos AI translation under CC0 1.0: https://creativecommons.org/publicdomain/zero/1.0/ . This does not cover Aingel's chapters 44–94.

Harden's *The Ethiopic Didascalia* (1920) is a public-domain historical English translation. Chapters I–VII retain the existing scan-checked transcript; VIII–XLIII use Aingel's transcription and remain pending scan review, including visible OCR errors. Credit J. M. Harden and the Aingel transcription source.

Changes are limited to HTML removal, whitespace normalization and reading navigation. Qalementos chapter 94's restarted source numbers 1–3 (manuscript colophon) are retained in metadata and displayed as reading entries 8–10 with an explanatory chapter note. All source uncertainty marks remain. Provenance, licence snapshots and SHA-256 are in `sources/pending-english/aingel-remaining/manifest.json` and each reader file. All newly imported English material remains marked for review; Chinese is pending.
