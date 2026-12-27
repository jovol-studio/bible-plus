"""Import the short Prophecy of Jeremiah to Pashur quoted by M. R. James (1920).

Scope is the complete quotation on printed p. 62, not the lost Jeremiah corpus.
"""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = 'prophecy-of-jeremiah-to-pashur-james-1920'
TRANSCRIPT = ROOT / 'sources/reviewed-english' / f'{SLUG}.txt'
TRANSCRIPT_SHA256 = '301a79f45135354a85ddcf48bb79fcc9a3ab23c55da08076d11d341e1a05b0a3'
SNAPSHOT = ROOT / 'sources/pending-english/lost-apocrypha-james-1920.txt'
SNAPSHOT_SHA256 = 'b7e925f5c93807844609328a9e99e3acab2359b1759c8109e6301c6c1dc089a4'
SCAN_SHA256 = 'ce40d9ade4682f1a4cbc2af3ab7abb9e56acc018f9fa4399a2869947de821114'
SCAN_URL = 'https://earlychurch.gospelstudies.org.uk/pdf/e-books/james_m-r/lost-apocrypha-of-the-ot_translations-of-early-document_james.pdf'


def build():
    raw = TRANSCRIPT.read_bytes()
    assert hashlib.sha256(raw).hexdigest() == TRANSCRIPT_SHA256, 'Recheck changed transcript against scan'
    assert hashlib.sha256(SNAPSHOT.read_bytes()).hexdigest() == SNAPSHOT_SHA256, 'Source snapshot changed'
    paragraph = raw.decode().strip()
    assert '\n' not in paragraph
    return {
        'id': SLUG,
        'title': {'en': 'Prophecy of Jeremiah to Pashur — James 1920', 'zh-Hant': '耶利米對巴施戶珥的預言（James 1920）'},
        'language': 'en',
        'source': {
            'url': SCAN_URL,
            'credit': 'M. R. James, The Lost Apocrypha of the Old Testament: Their Titles and Fragments (London: SPCK; New York: Macmillan, 1920), p. 62, A Prophecy of Jeremiah.',
            'retrieved': '2026-12-26',
            'sourceSnapshot': str(SNAPSHOT.relative_to(ROOT)),
            'snapshotMethod': 'Text layer extracted from all 125 PDF pages with PyMuPDF; form feeds separate pages. Unreviewed except the selected quotation.',
            'sha256': SNAPSHOT_SHA256,
            'scanUrl': SCAN_URL,
            'scanSha256': SCAN_SHA256,
            'reviewedTranscript': str(TRANSCRIPT.relative_to(ROOT)),
            'transcriptSha256': TRANSCRIPT_SHA256,
            'rightsNotice': 'M. R. James 1920 年公版英譯（作者 1936 年逝世）。依原版掃描轉錄，不包含現代網站的編輯內容。',
            'editionNote': '短篇附錄參考文本：僅收錄 James 1920 頁 62 引出的 A Prophecy of Jeremiah 全段；James 指出它在埃塞俄比亞傳統中通常附於《耶利米書》，並引 Dillmann 的 Chrestomathia Æthiopica 頁 viii。這是歷史英譯參考，不是《耶利米書》20 章或《巴錄四書》，也不是所有失傳耶利米文獻的完整重建。此引文英文已齊，中文後補；Geʽez 原文、抄本異文與現行正典編排仍待核對。AI 輔助對照掃描，尚待獨立學術審校。',
            'navigationNote': '來源未分章節，整段保留為 1 個閱讀單元、1 個編輯段落，並非原書節號。保留開首題名及 for (into) 異譯括注；合併斷行與空白，正規化撇號，去掉包住整段的外層引號。周圍的學術評論不作經文匯入。',
            'sourcePrintedPages': [62],
            'scanPdfPagesZeroBased': [74],
            'importComplete': True,
        },
        'chapters': [{
            'id': '1', 'label': 'A Prophecy of Jeremiah', 'sourcePages': [62, 62],
            'verses': [{'number': '1', 'text': paragraph}],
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
    print('Prophecy of Jeremiah to Pashur: complete James 1920 quotation, 1 English reading paragraph; Chinese deferred.')


if __name__ == '__main__':
    main()
