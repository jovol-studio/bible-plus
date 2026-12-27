"""Import the complete Armenian History of Moses in Issaverdens 1901, pp. 165–175."""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = 'history-of-moses-armenian-issaverdens-1901'
TRANSCRIPT = ROOT / 'sources/reviewed-english' / f'{SLUG}.txt'
TRANSCRIPT_SHA256 = 'f28fdff50a6f9735e987d6b7e4804e367d411f4d8abad77740144d15a5c97783'
OCR = ROOT / 'sources/pending-english/issaverdens-1901.txt'
OCR_SHA256 = '577d362428529f09361bc11cab3db842792bb41dceb2ea8ecacf985efb09a5ed'
SCAN_SHA256 = 'bc60d12bdf36f126117d6ab2383669e9945bdbaa145c51d29d117cdd4512dced'


def build():
    raw = TRANSCRIPT.read_bytes()
    assert hashlib.sha256(raw).hexdigest() == TRANSCRIPT_SHA256, 'Recheck changed transcript against scan'
    assert hashlib.sha256(OCR.read_bytes()).hexdigest() == OCR_SHA256, 'OCR snapshot changed'
    paragraphs = raw.decode().strip().split('\n\n')
    assert len(paragraphs) == 22
    return {
        'id': SLUG,
        'title': {'en': 'History of Moses — Armenian recension (Issaverdens 1901)', 'zh-Hant': '摩西故事（亞美尼亞傳本，1901）'},
        'language': 'en',
        'source': {
            'url': 'https://archive.org/details/cu31924091353445',
            'credit': 'Jacques Issaverdens, The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus (Venice, 1901), The History of Moses, printed pp. 165–175; introduction pp. 162–163.',
            'retrieved': '2026-12-26',
            'ocrUrl': 'https://archive.org/download/cu31924091353445/cu31924091353445_djvu.txt',
            'sha256': OCR_SHA256,
            'scanUrl': 'https://archive.org/download/cu31924091353445/cu31924091353445.pdf',
            'scanSha256': SCAN_SHA256,
            'reviewedTranscript': str(TRANSCRIPT.relative_to(ROOT)),
            'transcriptSha256': TRANSCRIPT_SHA256,
            'rightsNotice': 'Jacques Issaverdens 1901 年歷史公版英譯，取自原版掃描；不包含現代網站編輯內容。',
            'editionNote': '亞美尼亞傳本 The History of Moses 全文（印刷頁 165–175）。獨立的偽經故事參考文本，與現有《摩西遺訓》分開；不計作埃塞俄比亞正典待補書卷的完成。導言頁 162–163 介紹 St. Lazarus 所藏相關亞美尼亞抄本；導言未作正文匯入。本版英文已齊，中文後補。AI 輔助逐頁核對，尚待獨立學術審校。',
            'navigationNote': '原文未分章節，設 1 個閱讀單元、22 個編輯閱讀段落，並非原書節號。合併跨頁句與斷行，正規化空白、引號及撇號；斜體轉為純文字，排除頁眉、頁碼。保留原版 Mahri、Thesbi、Eleazar、roes 等措辭與年數，不按其他聖經或傳本改寫。',
            'sourcePrintedPages': list(range(165, 176)),
            'scanPdfPagesZeroBased': list(range(186, 197, 2)),
            'scanLayout': 'PDF page 186: right side only (printed 165); pages 188–196: both sides in left-to-right order (printed 166–175).',
            'importComplete': True,
        },
        'chapters': [{
            'id': '1', 'label': 'The History of Moses', 'sourcePages': [165, 175],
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
    print('History of Moses: complete Armenian 1901 edition, 22 English reading paragraphs; Chinese deferred.')


if __name__ == '__main__':
    main()
