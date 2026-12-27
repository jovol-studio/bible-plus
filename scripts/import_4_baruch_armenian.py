"""Import Issaverdens 1901's first Armenian Jeremiah/Baruch recension.

Only the LEFT/even printed pages 254–280; the facing pages are another text.
One editorial reading unit, not a claim about Ethiopian canonical divisions.
"""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = '4-baruch-armenian-issaverdens-1901'
TRANSCRIPT = ROOT / 'sources/reviewed-english' / f'{SLUG}.txt'
TRANSCRIPT_SHA256 = 'fb259f9c09c2e302cfc2d268b8315d07cc923c7734ddfcfbce513ff1f5ac947c'
OCR = ROOT / 'sources/pending-english/issaverdens-1901.txt'
OCR_SHA256 = '577d362428529f09361bc11cab3db842792bb41dceb2ea8ecacf985efb09a5ed'
SCAN_SHA256 = 'bc60d12bdf36f126117d6ab2383669e9945bdbaa145c51d29d117cdd4512dced'


def build():
    raw = TRANSCRIPT.read_bytes()
    assert hashlib.sha256(raw).hexdigest() == TRANSCRIPT_SHA256, 'Recheck changed transcript against scan'
    assert hashlib.sha256(OCR.read_bytes()).hexdigest() == OCR_SHA256, 'OCR snapshot changed'
    paragraphs = raw.decode().strip().split('\n\n')
    assert len(paragraphs) == 56
    assert paragraphs[0].startswith('When the Chaldeans')
    assert paragraphs[-1].endswith('gave praise unto God. Amen.')
    return {
        'id': SLUG,
        'title': {'en': '4 Baruch — Armenian recension (Issaverdens 1901)', 'zh-Hant': '巴錄四書（亞美尼亞傳本，1901）'},
        'language': 'en',
        'source': {
            'url': 'https://archive.org/details/cu31924091353445',
            'credit': 'Jacques Issaverdens, The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus (Venice, 1901), Concerning the Prophet Jeremiah from the Book of Baruch, even printed pages 254–280.',
            'retrieved': '2026-12-26',
            'ocrUrl': 'https://archive.org/download/cu31924091353445/cu31924091353445_djvu.txt',
            'sha256': OCR_SHA256,
            'scanUrl': 'https://archive.org/download/cu31924091353445/cu31924091353445.pdf',
            'scanSha256': SCAN_SHA256,
            'reviewedTranscript': str(TRANSCRIPT.relative_to(ROOT)),
            'transcriptSha256': TRANSCRIPT_SHA256,
            'rightsNotice': 'Jacques Issaverdens 1901 年歷史公版英譯，取自原版掃描；不使用現代 CATSS 譯文或網頁編輯內容。',
            'editionNote': '亞美尼亞傳本參考版：原書第一篇 Concerning the Prophet Jeremiah from the Book of Baruch 全文。序言頁 252 指出來自 1220 年抄寫的 MS 345。僅取左頁（偶數印刷頁 254–280）；右頁為另一傳本，不混合。此短篇英文已齊，中文後補；並不表示埃塞俄比亞《巴錄四書》已補齊。原書其餘傳本不在本閱讀項目的範圍內。AI 輔助逐頁校對，尚待獨立學術審校。',
            'navigationNote': '原文未分章節：1 個閱讀單元、56 個編輯段落，非原書節號。合併跨頁句與斷行，正規化空白及引號；排除頁眉、頁碼、腳註與上標註號，斜體轉為純文字。保留原版缺少的閉引號及 sixty／sixty-six 年數差異；保留 whom I have seen adorned by my father 的原譯，相關疑義見頁 276 註腳。',
            'sourcePrintedPages': list(range(254, 281, 2)),
            'scanPdfPagesZeroBased': list(range(276, 303, 2)),
            'scanSide': 'left',
            'importComplete': True,
        },
        'chapters': [{
            'id': '1', 'label': 'Concerning the Prophet Jeremiah from the Book of Baruch',
            'sourcePages': [254, 280],
            'verses': [{'number': str(n), 'text': p} for n, p in enumerate(paragraphs, 1)],
        }],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    data = build()
    target = ROOT / 'static/data' / f'{SLUG}.en.json'
    if args.check:
        assert json.loads(target.read_text()) == data, 'Reader data differs from reviewed transcript'
    else:
        target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print('Armenian Baruch/Jeremiah 1901: complete first recension, 56 English paragraphs; Chinese deferred.')


if __name__ == '__main__':
    main()
