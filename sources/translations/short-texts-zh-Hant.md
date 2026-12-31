# 短篇正體中文翻譯記錄

### 短篇中文翻譯首批（2026-12-30）

依已校對公版英譯自行翻譯五篇：耶利米對巴施戶珥的預言（1 段）、所羅門王記（3 段）、所羅門書卷記（14 段）、摩西故事（22 段）、女王與所羅門問答（27 段），共 67 段。全部為 AI 中文初稿，待人工審校，未直接核對原語抄本。保留中英章段 ID 及每段英文 SHA-256。女王問答五處 […] 保留；古代宇宙觀、異常措辭及摩西故事的人名、年數按來源保留。翻譯已齊只指選定來源已收錄正文，不代表失傳文獻完整重建。清單改標「中文初稿待審校」，不再標這五篇「中文後補」。

譯稿位於 static/data/<book-id>.zh-Hant.json；逐段 englishTextSha256 用於偵測英文後續改動。

### 短篇中文翻譯第二批（2026-12-30）

完成《巴錄四書》（亞美尼亞 Issaverdens 1901 傳本）56 段及《先知以利亞小史》69 段，共 125 段中文 AI 初稿，待人工審校。保持原章段 ID 及每段英文 SHA-256。巴錄傳本六十／六十六年、我父裝飾的那位及原版未閉合引語保留；以利亞傳本八百／八百五十、四百加四百等數字不調和。非吉茲文或亞美尼亞原文直譯，不與埃塞俄比亞《巴錄四書》混用。清單已改標中文初稿待審校。

## 資訊視窗資料表

新增翻譯或更新書目／來源狀態後，執行 `python3 scripts/build_book_info.py` 更新 `static/data/book-info.json`；可用 `python3 scripts/build_book_info.py --check` 檢查是否同步。資訊視窗使用此精簡資料顯示全部書目的版本、來源、授權和審校狀態，不必載入所有經文。

### 錫安規章中文初稿（2026-12-31）

完成 sinodos-sirate-tsion 全部 5 個來源閱讀單元（38–42）、72 段中文 AI 初稿，其中規章一至三十位於 39–41。未直接核對 Geʽez，英文工作譯稿和中文均待獨立審校。保留來源人地名、規章、曆法敘述及段號。每段記錄英文 SHA-256。依本地來源聲明快照 sources/pending-english/aingel-remaining/sources.html 的明示 share-alike，保留 Cory Brent / Aingel Chronicles 與 Beta maṣāḥǝft（Hiob-Ludolf-Zentrum für Äthiopistik, Universität Hamburg；LIT2673CanonsAscension）署名，中文衍生文本採 CC BY-SA 4.0：https://creativecommons.org/licenses/by-sa/4.0/ 。本次嘗試線上開啟來源失敗，授權依據是先前已保存的來源聲明，不宣稱本日已重新核實線上條款。

### 教會法規中文初稿（2026-12-31）

完成 sinodos-abtilis 全部 7 個來源閱讀單元（43–49）、83 段中文 AI 初稿，包含開首、81 條法規及結語。保留章段 ID、每段英文 SHA-256 及第 3 條來源斷文；語意不明的英文暫譯並保留疑義，未直接核對 Geʽez，英文和中文均待獨立審校。資訊視窗已同步翻譯狀態，書名清單不附審校標籤。

授權依據為已保存的 sources/pending-english/aingel-remaining/sources.html 明示 share-alike；保留 Cory Brent / Aingel Chronicles 及 Beta maṣāḥǝft（Hiob-Ludolf-Zentrum für Äthiopistik, Universität Hamburg；LIT2677ACABt1）署名。中文衍生文本採 CC BY-SA 4.0：https://creativecommons.org/licenses/by-sa/4.0/ 。本次依本地來源快照，未重新核實線上條款。

### Platt 教誨書第 IV 節中文初稿（2026-12-31）

新增第 IV 節 13 個閱讀片段（印刷頁 34–46），依所收錄 1834 年公版英譯製作正體中文 AI 初稿，待人工審校，未直接核對 Geʽez。保留跨頁未完句、原引文異讀與段號，每個新增片段記錄英文 SHA-256。中文累計導言及 I–IV：104/204 片段；V–XXII 共 18 節、100 片段待補。保留原有授權說明，未混用 Harden 版。

### Platt 教誨書第 V 節中文初稿（2026-12-31）

新增第 V 節 13 個閱讀片段，依所收錄 1834 年公版英譯製作正體中文 AI 初稿，待人工審校，未直接核對 Geʽez。保留跨頁分段、異讀、段號及每段英文 SHA-256；「使自己像驢」、贖價五十舍客勒與二十俄波勒不按常見聖經版本改寫。against m、游離符號及孤立 I 的處理已記於中文 translationNote，英文未改。中文累計導言及 I–V：117/204 片段；VI–XXII 共 17 節、87 片段待補。沿用原有授權說明，未混用 Harden 版。
