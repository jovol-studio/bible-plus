"""Build the reviewed opening, Statutes 1–72 (including both occurrences of Statute 40), and closing prayers of Horner's Ethiopic translation."""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = 'sinodos-tizaz'
TRANSCRIPT = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-1-13.txt'
TRANSCRIPT_SHA256 = '1c19a20a507868da79b85d769db69a66674a638ec98a56e3af14bbd1cc6cfeba'
CONTINUATION = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-14-20.txt'
CONTINUATION_SHA256 = '324be27ae262d3ef34a3a01f97a0fc6af49508b61b65aaadb11a4b16a97adfbc'
NEXT_BATCH = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-21-24.txt'
NEXT_BATCH_SHA256 = 'ff61cce02f25f49a62c15c522f3dceae91f8f37eb720167d199e7b7bb2b0adab'
BATCH_25_32 = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-25-32.txt'
BATCH_25_32_SHA256 = '030f3a897b8074b40c863caca82b05b16bba745569be11ce92855c011030c4d5'
BATCH_33_36 = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-33-36.txt'
BATCH_33_36_SHA256 = '132412e429a7da15210bb7e550421cc6ce58542e5dc06b43ef28dd2c9b4c7f09'
BATCH_37_39 = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-37-39.txt'
BATCH_37_39_SHA256 = '0f95d3789df6ce89ae0543e76fc828316cb25243d3539672e46c7c5b09dd63bc'
BATCH_40A = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-40a.txt'
BATCH_40A_SHA256 = '4ccaff9b3d791d26722fcad5c06ed2661a7d946179c047e811aade5dadee9e70'
BATCH_40B_47 = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-40b-47.txt'
BATCH_40B_47_SHA256 = '16367febad3d179685c10aa1cb1ef73434fb0a40dc58f993a92a8bc4242e8c69'
BATCH_48_50 = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-48-50.txt'
BATCH_48_50_SHA256 = '2ba2e9508da68405d1effd5c66f44365330a176975c51a667eaf673fd14219a4'
BATCH_51_52 = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-51-52.txt'
BATCH_51_52_SHA256 = '4de6ba9dc44fccb41c2d752d32cf6b079dbff05392dc965f5a822812207b7e6e'
BATCH_53_64 = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-53-64.txt'
BATCH_53_64_SHA256 = 'aa7daa105b936a3cd1944da0695565f3971c198a2d78804a162e7bea3d6bc78e'
BATCH_65_72 = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-65-72.txt'
BATCH_65_72_SHA256 = '15c4b39840c8435f65c43209e2f54bcebe1e2107800210e53be132a1367dec62'
CLOSING_PRAYERS = ROOT / 'sources/reviewed-english/sinodos-tizaz-horner-1904-closing-prayers.txt'
CLOSING_PRAYERS_SHA256 = '4803cbefa38fc28a852efa27d68d82c46388f16da67f7a98936fab4a5d0d3f6f'
OCR = ROOT / 'sources/pending-english/sinodos-horner-1904.txt'
OCR_SHA256 = '5aa74b2247483b7b0c380cd60486c81d32eea26d6a59a82be6bd215025ff7f62'
SCAN_SHA256 = 'c3595b5e90426eb8e71e1b2faaf99751cb1a34c9c5f2f20f940d686703dbf6a0'
# The printed edition labels BOTH pp. 162 and 178 as Statute 40.
EXPECTED_IDS = ['introduction'] + [str(n) for n in range(1, 40)] + ['40a', '40b'] + [str(n) for n in range(41, 73)] + ['closing-prayers']
PAGES = [[127,127],[127,128],[128,128],[128,129],[129,129],[129,129],
         [130,130],[130,130],[130,130],[131,131],[131,131],[131,132],[132,132],[132,133],
         [133,134],[134,135],[135,135],[136,136],[136,136],[136,137],[137,137],[137,138],[138,143],[143,144],[144,145],
         [145,146],[146,147],[147,147],[147,149],[149,149],[149,150],[150,150],[150,150],[150,151],[151,152],[152,157],[157,157],[157,161],[161,161],[161,161],[162,178],[178,179],[179,179],[179,180],[180,180],[180,180],[180,181],[181,181],[181,181],[182,186],[186,190],[190,191],[191,191],[191,197],
         [197,201],[201,201],[202,202],[202,203],[203,203],[203,204],
         [204,205],[205,205],[205,205],[205,206],[206,209],[209,210],[210,210],[210,213],[213,214],[214,215],[215,215],[215,217],[217,220],[220,222],[222,232]]


