"""Build Harden 1920: reviewed I–VII plus source transcription VIII–XLIII.

The curated transcript was checked against printed pages 1–47 of the IA scan.
This is a separate edition from Platt 1834; do not reuse that edition's Chinese.
"""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = 'ethiopic-didascalia-harden-1920'
TRANSCRIPT = ROOT / 'sources/reviewed-english/ethiopic-didascalia-harden-1920-I-III.txt'
TRANSCRIPT_SHA256 = '8850971736e3d3a904ab29f1c07ece378a657e7713bfeb5860187ada9cd184c4'
TRANSCRIPT_IV = ROOT / 'sources/reviewed-english/ethiopic-didascalia-harden-1920-IV.txt'
TRANSCRIPT_IV_SHA256 = '0fabeb7f375ec597e017d949a6942daae5450c7e80556ca71ae9b5340708b10a'
TRANSCRIPT_V = ROOT / 'sources/reviewed-english/ethiopic-didascalia-harden-1920-V.txt'
TRANSCRIPT_V_SHA256 = 'ab8230be99151f6185aad92d6d626a198637fb4cc5770124ccc516972abac5fe'
TRANSCRIPT_VI = ROOT / 'sources/reviewed-english/ethiopic-didascalia-harden-1920-VI.txt'
TRANSCRIPT_VI_SHA256 = 'ac9e2c97e7791f91547b02f70110336c4f2d92e3f6c993c7456a179badf41192'
TRANSCRIPT_VII = ROOT / 'sources/reviewed-english/ethiopic-didascalia-harden-1920-VII.txt'
TRANSCRIPT_VII_SHA256 = 'c53a8fafc64844bcebbe71d87d501f1ab41b042669622dd1406ea0463c5e0544'
OCR = ROOT / 'sources/pending-english/ethiopic-didascalia-harden-1920.txt'
OCR_SHA256 = 'b1c8e1fe5a2072457bcef927e0ab3442efd499e8bceb79a9bfce1f89fe947e25'
SCAN_SHA256 = 'ee81a3167258c07fb135a8763deffbe8a5512e67094c67dc3b25151346c637c8'


