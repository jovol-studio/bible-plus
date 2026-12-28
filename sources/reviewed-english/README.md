# 已核對英文轉錄

`ethiopic-didascalia-harden-1920-I-III.txt` 為 Harden 1920 年版印刷頁 1–12 的正文轉錄，2026-12-26 以 IA `cu31924096083336` PDF 逐頁核對。PDF 零起算頁面 28 為印刷頁 1，30 為 2–3，32 為 4–5，34 為 6–7，36 為 8–9，38 為 10–11，40 左頁為 12。

移除頁眉頁碼、腳註與上標註號；保留正文省略號、圓括號與《使徒憲章》對照標記；合併跨頁句、斷行並統一引號。空行是編輯閱讀分段，不是原書節號。第一章的祈禱語另列首段；章題不算段落。不要用其他版本補寫或改寫。

例：OCR 頁 6 的破碎首句依掃描校正為「And if thou doest thus, thou art a transgressor of the law and far from God, who created thee in His image and His likeness.」。原版第 III 章對照標記從 [i., 8.] 到 [i., 10.]，照錄，不補第 9 標記。

重建／驗證見 `scripts/import_ethiopic_didascalia_harden.py`；其鎖定 OCR、掃描與本稿雜湊。修改本稿後須重新核對掃描並更新雜湊。中文尚未製作；本稿未經獨立學術審校。

第 IV 章另存 `ethiopic-didascalia-harden-1920-IV.txt`，28 段。核對印刷頁 12–24（PDF 零起算 40–52 的偶數頁，均為左右雙頁掃描；起於第 40 頁左側章題，終於第 52 頁左側第 V 章章題前）。保留 † Joash †、† their †、† when †、† Achan † 等原版校勘標記；標記所指的版本問題請查原版腳註。第 24 頁 OCR 嚴重錯位的 Noah / Lot / Rahab 句及 “ready to (inflict) death” 依掃描校正，不借用其他版本。

`sinodos-tizaz-horner-1904-1-13.txt`：Horner 1904 埃塞俄比亞文本英譯開首及第 1–13 條，印刷頁 127–133；PDF 零起算 173–179，逐頁核對。移除頁眉、頁碼與邊欄行號，合併斷行；保留括注與原措辭。人名略去長音及附加符號，保留基本拉丁字母與撇號。開首兩段，其餘每條一段，皆為編輯閱讀分段。重建／驗證：`python3 scripts/import_sinodos_tizaz.py --check`。原版兩處第 40 條（頁 162、178）已另核對掃描，後續須分開保留。中文後補，未經獨立學術審校。

續批 `sinodos-tizaz-horner-1904-14-20.txt`：第 14–20 條，印刷頁 133–137（PDF 零起算 179–183），逐頁核對。第 14 條依原段落分成兩段，其餘各一段，共新增 8 段。排除手寫邊註、腳註及上標註號；第 16 條頁 135 腳註稱原譯可能誤解阿拉伯文，本稿仍保留英文正文，不擅自改譯。Reader 的轉寫 anaguenestis 同樣略去長音符號。先前開首及第 1–13 條轉錄保持不變。

續批 `sinodos-tizaz-horner-1904-21-24.txt`：第 21–24 條，印刷頁 137–145（PDF 零起算 183–191），逐頁核對。各條分別為 1、16、2、2 個閱讀段，共新增 21 段。第 22 條保留跨頁完整禱文，依原版縮排分段；保留 etc. 省略，不自行展開。Kefa、Abreham、Siola、Keddase 及 Amen 略去附加符號；不把 Kefa 改成前文 Kefas。排除腳註及上標註號，原版對 through, etc. 與 now, etc. 的解釋仍可查掃描。前兩批正文及定位不變。中文後補。

續批 `sinodos-tizaz-horner-1904-25-32.txt`：第 25–32 條，印刷頁 145–150（PDF 零起算 191–196），逐頁核對，每條一個閱讀段，新增 8 段。保留第 25 條 presbyterate 及第 26 條 ordained to a place 等原版措辭；頁 146 腳註指出前者疑有傳本問題，頁 147 腳註指出後者可能誤解阿拉伯版本，本稿不自行校改。排除腳註、頁眉及行號，合併跨頁斷詞。先前開首至第 24 條保持不變；中文後補。

續批 `sinodos-tizaz-horner-1904-33-36.txt`：第 33–36 條，印刷頁 150–157（PDF 零起算 196–203），逐頁核對。各條為 1、1、3、1 個編輯閱讀段，新增 6 段；第 35 條依洗禮、傅油及聖餐內容分為三段，不聲稱為原書節號。保留 holy blessing 等正文措辭；頁 156–157 腳註指出其阿拉伯文讀法問題，未用註文替換正文。Pilatos Pantenawi、Maryam、Yuhanes、awlogiya 略去附加符號。排除腳註、手寫記號及行號。先前開首至第 32 條保持不變，中文後補。