def build(raw, continuation=None, next_batch=None, batch_25_32=None, batch_33_36=None, batch_37_39=None, batch_40a=None, batch_40b_47=None, batch_48_50=None, batch_51_52=None, batch_53_64=None, batch_65_72=None, closing_prayers=None):
    if hashlib.sha256(raw).hexdigest() != TRANSCRIPT_SHA256:
        raise ValueError('Reviewed transcript changed; recheck against the scan.')
    continuation = CONTINUATION.read_bytes() if continuation is None else continuation
    if hashlib.sha256(continuation).hexdigest() != CONTINUATION_SHA256:
        raise ValueError('Continuation transcript changed; recheck against the scan.')
    sections = raw.decode('utf-8').strip().split('# ')[1:]
    sections += continuation.decode('utf-8').strip().split('# ')[1:]
    next_batch = NEXT_BATCH.read_bytes() if next_batch is None else next_batch
    if hashlib.sha256(next_batch).hexdigest() != NEXT_BATCH_SHA256:
        raise ValueError('Next batch transcript changed; recheck against the scan.')
    sections += next_batch.decode('utf-8').strip().split('# ')[1:]
    batch_25_32 = BATCH_25_32.read_bytes() if batch_25_32 is None else batch_25_32
    if hashlib.sha256(batch_25_32).hexdigest() != BATCH_25_32_SHA256:
        raise ValueError('Statutes 25–32 transcript changed; recheck against the scan.')
    sections += batch_25_32.decode('utf-8').strip().split('# ')[1:]
    batch_33_36 = BATCH_33_36.read_bytes() if batch_33_36 is None else batch_33_36
    if hashlib.sha256(batch_33_36).hexdigest() != BATCH_33_36_SHA256:
        raise ValueError('Statutes 33–36 transcript changed; recheck against the scan.')
    sections += batch_33_36.decode('utf-8').strip().split('# ')[1:]
    batch_37_39 = BATCH_37_39.read_bytes() if batch_37_39 is None else batch_37_39
    if hashlib.sha256(batch_37_39).hexdigest() != BATCH_37_39_SHA256:
        raise ValueError('Statutes 37–39 transcript changed; recheck against the scan.')
    sections += batch_37_39.decode('utf-8').strip().split('# ')[1:]
    batch_40a = BATCH_40A.read_bytes() if batch_40a is None else batch_40a
    if hashlib.sha256(batch_40a).hexdigest() != BATCH_40A_SHA256:
        raise ValueError('Statute 40a transcript changed; recheck against the scan.')
    sections += batch_40a.decode('utf-8').strip().split('# ')[1:]
    batch_40b_47 = BATCH_40B_47.read_bytes() if batch_40b_47 is None else batch_40b_47
    if hashlib.sha256(batch_40b_47).hexdigest() != BATCH_40B_47_SHA256:
        raise ValueError('Statutes 40b–47 transcript changed; recheck against the scan.')
    sections += batch_40b_47.decode('utf-8').strip().split('# ')[1:]
    batch_48_50 = BATCH_48_50.read_bytes() if batch_48_50 is None else batch_48_50
    if hashlib.sha256(batch_48_50).hexdigest() != BATCH_48_50_SHA256:
        raise ValueError('Statutes 48–50 transcript changed; recheck against the scan.')
    sections += batch_48_50.decode('utf-8').strip().split('# ')[1:]
    batch_51_52 = BATCH_51_52.read_bytes() if batch_51_52 is None else batch_51_52
    if hashlib.sha256(batch_51_52).hexdigest() != BATCH_51_52_SHA256:
        raise ValueError('Statutes 51–52 transcript changed; recheck against the scan.')
    sections += batch_51_52.decode('utf-8').strip().split('# ')[1:]
    batch_53_64 = BATCH_53_64.read_bytes() if batch_53_64 is None else batch_53_64
    if hashlib.sha256(batch_53_64).hexdigest() != BATCH_53_64_SHA256:
        raise ValueError('Statutes 53–64 transcript changed; recheck against the scan.')
    sections += batch_53_64.decode('utf-8').strip().split('# ')[1:]
    batch_65_72 = BATCH_65_72.read_bytes() if batch_65_72 is None else batch_65_72
    if hashlib.sha256(batch_65_72).hexdigest() != BATCH_65_72_SHA256:
        raise ValueError('Statutes 65–72 transcript changed; recheck against the scan.')
    sections += batch_65_72.decode('utf-8').strip().split('# ')[1:]
    closing_prayers = CLOSING_PRAYERS.read_bytes() if closing_prayers is None else closing_prayers
    if hashlib.sha256(closing_prayers).hexdigest() != CLOSING_PRAYERS_SHA256:
        raise ValueError('Closing prayers transcript changed; recheck against the scan.')
    sections += closing_prayers.decode('utf-8').strip().split('# ')[1:]
    assert len(sections) == 75
    chapters = []
    for i, section in enumerate(sections):
        label, text = section.strip().split('\n', 1)
        assert label == ('Introduction' if i == 0 else 'Closing prayers' if i == 74 else f'Statute {EXPECTED_IDS[i]}')
        paragraphs = text.split('\n\n')
        assert len(paragraphs) == {0: 2, 14: 2, 22: 16, 23: 2, 24: 2, 35: 3, 37: 3, 40: 34, 41: 2, 49: 4, 50: 7, 51: 2, 52: 2, 53: 19, 54: 6, 55: 3, 57: 2, 58: 2, 59: 4, 60: 3, 62: 2, 64: 13, 65: 5, 66: 2, 67: 7, 69: 2, 70: 5, 71: 5, 72: 6, 73: 3, 74: 13}.get(i, 1)
        assert all(p.strip() for p in paragraphs)
        chapters.append({
            'id': EXPECTED_IDS[i],
            'label': {40: 'Statute 40 (first occurrence)', 41: 'Statute 40 (second occurrence)'}.get(i, label), 'section': '', 'sourcePages': PAGES[i],
            'verses': [{'number': str(n), 'text': p} for n, p in enumerate(paragraphs, 1)],
        })
    return {
        'id': SLUG,
        'title': {'en': 'Tizaz / Te’ezaz — Horner 1904', 'zh-Hant': '誡命書（Sinodos）'},
        'language': 'en',
        'source': {
            'url': 'https://archive.org/details/statutesapostle00unkngoog',
            'credit': 'George Horner, The Statutes of the Apostles, or Canones Ecclesiastici (London: Williams & Norgate, 1904), Translation of the Ethiopic Text, opening, Statutes 1–72 (including both occurrences of Statute 40), and closing prayers, printed pp. 127–232.',
            'retrieved': '2026-12-26',
            'ocrUrl': 'https://archive.org/download/statutesapostle00unkngoog/statutesapostle00unkngoog_djvu.txt',
            'sha256': OCR_SHA256,
            'scanUrl': 'https://archive.org/download/statutesapostle00unkngoog/statutesapostle00unkngoog.pdf',
            'scanSha256': SCAN_SHA256,
            'reviewedTranscript': str(TRANSCRIPT.relative_to(ROOT)),
            'transcriptSha256': TRANSCRIPT_SHA256,
            'continuationTranscript': str(CONTINUATION.relative_to(ROOT)),
            'continuationSha256': CONTINUATION_SHA256,
            'nextBatchTranscript': str(NEXT_BATCH.relative_to(ROOT)),
            'nextBatchSha256': NEXT_BATCH_SHA256,
            'batch25to32Transcript': str(BATCH_25_32.relative_to(ROOT)),
            'batch25to32Sha256': BATCH_25_32_SHA256,
            'batch33to36Transcript': str(BATCH_33_36.relative_to(ROOT)),
            'batch33to36Sha256': BATCH_33_36_SHA256,
            'batch37to39Transcript': str(BATCH_37_39.relative_to(ROOT)),
            'batch37to39Sha256': BATCH_37_39_SHA256,
            'batch40aTranscript': str(BATCH_40A.relative_to(ROOT)),
            'batch40aSha256': BATCH_40A_SHA256,
            'batch40bTo47Transcript': str(BATCH_40B_47.relative_to(ROOT)),
            'batch40bTo47Sha256': BATCH_40B_47_SHA256,
            'batch48to50Transcript': str(BATCH_48_50.relative_to(ROOT)),
            'batch48to50Sha256': BATCH_48_50_SHA256,
            'batch51to52Transcript': str(BATCH_51_52.relative_to(ROOT)),
            'batch51to52Sha256': BATCH_51_52_SHA256,
            'batch53to64Transcript': str(BATCH_53_64.relative_to(ROOT)),
            'batch53to64Sha256': BATCH_53_64_SHA256,
            'batch65to72Transcript': str(BATCH_65_72.relative_to(ROOT)),
            'batch65to72Sha256': BATCH_65_72_SHA256,
            'closingPrayersTranscript': str(CLOSING_PRAYERS.relative_to(ROOT)),
            'closingPrayersSha256': CLOSING_PRAYERS_SHA256,
            'editionCheckUrl': 'https://www.tau.ac.il/~hacohen/Tezaz/Information.html',
            'rightsNotice': 'George Horner 1904 年歷史英譯；譯者於 1930 年逝世。採公版原書正文，不含現代網站轉寫或評論；原始 OCR 與校對稿保存在專案來源目錄。',
            'editionNote': 'Horner 1904 埃塞俄比亞文本英譯正文已齊：開首問候、第 1–72 條（兩處第 40 條以 40a、40b 區分）及末尾 13 篇禱文，印刷頁 127–232；中文後補。未混入同冊阿拉伯或撒希迪文本英譯。原版缺文、省略及傳本問題照錄，完成僅指本版英文正文範圍，不代表所有埃塞俄比亞傳本。已逐頁核對掃描，未經獨立學術審校。',
            'navigationNote': '章欄 1 是開首問候，2–40 對應 Statute 1–39，41、42 對應兩處 Statute 40（網址定位 40a、40b），43–74 對應 Statute 41–72，75 為末尾禱文（closing-prayers），每篇合為一個閱讀段，共 13 段並保留題名；其餘網址保留原條號。問候及第 14、23、24 條各為兩段，第 22 條為 16 段，第 35、37 條各為 3 段，40a 為 34 段，40b 為 2 段，第 48、49、50、51、52 條分別為 4、7、2、2、19 段；第 53–64 條依次為 6、3、1、2、2、4、3、1、2、1、13、5 段；第 65–72 條依次為 2、7、1、2、5、5、6、3 段，其餘已收錄規條各為一段；段號是編輯編號。排除頁眉、頁碼、邊欄行號、手寫邊註、腳註及上標註號，合併跨頁句與斷行，保留原文括注及措辭。人名及職稱轉寫略去長音與附加符號，保留基本拉丁字母及撇號，不改成現代聖經人名。',
            'importComplete': True,
            'expectedSourceSections': 73,
            'numberedStatutesComplete': True,
            'closingPrayersComplete': True,
            'importedSourceSections': EXPECTED_IDS[1:74],
            'includesIntroduction': True,
        },
        'chapters': chapters,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    assert hashlib.sha256(OCR.read_bytes()).hexdigest() == OCR_SHA256, 'OCR snapshot changed'
    data = build(TRANSCRIPT.read_bytes())
    target = ROOT / 'static/data' / f'{SLUG}.en.json'
    if args.check:
        assert json.loads(target.read_text()) == data, 'Reader differs from reviewed transcript'
    else:
        target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print('Te’ezaz: opening, Statutes 1–72 (including both occurrences of Statute 40), and closing prayers, 75 reading units / 227 paragraphs; edition English complete, Chinese deferred.')


if __name__ == '__main__':
    main()
