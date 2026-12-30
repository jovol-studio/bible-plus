# 待匯入英文來源（2026-12-25）

依使用者要求先下載英文，中文後補。此目錄是原始來源保存區。《約翰密傳》已轉成英文閱讀資料，中文未完成；Harden 版已匯入開首七章；《巴錄四書》仍待版本核對。

| 檔案 | 內容與下一步 |
| --- | --- |
| apocryphon-of-john-zinner.json | Zinner／Mattison 公版《約翰密傳》；21 個來源編輯單元，保留四份抄本對照結構與缺文標記。已選取 Codex II 所在欄，匯入 21 單元、279 段英文；中文後補。 |
| ethiopic-didascalia-harden-1920.txt | Harden 1920 年《教誨書》43 章完整版本的原始 OCR，包含前後附屬材料。開首七章已對照掃描校正，另設 1920 年版英文閱讀檔；其餘 36 章現採 Aingel 轉錄匯入，仍待逐頁校對；與 Platt 1834 年版分開處理。 |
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

## Aingel Chronicles 英文工作／來源版本（2026-12-28）

`aingel-ethiopic/` 保存 Standard 版巴錄四書 9 章、Josippon 75 章及盟約書上／下卷 60／62 章，以及首頁散布聲明和來源頁。已匯入現有四個閱讀項目，英文待審校、中文後補。盟約書上卷第 32 章只有來源編輯註，非經文；保留 237 處疑讀。來源的 Josippon 及 Covenant 曾更正錯置版本，本次採目前更正後版本並保留限制。完整版次與權利說明見 SOURCES.md，4 Baruch 底本具非商業限制；不能把新英譯一概視為公版。每頁 URL、大小及雜湊見該目錄 manifest.json。只保存文字 HTML，不執行其中程式或擷取音樂。

## 餘下埃塞俄比亞英文來源（2026-12-28）

`aingel-remaining/` 保存 Sinodos 38–49、Gessew 1–57、Qalementos 1–94、Didascalia 1–43 的文字 HTML（206 頁），另有來源目錄、轉載聲明及 Verses Across CC0 授權紀錄。未下載音樂、錄音、腳本或連結資產。逐檔 URL、SHA-256 及大小見同目錄 `manifest.json`。

`python3 scripts/import_remaining_ethiopic.py --check` 核對四份新閱讀檔；`python3 scripts/import_ethiopic_didascalia_harden.py --check` 核對 Harden 全 43 章（前七章原校對稿保持不變）。HTML 第 94 章的重啟段號保留於 `sourceNumber`，末三段抄寫跋語另標 `sourcePart`。所有新譯／新增轉錄待審校，中文後補。

## Platt 1834 年版英文續補

`ethiopic-didascalia-platt-1834.txt` 保存與首批匯入相同 SHA-256 的 IA OCR。`platt-1834/english-pages-34-131.json` 保存同一 PDF 的 98 頁英文區域，節標題／分界與末尾截斷經掃描核對，正文仍待逐字校對。`platt-1834/manifest.json` 記錄來源及雜湊。

閱讀器新增 IV–XXII 共 113 個按頁片段，全版 23 閱讀單元、204 條目；原有 91 段中英對照不變。`python3 scripts/import_ethiopic_didascalia.py --check` 可驗證。中文後補，底本缺尾保留。

Platt 後續校對：XIII、XIV、XVII、XIX、XXI、XXII 六節的 12 個閱讀片段已逐段對照同一掃描，修正 18 處 OCR 字詞、大小寫及標點；記錄在 `sources/reviewed-english/platt-1834-short-sections.json`，含原文雜湊與校正全文。原始 OCR 快照不變。其餘新增 13 節仍待校對，所有中文後補；這是 AI 輔助掃描校對，仍待獨立學術審校。

Platt 第二批續校：IX、XI、XV、XVI、XVIII 已核對，連同首批共 11 節、27 個閱讀片段，尚餘 IV–VIII、X、XII、XX 八節待校對。已恢復頁 120 原印六個星號缺文標記並移除頁 89 的印張記號 N；保留原印 dose、atisfy。另修正首批頁 116 Institution 的大小寫及頁 125 Amen 前標點。最新校對檔共 41 項有效修改，來源雜湊同步更新；原始 OCR、閱讀定位及中文正文不變。

### Platt 第三批掃描校對（2026-12-29）

本批核對 IV–VIII（印刷頁 34–88），共 57 個閱讀片段，記錄 135 項修正，包括 OCR 誤字、引語標點，以及混入正文的印張記號。頁 83 的 believe 曾被誤讀為 behave；依掃描恢復原文。保留頁 50 原印 against m 及頁 88 的 much more then our friends，不補寫或現代化原版措辭。

