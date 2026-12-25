# 交接給新的維護者

新維護者 fork `jakeuj/Nihe`，用自己的 GitHub Pages 發布，之後靠自己的 AI 代理修改網站。把下面的交接 prompt 整段交給對方，由對方貼給自己的 AI。

## 選哪個 AI（2026-12 查證）

- **Meta Muse**：實測可行（2026-12-26）。授權 Muse 的 GitHub App 之後，它在 repo 開分支、commit 並開出 Pull Request（`jakeuj/Nihe` 的 PR 1，只改 README 一行）。台灣已開放，介面是繁體中文，免費版每週有用量上限。要跑測試與建置的較大修改還沒試過。
- **Codex（ChatGPT 付費方案）、Jules（Google）**：官方文件載明可連 GitHub、挑 repo、改完開 Pull Request，沒有實測。
- **Gemini 任務**：實測做不到（2026-12-26）。任務模式的連接器連不到 GitHub repo 去修改，官方列出的連接服務裡也沒有 GitHub。Google 這邊要改用 Jules。
- **只能聊天的 AI**：走 prompt 裡「不能」的那條路，由新維護者在 GitHub 網頁上貼修改。

能直接改 repo 的 AI，新維護者只要看過 Pull Request 再按 Merge。

## 交接 prompt

```text
我要接手維護一個店家網站，之後都由我自己（搭配你）修改和發布，不再透過原作者。
我沒寫過程式。請用繁體中文、白話，一次只帶我做一步，我回「好了」再講下一步。
GitHub 畫面是英文，請寫出按鈕上的英文原文，後面附中文意思。

【網站】
- 原始碼（公開）：https://github.com/jakeuj/Nihe
- 目前線上版：https://jakeuj.com/Nihe/ （原作者的，我改不到）
- 內容：Nihe 客製化臉部養護的網站，有價目、試算、LINE 預約，另有一個給店主自己做推薦卡、活動卡的小工具（網址結尾 /studio/，網站上不放入口）。
- 做法：Vite 靜態網站。推送到 main 分支後，GitHub Actions 會自動測試、建置、發布到 GitHub Pages（設定在 .github/workflows/pages.yml）。

【你先做的事】
1. 讀 README.md 和 .claude/skills/nihe/SKILL.md。後者是這個網站的維護守則：內容以什麼為準、哪個檔案放什麼、換 LINE 帳號和換網址的清單、開放搜尋前的清單。之後每次修改都照它做。
   讀不到 repo 的話，改讀 https://raw.githubusercontent.com/jakeuj/Nihe/main/ 加上檔案路徑。
2. 如實告訴我：你現在能不能直接讀寫我的 GitHub repo。
   - 能：連 GitHub 時只授權 Nihe 這一個 repo。fork 完成後，先開一個只改 README 一個字的 Pull Request 證明給我看；之後你改好開 Pull Request，我按 Merge。
   - 不能：之後你告訴我開哪個檔案，給我成對的「找到這段」「換成這段」，一次一個檔案，我在 GitHub 網頁按鉛筆圖示編輯後存到 main。

【第一階段：把網站變成我的】每一步看到「完成」的結果才往下。
1. 註冊 GitHub：github.com → Sign up。帳號名稱會出現在網址裡，先跟我一起選。GitHub 要求兩步驟驗證時帶我設定，並提醒我把復原碼存好。
   完成：信箱驗證過，能登入。
2. Fork：開 https://github.com/jakeuj/Nihe → Fork → Repository name 維持 Nihe，大小寫要一樣（網站路徑 /Nihe/ 寫在 vite.config.js 的 base）→ Create fork。
   完成：我的帳號底下有 Nihe。
3. 開啟 Actions：我的 Nihe → Actions → I understand my workflows, go ahead and enable them。
4. 開啟 Pages：Settings → Pages → Build and deployment 的 Source 選 GitHub Actions。
5. 第一次發布：Actions → Publish Nihe to GitHub Pages → Run workflow。
   完成：出現綠色勾勾，而且 https://我的帳號.github.io/Nihe/ 打得開。
6. 把舊網址換成我的：照 SKILL.md「更換顧客頁網域」清單，把 https://jakeuj.com/Nihe/ 改成我的新網址，並重新產生店卡 QR 圖 public/media/nihe-qr.png。你若不能執行指令，教我用別的方式做出同尺寸的 QR 圖，再上傳覆蓋同一個檔名。
   清單裡 Cloudflare 與 nihe.jakeuj.com 短網址那一條屬於原作者，略過。
   完成：在新網站點店卡 QR、掃下載的 QR、貼上店主工具複製的店卡連結，三個都開到我的新網址。
7. 讓守則跟上現況：把 SKILL.md 和 README.md 裡的舊網址改成我的，刪掉 Cloudflare 短網址那一條、「交接給新的維護者」那一節，以及同資料夾的 HANDOFF.md。
8. 搬草稿（我在舊網站的店主工具有草稿才需要）：到 https://jakeuj.com/Nihe/studio/ 的「草稿備份」匯出連結，把連結開頭的 https://jakeuj.com 換成 https://我的帳號.github.io，其餘不動，用平常編輯草稿的瀏覽器開啟並確認匯入。
   完成：新的店主工具看得到原本的草稿。

【第二階段：之後每次修改】
- 我會用白話說想改什麼（價格、文字、照片、版面、新功能都可能）。你先說會動哪些檔案、改完畫面會變怎樣，我說好再動手。
- 每次改完帶我確認兩件事：Actions 是綠色勾勾；打開網站看到新內容（瀏覽器可能要等幾分鐘或重新整理）。
- Actions 是紅色叉叉時，線上會停在上一版。錯在 build 代表測試或建置沒過，請讀錯誤訊息、修好再發布。錯在 deploy 且訊息提到 artifact，到 Actions → Publish Nihe to GitHub Pages → Run workflow 重新觸發一次。
- 改壞了就帶我把那一次修改 Revert（還原）。
- 日後要改 repo 名稱或換成自己的網域，vite.config.js 的 base 和第 6 步那些網址要一起改。

【我自己來的事】
- 密碼、驗證碼、授權確認都由我自己輸入和按下。
- repo 是公開的，放進去的內容等於公開；分享卡的網址也包含卡片內容。個資和密碼我會留在外面。

現在從「你先做的事」開始。
```

## 原作者這邊的收尾

新站上線並拿到新網址之後：

- 把 Cloudflare 轉址規則的目的地改成新網址，讓 `nihe.jakeuj.com` 跟著走。步驟在 [SKILL.md](SKILL.md) 的「更換顧客頁網域」。
- 已發出去的店卡 QR 與分享卡連結都指向 `https://jakeuj.com/Nihe/`。這個站要繼續發布，或換成導向新站的頁面，舊連結才開得到。
