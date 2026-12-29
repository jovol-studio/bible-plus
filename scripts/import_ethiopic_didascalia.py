"""Import all extant Platt (1834), pp. 1–131, preserving reviewed I–III.

Pinned IA OCR reconstructs the original 91 bilingual paragraphs. The extension
adds IV–XXII from scan-reviewed English page regions; independent review and Chinese are pending.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = 'ethiopic-didascalia'
BASE = 'https://archive.org/download/ethiopicdidascal00platrich/'
OCR_SHA256 = '8a03aefd556e34108aed2dadc676a30252bba0880b921d23df0f4fa59a6aaf13'
# Inclusive line ranges in the pinned OCR; English only, excluding page furniture.
RANGES = [
    [(1016,1026),(1051,1068),(1094,1112),(1135,1153),(1177,1195),(1218,1235),(1254,1268)],
    [(1295,1309),(1333,1351),(1374,1394),(1414,1433),(1456,1463)],
    [(1469,1476),(1498,1515),(1538,1555),(1580,1597)],
    [(1622, 1638), (1659, 1678), (1700, 1718), (1742, 1763), (1789, 1807), (1828, 1846), (1869, 1888), (1910, 1927), (1951, 1969), (1993, 2011), (2035, 2053), (2077, 2096), (2118, 2136), (2158, 2175), (2200, 2216), (2239, 2258), (2280, 2299), (2319, 2339), (2365, 2374)],
]
# Shared OCR corrections checked against the original IA PDF.
# Printed 'hair o thy head' on p. 6 is retained, rather than silently emended.
CORRECTIONS = {
    'eveiy': 'every', 'hkeness': 'likeness', 'vpritten': 'written', 'I^ord': 'Lord',
    'vmderstand': 'understand', 'accomphsh': 'accomplish', 'hfe': 'life',
    'fiom': 'from', 'likevdse': 'likewise', 'hve': 'live', 'l-he': 'the',
    'peace-ofFering': 'peace-offering', 'hnen': 'linen', 'foUoweth': 'followeth',
    'vn-itten': 'written', 'finiit': 'fruit', 'Hnens': 'linens', 'vnse': 'wise',
    'vdcked': 'wicked', 'vdth': 'with', 'coUyrium': 'collyrium',
}
# Editorial paragraph boundaries, not traditional verse numbers.
BREAKS = [
    ['The Bishop is', 'For thus have we', 'And those who keep', 'And those who obey',
     'Hear this sacred', 'And now I say unto', 'For He teaches', 'And, behold,',
     'And in the Law He', 'But they who hear', 'And if any man have',
     'O beloved !', 'And let a man, too,', 'Moreover, if thou thinkest',
     'But thou oughtest', 'Thou then, O man', 'But, if thou desirest'],
    ['What then is there', 'And if thou desirest a song', 'Keep far, then,',
     'And thou, when thou hast', 'Thou moreover,', 'My children,',
     "* I have a peace-offering", 'And again he saith,', 'And now I say to you,'],
    ['For thus saith the wisdom', 'Spinning wool', 'Strongly girding',
     'Her husband is not troubled', 'She openeth her mouth according',
     'Many women have done', 'Take heed and understand,', 'And now I say to you too,',
     'And you also,'],
    ['And if the city be small', 'For the Lord God spake', 'Let him be a spiritual man', 'Let such a man then', 'Let him be, therefore', 'But if there be a slothful man', 'It is not good for a Bishop', 'Let the food of the Bishop', 'Thus then it behoveth', 'And let him not neglect', 'It becomes the Bishop, therefore, to command', 'It is your office', 'And if the righteous man hath turned', 'In like manner as when', 'The Bishop must feed', 'And Moses moreover', 'And now know ye', 'If there be any one against', 'The Bishop ought to seek', 'And Solomon also saith, Go not', 'And if the Bishop teach not', 'But if any man offend', 'Behold then, the shepherd', 'It becomes the Bishop, therefore, that', 'It becomes the Bishop to turn', 'Thou, son of man', 'And if I say unto the sinner', 'And therefore is there hope', 'Know and understand, O man', 'It is right therefore, brethren', 'It behoveth the Bishop, therefore, to understand', 'For thus hath the Lord said', 'Receive them that repent', 'For He saith by the Prophet Ezekiel, If a land', 'As it is written, if there be', 'And if ye will know', 'And, therefore, he hath taught', 'We must not, therefore', 'O Brethren !', 'The Bishop ought not', 'Ezekiel the Prophet saith', 'But the man that doeth', 'But if he beget a son who', 'But if he beget a son, who', 'Yet ye say, How is it', 'And if the sinner turn from all', 'But if the righteous man turn', 'Yet ye say, It is not just', 'Yet the House of Israel say', 'Cast away from off you'],
]


def build(raw):
    if hashlib.sha256(raw).hexdigest() != OCR_SHA256:
        raise ValueError('Source hash differs; recheck page ranges against the scan before importing.')
    lines = raw.decode('utf-8').splitlines()
    chapters = []
    for idx, ranges in enumerate(RANGES):
        text = '\n'.join('\n'.join(lines[a-1:b]) for a,b in ranges)
        # Join typographic line-end hyphens; preserve the lexical two-edged compound.
        text = re.sub(r'two-\s*\nedged', 'two-edged', text)
        text = re.sub(r'([A-Za-z])-\s*\n([a-z])', r'\1\2', text)
        text = ' '.join(text.split())
        for old,new in CORRECTIONS.items():
            text = text.replace(old,new)
        # Additional OCR corrections checked on printed pp. 16–34.
        if idx == 3:
            for old, new in {
                'httle': 'little', 'hke': 'like', 'Hke': 'like', 'aiad': 'and',
                "yom'selves": 'yourselves', 'I-ord': 'Lord', 'humiUty': 'humility',
                'Ufe': 'life', 'hving': 'living', 'vidth': 'with', 'sinueth': 'sinneth',
                'sm"ely': 'surely', 'firom': 'from', 'fljdng': 'flying',
                'with his sons. Ham': 'with his sons, Ham',
            }.items():
                text = text.replace(old, new)
        # OCR mistook commas after introductory verbs for periods.
        text = re.sub(r'\b(saith|saying|say|said|written)\. ', r'\1, ', text)
        text = text.replace('as it is written, But', 'as it is written. But')
        for boundary in BREAKS[idx]:
            if boundary not in text:
                raise ValueError(f'Missing paragraph boundary: {boundary}')
            text = text.replace(boundary, '\n'+boundary)
        text = text.replace('* I have a peace-offering', "'I have a peace-offering")
        paragraphs = [p.strip() for p in text.splitlines() if p.strip()]
        if idx == 0:
            paragraphs.insert(0, 'THE HOLY APOSTLES IN THE NAME OF GOD THE FATHER ALMIGHTY, AND HIS ONLY-BEGOTTEN SON JESUS CHRIST, AND THE PARACLETE THE HOLY GHOST.')
        chapters.append({
            'id': ['introduction','1','2','3'][idx],
            'label': ['Introduction','Section I','Section II','Section III'][idx],
            'section': [
                'The doctrine of the Didascalia of the Fathers.',
                'That it is the duty of the Rich to search into the profit of the Scriptures at all times, (in the strength of) the Holy Spirit.',
                'That it is the duty of Women to obey their Husbands, and to walk in wisdom and virtue.',
                'Concerning the Bishop, the Priest, and the Deacon.',
            ][idx],
            'sourcePages': [[1,7],[8,12],[12,15],[16,34]][idx],
            'verses': [{'number':str(n),'text':p} for n,p in enumerate(paragraphs,1)],
        })
    data = {
        'id': SLUG,
        'title': {'en':'Ethiopic Didascalia','zh-Hant':'教誨書（埃塞俄比亞傳統）'},
        'language': 'en',
        'source': {
            'url': 'https://archive.org/details/ethiopicdidascal00platrich',
            'credit': 'Thomas Pell Platt, The Ethiopic Didascalia (London: Richard Bentley, 1834), pp. 1–34; English translation of the Ethiopic text.',
            'retrieved': '2026-12-25',
            'ocrUrl': BASE+'ethiopicdidascal00platrich_djvu.txt',
            'sha256': OCR_SHA256,
            'scanUrl': BASE+'ethiopicdidascal00platrich.pdf',
            'scanSha256': '8d7577a564a8ca96095f7cc3c6d6a085a64874e52615a50e0bddf8c0c1b72dbf',
            'rightsUrl': 'https://commons.wikimedia.org/wiki/File:The_Ethiopic_Didascalia;_or,_the_Ethiopic_version_of_the_Apostolical_constitutions,_received_in_the_church_of_Abyssinia_(IA_ethiopicdidascal00platrich).pdf',
            'rightsNotice': '1834 年 Thomas Pell Platt 歷史英譯；譯者於 1852 年逝世。Wikimedia Commons 將此掃描標示為公版。僅收錄歷史英譯正文，不含網站現代編輯內容。',
            'rightsReviewed': '2026-12-25',
            'editionNote': '部分收錄：已收錄 1834 年版正文導言及第 I–III 節（印刷頁 1–34），第 IV–XXII 節尚未匯入。本版原抄本末尾缺損，不能代表完整埃塞俄比亞《教誨書》。依 Internet Archive 同一掃描逐頁核對英文 OCR；不混用其他網站措辭不同的轉錄或掃描。原書引經與現代聖經譯文有差異，照底本保留。第 6 頁原印「hair o thy head」照錄，不默補字母。',
            'navigationNote': '章欄 1–4 依次為正文導言、第 I 節、第 II 節、第 III 節；各段數字是 Bible+ 編輯閱讀編號，不是原書節號。英文保留底本措辭，合併跨頁句與斷行，正規化空白及引號，修正經掃描核對的 OCR 誤字；不含出版者序言、目錄及校勘附註。',
            'importComplete': False,
            'expectedSourceSections': 22,
            'importedSourceSections': ['I','II','III'],
            'includesIntroduction': True,
        },
        'chapters': chapters,
    }
    from extend_platt_1834 import extend
    return extend(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, default=ROOT/'sources/pending-english/ethiopic-didascalia-platt-1834.txt')
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    data = build(args.source.read_bytes())
    translations = json.loads((ROOT/'scripts'/f'{SLUG}.zh-Hant.json').read_text())
    assert set(translations) == {'introduction','1','2','3'}
    chinese = json.loads(json.dumps(data))
    chinese['language'] = 'zh-Hant'
    chinese['chapters'] = [c for c in chinese['chapters'] if c['id'] in translations]
    chinese['source'].update({
        'credit': 'Bible+ 正體中文 AI 翻譯初稿，依 Thomas Pell Platt 1834 年埃塞俄比亞文本英譯製作。',
        'translationNote': '逐段依所收錄英文翻譯，尚未經獨立學術審校；不是已出版中文譯本，也不是吉茲文直譯。原書引經措辭照底本譯出，不以現代聖經譯文替換。導言第 17 段英文原印「hair o thy head」缺字，中文按上下文譯為「頭髮」。第 II 節原有「知識會欺人」「她嘴唇所結的果子」「她的丈夫……受稱讚」等不同於常見箴言譯文的措辭，均保留。第 III 節的 Ozias 名稱、七歲與第八年的記載，以及「以色列家所想像之物」（imagination）均依底本保留，不按常見聖經譯文改寫。',
        'rightsNotice': '中文為 Bible+ 根據 1834 年公版英譯製作的 AI 翻譯初稿；不是現代出版中文譯本。本專案未為此譯稿另訂內容授權，程式碼 AGPL 授權不自動適用於經文。',
        'translationUpdated': '2026-12-25',
        'editionNote': '中文仍僅有正文導言及 I–III 節，共 91 段待審校 AI 初稿，文字與定位未改動。英文現已匯入本版全部現存 I–XXII 節；IV–XXII 中文後補。原抄本末尾缺損，不補寫缺文。',
        'translatedChapterIds': ['introduction','1','2','3'],
    })
    for idx,c in enumerate(chinese['chapters']):
        c['label'] = ['正文導言','第 I 節','第 II 節','第 III 節'][idx]
        c['section'] = ['教父《教誨書》的教導。','富足的人當時常（靠聖靈的力量）查考聖經的益處。','婦人當順服丈夫，以智慧和德行生活。','論主教、司祭與執事。'][idx]
        c['shortSection'] = ['正文導言','查考經書與生活規範','婚姻與婦人的生活規範','教會職責與接納悔改者'][idx]
        assert len(translations[c['id']]) == len(c['verses']), (c['id'],'translation alignment')
        for verse,text in zip(c['verses'],translations[c['id']]):
            assert text.strip()
            verse['text'] = text
    for item in (data,chinese):
        target = ROOT/'static/data'/f'{SLUG}.{item["language"]}.json'
        if args.check:
            assert json.loads(target.read_text()) == item, f'{target.name} differs from the verified import'
        else:
            target.write_text(json.dumps(item,ensure_ascii=False,indent=2)+'\n')
    print(f'{SLUG}: introduction and Sections I–XXII; {sum(len(c["verses"]) for c in data["chapters"])} reading entries; IV–XXII scan review complete; independent review and Chinese pending.')


if __name__ == '__main__':
    main()
