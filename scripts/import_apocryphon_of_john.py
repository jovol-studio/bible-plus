"""Import the pinned Other Gospels Zinner Codex II column; Chinese is deferred."""
import argparse
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'sources/pending-english/apocryphon-of-john-zinner.json'
TARGET = ROOT / 'static/data/apocryphon-of-john.en.json'
SHA256 = '792cedacf98abff3a3c5c07a895554766139111aca8447db6fc3ae22b800bed0'


def build(raw):
    if hashlib.sha256(raw).hexdigest() != SHA256:
        raise ValueError('Source changed; review manuscript columns before importing.')
    source = json.loads(raw)
    assert len(source['chapters']) == 21
    chapters = []
    for n, chapter in enumerate(source['chapters'], 1):
        # In this pinned snapshot the first column is II or the shared II & IV.
        # Chapter 10's third column is ALSO labelled codex-ii: never combine it.
        column = chapter['bodies'][0]
        assert column['classes'] in ('codex-ii', ['codex-ii', 'codex-iv'])
        verses, omitted = [], []
        for position, entry in enumerate(column['body'], 1):
            if not entry:
                omitted.append(str(position))
                continue
            match = re.fullmatch(r'\*\*(\d+)\.\*\* (.+)', entry, re.S)
            assert match and int(match[1]) == position, (n, position)
            text = match[2]
            # Footnote anchors are not scripture. Keep the anchored word exactly.
            for ref in re.finditer(r'\{([^{}]+):(\d+)\}', text):
                assert 1 <= int(ref[2]) <= len(chapter.get('footers', []))
            text = re.sub(r'\{([^{}]+):\d+\}', r'\1', text)
            text = text.replace('<center>', '').replace('</center>', '')
            assert not re.search(r'[{}<>]|\*\*', text), (n, position, 'unhandled markup')
            text = ' '.join(text.split())
            verses.append({'number': match[1], 'text': text})
        chapters.append({
            'id': str(n), 'label': f'Chapter {n}', 'section': chapter['title'],
            'sourceColumn': column['classes'], 'sourceOmittedNumbers': omitted,
            'verses': verses,
        })
    return {
        'id': 'apocryphon-of-john',
        'title': {'en': 'Apocryphon of John / Secret Book of John', 'zh-Hant': '約翰密傳'},
        'language': 'en',
        'source': {
            'url': 'https://othergospels.com/john/',
            'downloadUrl': 'https://othergospels.com/john/zinner.json',
            'credit': 'Samuel Zinner, translated from Coptic; edited by Mark M. Mattison; technical editing by Rachel Bousfield. Other Gospels, The Secret Book of John, Codex II column (including shared II & IV passages).',
            'retrieved': '2026-12-25', 'sha256': SHA256,
            'rightsUrl': 'https://othergospels.com/about/#mission',
            'rightsNotice': 'Zinner／Mattison 的 Other Gospels 公版翻譯計畫文本；網站亦將其分節與修改釋出至公版。未採用另列且保留權利的 Stevan Davies 譯本，未收錄網站介紹或評論。來源及授權頁快照保存於 sources/pending-english。',
            'editionNote': '英文已收錄；中文後補。採下載快照的第一欄：Codex II，部分段落由來源合列為 Codex II & IV；並非四份抄本合成的新文本。保留方括號、圓括號、缺文及 «頁碼»。第 10 單元第 2、3、16–20 號在此欄留空，故略過並保留原跳號；不以其他抄本補寫。第 10 單元第三欄亦被來源標為 codex-ii，視為來源標籤疑點，不併入所選第一欄。來源稱分節仍在修訂；本次鎖定下載雜湊。',
            'navigationNote': '21 個單元及段號沿用來源網站的編輯編排，不是通行的古抄本章節。移除段號粗體、置中標籤及註腳連結標記，保留其所標示的正文詞語，合併空白；註腳留於原始來源，閱讀檔不收錄。',
            'importComplete': True,
        },
        'chapters': chapters,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, default=SOURCE)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    data = build(args.source.read_bytes())
    if args.check:
        assert json.loads(TARGET.read_text()) == data, 'Reading data differs from source import'
    else:
        TARGET.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print(f'Apocryphon of John: {len(data["chapters"])} units, '
          f'{sum(len(c["verses"]) for c in data["chapters"])} English passages; Chinese deferred.')


if __name__ == '__main__':
    main()