續批 `sinodos-tizaz-horner-1904-37-39.txt`：第 37–39 條，印刷頁 157–161（PDF 零起算 203–207），逐頁核對。第 37 條依原版主題段落分為三段（用餐、送予病人、晚餐點燈），第 38、39 條各一段，新增 5 段。保留括注、[and] 及 now, etc.；Hale luya 和 Amen 略去長音符號。先前開首至第 36 條保持不變；下一批為頁 162 的第一處 Statute 40，須以 40a 定位，避免與頁 178 的另一處 Statute 40 合併。中文後補。

續批 `sinodos-tizaz-horner-1904-40a.txt`：第一處第 40 條，印刷頁 162–178（PDF 零起算 208–224），截至 “The ordinance of Baptism is finished.”，不含頁 178 接著開始的另一處第 40 條。逐頁核對，按原段落整理為 34 個編輯閱讀段；排除腳註及行號，跨頁續文不另分段。保留多次相近的水、油與按手禱文、方括號、N or M 及 etc.，不合併、不展開省略。Yurdanos、Yuhanes、papas、Amen 略去附加符號。閱讀標題標為第一處 Statute 40，穩定網址 ID 為 40a；第二處 40b 仍待補。原有開首及第 1–39 條不變，中文後補。

續批 `sinodos-tizaz-horner-1904-40b-47.txt`：第二處第 40 條及第 41–47 條，印刷頁 178–181（PDF 零起算 224–227），逐頁核對。40b 依原段落分兩段，其餘各一段，共新增 9 段。保留第 45 條 [because]；Fasika、Pentakoste 和 Amen 略去附加符號。第二處 Statute 40 使用獨立網址 ID 40b；40a 及先前文本不變。正文至第 47 條完結，第 48 條由頁 182 開始，尚待補。中文後補。

續批 `sinodos-tizaz-horner-1904-48-50.txt`：第 48–50 條，印刷頁 182–191（PDF 零起算 228–237），逐頁核對，終於第 51 條章題之前。各條依原版段落為 4、7、2 個閱讀段，共新增 13 段。保留原文括注與不尋常措辭，如 thou thought、laid sickness among them；人名按既定方式略去附加符號，不統一為現代人名。排除腳註、頁眉和邊欄行號。開首至第 47 條保持不變，中文後補。

續批 `sinodos-tizaz-horner-1904-51-52.txt`：第 51–52 條，印刷頁 191–197（PDF 零起算 237–243），逐頁核對，終於第 53 條章題之前。依原段落分為 2、19 個閱讀段，共新增 21 段。保留正文 gifts（頁 196 註作字面 women）、Kayafas／Kayafa、Israel／Esrael 等差異；人名略去附加符號，保留撇號。排除腳註、頁眉和行號，不以其他譯本改寫不尋常語句。先前開首至第 50 條保持不變，中文後補。

續批 `sinodos-tizaz-horner-1904-53-64.txt`：第 53–64 條，印刷頁 197–209（PDF 零起算 243–255），逐頁核對。各條閱讀段數為 6、3、1、2、2、4、3、1、2、1、13、4，共新增 42 段；第 53、54、57 條開首獨立題句保留為閱讀段。保留括注、[and tithes] 及不尋常措辭。頁 198 註明疑缺禱文指示及塗改句，頁 202、205 註明語句可能有傳本問題；保留正文而不自行補寫或修正。Kuerban、Paraklitos、Amen 略去附加符號。排除腳註、頁眉及行號；原有開首至第 52 條不變。中文後補。

續批 `sinodos-tizaz-horner-1904-65-72.txt`：第 65–72 條，印刷頁 210–222（PDF 零起算 256–268），逐頁核對，終於 PRAYER OF EARLY MORNING 標題之前。各條段數為 2、7、1、2、5、5、6、3，共 31 段。保留第 72 條原版省略點，不補缺文；保留括注及人名撇號，略去附加符號。

更正前批頁界：第 64 條在頁 210 開首仍有一段平信徒教師規章，現已補回 `53-64.txt`，第 64 條變為 5 段、頁界 209–210，更新該稿雜湊。原四段不變。編號規條雖已全數匯入，頁 222–232 的末尾未編號禱文仍待補；預期清單新增 closing-prayers，避免把全版誤標完成。

