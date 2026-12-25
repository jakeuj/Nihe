---
name: nihe
description: Nihe 客製化臉部養護網站（jakeuj.com/Nihe）的內容來源、店主決定與維護流程。Use when changing Nihe prices, treatments, add-ons, stored-value plans, booking info (hours, address, payment, rules), the LINE contact, share cards or 店主工具, the site URL or nihe.jakeuj.com short link, preparing go-live, recovering a failed Pages deploy, handing the site to a new maintainer, or drafting a LINE message to the owner.
---

# Nihe

Vite 靜態網站，推到 `main` 後由 GitHub Actions 建置並發布到 https://jakeuj.com/Nihe/ ，短網址 `nihe.jakeuj.com` 會轉到這裡。檔案分工見 [README.md](../../../README.md)：價目在 `src/catalog.js`，其餘文案在 `index.html`。店主在對話與文案裡稱為「Nihe」。

## 資訊來源

依新舊排序，新的蓋過舊的：

1. **店主回覆**（透過使用者轉貼）
2. **新版 DM（2026）**：主護理、加購、儲值方案、使用期限、續約禮的唯一依據
3. **2022 LINE 官方帳號公告**：只沿用預約小叮嚀；舊營業時間、舊店址、舊服務項目（經絡、刮痧等）、葡眾產品、優惠預購都已過時

能沿用的先沿用、上線後再改；明顯不符現況的以最新來源為準。已有來源的內容直接採用，只向店主問真正缺的資訊——不對店主會主動說。

## 店主已決定（2026-11-20）

- 價目、四項加購 NT$500 皆正確；加購只有「淨透清肌」標時間；加購一定要搭配主護理。
- 儲值方案公開，期限照 DM，儲值金可多人共用。
- 店址：台中市東區十甲路396號。
- **營業時間不固定**：店主利用業餘時間接客，不會有固定時段。網站只寫「依預約安排，可預約的時段以 LINE 回覆為準」，措辭當作常態而非待補；這一項不用再問店主。
- 一定要預約（未預約店內可能沒人）；連續取消 3 次列黑名單，有證明者除外。
- 付款：現金、LINE Pay。轉帳只限熟客，不公開。
- 照片沿用 AI 生成圖，畫面上不出現「示意」字樣。
- 社群：不放 Instagram、Facebook（店主沒有經營）。唯一聯絡管道是 LINE 官方帳號 `@695nodop`。
- 網址先維持 jakeuj.com/Nihe；Google 收錄等店主通知。
- 店主工具（`/Nihe/studio/`）頁面上不放入口，網址只私下給店主。

## 改網站

1. 依上面的來源與決定修改；新的店主決定同步寫進「店主已決定」並更新日期。
2. `npm test` 與 `npm run build` 都通過。
3. 用 `.claude/launch.json` 的 `nihe-dev` 開預覽，網址是 `http://localhost:5173/Nihe/`。手機寬度 375px 時 `document.documentElement.scrollWidth` 等於 `innerWidth`；瀏覽器窗格的手機截圖常被裁切，以量測結果為準。
4. 在原作者的 `jakeuj/Nihe`，經使用者同意後 commit、push `main`。在店主的版本，推送工作分支，向店主自己的 `main` 開 Pull Request，由店主合併。發布後等 Pages workflow 成功，再用 `curl` 確認線上頁面出現新內容。deploy 回報找不到、或找到多個 `github-pages` artifact 時，用 `gh workflow run pages.yml` 開一個全新的 run；重跑同一個 run 會累積同名 artifact 而再次失敗。

路徑寫法：`<img src>` 用 `/media/...`（Vite 會加上 base）；`<a href>` 要用 `%BASE_URL%media/...`，否則部署後會少 `/Nihe/`。

## 更換 LINE 官方帳號

1. 在 `index.html` 更新 QR 圖外層連結（`a.line-qr`）、「加入 LINE 好友」按鈕的 `href`，以及顯示給顧客的 `.line-id`。
2. 在 `src/studio.js` 更新 `promotionUrls.line`，店主工具的「複製 LINE 連結」從這裡取值。
3. 將新帳號的完整加入好友網址設為 shell 變數 `LINE_URL`，在專案根目錄用已安裝的 `qrcode` 重產首頁與店主工具共用的圖片。

```sh
./node_modules/.bin/qrcode --width 600 --qzone 2 -o public/media/nihe-line-qr.png "${LINE_URL:?請先設定新帳號的完整加入好友網址}"
```

在預覽中點首頁 QR 圖與加入好友按鈕、掃描 QR 圖，再貼上店主工具複製的連結。四個入口都應開啟頁面所列的新帳號。

## 更換顧客頁網域

- 更新 `src/catalog.js` 的 `homeUrl`。首頁分享與店主工具複製店卡連結都取用這個值。
- 在 `index.html` 更新 canonical、`og:url`、`og:image` 與店卡 QR 圖外層連結（`a.shop-qr`）。同步更新 `card/index.html` 的 `og:image` 與 README 的顧客頁連結。
- 用新顧客頁網址重產 `public/media/nihe-qr.png`。在預覽中點首頁店卡 QR 圖，再掃描下載的圖片，兩者都應開啟新的顧客頁。
- 短網址 `nihe.jakeuj.com` 的轉址設在 Cloudflare 的 `jakeuj.com`，不在 repo：一筆開啟 Proxy 的 `AAAA nihe → 100::`，加上 `http_request_dynamic_redirect` 階段的一條規則，目的地是顧客頁加原路徑。用 `cf rulesets entrypoint get http_request_dynamic_redirect -z jakeuj.com` 查出規則，以 `cf rulesets rules update` 把目的地改成新顧客頁，再確認 `curl -sI https://nihe.jakeuj.com/card/` 的 `Location` 是新顧客頁的 `card/`。新顧客頁若就是 `nihe.jakeuj.com`，改成刪除這條規則與 AAAA 記錄，換上不開 Proxy 的 `CNAME nihe → jakeuj.github.io`。

## 交接給新的維護者

店主接手或換 AI 時，先讀 [HANDOFF.md](HANDOFF.md)，核對店主的專案、目前進度和寫入權限，只補缺少的步驟。把 [LINE 訊息](HANDOFF.md#line)整則傳給店主，讓她直接複製貼給 AI，不用拆段或填資料。

## 上線前清單

店主說可以開放搜尋時：

- `index.html`、`card/index.html` 移除 `noindex`；`studio/index.html` 保持 `noindex, nofollow`。
- `src/card-view.js` 卡片底部移除「展示版」。

## 給店主的 LINE 訊息

純文字放在 ```` ```text ```` 區塊方便複製，不用 Markdown 粗體。繁體中文、口語、短句，先說做好了什麼，再用【】分組列出剩下要店主提供或決定的事；少量 emoji。技術名詞換成白話（例如店主工具＝「給你自己做推薦卡、活動卡的小工具」），需要店主選擇時直接附上建議，讓對方回「可以」就好。
