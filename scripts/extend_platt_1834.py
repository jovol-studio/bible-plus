"""Append Platt IV–XXII from pinned English page regions; body OCR review pending."""
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SNAPSHOT = ROOT / 'sources/pending-english/platt-1834/english-pages-34-131.json'
MANIFEST = ROOT / 'sources/pending-english/platt-1834/manifest.json'
REVIEW = ROOT / 'sources/reviewed-english/platt-1834-short-sections.json'
REVIEW_SHA256 = 'b3dc5fa91be460b31532ab77a3605eafeb52de18a06149ba33031df8e32df5f8'
# Scan-checked titles and first-body anchors; OCR markers kept to locate boundaries.
SECTIONS = [
 (4, 'IV', 34, 'IV.', 'See then, beloved brethren', 'Concerning the duty of Bishops to receive the repentance of those who turn, in love and meekness.'),
 (5, 'V', 47, 'V.', 'For he that casteth out', 'That it is not lawful for us to enforce discipline against any man, unless testimony be established against him, that he hath sinned.'),
 (6, 'VI', 60, 'VI.', 'Hear now also, ye people', 'Concerning the duty of the people to bring offerings to the Church, according to their ability.'),
 (7, 'VII', 66, 'VIL', 'As the Son is the good pleasure', 'That it is not lawful for the Deacon to do any thing but by authority of the Bishop.'),
 (8, 'VIII', 73, 'VIII.', 'Be ye therefore pure', 'That it is the duty of the Bishop to try and inquire into every matter in justice and uprightness.'),
 (9, 'IX', 88, 'IX.', 'If ye vrill be Christians', 'That Christians ought to forgive the trespasses of their neighbours, and not let revenge dwell in their hearts, nor think evil.'),
 (10, 'X', 90, 'X.', 'If the Bishop pray for peace', 'It is the duty of Bishops to be peace-makers, merciful, pardoning him who hath transgressed against them, and that they should receive the repentance of those who return unto the Lord: and if they do not thus, they shall not be called Bishops, but they shall be called evil-doers.'),
 (11, 'XI', 103, 'XI.', 'Take heed therefore', 'That it is not lawful for Christians to enter into the assemblies of the Heathen, nor to see the playing, nor to hear the singing.'),
 (12, 'XII', 105, 'Xn.', 'Let her be appbinted', 'Of Widows.'),
 (13, 'XIII', 114, 'XIII,', 'Behold, we declare unto you', 'That it is not lawful for Women to baptize.'),
 (14, 'XIV', 115, 'XIV.', 'We command then', 'That it is not lawful for the Layman to do any work belonging to the Priesthood.'),
 (15, 'XV', 116, 'XV.', 'For Satan searcheth an opportunity', 'Of Widows.'),
 (16, 'XVI', 118, 'XVL', 'In like manner ye also', 'That it is not lawful that ye should do evil against your Neighbours.'),
 (17, 'XVII', 121, 'XVII.', 'It behoveth Christian people', 'Concerning Orphans.'),
 (18, 'XVIII', 122, 'XVIII.', 'Ye also, O Bishops, provide', 'That it is required of Bishops to provide for Widows and Orphans.'),
 (19, 'XIX', 124, 'XIX.', 'Let us exhort the unmarried', 'That it is required of the Unmarried Women, and Widows, that they receive that which is bestowed upon them thankfully.'),
 (20, 'XX', 125, 'XX.', 'It behoveth the Bishop to make a difference', 'That it is required of Bishops to be discreet in receiving offerings from those only who are worthy.'),
 (21, 'XXI', 129, 'XXL', 'And ye also, O Fathers', 'That it is required of Fathers to keep their Children under discipline.'),
 (22, 'XXII', 130, 'XXn.', 'What then say ye concerning servants', 'That it is required of Servants that they be subject unto their Masters in all purity, whether they be faithful or unbelievers.'),
]


def normalize(raw):
    # Preserve lexical compounds; other line-end hyphens in these regions divide words.
    raw = re.sub(r'(peace|judgment)-\s*\n(makers|seat)', r'\1-\2', raw)
    raw = re.sub(r'([A-Za-z])-\s*\n([a-z])', r'\1\2', raw)
    return ' '.join(raw.split())


