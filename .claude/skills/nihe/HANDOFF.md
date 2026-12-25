# Nihe 網站交接指南

給 Muse、ChatGPT（Codex）、Claude Code 和其他協助店主的 AI。目標是讓店主用自己的 GitHub 帳號管理、發布 Nihe，日後直接用白話提出修改。原作者要轉傳的 [LINE 訊息](#line)在文末。

## AI 先讀這裡

店主主要用 **iPhone 和 iPad**。優先帶她用平常的 App，直接給可點的連結。App 找不到設定時，改用 Safari 開該頁面。第一次授權或設定發布時，iPad 畫面較大，必要時再換筆電。日常修改優先用雲端執行，讓她出門也能改網站。

1. **先看進度。** 用台灣繁體中文，一次只教一個需要店主操作的步驟，寫出英文按鈕和中文意思，等她回「好了」或看到完成結果。你能做的檢查和修改自己做。先從對話、目前的專案、GitHub 登入帳號、已有的 PR 和發布紀錄確認進度，只問下一步缺的資訊。
2. **認明網站。** [原始專案](https://github.com/jakeuj/Nihe) 和 [原站](https://jakeuj.com/Nihe/) 供複製與參考。交接時只改店主的 `<帳號>/Nihe`，不可向 `jakeuj/Nihe` 推送或開 PR。若只看到原始專案，還無法確定店主有沒有自己的版本，先問「你已經把網站複製到自己的 GitHub 了嗎？有的話貼網址給我就好。」
3. **讀維護規則。** 在店主的專案讀 `README.md`、`.claude/skills/nihe/SKILL.md`、`.github/workflows/pages.yml`。還沒複製時可先讀原版的 [README](https://raw.githubusercontent.com/jakeuj/Nihe/main/README.md)、[維護守則](https://raw.githubusercontent.com/jakeuj/Nihe/main/.claude/skills/nihe/SKILL.md) 和 [發布流程](https://raw.githubusercontent.com/jakeuj/Nihe/main/.github/workflows/pages.yml)。讀不到時說明缺哪一份，請店主上傳檔案或貼需要的段落。
4. **選起點。** 還沒複製就從第一步開始。已有自己的專案就接續未完成的步驟。新站已上線、連結和 QR 都正確，直接做[日常維護](#maintain)。換工具時，給店主一句可轉貼的進度摘要，填入已知的專案網址、已完成的步驟、進行中的 PR 和下一步，請新工具先讀專案內的 `.claude/skills/nihe/HANDOFF.md`。

密碼、驗證碼、復原碼、登入與授權交給店主在官方頁面處理。截圖先遮個資。專案公開，分享卡與草稿備份網址也包含內容，勿把機密、顧客資料或備份連結放進對話、程式碼或 PR。

## 第一步，建立店主自己的版本

- 還沒有 GitHub 帳號才帶店主到 [GitHub](https://github.com/) 按 `Sign up`（註冊）。先一起選帳號名稱，預設網址會是 `https://<帳號>.github.io/Nihe/`。確認信箱驗證完成、可以登入。若要設定兩步驟驗證，提醒她保管復原碼。
- 開 [jakeuj/Nihe](https://github.com/jakeuj/Nihe) → `Fork`（複製）→ `Owner` 選店主帳號 → `Repository name` 保留 `Nihe` → `Create fork`。大小寫要和 `vite.config.js` 的 `base: '/Nihe/'` 一致。
- 確認網址是 `https://github.com/<帳號>/Nihe`，把實際網址留給店主。若同名專案已存在，先核對內容，不要覆蓋或重建。

## 第二步，讓目前的 AI 能修改網站

只帶店主設定她選的工具。先說明目前能否讀檔、改檔、跑指令、推送分支和開 Pull Request（PR，修改確認單）。能讀公開檔案不代表有寫入權。連接 GitHub 時核對登入帳號，有 `Only select repositories`（只選指定專案）就只勾店主的 `Nihe`。

### ChatGPT 用 Codex

一般聊天的 [GitHub 外掛](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)只能讀取。若從聊天開始，先帶店主完成第一步，再引導切到 Codex。Free 和 Go 可用本機 Codex，雲端需符合資格的方案，依[帳號可用功能](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)判斷。

- **日常用 iPhone 或 iPad**。若 ChatGPT App 有 `Codex` → `Cloud`，選可用的雲端環境，指定店主的 `<帳號>/Nihe`。之後可直接在 App 說要改什麼、查看進度與結果，筆電可以關機。若選的是遠端連線到自己的筆電，筆電就要保持喚醒並連網。[行動版說明](https://learn.chatgpt.com/docs/mobile)
- **第一次設定雲端**。需要新增環境時，用 Safari 開 [ChatGPT](https://chatgpt.com/) 網頁版或在筆電開新對話，選 `Work in` → `Cloud` → `Select environment` → `Create environment`，依提示連 GitHub，選店主的專案，完成設定並發布環境。回到 App 選剛建立的環境。[雲端操作說明](https://learn.chatgpt.com/docs/cloud) · [環境設定](https://learn.chatgpt.com/docs/environments/cloud-environments)
- **用自己的電腦改網站**。在 ChatGPT 電腦版選 Codex。協助店主用 Git 複製她的專案到電腦（已有就直接開資料夾），確認 `git remote get-url origin` 指向她的版本，Git 已用有寫入權的帳號登入。[本機操作說明](https://learn.chatgpt.com/docs/environments/local-environment)

將進度摘要貼到 Codex。讓它讀取店主專案的交接指南，從尚未完成的步驟繼續。要改檔時由 Codex 建工作分支、修改、測試、提交並推送，再開 PR 給店主確認。

### Meta Muse

在 [Muse from Meta App](https://apps.apple.com/tw/app/muse-from-meta/id6760173601) 或 [Muse 網頁版](https://muse.ai/) 說「幫我連結 GitHub」，或開 `Settings` → `Connectors`。先同意授權，再選店主的 `Nihe`。若顯示沒權限，先檢查是否漏勾專案。開分支、改檔、開 PR 的確認卡都要核對專案和操作。若用量已滿，先記下進度，等額度重置或換工具接續。[連接說明](https://www.meta.com/help/superintelligence/1687253048996149/) · [原專案的 Muse 測試 PR](https://github.com/jakeuj/Nihe/pull/1) 只改過 README。

### Claude 用 Claude Code

在 Claude App 選 `Code`，或用 Safari 開 [Claude Code](https://claude.ai/code)。依提示連 GitHub，若要求安裝 Claude GitHub App 就選店主的 `Nihe`。選可用的雲端環境和店主的專案，從 `main` 開新任務，請 Claude Code 讀這份文件、修改、測試並推送分支，確認 PR 連結。只在聊天裡附加 GitHub 檔案時，先確認有沒有寫入工具。[雲端操作說明](https://code.claude.com/docs/en/web-quickstart)

### 其他工具或權限不足

- 其他能改程式的 AI（例如 Jules）也走同一套分支與 PR 流程。若能推分支但不能開 PR，提供分支名稱，帶店主在她的 GitHub 專案按 `Compare & pull request`，核對合併目標。
- 只有讀取權時，先協助切換到可寫入的工具。若店主想自己改，一次給一個檔案連結和「找到這段／換成這段」，帶她按鉛筆編輯，將相關修改放到同一個新分支，再開 PR。無法執行的檢查要明說。

## 第三步，開啟自動發布

在店主的專案內操作。已設定的項目跳過。用實際帳號組出 `https://github.com/<帳號>/Nihe/actions` 和 `https://github.com/<帳號>/Nihe/settings/pages`，每一步直接給對應的 Safari 連結。

1. 開 `Actions`（自動化），若看到 `I understand my workflows, go ahead and enable them`，確認是本專案的發布流程後啟用。
2. 開 `Settings` → `Pages` → `Build and deployment`，將 `Source` 選為 `GitHub Actions`。[GitHub Pages 設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. 從 Pages 設定確認預計使用的顧客頁網址，保留尾端的 `/Nihe/`。若已有自訂網域，以實際設定為準。下一步合併到 `main` 就會觸發發布。若沒有變更要合併，從 `Actions` → `Publish Nihe to GitHub Pages` → `Run workflow` 選 `main` 執行。

## 第四步，換網址並驗收

第一次 PR 就用實際的換址工作確認寫入權。先讓店主看過要改的項目，依下方[日常維護](#maintain)的分支、測試與合併流程執行。

- 依 `SKILL.md` 的「更換顧客頁網域」更新 `src/catalog.js` 的 `homeUrl`、`index.html` 的 canonical、`og:url`、`og:image`、`a.shop-qr`，以及 `card/index.html` 的 `og:image`。不要改 LINE 預約 QR，也不要全域取代測試範例中的舊網址。
- 安裝相依套件後，在專案根目錄用更新過的 `homeUrl` 重產店卡 QR。無法執行時，協助店主用新網址產生 792 × 792 的 PNG，掃描確認後上傳同一路徑。

```sh
node --input-type=module -e "import QRCode from 'qrcode'; import { homeUrl } from './src/catalog.js'; await QRCode.toFile('public/media/nihe-qr.png', homeUrl, { width: 792 })"
```

- 更新店主版本的 `README.md` 與 `SKILL.md` 中的現行網址，移除原作者的 Cloudflare 短網址設定說明，保留這份文件方便下次接手。不要動原作者的網域或伺服器。
- 合併發布成功後，確認新首頁能開啟、點首頁店卡 QR、掃下載的 QR、開啟店主工具複製的店卡連結都到新站。把顧客頁和店主工具（顧客頁網址後加 `studio/`）分別傳給店主，網站上不放店主工具入口。
- 有舊草稿才搬。用原本的瀏覽器開[舊店主工具](https://jakeuj.com/Nihe/studio/)，從「草稿備份」匯出。請店主在自己的裝置上把 `#backup=` 前的網址換成新店主工具網址，保留 `#backup=` 和後面全部內容，開啟、選擇草稿並確認匯入。確認草稿可見後再結束交接。

<a id="maintain"></a>

## 日常維護

1. 依店主版本的維護守則，先說明要改的檔案與畫面，店主同意再動手。價格、方案在 `src/catalog.js`，店家文案在 `index.html`。改網域或專案名稱時一併檢查 `vite.config.js` 的 `base` 和第四步的網址。開放搜尋需另等店主通知。
2. 從店主最新的 `main` 開工作分支。用 Node.js 24，首次執行 `npm ci`，修改後跑 `npm test` 和 `npm run build`。畫面有改動時用 `npm run dev` 預覽並檢查手機寬度 375px。只能改檔的工具要列出未驗證項目。
3. 提交並推送工作分支。**開 PR 前核對 base repository 和 head repository 都是店主的 `<帳號>/Nihe`，base 是 `main`**，避免 GitHub 預選原始專案。給店主可直接點開的 PR 連結和測試結果。改價或文案列出修改前後的差異，改照片或版面時盡量附手機預覽圖。店主可用 Safari 或 [GitHub App](https://apps.apple.com/tw/app/github/id1477376905) 看過後按 `Merge`（合併）再確認。不要代按或直接推送到店主的 `main`。
4. 本專案在合併到 `main` 後才自動發布。核對該次提交的 `Actions` 中 `build`、`deploy` 都是綠勾，再打開正式網址看實際結果。若 `build` 失敗，讀紀錄修好後重新送 PR。若 `deploy` 找不到或找到多個 `github-pages` artifact，用第三步的 `Run workflow` 開新的一次，避免重跑同一筆。需要還原時用 `Revert` 產生還原 PR，請店主確認合併再驗收。

---

<a id="line"></a>

## 原作者傳給店主的 LINE 訊息

```text
Nihe 的網站交接準備好了 🌿
設定好之後，想改價格、文字或照片，用 iPhone 或 iPad 跟 AI 說就好。它改好會傳連結給你，先看過，沒問題再按 Merge（合併），網站就會自動更新。

第一次設定用 iPad 看比較清楚。準備好收得到信的 Email，把這整則訊息貼給 ChatGPT、Claude 或 Muse from Meta，選一個就好。密碼和驗證碼自己輸入，別貼給 AI。

【給 AI 的任務】
請先讀交接指南，帶我用自己的帳號接手 Nihe 網站。
https://raw.githubusercontent.com/jakeuj/Nihe/main/.claude/skills/nihe/HANDOFF.md
我主要用 iPhone 和 iPad。請用繁體中文，一次教我一步，只問還缺的資料。讀不到指南就教我怎麼傳給你。
```

## 原作者收尾

拿到新網址後，由原作者依 [SKILL.md](SKILL.md) 更新 Cloudflare 的 `nihe.jakeuj.com` 轉址。已發出的店卡 QR 和分享連結仍指向 `https://jakeuj.com/Nihe/`，保留舊站或轉往新站，轉址時保留路徑和網址片段。
