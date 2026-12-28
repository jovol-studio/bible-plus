"""Import source snapshots of the remaining Ethiopic English working editions.

Full page coverage is not independent verification of a translation or manuscript.
The Harden extension preserves the seven previously reviewed chapters verbatim.
"""
import argparse
import hashlib
import json
from pathlib import Path
from import_ethiopic_working_editions import Paragraphs, BASE

ROOT = Path(__file__).resolve().parents[1]
SNAPSHOTS = ROOT / 'sources/pending-english/aingel-remaining'
SPECS = [
    ('sinodos', 'sinodos-sirate-tsion', '教會規章文集（Sinodos）：錫安規章', 'Sirate Tsion / Order of Zion', 38, 42, 72),
    ('gess', 'sinodos-gitsew', '教會規章文集（Sinodos）：規章釋義（Gitsew，暫譯）', 'Gitsew / Gessew', 1, 57, 165),
    ('sinodos', 'sinodos-abtilis', '教會規章文集（Sinodos）：教會法規（Abtilis，暫譯）', 'Abtilis / Abtelis', 43, 49, 83),
    ('qal', 'ethiopic-clement', '革利免書（埃塞俄比亞傳統）', 'Ethiopic Clement / Qälëmentos', 1, 94, 1150),
]
NOTES = {
 'sinodos-sirate-tsion': '來源稱由 Beta maṣāḥǝft 的 Geʽez 文本 LIT2673CanonsAscension 新譯，含三十條規章。此處保留來源 Sinodos 第 38–42 章的五個編輯閱讀單元及 72 段；五個單元不是五條規章，亦不是傳統原書章數。',
 'sinodos-gitsew': '來源稱由 W. Fell《Canones apostolorum Aethiopice》（1871）的 Geʽez 文本新譯，含 56 條及結語（第 57 單元），共 165 段。這不是 Schodde 1885 年歷史英譯；來源只稱以 Schodde 核對編號。',
 'sinodos-abtilis': '來源稱由 Beta maṣāḥǝft 的 Geʽez 文本 LIT2677ACABt1 新譯，含八十一條使徒規條。此處保留來源 Sinodos 第 43–49 章的七個編輯閱讀單元及 83 段；七個單元不是七條規條，亦不是傳統原書章數。',
 'ethiopic-clement': '來源以 94 個編輯章收錄所稱七卷，共 1150 個編號條目（包括末尾三段抄寫跋語）。第 1–43 章採 Verses Across 從 Grébaut 法文製作的 AI 英譯（第一、二卷及第三卷前十章）；第 44–94 章是 Aingel 從 BnF Éthiopien d’Abbadie 78 ff. 104v–206v 所作新譯，僅用一個抄本，未校合第二抄本，也未參照 Bausi 1992 年譯本。正文保留 1028 處 [?] 疑讀；不能視為已核定完整譯本。不是《革利免前書》或《革利免後書》。',
}


def verify_snapshots():
    lock = json.loads((SNAPSHOTS / 'manifest.json').read_text())
    for f in lock['files']:
        assert hashlib.sha256((SNAPSHOTS / f['file']).read_bytes()).hexdigest() == f['sha256'], f['file']
    assert 'you may freely distribute it' in (SNAPSHOTS / 'permission.html').read_text()
    assert 'CC0 1.0' in (SNAPSHOTS / 'verses-across-LICENSES.md').read_text()


def chapter(code, number):
    raw = (SNAPSHOTS / code / f'{number}.html').read_text()
    assert f'<h1>Chapter {number}</h1>' in raw
    p = Paragraphs(); p.feed(raw)
    assert not p.active and p.rows
    verses = []; headings = []
    for n, text in p.rows:
        assert text
        if not n:
            headings.append(text)
            continue
        assert n.isdigit()
        v = {'number': str(len(verses) + 1), 'text': text}
        if code == 'qal' and number == 94:
            v['sourceNumber'] = n
            if len(verses) >= 7: v['sourcePart'] = 'manuscript colophon'
        else:
            assert n == v['number'], (code, number, n)
        verses.append(v)
    assert verses
    if code == 'qal' and number == 94:
        assert [v['sourceNumber'] for v in verses] == ['1','2','3','4','5','6','7','1','2','3']
        headings.append('Reading entries 8–10 are the manuscript colophon, numbered 1–3 in the source; entries 1–7 retain the preceding text’s numbering. 第 8–10 項為抄寫跋語，來源另起 1–3 號；此處連續編號供定位，並非新增經文節號。')
    return {'id': str(number), 'label': f'Chapter {number}', 'section': '\n'.join(headings), 'verses': verses}


