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
    "id": "1-enoch",
    "chapterTitlesStandalone": true,
    "name": "以諾一書",
    "english": "1 Enoch",
    "category": "埃塞俄比亞正教會增收書卷"
  },
  {
    "id": "jubilees",
    "name": "禧年書",
    "english": "Book of Jubilees",
    "category": "埃塞俄比亞正教會增收書卷"
  },
  {
    "id": "1-meqabyan",
    "name": "埃塞俄比亞馬加比一書",
    "english": "1 Meqabyan",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "與希臘傳統《馬加比書》不同。已匯入此工作譯稿全部 36 章；英文待審校，中文 AI 初稿已齊。數碼 Geʽez 底本有 11 處節末缺文，保留英文缺文提示；全章匯入不代表原文完整或譯文已核定。 本版現存中文 AI 初稿已齊：36/36 章、756/756 節，待人工審校。保留底本 11 處節末缺文提示，未補寫失落文字；英文仍待獨立審校。",
    "chinesePending": false,
    "partial": false,
    "englishReviewPending": true,
    "availabilityNote": "本版現存中文 AI 初稿已齊：36/36 章、756/756 節，待人工審校。保留底本 11 處節末缺文提示，未補寫失落文字；英文仍待獨立審校。",
    "sourceIncomplete": true,
    "chineseDraft": true
  },
  {
    "id": "2-meqabyan",
    "name": "埃塞俄比亞馬加比二書",
    "english": "2 Meqabyan",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "與希臘傳統《馬加比書》不同。已匯入此 Wikisource 社群譯本全部 21 章；英文待審校。2026-12-28 核查：刪除提議指出未附適當語言 Wikisource 的原文掃描；不能據此聲稱譯文已核定。尚未逐節對照 Geʽez 底本；保留來源省略及編號，不用其他譯本補寫。 來源跳過 16:9、21:9；保留跳號，尚不能確定是缺文還是編號問題。 本版現存中文 AI 初稿已齊：21/21 章、421/421 節，待人工審校。保留來源 16:9、21:9 跳號及特殊讀法，未補寫缺文；英文仍待獨立審校。",
    "chinesePending": false,
    "partial": false,
    "englishReviewPending": true,
    "availabilityNote": "本版現存中文 AI 初稿已齊：21/21 章、421/421 節，待人工審校。保留來源 16:9、21:9 跳號及特殊讀法，未補寫缺文；英文仍待獨立審校。",
    "sourceNumberingGaps": true,
    "chineseDraft": true
  },
  {
    "id": "3-meqabyan",
    "name": "埃塞俄比亞馬加比三書",
    "english": "3 Meqabyan",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "與希臘傳統《馬加比書》不同。已匯入此 Wikisource 社群譯本全部 10 章；英文待審校。2026-12-28 核查：刪除提議指出未附適當語言 Wikisource 的原文掃描；不能據此聲稱譯文已核定。尚未逐節對照 Geʽez 底本；保留來源省略及編號，不用其他譯本補寫。 本版中文 AI 初稿已齊：10/10 章、208/208 節，待人工審校。保留來源特殊讀法及省略標記；英文仍待獨立審校。",
    "chinesePending": false,
    "partial": false,
    "englishReviewPending": true,
    "availabilityNote": "本版中文 AI 初稿已齊：10/10 章、208/208 節，待人工審校。保留來源特殊讀法及省略標記；英文仍待獨立審校。",
    "chineseDraft": true
  },
  {
    "id": "4-baruch",
    "name": "巴錄四書（埃塞俄比亞傳統）",
    "english": "4 Baruch / Rest of the Words of Baruch",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "來源自述由 IAM Divine Word Restoration Project 的 Geʽez 數碼文本新譯；9 章、142 個來源編輯段號，並非通行節號。未經本專案逐段核對 Geʽez 或獨立學術審校；不可當作已核定的教會英譯本。與既有亞美尼亞 1901 年版分開，不混合正文。 英文待審校；中文後補。",
    "partial": false,
    "chinesePending": true,
    "englishReviewPending": true,
    "availabilityNote": "已收錄 9 章英文工作譯稿（來源稱譯自 Geʽez）；英文待審校，中文後補。來源底本有非商業使用限制，詳見來源說明。"
  },
  {
    "id": "josippon",
    "name": "約瑟本古利安書",
    "english": "Josippon / Yosëf wäldä Koryon",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "採來源於 2026-12-15 更正後的 75 個編輯章、637 個編輯段，原抄本為八部分、沒有這些章段號。來源自述底本為 British Library Or. 824 ff. 3r–135r，參照 Strasbourg Éthiop. 5 及 Or. 822；舊版誤收的 104 章 Sawiros 神學文集未匯入。來源承認第 60–65 章曾替換首輪填充文字，Or. 824 的 f. 67v 附近可能有抄寫跳頁，全文逐句校勘仍待完成；保留目前譯文的疑讀及未讀提示。底本辨識與翻譯準確度尚待本專案獨立核查。 英文待審校；中文後補。",
    "partial": false,
    "chinesePending": true,
    "englishReviewPending": true,
    "availabilityNote": "已收錄 75 個編輯章英文工作譯稿（來源稱依 Or. 824）；英文待審校，中文後補。來源曾更正錯誤書目，抄本及譯文仍待獨立核查。"
  },
  {
    "id": "sinodos-sirate-tsion",
    "name": "教會規章文集（Sinodos）：錫安規章",
    "english": "Sirate Tsion / Order of Zion",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "來源稱由 Beta maṣāḥǝft 的 Geʽez 文本 LIT2673CanonsAscension 新譯，含三十條規章。此處保留來源 Sinodos 第 38–42 章的五個編輯閱讀單元及 72 段；五個單元不是五條規章，亦不是傳統原書章數。 原文對應與英文翻譯未經本專案獨立學術核查。英文待審校；中文初稿已齊，待人工審校。",
    "partial": false,
    "chinesePending": false,
    "englishReviewPending": true,
    "availabilityNote": "英文工作譯稿已收錄；5 個閱讀單元、72 段已有 AI 中文初稿，含三十條規章。中英文均待獨立審校；中文依來源採 CC BY-SA 4.0。",
    "chineseDraft": true
  },
  {
    "id": "sinodos-tizaz",
    "name": "教會規章文集（Sinodos）：誡命書",
    "english": "Tizaz / Te’ezaz",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "partial": false,
    "chinesePending": false,
    "availabilityNote": "現存中文 AI 初稿已齊：75/75 個閱讀單元、227/227 段，包含開首問候、第 1–72 條（兩處第 40 條）及末尾 13 篇禱文；中文待人工審校，英文待獨立學術審校。保留原版缺文、省略及傳本差異。",
    "catalogNote": "教會規章文集（Sinodos）四部分之一。採 Horner 埃塞俄比亞文本英譯，保留其規條定位；不混用同冊其他語言版本。 現存中文 AI 初稿已齊：75/75 個閱讀單元、227/227 段，包含開首問候、第 1–72 條（兩處第 40 條）及末尾 13 篇禱文；中文待人工審校，英文待獨立學術審校。保留原版缺文、省略及傳本差異。",
    "chineseDraft": true
  },
  {
    "id": "sinodos-gitsew",
    "name": "教會規章文集（Sinodos）：規章釋義（Gitsew，暫譯）",
    "english": "Gitsew / Gessew",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "來源稱由 W. Fell《Canones apostolorum Aethiopice》（1871）的 Geʽez 文本新譯，含 56 條及結語（第 57 單元），共 165 段。這不是 Schodde 1885 年歷史英譯；來源只稱以 Schodde 核對編號。 原文對應與英文翻譯未經本專案獨立學術核查。英文待審校。第 1–45 條及開首已有中文 AI 初稿：45/57 個閱讀單元、112/165 段，待人工審校；餘下 12 單元、53 段中文後補。中文採 Verses Across 的 CC BY-SA 4.0 英譯，與現有 Aingel 英文版本不同；未核定兩者全書傳本對應。",
    "partial": false,
    "chinesePending": true,
    "englishReviewPending": true,
    "availabilityNote": "第 1–45 條及開首已有中文 AI 初稿：45/57 個閱讀單元、112/165 段，待人工審校；餘下 12 單元、53 段中文後補。中文採 Verses Across 的 CC BY-SA 4.0 英譯，與現有 Aingel 英文版本不同；未核定兩者全書傳本對應。",
    "chineseDraft": true
  },
  {
    "id": "sinodos-abtilis",
    "name": "教會規章文集（Sinodos）：教會法規（Abtilis，暫譯）",
    "english": "Abtilis / Abtelis",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "來源稱由 Beta maṣāḥǝft 的 Geʽez 文本 LIT2677ACABt1 新譯，含八十一條使徒規條。此處保留來源 Sinodos 第 43–49 章的七個編輯閱讀單元及 83 段；七個單元不是七條規條，亦不是傳統原書章數。 原文對應與英文翻譯未經本專案獨立學術核查。英文待審校；中文初稿已齊，待人工審校。",
    "partial": false,
    "chinesePending": false,
    "englishReviewPending": true,
    "availabilityNote": "已收錄 7 個閱讀單元（來源第 43–49 章）、83 段英文及中文 AI 初稿，含開首、81 條法規及結語。第 3 條來源斷文保留；英文與中文均待獨立審校。中文衍生文本採 CC BY-SA 4.0。",
    "chineseDraft": true
  },
  {
    "id": "ethiopic-covenant-1",
    "name": "盟約書上卷（埃塞俄比亞傳統）",
    "english": "Ethiopic Book of the Covenant I",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "採來源所稱由 BnF Éthiopien d’Abbadie 51 ff. 78ra–113va 新譯，並參照 d’Abbadie 90、199 的 Geʽez 形式；不是 Cooper／Maclean 1902 年敘利亞文版。保留來源 60 章編排及 [?] 疑讀；來源稱有 237 處疑讀。第 32 章只有來源編輯註，稱相關內容在第 31 章，沒有獨立正文；該註清楚標示為註，不作經文節數。共 534 個正文段及 1 項編輯註。抄本對應與英譯仍待獨立審校。 英文待審校；中文後補。",
    "partial": false,
    "chinesePending": true,
    "englishReviewPending": true,
    "availabilityNote": "已收錄 60 章編排的英文工作譯稿，保留 237 處 [?] 疑讀；第 32 章只有來源編輯註，正文在第 31 章。英文待審校，中文後補。"
  },
  {
    "id": "ethiopic-covenant-2",
    "name": "盟約書下卷（埃塞俄比亞傳統）",
    "english": "Ethiopic Book of the Covenant II",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "按來源的 62 章編排收錄：第 1–11 章是從 Guerrier／Grébaut 1913 年法文《加利利遺訓》新譯；第 12–62 章採 M. R. James 1924 年《使徒書信》英譯。後者涉及科普特及埃塞俄比亞傳本，不能說成全書直接由 Geʽez 翻譯。此來源編排與埃塞俄比亞《盟約書》下卷的完整對應尚待獨立核對。共 212 個來源段號，保留括注及版本差異。 英文待審校。所選來源編排的中文 AI 初稿已齊：62/62 個閱讀章、212/212 段，待人工審校。第 1–11 章直接依 Guerrier 1913 年公版法譯；第 12–62 章依 James 1924 年公版英譯。現有第 1–11 章 Aingel 英譯的中文改作授權仍待確認，本中文未以該英譯為底本。初稿已齊不代表傳本對應或缺文已核定。",
    "partial": false,
    "chinesePending": false,
    "englishReviewPending": true,
    "availabilityNote": "所選來源編排的中文 AI 初稿已齊：62/62 個閱讀章、212/212 段，待人工審校。第 1–11 章直接依 Guerrier 1913 年公版法譯；第 12–62 章依 James 1924 年公版英譯。現有第 1–11 章 Aingel 英譯的中文改作授權仍待確認，本中文未以該英譯為底本。初稿已齊不代表傳本對應或缺文已核定。",
    "chineseDraft": true
  },
  {
    "id": "ethiopic-clement",
    "name": "革利免書（埃塞俄比亞傳統）",
    "english": "Ethiopic Clement / Qälëmentos",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "catalogNote": "來源以 94 個編輯章收錄所稱七卷，共 1150 個編號條目（包括末尾三段抄寫跋語）。第 1–43 章採 Verses Across 從 Grébaut 法文製作的 AI 英譯（第一、二卷及第三卷前十章）；第 44–94 章是 Aingel 從 BnF Éthiopien d’Abbadie 78 ff. 104v–206v 所作新譯，僅用一個抄本，未校合第二抄本，也未參照 Bausi 1992 年譯本。正文保留 1028 處 [?] 疑讀；不能視為已核定完整譯本。不是《革利免前書》或《革利免後書》。 原文對應與英文翻譯未經本專案獨立學術核查。英文待審校；中文部分已譯。 中文已有第 1–43 章，共 43/94 個編輯章、552/1150 段 AI 初稿，待人工審校；餘下 51 章、598 段中文後補。第 1–43 章英譯為 CC0；第 44–94 章翻譯授權待確認，本次原擬處理的第 44–46 章亦暫緩。",
    "partial": false,
    "chinesePending": true,
    "englishReviewPending": true,
    "availabilityNote": "中文已有第 1–43 章，共 43/94 個編輯章、552/1150 段 AI 初稿，待人工審校；餘下 51 章、598 段中文後補。第 1–43 章英譯為 CC0；第 44–94 章翻譯授權待確認，本次原擬處理的第 44–46 章亦暫緩。",
    "chineseDraft": true
  },
  {
    "id": "ethiopic-didascalia",
    "name": "教誨書（埃塞俄比亞傳統）",
    "english": "Ethiopic Didascalia",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "partial": false,
    "availabilityNote": "本版現存正文的中文 AI 初稿已齊：正文導言及第 I–XXII 節，共 23 個閱讀單元、204 個閱讀片段，待人工審校。原版第 XVI 節及末尾缺文保留；初稿已齊不代表失落原文已補全。",
    "catalogNote": "本版現存正文的中文 AI 初稿已齊：正文導言及第 I–XXII 節，共 23 個閱讀單元、204 個閱讀片段，待人工審校。原版第 XVI 節及末尾缺文保留；初稿已齊不代表失落原文已補全。 英文已收錄本版全部現存正文，獨立審校仍待完成。",
    "chinesePending": false,
    "englishReviewPending": true,
    "sourceIncomplete": true,
    "chineseDraft": true
  },
  {
    "id": "ethiopic-didascalia-harden-1920",
    "name": "教誨書（Harden 1920 年版）",
    "english": "Ethiopic Didascalia — Harden 1920",
    "category": "埃塞俄比亞正教會增收書卷",
    "available": true,
    "chinesePending": false,
    "partial": false,
    "availabilityNote": "本版現存正文的中文 AI 初稿已齊：43/43 章、870/870 段，待人工審校。保留原版缺文、疑讀及校勘標記；初稿完成不代表失落原文已補全。",
    "catalogNote": "已收錄 Harden 1920 年版正文全 43 章，共 870 個閱讀段落，均已有 AI 輔助逐頁掃描校對稿（印刷頁 1–188）。保留原版缺文、疑讀及校勘標記；完整掃描校對不代表底本無缺文或已完成獨立學術審校。序言、腳註、附加註釋及頁 188 獨立抄寫跋語不計入正文章節。英文待獨立審校。英文正文 43 章、870 段已有掃描校對稿；本版現存正文的中文 AI 初稿已齊：43/43 章、870/870 段，待人工審校。保留原版缺文、疑讀及校勘標記；初稿完成不代表失落原文已補全。英文仍待獨立學術審校。與 Platt 1834 年版分開，不直接套用其中文或章節編排。",
    "englishReviewPending": true,
    "chineseDraft": true
  },
  {
    "id": "life-of-adam-and-eve",
    "chapterTitlesStandalone": true,
    "name": "亞當和夏娃生平",
    "english": "Life of Adam and Eve",
    "category": "舊約次經／偽經"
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
    "id": "history-of-moses-armenian-issaverdens-1901",
    "name": "摩西故事（亞美尼亞傳本，1901）",
    "english": "History of Moses — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": false,
    "chapterTitlesStandalone": true,
    "availabilityNote": "英文已收錄；全部 22 個閱讀段落已有 AI 中文初稿，待人工審校。",
    "catalogNote": "Issaverdens 1901 年亞美尼亞《The History of Moses》，印刷頁 165–175；獨立偽經故事參考文本，與《摩西遺訓》分開，不計作埃塞俄比亞待補正典書卷。",
    "chineseDraft": true
  },
  {
    "id": "king-solomon-armenian-issaverdens-1901",
    "name": "所羅門王記（亞美尼亞傳本，1901）",
    "english": "Concerning King Solomon — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": false,
    "chapterTitlesStandalone": true,
    "availabilityNote": "英文已收錄；全部 3 個閱讀段落已有 AI 中文初稿，待人工審校。",
    "catalogNote": "Issaverdens 1901 年亞美尼亞短篇，印刷頁 209–210。與《所羅門書卷記》及《女王與所羅門問答》分開收錄；不是埃塞俄比亞待補書卷。",
    "chineseDraft": true
  },
  {
    "id": "questions-queen-solomon-armenian-1901",
    "name": "女王與所羅門問答（亞美尼亞傳本，1901）",
    "english": "Questions of the Queen and Answers of Solomon — Issaverdens 1901",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": false,
    "chapterTitlesStandalone": true,
    "availabilityNote": "英文已收錄；全部 27 個閱讀段落已有 AI 中文初稿，待人工審校。底本五處缺文保留。",
    "catalogNote": "Issaverdens 1901 年亞美尼亞傳本問答篇。原版有五處省略，缺文保留為 […]；章段號為編輯導覽。此作品不計作埃塞俄比亞正典待補書卷。",
    "sourceIncomplete": true,
    "chineseDraft": true
  },
  {
    "id": "books-of-solomon-armenian-issaverdens-1901",
    "name": "所羅門書卷記（亞美尼亞傳本，1901）",
    "english": "Concerning the Books of Solomon — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": false,
    "chapterTitlesStandalone": true,
    "availabilityNote": "英文已收錄；全部 14 個閱讀段落已有 AI 中文初稿，待人工審校。",
    "catalogNote": "Issaverdens 1901 年亞美尼亞《Concerning the Books of Solomon》，原書 I、II 部分。與《所羅門詩篇》《所羅門智訓》不同，亦非埃塞俄比亞正典待補卷。",
    "chineseDraft": true
  },
  {
    "id": "psalms-of-solomon",
    "name": "所羅門詩篇",
    "english": "Psalms of Solomon",
    "category": "舊約次經／偽經"
  },
  {
    "id": "short-history-elias-armenian-issaverdens-1901",
    "name": "先知以利亞小史（亞美尼亞傳本，1901）",
    "english": "A Short History of the Prophet Elias — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": false,
    "chapterTitlesStandalone": true,
    "availabilityNote": "此傳本英文已收錄；全部 69 個閱讀段落已有 AI 中文初稿，待人工審校。原版數字差異及異常措辭保留。",
    "catalogNote": "Issaverdens 1901 年亞美尼亞短篇，印刷頁 225–240。原文不分章節；頁 241 起的約拿篇另列。此參考作品不計作埃塞俄比亞正典待補書卷。",
    "chineseDraft": true
  },
  {
    "id": "martyrdom-of-isaiah",
    "name": "以賽亞殉道記",
    "english": "Martyrdom of Isaiah",
    "category": "舊約次經／偽經"
  },
  {
    "id": "prophecy-of-jeremiah-to-pashur-james-1920",
    "name": "耶利米對巴施戶珥的預言（James 1920）",
    "english": "Prophecy of Jeremiah to Pashur — James 1920",
    "category": "舊約次經／偽經",
    "available": true,
    "partial": false,
    "chinesePending": false,
    "chapterTitlesStandalone": true,
    "availabilityNote": "英文已收錄；全部 1 個閱讀段落已有 AI 中文初稿，待人工審校。",
    "catalogNote": "埃塞俄比亞耶利米相關附錄的歷史英譯參考，採 James 1920 頁 62；不是獨立正典書卷。Geʽez 原文、抄本異文與現行編排待核對。",
    "chineseDraft": true
  },
  {
    "id": "2-baruch",
    "name": "巴錄二書",
    "english": "2 Baruch",
    "category": "舊約次經／偽經"
  },
  {
    "id": "4-baruch-armenian-issaverdens-1901",
    "name": "巴錄四書（亞美尼亞傳本，1901）",
    "english": "4 Baruch — Armenian recension (Issaverdens 1901)",
    "category": "舊約次經／偽經",
    "available": true,
    "chinesePending": false,
    "partial": false,
    "chapterTitlesStandalone": true,
    "availabilityNote": "此傳本英文已收錄；全部 56 個閱讀段落已有 AI 中文初稿，待人工審校。原版數字差異及異常措辭保留。",
    "catalogNote": "Issaverdens 1901 年版第一篇（MS 345），獨立參考版本；不是埃塞俄比亞傳本的替代文本，也不另計一部待補作品。",
    "chineseDraft": true
  },
  {
    "id": "2-esdras",
    "name": "以斯拉續篇下卷",
    "english": "2 Esdras",
    "category": "舊約次經／偽經"
  },
  {
    "id": "sibylline-oracles-3",
    "name": "西卜神諭篇卷三",
    "english": "Sibylline Oracles, Book 3",
    "category": "舊約次經／偽經"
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
    "id": "apocryphon-of-john",
    "name": "約翰密傳",
    "english": "Apocryphon of John / Secret Book of John",
    "category": "新約次經／偽經",
    "available": true,
    "chinesePending": false,
    "catalogNote": "已收錄 Zinner／Mattison 公版英譯的 Codex II 欄（含來源共用 II & IV 段落），21 個編輯單元；中文初稿已齊。 所選版本的中文 AI 初稿已齊：21/21 單元、279/279 段，待人工審校。保留補文、缺文、來源跳號及抄本頁碼；初稿已齊不表示抄本缺文已補全。",
    "availabilityNote": "所選版本的中文 AI 初稿已齊：21/21 單元、279/279 段，待人工審校。保留補文、缺文、來源跳號及抄本頁碼；初稿已齊不表示抄本缺文已補全。",
    "chineseDraft": true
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
    "id": "war-scroll",
    "referenceUrl": "https://www.qumran.org/js/qumran/hss/1qm",
    "catalogNote": "已收錄使用者提供的英文 HTML，按 1QM 第 1–19 欄及行號閱讀；保留缺文與來源拼寫，未另作中文翻譯。",
    "name": "戰卷",
    "english": "War Scroll",
    "category": "典外書卷"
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