末批 `sinodos-tizaz-horner-1904-closing-prayers.txt`：末尾 13 篇未編號禱文，印刷頁 222–232（PDF 零起算 268–278），逐頁核對。每篇合為一個編輯閱讀段，題名放在段首；保留所有應答、括注、N(egale) 及 etc. 省略，略去長音與附加符號。新增 closing-prayers 閱讀單元；先前 214 段不變。本版英文正文已齊，75 個閱讀單元共 227 段，中文後補；不表示其他版本齊備，亦未經獨立學術審校。

`ethiopic-didascalia-harden-1920-V.txt`：第 V 章，印刷頁 24–27，PDF 零起算 52、54 的雙頁掃描，逐頁核對；頁 24 從章題開始，頁 27 在第 VI 章題前結束。新增 7 個編輯閱讀段（原版長段依內容分段），保留 † hath clothed † 及跨段引號；排除腳註、上標註號、頁眉及頁碼。頁 27 註釋所述引文缺字未自行補寫。前四章不變，中文後補。

- `4-baruch-armenian-issaverdens-1901.txt`：Issaverdens 1901 第一篇亞美尼亞 Baruch/Jeremiah 傳本，僅偶數印刷頁 254–280 左頁，56 段。全篇英文已校對匯入，中文後補；不替代埃塞俄比亞傳本。匯入器 `scripts/import_4_baruch_armenian.py` 鎖定轉錄與 OCR 雜湊。引號、空白及斷行正規化，排除腳註／註號，保留原文疑難措辭與年數差異；未經獨立學術審校。

- `prophecy-of-jeremiah-to-pashur-james-1920.txt`：James 1920 印刷頁 62 的短篇引文，1 段英文全文；中文後補。依掃描核對，保留題名與 for (into) 括注，去除外層引用符號並正規化空白／撇號；未經獨立學術審校。由 `scripts/import_prophecy_of_jeremiah.py` 鎖定雜湊並重建。

- `history-of-moses-armenian-issaverdens-1901.txt`：Issaverdens 1901 印刷頁 165–175《The History of Moses》，22 段完整英文；中文後補。逐頁核對掃描、合併跨頁段落，保留人名、年數及敘事差異；由 `scripts/import_history_of_moses.py` 鎖定雜湊重建。獨立於既有《摩西遺訓》，尚待學術審校。

- `questions-queen-solomon-armenian-1901.txt`：Issaverdens 1901 頁 211–215 女王與所羅門問答，27 段可見英文；底本五處省略原樣標為 […]，不補缺文。中文後補。`scripts/import_queen_solomon.py` 依雜湊重建。

- `books-of-solomon-armenian-issaverdens-1901.txt`：Issaverdens 1901 頁 216–220，原書兩部分、14 段英文全文；中文後補。依掃描核對並保留 I、II 部分，`scripts/import_books_of_solomon.py` 依雜湊重建。

- `king-solomon-armenian-issaverdens-1901.txt`：Issaverdens 1901 頁 209–210 短篇全文，3 段英文，中文後補。依掃描核對，抄本介紹未併入正文；由 `scripts/import_king_solomon.py` 依雜湊重建。

- `short-history-elias-armenian-issaverdens-1901.txt`：Issaverdens 1901 頁 225–240《先知以利亞小史》全文，69 段英文；中文後補。逐頁核對掃描，頁 241 的下一篇未混入；保留原版人名、用語及數字。`scripts/import_short_history_elias.py` 依雜湊重建。

- `ethiopic-didascalia-harden-1920-VI.txt`：第 VI 章，印刷頁 27–37，PDF 零起算 54–64 的偶數雙頁掃描。從頁 27 章題至頁 37 第 VII 章題之前逐頁核對；按原版《使徒憲章》對照標記 [ii., 15.] 至 [ii., 21.] 分成 7 個閱讀段，非通行經文節號。排除頁眉、頁碼、腳註及上標註號，合併跨頁句；保留頁 32 省略號與原譯不尋常措辭，不按其他聖經補寫。原有前五章保持不變，中文後補；尚待獨立學術審校。

- `ethiopic-didascalia-harden-1920-VII.txt`：第 VII 章，印刷頁 37–47，PDF 零起算 64–74 的偶數雙頁掃描。起於頁 37 章題，終於頁 47 第 VIII 章題之前；正文與長引文按內容分為 10 個閱讀段，非原書節號。保留 [ii., 22.] 至 [ii., 25.]、[made himself like an ass]、† from the land †、頁 46 方括號插文及原版引號位置；排除腳註、註號、頁眉及頁碼。保留 thou alone are、fifty shekels 等原版用語，合併斷行，統一引號與空白。前六章不變，中文後補；尚待獨立學術審校。
