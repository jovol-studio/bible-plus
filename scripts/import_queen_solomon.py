"""Import the extant Queen/Solomon questions in Issaverdens 1901, pp. 211–215.

The printed edition contains five omission markers; never reconstruct them.
"""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = 'questions-queen-solomon-armenian-1901'
TRANSCRIPT = ROOT / 'sources/reviewed-english' / f'{SLUG}.txt'
TRANSCRIPT_SHA256 = '14c2f72144aaf8c95a623d9845383bff2946ecacbedd0c68dc1c9e79d6b61dba'
OCR = ROOT / 'sources/pending-english/issaverdens-1901.txt'
OCR_SHA256 = '577d362428529f09361bc11cab3db842792bb41dceb2ea8ecacf985efb09a5ed'
SCAN_SHA256 = 'bc60d12bdf36f126117d6ab2383669e9945bdbaa145c51d29d117cdd4512dced'


def build():
    raw = TRANSCRIPT.read_bytes()
    assert hashlib.sha256(raw).hexdigest() == TRANSCRIPT_SHA256, 'Recheck changed transcript against scan'
    assert hashlib.sha256(OCR.read_bytes()).hexdigest() == OCR_SHA256, 'OCR snapshot changed'
    paragraphs = raw.decode().strip().split('\n\n')
    assert len(paragraphs) == 27
    assert [i for i,p in enumerate(paragraphs,1) if '[…]' in p] == [9,10,11,19,20]
    return {
        'id': SLUG,
        'title': {'en': 'Questions of the Queen and Answers of Solomon — Issaverdens 1901', 'zh-Hant': '女王與所羅門問答（亞美尼亞傳本，1901）'},
        'language': 'en',
        'source': {
            'url': 'https://archive.org/details/cu31924091353445',
            'credit': 'Jacques Issaverdens, The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus (Venice, 1901), Questions Addressed by the Queen, and Answers Given by Solomon, Son of David, printed pp. 211–215; introduction pp. 205–207.',
            'retrieved': '2026-12-26',
            'ocrUrl': 'https://archive.org/download/cu31924091353445/cu31924091353445_djvu.txt',
            'sha256': OCR_SHA256,
            'scanUrl': 'https://archive.org/download/cu31924091353445/cu31924091353445.pdf',
            'scanSha256': SCAN_SHA256,
            'reviewedTranscript': str(TRANSCRIPT.relative_to(ROOT)),
            'transcriptSha256': TRANSCRIPT_SHA256,
            'rightsNotice': 'Jacques Issaverdens 1901 年歷史公版英譯，取自原版掃描；不包含現代網站編輯內容。',
            'editionNote': '亞美尼亞女王與所羅門問答，收錄印刷頁 211–215 的全部可見正文。底本有五處點列省略，統一以 […] 保留；不重建缺文。本版導言頁 206 說明譯者已把較晚傳本異文納入較早版本，因此此處是該歷史編輯英譯，不能當作單一抄本的逐字翻譯。中文後補；AI 輔助逐頁核對，尚待獨立學術審校。此參考作品不計作埃塞俄比亞正典待補書卷。',
            'navigationNote': '原文未分章節，設 1 個閱讀單元、27 個編輯閱讀段落，並非原書節號。保留 Queen／Solomon 對話標籤；合併跨頁句及斷行，正規化空白與撇號，斜體轉純文字。五組點列各轉為一個 […]，不以點數推定缺文長度；不填補缺字或修正古代宇宙觀、措辭。',
            'sourcePrintedPages': list(range(211,216)),
            'scanPdfPagesZeroBased': [232,234,236],
            'scanLayout': 'PDF page 232: right side only (printed 211); pages 234 and 236: both sides, left-to-right (printed 212–215).',
            'sourceIncomplete': True,
            'sourceOmissionEntries': ['1:9','1:10','1:11','1:19','1:20'],
            'importComplete': True,
        },
        'chapters': [{
            'id': '1', 'label': 'Questions Addressed by the Queen, and Answers Given by Solomon, Son of David',
            'sourcePages': [211,215],
            'verses': [{'number': str(n), 'text': p} for n,p in enumerate(paragraphs,1)],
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
        target.write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n')
    print('Queen/Solomon: 27 English paragraphs; printed text imported, five source omissions retained; Chinese deferred.')


if __name__ == '__main__':
    main()
