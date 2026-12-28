"""Import four Aingel Chronicles Standard text snapshots, preserving source caveats."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SNAPSHOTS = ROOT / 'sources/pending-english/aingel-ethiopic'
BASE = 'https://ucbf-aether.github.io/aingel-chronicles-/'
SPECS = [
    ('4bar', '4-baruch', '巴錄四書（埃塞俄比亞傳統）', '4 Baruch — Ethiopic working translation', 9, 142),
    ('josip', 'josippon', '約瑟本古利安書', 'Josippon — Ethiopic working translation', 75, 637),
    ('cov1', 'ethiopic-covenant-1', '盟約書上卷（埃塞俄比亞傳統）', 'First Book of the Covenant — Ethiopic working translation', 60, 534),
    ('cov2', 'ethiopic-covenant-2', '盟約書下卷（埃塞俄比亞傳統）', 'Second Book of the Covenant — Aingel source edition', 62, 212),
]
NOTES = {
 '4bar': '來源自述由 IAM Divine Word Restoration Project 的 Geʽez 數碼文本新譯；9 章、142 個來源編輯段號，並非通行節號。未經本專案逐段核對 Geʽez 或獨立學術審校；不可當作已核定的教會英譯本。與既有亞美尼亞 1901 年版分開，不混合正文。',
 'josip': '採來源於 2026-12-15 更正後的 75 個編輯章、637 個編輯段，原抄本為八部分、沒有這些章段號。來源自述底本為 British Library Or. 824 ff. 3r–135r，參照 Strasbourg Éthiop. 5 及 Or. 822；舊版誤收的 104 章 Sawiros 神學文集未匯入。來源承認第 60–65 章曾替換首輪填充文字，Or. 824 的 f. 67v 附近可能有抄寫跳頁，全文逐句校勘仍待完成；保留目前譯文的疑讀及未讀提示。底本辨識與翻譯準確度尚待本專案獨立核查。',
 'cov1': '採來源所稱由 BnF Éthiopien d’Abbadie 51 ff. 78ra–113va 新譯，並參照 d’Abbadie 90、199 的 Geʽez 形式；不是 Cooper／Maclean 1902 年敘利亞文版。保留來源 60 章編排及 [?] 疑讀；來源稱有 237 處疑讀。第 32 章只有來源編輯註，稱相關內容在第 31 章，沒有獨立正文；該註清楚標示為註，不作經文節數。共 534 個正文段及 1 項編輯註。抄本對應與英譯仍待獨立審校。',
 'cov2': '按來源的 62 章編排收錄：第 1–11 章是從 Guerrier／Grébaut 1913 年法文《加利利遺訓》新譯；第 12–62 章採 M. R. James 1924 年《使徒書信》英譯。後者涉及科普特及埃塞俄比亞傳本，不能說成全書直接由 Geʽez 翻譯。此來源編排與埃塞俄比亞《盟約書》下卷的完整對應尚待獨立核對。共 212 個來源段號，保留括注及版本差異。',
}


class Paragraphs(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.main = False
        self.active = False
        self.sup = False
        self.text = []
        self.number = []
        self.rows = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'main': self.main = attrs.get('class') == 'reading'
        if self.main and tag == 'p' and attrs.get('class') in ('v', 'unnumbered'):
            assert not self.active
            self.active = True; self.text = []; self.number = []
        if self.active and tag == 'sup': self.sup = True
        if self.active and tag == 'br': self.text.append(' ')
    def handle_endtag(self, tag):
        if tag == 'sup': self.sup = False
        if self.active and tag == 'p':
            self.rows.append((''.join(self.number).strip(), ' '.join(''.join(self.text).split())))
            self.active = False
        if tag == 'main': self.main = False
    def handle_data(self, data):
        if self.active: (self.number if self.sup else self.text).append(data)


def build():
    lock = json.loads((SNAPSHOTS / 'manifest.json').read_text())
    for f in lock['files']:
        assert hashlib.sha256((SNAPSHOTS / f['file']).read_bytes()).hexdigest() == f['sha256'], f['file']
    permission = (SNAPSHOTS / 'permission.html').read_text()
    assert 'you may freely distribute it' in permission
    assert 'Or. 824' in (SNAPSHOTS / 'josip/index.html').read_text()
    output = []
    for code, slug, zh, title, count, total in SPECS:
        chapters = []
        for number in range(1, count + 1):
            raw = (SNAPSHOTS / code / f'{number}.html').read_text()
            assert f'<h1>Chapter {number}</h1>' in raw
            parser = Paragraphs(); parser.feed(raw)
            assert not parser.active and parser.rows
            headings = []; verses = []
            for num, text in parser.rows:
                assert text
                if num:
                    assert num.isdigit()
                    verses.append({'number': num, 'text': text})
                elif code == 'cov1' and number == 32 and text.startswith('No separate rubric'):
                    verses.append({'number': 'paragraph', 'text': text, 'editorial': True})
                else:
                    assert code in ('cov1', 'cov2'), (code, number, text)
                    headings.append(text)
            assert verses
            numbers = [v['number'] for v in verses]
            if not (code == 'cov1' and number == 32):
                assert numbers == list(map(str, range(1, len(verses) + 1))), (code, number, numbers)
            chapters.append({'id': str(number), 'label': f'Chapter {number}', 'section': '\n'.join(headings), 'verses': verses})
        assert sum(not v.get('editorial') for c in chapters for v in c['verses']) == total
        rights = '© Cory Brent / Aingel Chronicles。來源首頁明示取得副本後可自由散布；此處只擷取 Standard 版正文、保留措辭與疑讀標記，移除網頁標記並合併空白。這不是公版或 AGPL 授權聲明，亦未取得對新譯稿另作中文翻譯的明示授權。'
        if code == '4bar':
            rights += ' 來源另列 IAM Geʽez 數碼底本為 CC BY-NC-SA 4.0；本項須保留該署名及非商業、相同方式分享限制，不視為可商用素材。'
        source = {
            'url': BASE + 'standard/' + code + '/',
            'credit': 'Cory Brent, Aingel Chronicles, Standard Edition; English working/source edition, snapshot 2026-12-28.',
            'retrieved': '2026-12-28',
            'editionCheckUrl': BASE + 'sources/',
            'rightsUrl': BASE,
            'rightsNotice': rights,
            'editionNote': NOTES[code] + ' 英文待審校；中文後補。',
            'translationNote': '來源網站稱使用 Muse AI 建立本項目。此處收錄其英文工作／來源版本，來源所述抄本校勘不等於本專案已獨立驗證。',
            'navigationNote': '章段號沿用此來源的編輯編排。匯入完成只指已保存選定來源的全部閱讀頁，並非判定原文完整、正典範圍或譯文可靠。',
            'importComplete': True,
            'reviewPending': True,
            'snapshotManifest': str((SNAPSHOTS / 'manifest.json').relative_to(ROOT)),
        }
        if code == 'cov1':
            source['editorialOnlyChapters'] = ['32']
            source['navigationNote'] += ' 第 32 章只有來源編輯註，閱讀器以「註」標示，未創造經文。'
        if code == '4bar':
            source['underlyingTextCredit'] = 'IAM — Divine Word Restoration Project Geʽez corpus; credits Beta maṣāḥəft TEI XML (Universität Hamburg).'
            source['underlyingTextRightsUrl'] = 'https://creativecommons.org/licenses/by-nc-sa/4.0/'
            source['rightsNotice'] += ' 底本署名：IAM — Divine Word Restoration Project，所列來源 Beta maṣāḥəft TEI XML（Universität Hamburg）；授權 https://creativecommons.org/licenses/by-nc-sa/4.0/ 。'
        output.append({'id': slug, 'title': {'en': title, 'zh-Hant': zh}, 'language': 'en', 'source': source, 'chapters': chapters})
    return output


def main():
    p = argparse.ArgumentParser(description=__doc__); p.add_argument('--check', action='store_true'); args = p.parse_args()
    for data in build():
        target = ROOT / 'static/data' / (data['id'] + '.en.json')
        if args.check: assert json.loads(target.read_text()) == data, data['id']
        else: target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
        print(data['id'], len(data['chapters']), 'reading chapters;', sum(not v.get('editorial') for c in data['chapters'] for v in c['verses']), 'text entries; English review and Chinese pending.')

if __name__ == '__main__': main()
