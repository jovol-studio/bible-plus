"""Import both short Armenian Books of Solomon pieces in Issaverdens 1901."""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = 'books-of-solomon-armenian-issaverdens-1901'
TRANSCRIPT = ROOT / 'sources/reviewed-english' / f'{SLUG}.txt'
TRANSCRIPT_SHA256 = '5bc2198957430432ba6e46d0666068c180f725351038dc3a181a97ebc398ae44'
OCR = ROOT / 'sources/pending-english/issaverdens-1901.txt'
OCR_SHA256 = '577d362428529f09361bc11cab3db842792bb41dceb2ea8ecacf985efb09a5ed'
SCAN_SHA256 = 'bc60d12bdf36f126117d6ab2383669e9945bdbaa145c51d29d117cdd4512dced'


def build():
    raw = TRANSCRIPT.read_bytes()
    assert hashlib.sha256(raw).hexdigest() == TRANSCRIPT_SHA256, 'Recheck changed transcript against scan'
    assert hashlib.sha256(OCR.read_bytes()).hexdigest() == OCR_SHA256, 'OCR snapshot changed'
    parts = raw.decode().strip().split('# Section ')
    assert len(parts) == 3
    chapters = []
    for i,(roman,part,pages) in enumerate(zip(['I','II'],parts[1:],[[216,217],[218,220]]),1):
        section, body = part.strip().split('\n',1)
        assert section == roman
        paragraphs = body.strip().split('\n\n')
        assert paragraphs
        chapters.append({'id':str(i),'label':f'Concerning the Books of Solomon — {roman}','section':f'Part {roman}','sourcePages':pages,'verses':[{'number':str(n),'text':p} for n,p in enumerate(paragraphs,1)]})
    return {
        'id':SLUG,
        'title':{'en':'Concerning the Books of Solomon — Armenian recension (Issaverdens 1901)','zh-Hant':'所羅門書卷記（亞美尼亞傳本，1901）'},
        'language':'en',
        'source':{
            'url':'https://archive.org/details/cu31924091353445',
            'credit':'Jacques Issaverdens, The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus (Venice, 1901), Concerning the Books of Solomon, Parts I–II, printed pp. 216–220.',
            'retrieved':'2026-12-27',
            'ocrUrl':'https://archive.org/download/cu31924091353445/cu31924091353445_djvu.txt',
            'sha256':OCR_SHA256,
            'scanUrl':'https://archive.org/download/cu31924091353445/cu31924091353445.pdf',
            'scanSha256':SCAN_SHA256,
            'reviewedTranscript':str(TRANSCRIPT.relative_to(ROOT)),
            'transcriptSha256':TRANSCRIPT_SHA256,
            'rightsNotice':'Jacques Issaverdens 1901 年歷史公版英譯，取自原版掃描；不包含現代網站編輯內容。',
            'editionNote':'亞美尼亞傳本《Concerning the Books of Solomon》第一、二部分全文（印刷頁 216–220），共 2 個來源部分、14 個編輯段落。這兩篇短文分述所羅門被記載焚書與悔罪故事，中文題名為編輯用名稱。是獨立偽經參考作品，不是《所羅門詩篇》或《所羅門智訓》，也不計作埃塞俄比亞正典待補書卷。正文英文已齊，中文後補；AI 輔助逐頁核對，尚待獨立學術審校。',
            'navigationNote':'沿用原書 Part I、II；每部分內段號是編輯閱讀編號，非原書節號。合併跨頁句、斷行與空白，正規化引號和撇號，斜體轉純文字，排除頁眉、頁碼；未按聖經或其他版本改寫措辭。',
            'sourcePrintedPages':[216,217,218,219,220],
            'scanPdfPagesZeroBased':[238,240,242],
            'scanLayout':'PDF page 238 contains printed pp. 216–217; page 240 contains pp. 218–219; page 242 contains p. 220 on the left, followed by the next work on the right.',
            'importComplete':True,
        },
        'chapters':chapters,
    }


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args();data=build();target=ROOT/'static/data'/f'{SLUG}.en.json'
    if args.check: assert json.loads(target.read_text())==data,'Reader data differs from reviewed transcript'
    else: target.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    print('Books of Solomon I–II: complete English, 14 reading paragraphs; Chinese deferred.')

if __name__=='__main__':main()