def build():
    verify_snapshots()
    results = []
    for code, slug, zh, en, first, last, total in SPECS:
        chapters = [chapter(code, n) for n in range(first, last + 1)]
        assert sum(len(c['verses']) for c in chapters) == total
        rights = '© Cory Brent / Aingel Chronicles。來源首頁允許取得副本後自由散布。僅移除 HTML、合併空白及調整閱讀定位，保留英文措辭；不宣稱現代新譯稿為公版或 AGPL，亦不推定自由散布聲明允許另作中文翻譯。'
        credit = 'Cory Brent, Aingel Chronicles, Standard Edition; English working translation, snapshot 2026-12-28.'
        if code == 'sinodos':
            rights += ' 此部分來源明示 share-alike，Geʽez 文本署名 Beta maṣāḥǝft（Hiob-Ludolf-Zentrum für Äthiopistik, Universität Hamburg），CC BY-SA 4.0；本文及其衍生文本須保留署名及相同授權：https://creativecommons.org/licenses/by-sa/4.0/ 。'
        if code == 'qal':
            rights += ' 第 1–43 章所採 Verses Across AI 英譯按其 LICENSES.md 以 CC0 1.0 釋出：https://creativecommons.org/publicdomain/zero/1.0/ ；保留 Verses Across、Skylar Knapp / Michael Knapp 及 Grébaut 底本署名。CC0 不延伸至 Aingel 新譯的第 44–94 章。'
            credit += ' Chapters 1–43: Verses Across AI translation from Sylvain Grébaut’s French (1911–1928); Chapters 44–94: Aingel working translation from Geʽez.'
            assert sum(v['text'].count('[?]') for c in chapters for v in c['verses']) == 1028
        source = {
            'url': BASE + 'standard/' + code + '/', 'credit': credit,
            'retrieved': '2026-12-28', 'editionCheckUrl': BASE + 'sources/',
            'rightsUrl': BASE, 'rightsNotice': rights,
            'editionNote': NOTES[slug] + ' 原文對應與英文翻譯未經本專案獨立學術核查。英文待審校；中文後補。',
            'translationNote': '來源網站稱使用 Muse AI 建立此項目；本批為英文工作譯稿，並非已核定的教會譯本。',
            'navigationNote': '章段號沿用來源編輯編排；完成匯入只指選定來源頁面均已保存，不表示原文完整、正典範圍或譯文已核定。',
            'importComplete': True, 'reviewPending': True,
            'snapshotManifest': str((SNAPSHOTS / 'manifest.json').relative_to(ROOT)),
        }
        if code == 'qal':
            source['navigationNote'] += ' 第 94 章來源在七段後重啟 1–3 號（抄寫跋語）；閱讀器編為 8–10，原號保存於 sourceNumber，章首亦有說明。'
            source['uncertainReadingCount'] = 1028
            source['translationRightsUrl'] = 'https://github.com/sknapp1991/snoopwiggy/blob/feb126dd5de51eb58c0e56bf28d26c9e460668a5/LICENSES.md'
        results.append({'id': slug, 'title': {'en': en, 'zh-Hant': zh}, 'language': 'en', 'source': source, 'chapters': chapters})
    return results


def extend_harden(data):
    """Append unreviewed source transcription without replacing reviewed I–VII."""
    verify_snapshots()
    assert [c['id'] for c in data['chapters']] == list(map(str, range(1, 8)))
    extra = [chapter('did', n) for n in range(8, 44)]
    assert sum(len(c['verses']) for c in extra) == 794
    data['chapters'].extend(extra)
    data['source'].update({
        'credit': 'J. M. Harden, The Ethiopic Didascalia (1920), Chapters I–XLIII. I–VII: Bible+ scan-checked transcription; VIII–XLIII: Aingel Chronicles transcription, pending scan review.',
        'editionNote': '已收錄全版 43 章英文，共 870 個閱讀段落。第 I–VII 章 76 段沿用既有逐頁校對稿（印刷頁 1–47），未改動。第 VIII–XLIII 章 794 段採 Aingel 的 Harden 1920 年版轉錄，仍有 OCR 疑誤，尚未由本專案逐頁校對，不等於已審校正文。英文待審校；中文後補。與 Platt 1834 年版分開，不直接套用其中文或章節編排。',
        'navigationNote': '章號沿用 Harden 版。第 I–VII 章保留 Bible+ 原有閱讀段號；第 VIII–XLIII 章沿用來源網站的編輯段號，均不是原書經文節號。原稿的校勘標記、拼字及 OCR 疑誤照錄，註釋及可靠讀法請查原版掃描。',
        'importComplete': True, 'reviewPending': True,
        'importedSourceSections': [str(i) for i in range(1, 44)],
        'reviewedChapterIds': [str(i) for i in range(1, 8)],
        'pendingReviewChapterIds': [str(i) for i in range(8, 44)],
        'transcriptionUrl': BASE + 'standard/did/',
        'transcriptionRetrieved': '2026-12-28',
        'snapshotManifest': str((SNAPSHOTS / 'manifest.json').relative_to(ROOT)),
    })
    return data


def main():
    p = argparse.ArgumentParser(description=__doc__); p.add_argument('--check', action='store_true'); args = p.parse_args()
    for data in build():
        target = ROOT / 'static/data' / (data['id'] + '.en.json')
        if args.check: assert json.loads(target.read_text()) == data, data['id']
        else: target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
        print(data['id'], len(data['chapters']), 'reading units;', sum(len(c['verses']) for c in data['chapters']), 'entries; review/Chinese pending')

if __name__ == '__main__': main()