def build(raw, raw_iv, raw_v=None):
    if hashlib.sha256(raw).hexdigest() != TRANSCRIPT_SHA256:
        raise ValueError('Reviewed transcript changed; recheck against the scan.')
    if hashlib.sha256(raw_iv).hexdigest() != TRANSCRIPT_IV_SHA256:
        raise ValueError('Chapter IV transcript changed; recheck against the scan.')
    raw_v = TRANSCRIPT_V.read_bytes() if raw_v is None else raw_v
    if hashlib.sha256(raw_v).hexdigest() != TRANSCRIPT_V_SHA256:
        raise ValueError('Chapter V transcript changed; recheck against the scan.')
    raw_vi = TRANSCRIPT_VI.read_bytes()
    if hashlib.sha256(raw_vi).hexdigest() != TRANSCRIPT_VI_SHA256:
        raise ValueError('Chapter VI transcript changed; recheck against the scan.')
    raw_vii = TRANSCRIPT_VII.read_bytes()
    if hashlib.sha256(raw_vii).hexdigest() != TRANSCRIPT_VII_SHA256:
        raise ValueError('Chapter VII transcript changed; recheck against the scan.')
    sections = (raw.decode('utf-8').strip() + '\n\n' + raw_iv.decode('utf-8').strip() + '\n\n' + raw_v.decode('utf-8').strip() + '\n\n' + raw_vi.decode('utf-8').strip() + '\n\n' + raw_vii.decode('utf-8').strip()).split('# Chapter ')[1:]
    assert len(sections) == 7
    chapters = []
    for i, (roman, section) in enumerate(zip(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'], sections), 1):
        header, *paragraphs = section.strip().split('\n\n')
        number, title = header.split('\n', 1)
        assert number == roman and all(p.strip() for p in paragraphs)
        chapters.append({
            'id': str(i), 'label': f'Chapter {roman}', 'section': title,
            'sourcePages': [(1, 6), (6, 9), (9, 12), (12, 24), (24, 27), (27, 37), (37, 47)][i-1],
            'verses': [{'number': str(n), 'text': p} for n, p in enumerate(paragraphs, 1)],
        })
    data = {
        'id': SLUG,
        'title': {'en': 'Ethiopic Didascalia — Harden 1920', 'zh-Hant': '教誨書（Harden 1920 年版）'},
        'language': 'en',
        'source': {
            'url': 'https://archive.org/details/cu31924096083336',
            'credit': 'J. M. Harden, The Ethiopic Didascalia (London: SPCK; New York: Macmillan, 1920), Chapters I–VII, printed pp. 1–47.',
            'retrieved': '2026-12-26',
            'ocrUrl': 'https://archive.org/download/cu31924096083336/cu31924096083336_djvu.txt',
            'sha256': OCR_SHA256,
            'scanUrl': 'https://archive.org/download/cu31924096083336/cu31924096083336.pdf',
            'scanSha256': SCAN_SHA256,
            'reviewedTranscript': str(TRANSCRIPT.relative_to(ROOT)),
            'transcriptSha256': TRANSCRIPT_SHA256,
            'additionalReviewedTranscripts': [{'path': str(TRANSCRIPT_IV.relative_to(ROOT)), 'sha256': TRANSCRIPT_IV_SHA256}, {'path': str(TRANSCRIPT_V.relative_to(ROOT)), 'sha256': TRANSCRIPT_V_SHA256}, {'path': str(TRANSCRIPT_VI.relative_to(ROOT)), 'sha256': TRANSCRIPT_VI_SHA256}, {'path': str(TRANSCRIPT_VII.relative_to(ROOT)), 'sha256': TRANSCRIPT_VII_SHA256}],
            'rightsUrl': 'https://commons.wikimedia.org/wiki/File:The_Ethiopic_Didascalia_(IA_cu31924096083336).pdf',
            'rightsNotice': 'J. M. Harden 1920 年歷史英譯；譯者於 1931 年逝世。Commons 將此掃描標示公版。僅收錄原版正文，不包含網站現代編輯內容。',
            'editionNote': '部分收錄：1920 年版全書 43 章，本批僅匯入第 I–VII 章（印刷頁 1–47）。中文後補。此版本與既有 Platt 1834 年版分開保存，不能將兩版章號或中文譯稿直接對齊。已逐頁對照掃描，排除頁眉、頁碼、腳註及上標註號，修正 OCR；保留原文的 † 校勘標記、省略號、括注與不合現代慣用語的措辭，不補寫缺文。',
            'navigationNote': '章號沿用 Harden 版；段號是 Bible+ 編輯閱讀編號，不是原書節號。保留 [AC. i.]、[i., 1.] 等原版《使徒憲章》對照標記；它們不是本書章節。合併跨頁句、斷行與空白，統一引號；註釋請查原版掃描。',
            'importComplete': False,
            'expectedSourceSections': 43,
            'importedSourceSections': ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'],
        },
        'chapters': chapters,
    }
    from import_remaining_ethiopic import extend_harden
    return extend_harden(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    assert hashlib.sha256(OCR.read_bytes()).hexdigest() == OCR_SHA256, 'OCR snapshot changed'
    data = build(TRANSCRIPT.read_bytes(), TRANSCRIPT_IV.read_bytes())
    # Match JSON's representation of source page pairs in both modes.
    data = json.loads(json.dumps(data))
    target = ROOT / 'static/data' / f'{SLUG}.en.json'
    if args.check:
        assert json.loads(target.read_text()) == data, 'Reader data differs from reviewed transcript/source snapshots'
    else:
        target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print(f'Harden 1920: 43/43 chapters (I–XVI scan-checked; XVII–XLIII transcription pending review), {sum(len(c["verses"]) for c in data["chapters"])} English reading paragraphs; Chinese deferred.')


if __name__ == '__main__':
    main()