新增部分累計 16 節、84 個閱讀片段完成 AI 輔助掃描校對，校對檔共 176 項修改；尚餘 X、XII、XX 三節（29 個閱讀片段）待核對。全版仍為 23 個閱讀單元、204 條目，原有 91 段中文與閱讀定位保留，新增中文後補。原版缺文標記保留，仍待獨立學術審校；不表示其他版本或全庫已校對完成。

### Platt 餘下三節掃描校對（2026-12-29）

已核對 X、XII、XX（印刷頁 90–103、105–114、125–129），共 29 個閱讀片段、59 項修正。修正 Church、likeness、service、appointed、trust、publicans、wizards、widow、Elias、labour、barns 等 OCR 誤讀與引語標點，移除頁 113 混入正文的印張記號 Q。保留原版 Fifteen Prophets、Adonias、Elias / Hazael 等歷史措辭，未以其他聖經版本改寫。

至此新增 IV–XXII 共 19 節、113 個閱讀片段均完成 AI 輔助逐頁掃描校對，累計 235 項修正；原有導言及 I–III 的 91 段校對稿保留。全版仍為 23 個閱讀單元、204 條目，閱讀定位及原有中文正文不變，新增中文後補。原版缺文標記保留，獨立學術審校仍待完成。Harden 版 VIII–XLIII 及其他待審譯本仍未完成校對，不能視為全庫英文校對完成。

### Harden 第 VIII 章掃描校對（2026-12-29）

已依原版印刷頁 47–52 核對 VIII 的 29 個閱讀片段，修訂其中 17 個片段。補回原來源轉錄漏掉的整頁 48 及頁 49 前半正文，加入原有第 1 段；修復頁 52 Moses was called the god of Pharaoh 一句的錯置次序，以及跨頁斷字、腳註號污染與 OCR 標點。保留全部 29 個段號，片段仍可跨句閱讀；復原 [ii., 26.]–[ii., 30.] 對照標記、(?) 及 † He †，不補入腳註內容或改寫原版措辭。

目前 I–VIII 共 8 章、105 段已有掃描校對稿，尚餘 IX–XLIII 共 35 章、765 段。全版仍為 43 章、870 段，原 I–VII 及其他章的正文未改動。AI 輔助掃描校對不等於獨立學術或 Geʽez 原文審校；中文後補。原始來源快照保留，修正記錄及來源頁碼見 `sources/reviewed-english/harden-1920-additional-sections.json`。

### Harden 第 IX 章掃描校對（2026-12-29）

已按印刷頁 52–58 核對第 IX 章全部 37 個閱讀片段，修訂其中 24 個片段。移除誤作正文的腳註殘字 threaten, 及 them,，將相鄰正文重新分配至原有第 14、22 段，保留全部段號。補回 to-day I have begotten you 的 I、問號、[ii., 31.]–[ii., 37.] 對照標記，以及 creatures (?) 的原版疑問標記；清除上標腳註號污染並統一引號，沒有改寫歷史措辭。

I–IX 累計 9 章、142 段已有掃描校對稿，尚餘 X–XLIII 共 34 章、728 段。全版保持 43 章、870 段；本批只改第 IX 章，其他章正文及定位保留。這是 AI 輔助掃描校對，獨立學術審校及中文翻譯仍待完成。修正及頁碼記錄於 `sources/reviewed-english/harden-1920-additional-sections.json`。

### Harden 第 X 章掃描校對（2026-12-29）

已核對印刷頁 58–70 的第 X 章，57 個閱讀片段中修訂 36 個。按掃描補回五處來源轉錄缺漏：頁 59–60 的馬太自述及接納悔改者、頁 61 浪子比喻及其後教導、頁 63 論量度的句尾、頁 65 主教與執事職責，以及頁 68 審理爭議與蘇撒拿段落。補入原有第 9、13、24、32、48 段，不新增或改動閱讀段號。另修正 OCR、腳註號污染、引號及標題末尾誤逗號。

保留原版 berries、[slain]、Christian Sabbath、關於偷竊的方括號句，以及跳過 [ii., 48.]、[ii., 52.] 的對照編號；沒有以其他版本補寫原文或重編原版標記。I–X 累計 10 章、199 段已有掃描校對稿，尚餘 XI–XLIII 共 33 章、671 段。全版仍為 43 章、870 段。AI 輔助掃描校對不等於獨立學術審校；中文後補。

