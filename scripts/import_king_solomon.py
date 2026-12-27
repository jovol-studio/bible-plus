"""Import the short Armenian Concerning King Solomon in Issaverdens 1901, pp. 209–210."""
import argparse
import hashlib
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
SLUG='king-solomon-armenian-issaverdens-1901'
TRANSCRIPT=ROOT/'sources/reviewed-english'/f'{SLUG}.txt'
TRANSCRIPT_SHA256='df8c566527f0ca63b13d5b741ab8c2de2f74de8e93c1c0c453b96137d67200d7'
OCR=ROOT/'sources/pending-english/issaverdens-1901.txt'
OCR_SHA256='577d362428529f09361bc11cab3db842792bb41dceb2ea8ecacf985efb09a5ed'
SCAN_SHA256='bc60d12bdf36f126117d6ab2383669e9945bdbaa145c51d29d117cdd4512dced'

def build():
    raw=TRANSCRIPT.read_bytes()
    assert hashlib.sha256(raw).hexdigest()==TRANSCRIPT_SHA256,'Recheck changed transcript against scan'
    assert hashlib.sha256(OCR.read_bytes()).hexdigest()==OCR_SHA256,'OCR snapshot changed'
    paragraphs=raw.decode().strip().split('\n\n')
    assert len(paragraphs)==3
    return {
      'id':SLUG,
      'title':{'en':'Concerning King Solomon — Armenian recension (Issaverdens 1901)','zh-Hant':'所羅門王記（亞美尼亞傳本，1901）'},
      'language':'en',
      'source':{
        'url':'https://archive.org/details/cu31924091353445',
        'credit':'Jacques Issaverdens, The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus (Venice, 1901), Concerning King Solomon, printed pp. 209–210; introduction pp. 204–207.',
        'retrieved':'2026-12-27',
        'ocrUrl':'https://archive.org/download/cu31924091353445/cu31924091353445_djvu.txt',
        'sha256':OCR_SHA256,
        'scanUrl':'https://archive.org/download/cu31924091353445/cu31924091353445.pdf',
        'scanSha256':SCAN_SHA256,
        'reviewedTranscript':str(TRANSCRIPT.relative_to(ROOT)),
        'transcriptSha256':TRANSCRIPT_SHA256,
        'rightsNotice':'Jacques Issaverdens 1901 年歷史公版英譯，取自原版掃描；不包含現代網站編輯內容。',
        'editionNote':'亞美尼亞傳本《Concerning King Solomon》印刷頁 209–210 全文，3 個編輯閱讀段落。印刷頁 204–207 是版本與抄本介紹，沒有混入正文。與《所羅門書卷記》及《女王與所羅門問答》分別列出；不計作埃塞俄比亞正教會待補書卷。英文已齊，中文後補。AI 輔助逐頁對照掃描，尚待獨立學術審校。',
        'navigationNote':'原文未分章節，設 1 個閱讀單元、3 個編輯閱讀段落，非原書節號。跨頁續句合併，清理斷行和空白，正規化引號；不按其他聖經版本改寫文字。',
        'sourcePrintedPages':[209,210],
        'scanPdfPagesZeroBased':[230,232],
        'scanLayout':'PDF page 230 right side is printed p. 209; PDF page 232 left side is printed p. 210, followed by the next work on the right.',
        'importComplete':True,
      },
      'chapters':[{'id':'1','label':'Concerning King Solomon','sourcePages':[209,210],'verses':[{'number':str(i),'text':p} for i,p in enumerate(paragraphs,1)]}],
    }

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--check',action='store_true');args=parser.parse_args()
    data=build();target=ROOT/'static/data'/f'{SLUG}.en.json'
    if args.check: assert json.loads(target.read_text())==data,'Reader data differs from reviewed transcript'
    else: target.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    print('Concerning King Solomon: complete 3 English paragraphs; Chinese deferred.')
if __name__=='__main__':main()
