# 待匯入英文來源（2026-12-25）

依使用者要求先下載英文，中文後補。此目錄是原始來源保存區。《約翰密傳》已轉成英文閱讀資料，中文未完成；Harden 版已匯入開首七章；《巴錄四書》仍待版本核對。

| 檔案 | 內容與下一步 |
| --- | --- |
| apocryphon-of-john-zinner.json | Zinner／Mattison 公版《約翰密傳》；21 個來源編輯單元，保留四份抄本對照結構與缺文標記。已選取 Codex II 所在欄，匯入 21 單元、279 段英文；中文後補。 |
| ethiopic-didascalia-harden-1920.txt | Harden 1920 年《教誨書》43 章完整版本的原始 OCR，包含前後附屬材料。開首七章已對照掃描校正，另設 1920 年版英文閱讀檔；其餘 36 章待補，與 Platt 1834 年版分開處理。 |
| 4-baruch-kraft-1987.html | CATSS《巴錄四書》長、短版本英文參考資料。需核對埃塞俄比亞傳本，不能直接冒充該版本。完整保留來源頁首的非商業使用條件。 |

`manifest.json` 記錄下載來源、版次、檔案大小、SHA-256 及使用條件。兩份 Other Gospels HTML 為來源／授權說明快照，不是正文；不下載或執行其外部程式。Zinner 公版計畫與頁面另列的 Davies 保留權利譯本須區分。

來源內容不自動適用專案程式碼授權。《約翰密傳》英文匯入程式為 `scripts/import_apocryphon_of_john.py`；中文依使用者指示暫緩。

## 追加下載（2026-12-26）

- `sinodos-horner-1904.txt`：George Horner 1904 年《使徒規章》全書 OCR，含埃塞俄比亞、阿拉伯、撒希迪等版本；供 Sinodos《誡命書》（Te’ezaz）核對及選取英文正文；開首、全部編號規條（含 40a、40b）及末尾 13 篇禱文已依掃描核對匯入，本版英文已齊，中文後補。
- `3-meqabyan-wikisource.html`：10 章《埃塞俄比亞馬加比三書》英文候選頁，修訂 16044811。頁尾標示 CC BY-SA 4.0；頁面有刪除提議，譯文來源仍須核實，不能當作已核定經文。完整原頁及貢獻者歷史連結保留；未發布到閱讀器。

兩份檔案的 URL、版次、大小、SHA-256 和限制見 manifest。中文後補。下一步優先核對 Horner 的 Te’ezaz 英文頁界；馬加比三書先完成來源及刪除提議核查。

- `issaverdens-1901.txt`：1901 年全書原始 OCR，含多篇作品及左右頁混排，不能直接作閱讀正文。已另依掃描校對第一篇亞美尼亞 Baruch/Jeremiah 短傳本（左頁、偶數頁 254–280），56 段英文完整匯入；中文後補，埃塞俄比亞傳本仍待核對。來源及雜湊見 manifest。

- `lost-apocrypha-james-1920.txt`：由 James 1920 全書掃描 PDF 的文字層抽出，換頁以 form feed 分隔。已校對頁 62 的《耶利米對巴施戶珥的預言》引文並匯入 1 段英文；中文後補。其餘文字未校對，並非全部已匯入。來源 URL、擷取方式及 SHA-256 見 manifest。

- `issaverdens-1901.txt` 另已校對並匯入《The History of Moses》（印刷頁 165–175）全文，22 段英文；中文後補。與《摩西遺訓》分開，詳見 manifest 的 additionalReaderEditions。

- `issaverdens-1901.txt` 另已匯入女王與所羅門問答篇（印刷頁 211–215），27 段英文；原版五處省略保留為 […]，中文後補。見 manifest 的 additionalReaderEditions。

- `issaverdens-1901.txt` 另含已匯入的《Concerning the Books of Solomon》Part I、II（頁 216–220），共 14 段英文；中文後補，見 manifest 的 additionalReaderEditions。

- `issaverdens-1901.txt` 另已校對匯入《Concerning King Solomon》（正文頁 209–210），3 段英文，中文後補；見 manifest additionalReaderEditions。

- `issaverdens-1901.txt` 另已匯入《A Short History of the Prophet Elias》（印刷頁 225–240），69 段英文；頁 241 起的 Jonah 篇未混入，中文後補。見 manifest additionalReaderEditions。

## 2026-12-28 候選來源盤點

- `1-meqabyan-wikisource.txt`：只含第 1–7 章，並非完整書卷；來源修訂 ID 未保存，已記錄檔案雜湊。
- `2-meqabyan-wikisource-16044810.txt`：固定修訂 16044810，列有第 1–21 章。
- 上述兩份與既存三書候選頁均有刪除提議，須核查原譯、貢獻者及授權。尚未匯入閱讀器，中文後補。詳情與下載 URL 見 manifest。

## 馬加比三卷現已匯入（2026-12-28）

以上候選來源紀錄保留歷史狀態。最新閱讀器採用：第一卷 `meqabyan-biblical-record/` 的 36 章 HTML；第二卷固定修訂 16044810；第三卷新增固定修訂 16044811 原始 Wiki 文本。全部章已匯入，共 67 章／1385 條目，三卷均英文待審校、中文後補。第一卷有 11 處節末缺文；第二卷有兩處跳號。第一卷原 Wikisource 7 章候選稿未匯入或混用。

署名、CC BY-SA 4.0 授權與限制見 `SOURCES.md` 及各閱讀檔 source；每個來源檔 URL、大小與 SHA-256 見 `meqabyan-import-sources.json`。`meqabyan-deletion-discussion.html` 記錄 Wikisource 因未附原文掃描而提出刪除的討論。檔案僅作來源快照，不執行 HTML 內程式。匯入器：`scripts/import_meqabyan.py`。