### Harden 第 XI 章掃描校對（2026-12-29）

已按印刷頁 70–71 核對第 XI 章全部 6 個閱讀片段，修訂其中 5 個及章標題，清除上標腳註號污染，補回 [ii., 54.] 對照標記。頁 70 耶利米引語後的原印省略點統一為 …，標記 sourceIncomplete；腳註提及的其他版本引語不補入正文。

I–XI 累計 11 章、205 段已有掃描校對稿，尚餘 XII–XLIII 共 32 章、665 段。全版仍為 43 章、870 段，其他章與全部閱讀段號不變。AI 輔助掃描校對不等於獨立學術審校；中文後補。

### Harden 第 XII 章掃描校對（2026-12-29）

已按頁 71–82 核對第 XII 章全部 58 個閱讀片段，修訂其中 29 個及章標題。補回頁 72 全頁正文與頁 80 大部分正文，分別加入原有第 2、50 段。移除誤作正文的腳註殘字 wickedly. 及 the deacons.，重新分配相鄰正文至原有第 30、37 段；58 個段號保持不變。

恢復 [ii., 55.]–[ii., 61.] 對照標記，以及 may glorify、after they have read、And when the catechumens ... departed、ye who 的 † 校勘標記。標題末尾原印省略點統一為 …。保留重複的 Abel、fifteen prophets 等原版措辭，不作猜測補寫。I–XII 累計 12 章、263 段已有掃描校對稿，尚餘 XIII–XLIII 共 31 章、607 段。全版維持 43 章、870 段；獨立學術審校及中文翻譯仍待完成。

### Harden 第 XIII 章掃描校對（2026-12-29）

已按頁 82–84 核對第 XIII 章全部 10 個閱讀片段，修訂其中 7 個。補回 [ii., 62.]、[ii., 63.] 對照標記，清除腳註號污染並統一引號，恢復 advanced (?) 的原印疑問標記。保留 salutations、He appeared wise unto himself、Fear Him 等原版措辭，不以其他版本改寫。

I–XIII 累計 13 章、273 段已有掃描校對稿，尚餘 XIV–XLIII 共 30 章、597 段。全版仍為 43 章、870 段，全部閱讀段號及其他章正文保留。這是 AI 輔助掃描校對；獨立學術審校及中文翻譯仍待完成。

### Harden 第 XIV 章掃描校對（2026-12-29）

已按頁 84–91 核對第 XIV 章全部 40 個閱讀片段，修訂其中 27 個。補回三處漏文：頁 85 的寡婦事例、頁 87 的周濟及寡婦教導、頁 90 的寡婦品格與兩個小錢段落。第 5、6 段原為誤混入的腳註，已以缺漏正文取代；第 22、23 段依掃描修復亂碼並接回下文，第 36 段補回被截去的續文。

保留全部 40 個段號，恢復 [iii., 1.]–[iii., 8.]、appoint (?) 及原印 † 校勘標記，保留 Magdelene 等原版拼字。I–XIV 累計 14 章、313 段已有掃描校對稿，尚餘 XV–XLIII 共 29 章、557 段。全版維持 43 章、870 段；中文後補，獨立學術審校仍待完成。

### Harden 第 XV–XVI 章掃描校對（2026-12-29）

已按頁 91–92 核對 XV、XVI 兩章共 10 個閱讀片段，修訂其中 6 個及第 XV 章標題。清除腳註號污染、修正標點，恢復 [iii., 9.]–[iii., 12.] 對照標記；保留原版措辭及兩章各 5 個段號。

I–XVI 累計 16 章、323 段已有掃描校對稿，尚餘 XVII–XLIII 共 27 章、547 段。全版維持 43 章、870 段；其他章正文及定位不變。AI 輔助掃描校對不等於獨立學術審校；中文後補。

### Harden 第 XVII 章掃描校對（2026-12-30）

已按頁 92–98 核對第 XVII 章全部 36 個閱讀片段，修訂其中 23 個。移除第 19、20 段誤入的腳註文字，將第 21 段開首正文重分至原有段號，修復句子銜接；按頁 96 補回第 22 段漏掉的 Christ.。恢復 name (?)、[iii., 13.]–[iii., 20.]，修正腳註號污染及 OCR；保留 bason 與原版禱文措辭。腳註所述 Platt 抄本缺文不當作 Harden 正文缺文。

I–XVII 累計 17 章、359 段已有掃描校對稿，尚餘 XVIII–XLIII 共 26 章、511 段。全版維持 43 章、870 段，所有段號及其他章正文不變。中文後補，獨立學術審校仍待完成。

