"""Import Issaverdens 1901's complete Armenian Short History of Elias, pp. 225–240."""
import argparse
import hashlib
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
SLUG='short-history-elias-armenian-issaverdens-1901'
TRANSCRIPT=ROOT/'sources/reviewed-english'/f'{SLUG}.txt'
TRANSCRIPT_SHA256='16b1b5d3b388a6e2641bdfa787d9a79a4252245fb8283fa9505cb8b9b57f56ec'
OCR=ROOT/'sources/pending-english/issaverdens-1901.txt'
OCR_SHA256='577d362428529f09361bc11cab3db842792bb41dceb2ea8ecacf985efb09a5ed'
SCAN_SHA256='bc60d12bdf36f126117d6ab2383669e9945bdbaa145c51d29d117cdd4512dced'

def build():
    raw=TRANSCRIPT.read_bytes()
    assert hashlib.sha256(raw).hexdigest()==TRANSCRIPT_SHA256,'Recheck changed transcript against scan'
    assert hashlib.sha256(OCR.read_bytes()).hexdigest()==OCR_SHA256,'OCR snapshot changed'
    paragraphs=raw.decode().strip().split('\n\n')
    assert len(paragraphs)==69
    assert paragraphs[0].startswith('Elias the Tishbite')
    assert paragraphs[-1].endswith('Ahab wept and went to his home.')
    return {
      'id':SLUG,
      'title':{'en':'A Short History of the Prophet Elias — Armenian recension (Issaverdens 1901)','zh-Hant':'先知以利亞小史（亞美尼亞傳本，1901）'},
      'language':'en',
      'source':{
        'url':'https://archive.org/details/cu31924091353445',
        'credit':'Jacques Issaverdens, The Uncanonical Writings of the Old Testament Found in the Armenian MSS. of the Library of St. Lazarus (Venice, 1901), A Short History of the Prophet Elias, printed pp. 225–240.',
        'retrieved':'2026-12-27',
        'ocrUrl':'https://archive.org/download/cu31924091353445/cu31924091353445_djvu.txt',
        'sha256':OCR_SHA256,
        'scanUrl':'https://archive.org/download/cu31924091353445/cu31924091353445.pdf',
        'scanSha256':SCAN_SHA256,
        'reviewedTranscript':str(TRANSCRIPT.relative_to(ROOT)),
        'transcriptSha256':TRANSCRIPT_SHA256,
        'rightsNotice':'Jacques Issaverdens 1901 年歷史公版英譯，取自原版掃描；不包含現代網站編輯內容。',
        'editionNote':'亞美尼亞傳本 A Short History of the Prophet Elias 全文，印刷頁 225–240，共 1 個閱讀單元、69 個編輯段落。頁 225 是無印頁碼的開篇，正文到頁 240 結束；頁 241 起為另一篇 Jonah 文本，未混入。採歷史公版英譯，中文後補。AI 輔助逐頁核對，尚待獨立學術審校。此作品不計作埃塞俄比亞正典待補書卷。',
        'navigationNote':'原文未分章節，設 1 個閱讀單元、69 個編輯閱讀段落，非原書節號。跨頁續句合併；整併對話標點、正規化引號與撇號、清理斷行及空白。保留 Elias、Ason、Soupakah、Jubaal 等原版人名與措辭，包括原版 “But she aware” 用語，以及八百／八百五十等原文數字差異；不按其他聖經重寫。',
        'sourcePrintedPages':list(range(225,241)),
        'scanPdfPagesZeroBased':[246,248,250,252,254,256,258,260,262],
        'scanLayout':'PDF page 246 right side is the unnumbered opening page 225; pages 248–260 contain printed pp. 226–239, left-to-right; PDF page 262 left side is printed p. 240 and the right side begins the next work.',
        'importComplete':True,
      },
      'chapters':[{'id':'1','label':'A Short History of the Prophet Elias','sourcePages':[225,240],'verses':[{'number':str(i),'text':p} for i,p in enumerate(paragraphs,1)]}],
    }

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--check',action='store_true');args=parser.parse_args()
    data=build();target=ROOT/'static/data'/f'{SLUG}.en.json'
    if args.check: assert json.loads(target.read_text())==data,'Reader data differs from reviewed transcript'
    else: target.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    print('Short History of Elias: complete Armenian 1901 edition, 69 English paragraphs; Chinese deferred.')
if __name__=='__main__':main()
