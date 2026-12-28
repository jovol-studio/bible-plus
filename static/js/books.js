/*
Bible Plus (Bible+) by JovoL Studio. Copyright (c) 2026 JovoL Studio (its contributions).
AGPL-3.0-only with Section 7(b) attribution term; see NOTICE.md and LICENSE.
Original source: https://github.com/jovol-studio/bible-plus
*/
const books = [
  {
    "id": "bible-0",
    "index": 0,
    "name": "創世記",
    "short": "創",
    "category": "舊約正典：摩西五經",
    "english": "Genesis"
  },
  {
    "id": "bible-1",
    "index": 1,
    "name": "出埃及記",
    "short": "出",
    "category": "舊約正典：摩西五經",
    "english": "Exodus"
  },
  {
    "id": "bible-2",
    "index": 2,
    "name": "利未記",
    "short": "利",
    "category": "舊約正典：摩西五經",
    "english": "Leviticus"
  },
  {
    "id": "bible-3",
    "index": 3,
    "name": "民數記",
    "short": "民",
    "category": "舊約正典：摩西五經",
    "english": "Numbers"
  },
  {
    "id": "bible-4",
    "index": 4,
    "name": "申命記",
    "short": "申",
    "category": "舊約正典：摩西五經",
    "english": "Deuteronomy"
  },
  {
    "id": "bible-5",
    "index": 5,
    "name": "約書亞記",
    "short": "書",
    "category": "舊約正典：歷史書",
    "english": "Joshua"
  },
  {
    "id": "bible-6",
    "index": 6,
    "name": "士師記",
    "short": "士",
    "category": "舊約正典：歷史書",
    "english": "Judges"
  },
  {
    "id": "bible-7",
    "index": 7,
    "name": "路得記",
    "short": "得",
    "category": "舊約正典：歷史書",
    "english": "Ruth"
  },
  {
    "id": "bible-8",
    "index": 8,
    "name": "撒母耳記上",
    "short": "撒上",
    "category": "舊約正典：歷史書",
    "english": "1 Samuel"
  },
  {
    "id": "bible-9",
    "index": 9,
    "name": "撒母耳記下",
    "short": "撒下",
    "category": "舊約正典：歷史書",
    "english": "2 Samuel"
  },
  {
    "id": "bible-10",
    "index": 10,
    "name": "列王紀上",
    "short": "王上",
    "category": "舊約正典：歷史書",
    "english": "1 Kings"
  },
  {
    "id": "bible-11",
    "index": 11,
    "name": "列王紀下",
    "short": "王下",
    "category": "舊約正典：歷史書",
    "english": "2 Kings"
  },
  {
    "id": "bible-12",
    "index": 12,
    "name": "歷代志上",
    "short": "代上",
    "category": "舊約正典：歷史書",
    "english": "1 Chronicles"
  },
  {
    "id": "bible-13",
    "index": 13,
    "name": "歷代志下",
    "short": "代下",
    "category": "舊約正典：歷史書",
    "english": "2 Chronicles"
  },
  {
    "id": "bible-14",
    "index": 14,
    "name": "以斯拉記",
    "short": "拉",
    "category": "舊約正典：歷史書",
    "english": "Ezra"
  },
  {
    "id": "bible-15",
    "index": 15,
    "name": "尼希米記",
    "short": "尼",
    "category": "舊約正典：歷史書",
    "english": "Nehemiah"
  },
  {
    "id": "bible-16",
    "index": 16,
    "name": "以斯帖記",
    "short": "斯",
    "category": "舊約正典：歷史書",
    "english": "Esther"
  },
  {
    "id": "bible-17",
    "index": 17,
    "name": "約伯記",
    "short": "伯",
    "category": "舊約正典：詩歌智慧書",
    "english": "Job"
  },
  {
    "id": "bible-18",
    "index": 18,
    "name": "詩篇",
    "short": "詩",
    "category": "舊約正典：詩歌智慧書",
    "english": "Psalms"
  },
  {
    "id": "bible-19",
    "index": 19,
    "name": "箴言",
    "short": "箴",
    "category": "舊約正典：詩歌智慧書",
    "english": "Proverbs"
  },
  {
    "id": "bible-20",
    "index": 20,
    "name": "傳道書",
    "short": "傳",
    "category": "舊約正典：詩歌智慧書",
    "english": "Ecclesiastes"
  },
  {
    "id": "bible-21",
    "index": 21,
    "name": "雅歌",
    "short": "歌",
    "category": "舊約正典：詩歌智慧書",
    "english": "Song of Songs"
  },
  {
    "id": "bible-22",
    "index": 22,
    "name": "以賽亞書",
    "short": "賽",
    "category": "舊約正典：大先知書",
    "english": "Isaiah"
  },
  {
    "id": "bible-23",
    "index": 23,
    "name": "耶利米書",
    "short": "耶",
    "category": "舊約正典：大先知書",
    "english": "Jeremiah"
  },
  {
    "id": "bible-24",
    "index": 24,
    "name": "耶利米哀歌",
    "short": "哀",
    "category": "舊約正典：大先知書",
    "english": "Lamentations"
  },
  {
    "id": "bible-25",
    "index": 25,
    "name": "以西結書",
    "short": "結",
    "category": "舊約正典：大先知書",
    "english": "Ezekiel"
  },
  {
    "id": "bible-26",
    "index": 26,
    "name": "但以理書",
    "short": "但",
    "category": "舊約正典：大先知書",
    "english": "Daniel"
  },
  {
    "id": "bible-27",
    "index": 27,
    "name": "何西阿書",
    "short": "何",
    "category": "舊約正典：小先知書",
    "english": "Hosea"
  },
  {
    "id": "bible-28",
    "index": 28,
    "name": "約珥書",
    "short": "珥",
    "category": "舊約正典：小先知書",
    "english": "Joel"
  },
  {
    "id": "bible-29",
    "index": 29,
    "name": "阿摩司書",
    "short": "摩",
    "category": "舊約正典：小先知書",
    "english": "Amos"
  },
  {
    "id": "bible-30",
    "index": 30,
    "name": "俄巴底亞書",
    "short": "俄",
    "category": "舊約正典：小先知書",
    "english": "Obadiah"
  },
  {
    "id": "bible-31",
    "index": 31,
    "name": "約拿書",
    "short": "拿",
    "category": "舊約正典：小先知書",
    "english": "Jonah"
  },
  {
    "id": "bible-32",
    "index": 32,
    "name": "彌迦書",
    "short": "彌",
    "category": "舊約正典：小先知書",
    "english": "Micah"
  },
  {
    "id": "bible-33",
    "index": 33,
    "name": "那鴻書",
    "short": "鴻",
    "category": "舊約正典：小先知書",
    "english": "Nahum"
  },
  {
    "id": "bible-34",
    "index": 34,
    "name": "哈巴谷書",
    "short": "哈",
    "category": "舊約正典：小先知書",
    "english": "Habakkuk"
  },
  {
    "id": "bible-35",
    "index": 35,
    "name": "西番雅書",
    "short": "番",
    "category": "舊約正典：小先知書",
    "english": "Zephaniah"
  },
  {
    "id": "bible-36",
    "index": 36,
    "name": "哈該書",
    "short": "該",
    "category": "舊約正典：小先知書",
    "english": "Haggai"
  },
  {
    "id": "bible-37",
    "index": 37,
    "name": "撒迦利亞書",
    "short": "亞",
    "category": "舊約正典：小先知書",
    "english": "Zechariah"
  },
  {
    "id": "bible-38",
    "index": 38,
    "name": "瑪拉基書",
    "short": "瑪",
    "category": "舊約正典：小先知書",
    "english": "Malachi"
  },
  {
    "id": "bible-39",
    "index": 39,
    "name": "馬太福音",
    "short": "太",
    "category": "新約正典：福音書",
    "english": "Matthew"
  },
  {
    "id": "bible-40",
    "index": 40,
    "name": "馬可福音",
    "short": "可",
    "category": "新約正典：福音書",
    "english": "Mark"
  },
  {
    "id": "bible-41",
    "index": 41,
    "name": "路加福音",
    "short": "路",
    "category": "新約正典：福音書",
    "english": "Luke"
  },
  {
    "id": "bible-42",
    "index": 42,
    "name": "約翰福音",
    "short": "約",
    "category": "新約正典：福音書",
    "english": "John"
  },
  {
    "id": "bible-43",
    "index": 43,
    "name": "使徒行傳",
    "short": "徒",
    "category": "新約正典：歷史書",
    "english": "Acts"
  },
  {
    "id": "bible-44",
    "index": 44,
    "name": "羅馬書",
    "short": "羅",
    "category": "新約正典：保羅書信",
    "english": "Romans"
  },
  {
    "id": "bible-45",
    "index": 45,
    "name": "哥林多前書",
    "short": "林前",
    "category": "新約正典：保羅書信",
    "english": "1 Corinthians"
  },
  {
    "id": "bible-46",
    "index": 46,
    "name": "哥林多後書",
    "short": "林後",
    "category": "新約正典：保羅書信",
    "english": "2 Corinthians"
  },
  {
    "id": "bible-47",
    "index": 47,
    "name": "加拉太書",
    "short": "加",
    "category": "新約正典：保羅書信",
    "english": "Galatians"
  },
  {
    "id": "bible-48",
    "index": 48,
    "name": "以弗所書",
    "short": "弗",
    "category": "新約正典：保羅書信",
    "english": "Ephesians"
  },
  {
    "id": "bible-49",
    "index": 49,
    "name": "腓立比書",
    "short": "腓",
    "category": "新約正典：保羅書信",
    "english": "Philippians"
  },
  {
    "id": "bible-50",
    "index": 50,
    "name": "歌羅西書",
    "short": "西",
    "category": "新約正典：保羅書信",
    "english": "Colossians"
  },
  {
    "id": "bible-51",
    "index": 51,
    "name": "帖撒羅尼迦前書",
    "short": "帖前",
    "category": "新約正典：保羅書信",
    "english": "1 Thessalonians"
  },
  {
    "id": "bible-52",
    "index": 52,
    "name": "帖撒羅尼迦後書",
    "short": "帖後",
    "category": "新約正典：保羅書信",
    "english": "2 Thessalonians"
  },
  {
    "id": "bible-53",
    "index": 53,
    "name": "提摩太前書",
    "short": "提前",
    "category": "新約正典：保羅書信",
    "english": "1 Timothy"
  },
  {
    "id": "bible-54",
    "index": 54,
    "name": "提摩太後書",
    "short": "提後",
    "category": "新約正典：保羅書信",
    "english": "2 Timothy"
  },
  {
    "id": "bible-55",
    "index": 55,
    "name": "提多書",
    "short": "多",
    "category": "新約正典：保羅書信",
    "english": "Titus"
  },
  {
    "id": "bible-56",
    "index": 56,
    "name": "腓利門書",
    "short": "門",
    "category": "新約正典：保羅書信",
    "english": "Philemon"
  },
  {
    "id": "bible-57",
    "index": 57,
    "name": "希伯來書",
    "short": "來",
    "category": "新約正典：希伯來書",
    "english": "Hebrews"
  },
  {
    "id": "bible-58",
    "index": 58,
    "name": "雅各書",
    "short": "雅",
    "category": "新約正典：普通書信",
    "english": "James"
  },
  {
    "id": "bible-59",
    "index": 59,
    "name": "彼得前書",
    "short": "彼前",
    "category": "新約正典：普通書信",
    "english": "1 Peter"
  },
  {
    "id": "bible-60",
    "index": 60,
    "name": "彼得後書",
    "short": "彼後",
    "category": "新約正典：普通書信",
    "english": "2 Peter"
  },
  {
    "id": "bible-61",
    "index": 61,
    "name": "約翰一書",
    "short": "約一",
    "category": "新約正典：普通書信",
    "english": "1 John"
  },
  {
    "id": "bible-62",
    "index": 62,
    "name": "約翰二書",
    "short": "約二",
    "category": "新約正典：普通書信",
    "english": "2 John"
  },
  {
    "id": "bible-63",
    "index": 63,
    "name": "約翰三書",
    "short": "約三",
    "category": "新約正典：普通書信",
    "english": "3 John"
  },
  {
    "id": "bible-64",
    "index": 64,
    "name": "猶大書",
    "short": "猶",
    "category": "新約正典：普通書信",
    "english": "Jude"
  },
  {
    "id": "bible-65",
    "index": 65,
    "name": "啟示錄",
    "short": "啟",
    "category": "新約正典：啟示文學",
    "english": "Revelation"
  },
  {
    "id": "tobit",
    "name": "多比傳",
    "english": "Tobit",
    "category": "天主教增收書卷"
  },
  {
    "id": "judith",
    "name": "猶滴傳",
    "english": "Judith",
    "category": "天主教增收書卷"
  },
  {
    "id": "additions-to-esther",
    "name": "以斯帖記補編",
    "english": "Additions to Esther",
    "category": "天主教增收書卷"
  },
  {
    "id": "1-maccabees",
    "name": "馬加比一書",
    "english": "1 Maccabees",
    "category": "天主教增收書卷"
  },
  {
    "id": "2-maccabees",
    "name": "馬加比二書",
    "english": "2 Maccabees",
    "category": "天主教增收書卷"
  },
  {
    "id": "wisdom-of-solomon",
    "name": "所羅門智訓",
    "english": "Wisdom of Solomon",
    "category": "天主教增收書卷"
  },
  {
    "id": "sirach",
    "name": "便西拉智訓",
    "english": "Sirach",
    "category": "天主教增收書卷"
  },
  {
    "id": "baruch",
    "name": "巴錄書",
    "english": "Baruch",
    "category": "天主教增收書卷"
  },
  {
    "id": "letter-of-jeremiah",
    "name": "耶利米書信",
    "english": "Letter of Jeremiah",
    "category": "天主教增收書卷"
  },
  {
    "id": "prayer-of-azariah",
    "name": "三童歌",
    "english": "Prayer of Azariah and Song of the Three Holy Children",
    "category": "天主教增收書卷"
  },
  {
    "id": "susanna",
    "name": "蘇撒拿傳",
    "english": "Susanna",
    "category": "天主教增收書卷"
  },
  {
    "id": "bel-and-the-dragon",
    "name": "比勒與大龍",
    "english": "Bel and the Dragon",
    "category": "天主教增收書卷"
  },
  {
    "id": "1-esdras",
    "name": "以斯拉續篇上卷",
    "english": "1 Esdras",
    "category": "東正教增收書卷"
  },
  {
    "id": "3-maccabees",
    "name": "馬加比三書",
    "english": "3 Maccabees",
    "category": "東正教增收書卷"
  },
  {
    "id": "psalm-151",
    "name": "詩篇第151篇",
    "english": "Psalm 151",
    "category": "東正教增收書卷"
  },
  {
    "id": "prayer-of-manasseh",
    "name": "瑪拿西禱言",
    "english": "Prayer of Manasseh",
    "category": "東正教增收書卷"
  },
  {
    "id": "4-maccabees",
    "name": "馬加比四書（附錄）",
    "english": "4 Maccabees",
    "category": "東正教增收書卷",
    "catalogNote": "部分東正教聖經列為附錄；收錄與地位因傳統及版本而異。"
  },
  {
    "id": "1-meqabyan",
    "name": "埃塞俄比亞馬加比一書",
    "english": "1 Meqabyan",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "與希臘傳統《馬加比書》不同。已匯入此工作譯稿全部 36 章；英文待審校，中文後補。數碼 Geʽez 底本有 11 處節末缺文，保留英文缺文提示；全章匯入不代表原文完整或譯文已核定。",
    "chinesePending": true,
    "partial": false,
    "englishReviewPending": true,
    "availabilityNote": "已匯入此工作譯稿全部 36 章；英文待審校，中文後補。數碼 Geʽez 底本有 11 處節末缺文，保留英文缺文提示；全章匯入不代表原文完整或譯文已核定。",
    "sourceIncomplete": true
  },
  {
    "id": "2-meqabyan",
    "name": "埃塞俄比亞馬加比二書",
    "english": "2 Meqabyan",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "與希臘傳統《馬加比書》不同。已匯入此 Wikisource 社群譯本全部 21 章；英文待審校，中文後補。2026-12-28 核查：刪除提議指出未附適當語言 Wikisource 的原文掃描；不能據此聲稱譯文已核定。尚未逐節對照 Geʽez 底本；保留來源省略及編號，不用其他譯本補寫。 來源跳過 16:9、21:9；保留跳號，尚不能確定是缺文還是編號問題。",
    "chinesePending": true,
    "partial": false,
    "englishReviewPending": true,
    "availabilityNote": "已匯入此 Wikisource 社群譯本全部 21 章；英文待審校，中文後補。2026-12-28 核查：刪除提議指出未附適當語言 Wikisource 的原文掃描；不能據此聲稱譯文已核定。尚未逐節對照 Geʽez 底本；保留來源省略及編號，不用其他譯本補寫。 來源跳過 16:9、21:9；保留跳號，尚不能確定是缺文還是編號問題。",
    "sourceNumberingGaps": true
  },
  {
    "id": "3-meqabyan",
    "name": "埃塞俄比亞馬加比三書",
    "english": "3 Meqabyan",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "與希臘傳統《馬加比書》不同。已匯入此 Wikisource 社群譯本全部 10 章；英文待審校，中文後補。2026-12-28 核查：刪除提議指出未附適當語言 Wikisource 的原文掃描；不能據此聲稱譯文已核定。尚未逐節對照 Geʽez 底本；保留來源省略及編號，不用其他譯本補寫。",
    "chinesePending": true,
    "partial": false,
    "englishReviewPending": true,
    "availabilityNote": "已匯入此 Wikisource 社群譯本全部 10 章；英文待審校，中文後補。2026-12-28 核查：刪除提議指出未附適當語言 Wikisource 的原文掃描；不能據此聲稱譯文已核定。尚未逐節對照 Geʽez 底本；保留來源省略及編號，不用其他譯本補寫。"
  },
  {
    "id": "4-baruch",
    "name": "巴錄四書（埃塞俄比亞傳統）",
    "english": "4 Baruch / Rest of the Words of Baruch",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": false,
    "catalogNote": "狹義舊約。屬耶利米相關文集中的《巴錄餘言》，不是《巴錄書》或《巴錄二書》。埃塞俄比亞正文與編排尚待核對；另有獨立的亞美尼亞傳本（1901）英文參考版可讀，不能視為本項已完成。"
  },
  {
    "id": "josippon",
    "name": "約瑟本古利安書",
    "english": "Josippon / Yosëf wäldä Koryon",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": false,
    "catalogNote": "廣義舊約增收。亦稱 Pseudo-Josephus，埃塞俄比亞傳統分八部分；不是約瑟夫《猶太古史》。 目前僅列入待補書目，未下載或收錄正文；書名為編輯用名稱。"
  },
  {
    "id": "sinodos-sirate-tsion",
    "name": "教會規章文集（Sinodos）：錫安規章",
    "english": "Sirate Tsion / Order of Zion",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": false,
    "catalogNote": "廣義新約增收。教會規章文集（Sinodos）四部分之一。 目前僅列入待補書目，未下載或收錄正文；書名為編輯用名稱。"
  },
  {
    "id": "sinodos-tizaz",
    "name": "教會規章文集（Sinodos）：誡命書",
    "english": "Tizaz / Te’ezaz",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "partial": false,
    "chinesePending": true,
    "availabilityNote": "Horner 1904 年版英文已齊：開首、全部編號規條及末尾 13 篇禱文；中文後補。 English edition complete; Chinese pending.",
    "catalogNote": "教會規章文集（Sinodos）四部分之一。採 Horner 埃塞俄比亞文本英譯，保留其規條定位；不混用同冊其他語言版本。"
  },
  {
    "id": "sinodos-gitsew",
    "name": "教會規章文集（Sinodos）：規章釋義（Gitsew，暫譯）",
    "english": "Gitsew / Gessew",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": false,
    "catalogNote": "廣義新約增收。教會規章文集（Sinodos）四部分之一；中文書名為編輯暫譯，保留原名以供辨識。 目前僅列入待補書目，未下載或收錄正文；書名為編輯用名稱。"
  },
  {
    "id": "sinodos-abtilis",
    "name": "教會規章文集（Sinodos）：教會法規（Abtilis，暫譯）",
    "english": "Abtilis / Abtelis",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": false,
    "catalogNote": "廣義新約增收。教會規章文集（Sinodos）四部分之一；中文書名為編輯暫譯，保留原名以供辨識。 目前僅列入待補書目，未下載或收錄正文；書名為編輯用名稱。"
  },
  {
    "id": "ethiopic-covenant-1",
    "name": "盟約書上卷（埃塞俄比亞傳統）",
    "english": "Ethiopic Book of the Covenant I",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": false,
    "catalogNote": "廣義新約增收。亦稱 First Book of Dominos，屬 Mäshafä Kidan 第一部分。 目前僅列入待補書目，未下載或收錄正文；書名為編輯用名稱。"
  },
  {
    "id": "ethiopic-covenant-2",
    "name": "盟約書下卷（埃塞俄比亞傳統）",
    "english": "Ethiopic Book of the Covenant II",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": false,
    "catalogNote": "廣義新約增收。亦稱 Second Book of Dominos，屬 Mäshafä Kidan 第二部分。 目前僅列入待補書目，未下載或收錄正文；書名為編輯用名稱。"
  },
  {
    "id": "ethiopic-clement",
    "name": "革利免書（埃塞俄比亞傳統）",
    "english": "Ethiopic Clement / Qälëmentos",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": false,
    "catalogNote": "廣義新約增收。不是現有《革利免前書》或《革利免後書》。 目前僅列入待補書目，未下載或收錄正文；書名為編輯用名稱。"
  },
  {
    "id": "ethiopic-didascalia",
    "name": "教誨書（埃塞俄比亞傳統）",
    "english": "Ethiopic Didascalia",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "partial": true,
    "availabilityNote": "部分收錄：1834 年版正文導言及第 I–III 節已有中英對照；第 IV–XXII 節尚待匯入及翻譯。中文為待審校 AI 初稿。 Partial text: introduction and Sections I–III only.",
    "catalogNote": "廣義新約增收。不是《十二使徒遺訓》（Didache）。採 Thomas Pell Platt 1834 年埃塞俄比亞文本英譯，已收錄印刷頁 1–34；該版原抄本末尾缺損，並非完整傳本。"
  },
  {
    "id": "ethiopic-didascalia-harden-1920",
    "name": "教誨書（Harden 1920 年版）",
    "english": "Ethiopic Didascalia — Harden 1920",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "chinesePending": true,
    "partial": true,
    "availabilityNote": "部分收錄：1920 年版第 I–VII 章英文可讀，全書 43 章；中文後補。 Partial English edition: Chapters I–VII of 43.",
    "catalogNote": "《教誨書》的另一英譯版本，不另計一部正典書卷。分章與措辭不同於 Platt 1834 年版，不可直接套用其中文翻譯。"
  },
  {
    "id": "2-esdras",
    "name": "以斯拉續篇下卷",
    "english": "2 Esdras",
    "category": "舊約次經／偽經"
  },
  {
    "id": "1-clement",
    "name": "革利免前書",
    "english": "1 Clement",
    "category": "使徒教父文獻"
  },
  {
    "id": "2-clement",
    "name": "革利免後書",
    "english": "2 Clement",
    "category": "使徒教父文獻"
  },
  {
    "id": "letters-of-ignatius",
    "name": "依格那丟七書",
    "english": "Seven Letters of Ignatius",
    "category": "使徒教父文獻"
  },
  {
    "id": "epistle-of-polycarp",
    "name": "波利甲書",
    "english": "Epistle of Polycarp",
    "category": "使徒教父文獻"
  },
  {
    "id": "martyrdom-of-polycarp",
    "name": "波利甲殉道記",
    "english": "Martyrdom of Polycarp",
    "category": "使徒教父文獻"
  },
  {
    "id": "didache",
    "name": "十二使徒遺訓",
    "english": "Didache",
    "category": "使徒教父文獻"
  },
  {
    "id": "epistle-of-barnabas",
    "name": "巴拿巴書",
    "english": "Epistle of Barnabas",
    "category": "使徒教父文獻"
  },
  {
    "id": "shepherd-of-hermas",
    "name": "黑馬牧人書",
    "english": "Shepherd of Hermas",
    "category": "使徒教父文獻"
  },
  {
    "id": "fragments-of-papias",
    "name": "帕皮亞殘篇",
    "english": "Fragments of Papias",
    "category": "使徒教父文獻"
  },
  {
    "id": "1-enoch",
    "chapterTitlesStandalone": true,
    "name": "以諾一書",
    "english": "1 Enoch",
    "category": "埃塞俄比亞正教會增收書卷"
  },
  {
    "id": "2-enoch",
    "name": "以諾二書",
    "english": "2 Enoch",
    "category": "舊約次經／偽經"
  },
  {
    "id": "3-enoch",
    "name": "以諾三書",
    "english": "3 Enoch",
    "category": "舊約次經／偽經"
  },
  {
    "id": "jubilees",
    "name": "禧年書",
    "english": "Book of Jubilees",
    "category": "埃塞俄比亞正教會增收書卷"
  },
  {
    "id": "life-of-adam-and-eve",
    "chapterTitlesStandalone": true,
    "name": "亞當和夏娃生平",
    "english": "Life of Adam and Eve",
    "category": "舊約次經／偽經"
  },
  {
    "id": "testament-of-abraham",
    "name": "亞伯拉罕遺訓",
    "english": "Testament of Abraham",
    "category": "舊約次經／偽經"
  },
  {
    "id": "apocalypse-of-abraham",
    "name": "亞伯拉罕啟示錄",
    "english": "Apocalypse of Abraham",
    "category": "舊約次經／偽經"
  },
  {
    "id": "testaments-of-the-twelve-patriarchs",
    "name": "十二族長遺訓",
    "english": "Testaments of the Twelve Patriarchs",
    "category": "舊約次經／偽經"
  },
  {
    "id": "testament-of-moses",
    "name": "摩西遺訓",
    "english": "Testament of Moses",
    "category": "舊約次經／偽經"
  },
  {
    "id": "4-baruch-armenian-issaverdens-1901",
    "name": "巴錄四書（亞美尼亞傳本，1901）",
    "english": "4 Baruch — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "chinesePending": true,
    "partial": false,
    "chapterTitlesStandalone": true,
    "availabilityNote": "此亞美尼亞短傳本英文全文已收錄，56 個編輯段落；中文後補。 Complete English recension; Chinese pending.",
    "catalogNote": "Issaverdens 1901 年版第一篇（MS 345），獨立參考版本；不是埃塞俄比亞傳本的替代文本，也不另計一部待補作品。"
  },
  {
    "id": "prophecy-of-jeremiah-to-pashur-james-1920",
    "name": "耶利米對巴施戶珥的預言（James 1920）",
    "english": "Prophecy of Jeremiah to Pashur — James 1920",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": true,
    "chapterTitlesStandalone": true,
    "availabilityNote": "短篇引文英文已齊：1 個閱讀段落；中文後補。 Complete English quotation; Chinese pending.",
    "catalogNote": "埃塞俄比亞耶利米相關附錄的歷史英譯參考，採 James 1920 頁 62；不是獨立正典書卷。Geʽez 原文、抄本異文與現行編排待核對。"
  },
  {
    "id": "history-of-moses-armenian-issaverdens-1901",
    "name": "摩西故事（亞美尼亞傳本，1901）",
    "english": "History of Moses — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": true,
    "chapterTitlesStandalone": true,
    "availabilityNote": "本版英文全文已收錄，22 個編輯閱讀段落；中文後補。 Complete English edition; Chinese pending.",
    "catalogNote": "Issaverdens 1901 年亞美尼亞《The History of Moses》，印刷頁 165–175；獨立偽經故事參考文本，與《摩西遺訓》分開，不計作埃塞俄比亞待補正典書卷。"
  },
  {
    "id": "martyrdom-of-isaiah",
    "name": "以賽亞殉道記",
    "english": "Martyrdom of Isaiah",
    "category": "舊約次經／偽經"
  },
  {
    "id": "2-baruch",
    "name": "巴錄二書",
    "english": "2 Baruch",
    "category": "舊約次經／偽經"
  },
  {
    "id": "king-solomon-armenian-issaverdens-1901",
    "name": "所羅門王記（亞美尼亞傳本，1901）",
    "english": "Concerning King Solomon — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": true,
    "chapterTitlesStandalone": true,
    "availabilityNote": "英文全文已收錄，3 個編輯閱讀段落；中文後補。 Complete English text; Chinese pending.",
    "catalogNote": "Issaverdens 1901 年亞美尼亞短篇，印刷頁 209–210。與《所羅門書卷記》及《女王與所羅門問答》分開收錄；不是埃塞俄比亞待補書卷。"
  },
  {
    "id": "short-history-elias-armenian-issaverdens-1901",
    "name": "先知以利亞小史（亞美尼亞傳本，1901）",
    "english": "A Short History of the Prophet Elias — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": true,
    "chapterTitlesStandalone": true,
    "availabilityNote": "英文全文已收錄，69 個編輯閱讀段落；中文後補。 Complete English text; Chinese pending.",
    "catalogNote": "Issaverdens 1901 年亞美尼亞短篇，印刷頁 225–240。原文不分章節；頁 241 起的約拿篇另列。此參考作品不計作埃塞俄比亞正典待補書卷。"
  },
  {
    "id": "questions-queen-solomon-armenian-1901",
    "name": "女王與所羅門問答（亞美尼亞傳本，1901）",
    "english": "Questions of the Queen and Answers of Solomon — Issaverdens 1901",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": true,
    "chapterTitlesStandalone": true,
    "availabilityNote": "可見英文已收錄，27 個編輯閱讀段落；底本有五處缺文，中文後補。 English text as printed; five source gaps; Chinese pending.",
    "catalogNote": "Issaverdens 1901 年亞美尼亞傳本問答篇。原版有五處省略，缺文保留為 […]；章段號為編輯導覽。此作品不計作埃塞俄比亞正典待補書卷。",
    "sourceIncomplete": true
  },
  {
    "id": "books-of-solomon-armenian-issaverdens-1901",
    "name": "所羅門書卷記（亞美尼亞傳本，1901）",
    "english": "Concerning the Books of Solomon — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": true,
    "chapterTitlesStandalone": true,
    "availabilityNote": "兩部分英文全文已收錄，14 個編輯閱讀段落；中文後補。 Complete English text in two parts; Chinese pending.",
    "catalogNote": "Issaverdens 1901 年亞美尼亞《Concerning the Books of Solomon》，原書 I、II 部分。與《所羅門詩篇》《所羅門智訓》不同，亦非埃塞俄比亞正典待補卷。"
  },
  {
    "id": "psalms-of-solomon",
    "name": "所羅門詩篇",
    "english": "Psalms of Solomon",
    "category": "舊約次經／偽經"
  },
  {
    "id": "sibylline-oracles-3",
    "name": "西卜神諭篇卷三",
    "english": "Sibylline Oracles, Book 3",
    "category": "舊約次經／偽經"
  },
  {
    "id": "war-scroll",
    "referenceUrl": "https://www.qumran.org/js/qumran/hss/1qm",
    "catalogNote": "已收錄使用者提供的英文 HTML，按 1QM 第 1–19 欄及行號閱讀；保留缺文與來源拼寫，未另作中文翻譯。",
    "name": "戰卷",
    "english": "War Scroll",
    "category": "典外書卷"
  },
  {
    "id": "apocryphon-of-john",
    "name": "約翰密傳",
    "english": "Apocryphon of John / Secret Book of John",
    "category": "新約次經／偽經",
    "available": true,
    "chinesePending": true,
    "catalogNote": "已收錄 Zinner／Mattison 公版英譯的 Codex II 欄（含來源共用 II & IV 段落），21 個編輯單元；中文後補。"
  },
  {
    "id": "gospel-of-thomas",
    "name": "多馬福音",
    "english": "Gospel of Thomas",
    "category": "新約次經／偽經"
  },
  {
    "id": "gospel-of-philip",
    "name": "腓力福音",
    "english": "Gospel of Philip",
    "category": "新約次經／偽經"
  },
  {
    "id": "gospel-of-judas",
    "name": "猶大福音",
    "english": "Gospel of Judas",
    "category": "新約次經／偽經"
  },
  {
    "id": "gospel-of-peter",
    "name": "彼得福音",
    "english": "Gospel of Peter",
    "category": "新約次經／偽經"
  },
  {
    "id": "gospel-of-the-egyptians",
    "name": "埃及人福音",
    "english": "Gospel of the Egyptians",
    "category": "新約次經／偽經",
    "catalogNote": "收錄希臘文作品現存引文殘篇；不是同名科普特《大不可見靈聖書》。"
  },
  {
    "id": "gospel-of-mary",
    "name": "抹大拉的馬利亞福音",
    "english": "Gospel of Mary",
    "category": "新約次經／偽經"
  },
  {
    "id": "gospel-of-barnabas",
    "name": "巴拿巴福音",
    "english": "Gospel of Barnabas",
    "category": "新約次經／偽經"
  },
  {
    "id": "shuitu-xingji",
    "name": "水徒行紀",
    "english": "The Aquarian Gospel of Jesus the Christ",
    "category": "典外書卷",
    "catalogNote": "Levi H. Dowling 於 1908 年出版的近代宗教著作，採 Project Gutenberg 英文版，並非古代《彼得福音》。"
  },
  {
    "id": "antiquities-of-the-jews",
    "name": "猶太古史",
    "english": "Antiquities of the Jews",
    "category": "歷史參考書",
    "chapterTitlesStandalone": true,
    "catalogNote": "約瑟夫（Flavius Josephus）的歷史著作，已收錄 William Whiston 英譯本 20 卷、256 章及作者序言。章欄為連續閱讀編號，標題保留原卷章；中文 AI 初稿已完成作者序言及全部 20 卷、256 章，共 1434 個閱讀條目，尚待獨立學術審校。"
  }
];