### Harden 第 XVIII–XIX 章掃描校對（2026-12-30）

已按頁 98–100 核對兩章共 8 個閱讀片段，修訂其中 7 個。第 XIX 章第 5 段補回頁 100 開首漏掉的正文，使原先被截斷的句子及全章結尾恢復完整。清除腳註號污染、修正 ar → or，恢復 [iv., 1.]–[iv., 4.] 對照標記。第 XVIII 章保留原印 Syrians，未以腳註的 Assyrians 改寫正文。

保留 XVIII 的 3 個及 XIX 的 5 個段號。I–XIX 累計 19 章、367 段已有掃描校對稿，尚餘 XX–XLIII 共 24 章、503 段。全版仍為 43 章、870 段；中文後補，獨立學術審校仍待完成。

### Harden 第 XX–XXI 章掃描校對（2026-12-30）

已按頁 100–104 核對兩章共 22 個閱讀片段，修訂其中 17 個。修正 Ler → Let、ar → or 等 OCR 誤字、漏掉的問號及腳註號污染，恢復 [iv., 5.]–[iv., 10.]。第 XXI 章第 3 段原為誤混入的腳註，已用第 4 段開首正文重新分配取代，保留全部段號。原版 living、liberty to servants、Adonias、liers in wait、vexeth him that feedeth 等措辭保留，不以腳註異文或其他版本改寫。

I–XXI 累計 21 章、389 段已有掃描校對稿，尚餘 XXII–XLIII 共 22 章、481 段。全版維持 43 章、870 段；中文後補，獨立學術審校仍待完成。

### Harden 第 XXII 章掃描校對（2026-12-30）

已按原版頁 105 核對全部 4 段，恢復 [iv., 11.]，清除腳註號污染並修正引號。保留原版措辭及段號。累計 22 章、393 段已校對；尚餘 XXIII–XLIII 共 21 章、477 段。中文後補，獨立學術審校仍待完成。

### Harden XXIII–XXIV 掃描校對（2026-12-30）

按原版頁 106–107 核對 7 段，恢復比較章號及 (?)、清除腳註號污染、接合跨頁斷詞 themselves，保留全部段號。累計 24 章、400 段；餘下 XXV–XLIII 共 19 章、470 段仍待校對。中文後補，獨立審校待完成。

### Harden XXV–XXVIII 掃描校對（2026-12-30）

按原版頁 107–122 核對 4 章共 96 段。補回頁 113 的 v.7 段落及頁 116 鳳凰敘述漏句，清除腳註污染，修正誤字、標點、斷詞與引文次序。保留全部段號及原版疑讀標記。累計 28 章、496 段；餘下 XXIX–XLIII 共 15 章、374 段。中文後補，獨立審校待完成。

### Harden XXIX–XXXIII 掃描校對（2026-12-30）

按原版頁 122–166 核對 5 章共 235 段，修訂 133 段。補回頁 128、132、144、165 漏文，修正第 XXX 章標題尾句混入正文、誤字、標點及腳註污染，恢復比較章號。第 XXIX.5、XXXI.6 原版省略號標記 sourceIncomplete，不以其他版本補寫。全部閱讀段號保留。累計 33 章、731 段；餘下 XXXIV–XLIII 共 10 章、139 段。中文後補，獨立學術審校待完成。

### Harden XXXIV–XXXVIII 掃描校對（2026-12-30）

按原版頁 166–182 核對 5 章共 96 段，修訂 55 段。補回 XXXVIII.14 的 David／Esther 漏句；以相鄰正文重新分配取代 XXXVIII.12 腳註污染，保留全部段號。修正斷詞、誤字及標點，恢復比較章號與疑讀標記；XXXIV.4、XXXVI.9 原版缺文標記 sourceIncomplete，未以其他版本填補。累計 38 章、827 段；尚餘 XXXIX–XLIII 共 5 章、43 段。中文後補，獨立學術審校待完成。

### Harden XXXIX–XLIII 及正文掃描校對完成（2026-12-30）

按頁 182–188 核對最後 5 章共 43 段，修訂 20 段。補回 XL.2 漏句，修復 XLI.9 亂碼及 XLII.1 漏字，恢復對照章號與校勘標記。全部閱讀段號保留。正文全 43 章、870 段已有 AI 輔助掃描校對稿，待掃描校對章數為 0。原版缺文仍保留；獨立學術審校及中文翻譯未完成。範圍為 43 章正文；序言、腳註、Additional Notes 及頁 188 獨立抄寫跋語未計入正文，不能將本狀態理解為全書所有附屬材料均已收錄。
