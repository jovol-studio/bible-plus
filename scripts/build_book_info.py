#!/usr/bin/env python3
"""Build compact info-dialog metadata without downloading full book texts at runtime."""
import json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
books=[json.loads(m.group()) for m in re.finditer(r'  \{\n.*?\n  \}',(ROOT/'static/js/books.js').read_text(),re.S)]
rows=[]
for b in books:
 row={'id':b['id'],'editions':[]}
 if 'index' not in b:
  for lang in ['en','zh-Hant']:
   p=ROOT/'static/data'/f"{b['id']}.{lang}.json"
   if not p.exists():continue
   d=json.loads(p.read_text());src=d.get('source',{})
   row['editions'].append({'language':lang,'chapters':len(d['chapters']),'paragraphs':sum(len(c['verses']) for c in d['chapters']),'source':{k:src[k] for k in ['credit','url','rightsNotice','rightsUrl','translationNote','editionNote','reviewPending','reviewedChapterIds','pendingReviewChapterIds','sourceIncomplete'] if k in src}})
 rows.append(row)
out=json.dumps({'books':rows},ensure_ascii=False,indent=2)+'\n'
p=ROOT/'static/data/book-info.json'
if '--check' in __import__('sys').argv:
 assert p.read_text()==out,'Run python3 scripts/build_book_info.py to refresh book metadata'
else:p.write_text(out)
print(f'Book info: {len(rows)} books')