def extend(data):
    lock = json.loads(MANIFEST.read_text())
    assert hashlib.sha256(SNAPSHOT.read_bytes()).hexdigest() == lock['englishRegionsSha256']
    pages = json.loads(SNAPSHOT.read_text())['pages']
    assert [p['page'] for p in pages] == list(range(34, 132))
    assert [c['id'] for c in data['chapters']] == ['introduction','1','2','3']
    chapters = []; active = None
    by_page = {s[2]: s for s in SECTIONS}
    for page in pages:
        n = page['page']; text = normalize(page['raw'])
        if n in by_page:
            number, roman, _, marker, anchor, title = by_page[n]
            assert text.count(marker + ' ') == 1, (n, marker)
            before, after = text.split(marker + ' ', 1)
            if active and before.strip():
                active['verses'].append({'number':str(len(active['verses'])+1),'text':before.strip(),'sourcePages':[n]})
            assert anchor in after, (n, anchor)
            body = after[after.index(anchor):]
            active = {'id':str(number),'label':f'Section {roman}','section':title,'sourcePages':[n,n],'verses':[]}
            chapters.append(active)
        else:
            assert active
            body = text
        assert body.strip()
        active['verses'].append({'number':str(len(active['verses'])+1),'text':body.strip(),'sourcePages':[n]})
    for c in chapters:
        c['sourcePages'] = [c['verses'][0]['sourcePages'][0],c['verses'][-1]['sourcePages'][0]]
        for left, right in zip(c['verses'],c['verses'][1:]):
            if left['text'].endswith('-'):
                word, rest = right['text'].split(' ',1)
                assert word in ('tation,','ments'), word
                left['text'] = left['text'][:-1] + word
                left['sourcePages'] += right['sourcePages']
                right['text'] = rest
    assert len(chapters)==19
    last = chapters[-1]['verses'][-1]
    assert last['text'].endswith('Submit yourselves and be obedient unto Rulers, and to')
    # Scan p.131 visibly ends with a row of dots; the OCR omitted them.
    last['text'] += ' …'
    last['sourceIncomplete'] = True
    assert hashlib.sha256(REVIEW.read_bytes()).hexdigest() == REVIEW_SHA256
    review = json.loads(REVIEW.read_text())
    assert review['scanSha256'] == lock['scanSha256']
    reviewed_ids = [c['id'] for c in review['chapters']]
    assert reviewed_ids == ['9', '11', '13', '14', '15', '16', '17', '18', '19', '21', '22']
    for checked in review['chapters']:
        chapter = next(c for c in chapters if c['id'] == checked['id'])
        assert chapter['sourcePages'] == checked['sourcePages']
        assert [v['number'] for v in chapter['verses']] == [v['number'] for v in checked['verses']]
        for verse, correction in zip(chapter['verses'], checked['verses']):
            assert verse['sourcePages'] == correction['sourcePages']
            assert hashlib.sha256(verse['text'].encode()).hexdigest() == correction['beforeSha256']
            text = verse['text']
            for change in correction['corrections']:
                assert text.count(change['from']) == 1
                text = text.replace(change['from'], change['to'])
            assert text == correction['text']
            verse['text'] = text
            if correction.get('sourceIncomplete'):
                verse['sourceIncomplete'] = True
    data['chapters'].extend(chapters)
    data['source'].update({
        'credit':'Thomas Pell Platt, The Ethiopic Didascalia (London: Richard Bentley, 1834), pp. 1–131; English translation of the Ethiopic text.',
        'editionNote':'已匯入本版全部現存英文：正文導言及第 I–XXII 節。導言及 I–III 的 91 段沿用原有校對稿；IV–XXII 為從同一掃描擷取的英文 OCR，已核對節分界及標題、排除 Geʽez OCR 與頁碼，正文仍有 OCR 疑誤待逐頁校對。本版第 XVI 節頁 120 及末尾均有缺文；保留六個星號及最後一句中斷的省略號；全版匯入不等於作品原文完整。英文待審校；第 IV–XXII 節中文後補。',
        'navigationNote':'章欄 1 是正文導言，2–23 對應第 I–XXII 節；URL 的原有 introduction、1、2、3 不變。前 91 段保留原有定位；新增段號依印刷頁及節界分成閱讀片段，不是原書經文節號或原有段落，句子可能跨片段。合併換行、空白與排版斷字；保留 peace-makers、judgment-seat 的連字號。正文不混用 Harden 版或現代聖經措辭。最後掃描的省略點統一為 …，沒有補寫失落文字。',
        'importComplete':True,
        'importedSourceSections':['I','II','III']+[s[1] for s in SECTIONS],
        'sourceIncomplete':True,
        'reviewPending':True,
        'reviewedChapterIds':['introduction','1','2','3'] + reviewed_ids,
        'pendingReviewChapterIds':[str(s[0]) for s in SECTIONS if str(s[0]) not in reviewed_ids],
        'additionalReviewedTranscript':str(REVIEW.relative_to(ROOT)),
        'additionalReviewedTranscriptSha256':REVIEW_SHA256,
        'transcriptionReviewNote':'IX、XI、XIII–XIX、XXI–XXII 共 11 節（27 個閱讀片段）已對照掃描完成 AI 輔助校對，現保留 41 項修正；仍未經獨立學術審校。其餘新增 8 節（IV–VIII、X、XII、XX）待逐頁校對；全部新增節的中文後補。第 XVI 節頁 120 的六個星號是原版缺文標記，已補回，沒有補寫文字。',
        'englishRegionsManifest':str(MANIFEST.relative_to(ROOT)),
        'englishExtended':'2026-12-28',
    })
    data['source']['editionNote'] += ' 本次續校：' + data['source']['transcriptionReviewNote']
    return data
