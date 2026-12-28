"""Import licensed Meqabyan English snapshots; keep gaps and review limitations."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / 'sources/pending-english'
LOCK = SOURCES / 'meqabyan-import-sources.json'


class VerseParser(HTMLParser):
    """Read only numbered verse spans, excluding the displayed verse number."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.verses = []
        self.depth = 0
        self.sup = 0
        self.number = None
        self.text = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'span':
            if self.depth:
                self.depth += 1
            elif 'v' in attrs.get('class', '').split():
                self.depth = 1
                self.number = attrs['data-v']
                self.text = []
        if self.depth and tag == 'sup':
            self.sup += 1

    def handle_endtag(self, tag):
        if self.depth and tag == 'sup':
            self.sup -= 1
        if self.depth and tag == 'span':
            self.depth -= 1
            if not self.depth:
                self.verses.append({'number': self.number, 'text': ' '.join(''.join(self.text).split())})

    def handle_data(self, text):
        if self.depth and not self.sup:
            self.text.append(text)


def build():
    lock = json.loads(LOCK.read_text())
    for item in lock['files']:
        assert hashlib.sha256((SOURCES / item['file']).read_bytes()).hexdigest() == item['sha256'], item['file']
    result = []
    for n, count in [(1, 36), (2, 21), (3, 10)]:
        slug = f'{n}-meqabyan'
        if n == 1:
            chapters = []
            for c in range(1, count + 1):
                raw = (SOURCES / 'meqabyan-biblical-record' / f'{c}.html').read_text()
                assert 'https://creativecommons.org/licenses/by-sa/4.0/' in raw
                assert f'data-book="1-meqabyan"' in raw and f'data-ch="{c}"' in raw
                parser = VerseParser()
                parser.feed(raw)
                assert not parser.depth and not parser.sup
                chapters.append({'id': str(c), 'label': f'Chapter {c}', 'verses': parser.verses})
            source = {
                'url': 'https://www.biblicalrecord.com/bsb/1-meqabyan/',
                'credit': 'The Biblical Record, 1 Meqabyan, AI-assisted English working translation from the Beta maṣāḥǝft Geʽez text; CC BY-SA 4.0.',
                'translationNote': '第三方 AI 輔助英文工作譯稿，未經學者審校；不是 BSB 譯本，網址中的 bsb 僅為來源網站其他書卷的版本選項。來源稱章節沿用阿姆哈拉語 81 卷聖經，並從上下文修復數碼化損壞的數字。Bible+ 未重新翻譯或補寫缺文。',
                'editionNote': '已匯入此工作譯稿全部 36 章；英文待審校，中文後補。數碼 Geʽez 底本有 11 處節末缺文，保留英文缺文提示；全章匯入不代表原文完整或譯文已核定。',
                'sourceMissingTextReferences': ['2:2', '2:27', '3:28', '3:31', '4:5', '4:8', '4:26', '8:24', '25:18', '28:34', '30:11'],
                'sourceIncomplete': True,
            }
        else:
            revision = {2: '16044810', 3: '16044811'}[n]
            raw = (SOURCES / f'{slug}-wikisource-{revision}.txt').read_text()
            sections = re.split(r'(?m)^Chapter (\d+)\s*$', raw)[1:]
            chapters = []
            for number, body in zip(sections[::2], sections[1::2]):
                parts = re.split(r'(?m)^\[(\d+)\]\s*', body)
                assert not parts[0].strip(), (slug, number, 'Unnumbered text before first verse')
                verses = [{'number': v, 'text': ' '.join(t.split())} for v, t in zip(parts[1::2], parts[2::2])]
                assert all(not re.search(r'\{\{|\}\}|\[\[|\]\]', v['text']) for v in verses)
                chapters.append({'id': number, 'label': f'Chapter {number}', 'verses': verses})
            source = {
                'url': f'https://en.wikisource.org/w/index.php?title=Translation:{n}_Meqabyan&oldid={revision}',
                'credit': f'Wikisource contributors, Translation:{n} Meqabyan, revision {revision}; CC BY-SA 4.0. Contributor history: https://en.wikisource.org/w/index.php?title=Translation:{n}_Meqabyan&action=history',
                'contributorsUrl': f'https://en.wikisource.org/w/index.php?title=Translation:{n}_Meqabyan&action=history',
                'revisionId': revision,
                'editionCheckUrl': 'https://en.wikisource.org/wiki/Wikisource:Proposed_deletions#Post-2013_Bible_translations_with_no_scan_on_the_appropriate_language_Wikisource',
                'editionNote': f'已匯入此 Wikisource 社群譯本全部 {count} 章；英文待審校，中文後補。2026-12-28 核查：刪除提議指出未附適當語言 Wikisource 的原文掃描；不能據此聲稱譯文已核定。尚未逐節對照 Geʽez 底本；保留來源省略及編號，不用其他譯本補寫。',
            }
            if n == 2:
                source['omittedVerses'] = ['16:9', '21:9']
                source['editionNote'] += ' 來源跳過 16:9、21:9；保留跳號，尚不能確定是缺文還是編號問題。'
        assert [c['id'] for c in chapters] == list(map(str, range(1, count + 1)))
        for c in chapters:
            nums = [v['number'] for v in c['verses']]
            assert nums and len(nums) == len(set(nums))
            assert all(v['text'].strip() for v in c['verses'])
            gaps = [f"{c['id']}:{i}" for i in range(1, int(nums[-1]) + 1) if str(i) not in nums]
            assert gaps == [r for r in source.get('omittedVerses', []) if r.split(':')[0] == c['id']]
        if n == 1:
            missing = [f"{c['id']}:{v['number']}" for c in chapters for v in c['verses'] if '[The rest of this verse is missing' in v['text']]
            assert missing == source['sourceMissingTextReferences'], 'Source gap markers changed'
        assert sum(len(c['verses']) for c in chapters) == {1: 756, 2: 421, 3: 208}[n]
        source.update({
            'retrieved': '2026-12-28',
            'rightsUrl': 'https://creativecommons.org/licenses/by-sa/4.0/',
            'rightsNotice': '英文文本依 Creative Commons Attribution-ShareAlike 4.0 International（CC BY-SA 4.0）使用；須保留來源署名及授權，改作依同一授權分享。非公版，亦不適用專案程式碼的 AGPL 授權。Bible+ 的改動僅為擷取正文、移除 HTML／Wiki 標記、合併空白及轉為章節 JSON。',
            'navigationNote': '章節號沿用所選來源版本，不宣稱所有埃塞俄比亞版本編號相同。保留缺文標記及跳號。',
            'importComplete': True,
            'reviewPending': True,
            'snapshotManifest': str(LOCK.relative_to(ROOT)),
        })
        result.append({'id': slug, 'title': {'en': f'{n} Meqabyan', 'zh-Hant': f'埃塞俄比亞馬加比{["一", "二", "三"][n-1]}書'}, 'language': 'en', 'source': source, 'chapters': chapters})
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    for data in build():
        target = ROOT / 'static/data' / f"{data['id']}.en.json"
        if args.check:
            assert json.loads(target.read_text()) == data, data['id']
        else:
            target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
        print(data['id'], len(data['chapters']), 'chapters,', sum(len(c['verses']) for c in data['chapters']), 'entries; English review and Chinese pending.')


if __name__ == '__main__':
    main()
