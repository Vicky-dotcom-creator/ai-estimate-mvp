# AI 工程估價助手（MVP）

拍照 → AI 分析 → 自動估價 → PDF

這是一個刻意「只做一條路」的 MVP：沒有登入、沒有會員、沒有後台、沒有金流。
只做工程行老闆能直接感受到價值的那條流程。

## 技術棧

- Next.js 14（App Router）+ TypeScript
- Tailwind CSS（白底、藍色主色、Card UI，參考 Notion / Linear / Stripe）
- OpenAI GPT-4o Vision（`app/api/analyze/route.ts`，伺服器端呼叫，API Key 不會出現在前端）
- `@react-pdf/renderer` 產生報價單 PDF

## 開始使用

```bash
npm install
cp .env.example .env.local
# 編輯 .env.local，填入 OPENAI_API_KEY
npm run dev
```

開啟 http://localhost:3000

## 中文字型（PDF 必要設定）

`@react-pdf/renderer` 沒有內建中文字型，需要自行提供 Traditional Chinese 字型檔，
否則 PDF 中的中文會無法顯示。

1. 下載 Noto Sans TC 的 Regular 與 Bold 兩個 `.ttf` 檔（例如從 Google Fonts 或
   [github.com/googlefonts/noto-cjk](https://github.com/googlefonts/noto-cjk)）。
2. 放到 `public/fonts/NotoSansTC-Regular.ttf` 與 `public/fonts/NotoSansTC-Bold.ttf`。
3. `components/PdfDocument.tsx` 已經寫好 `Font.register(...)` 指向這兩個路徑，不需要再改程式。

## 資料夾結構

```
app/
  page.tsx                首頁（單一 CTA：開始建立估價）
  estimate/page.tsx        估價流程（Step 1-5 的狀態容器）
  api/analyze/route.ts     呼叫 OpenAI GPT-4o Vision 的伺服器端路由
components/
  PhotoUpload.tsx           Step 1：拍照 / 拖曳上傳
  BasicInfoForm.tsx         Step 2：客戶資料、工程類型
  AIAnalysisPanel.tsx       Step 3：觸發 AI 分析、顯示結果
  EstimateEditor.tsx        Step 4：自動估價 + 人工修改（可即時改總價）
  PdfDocument.tsx           報價單 PDF 版面
  PdfDownloadButton.tsx     下載 PDF 按鈕
  StepIndicator.tsx         步驟進度條
  ui/                       Button / Card / Input 等共用元件
data/
  pricing.json              內建工程單價表（先用 JSON，之後可換 Supabase）
lib/
  types.ts                  共用型別（PhotoItem、EstimateItem…）
  pricing.ts                依工程類型帶入估價項目的邏輯
  analyzeClient.ts          呼叫 /api/analyze 的前端 fetch wrapper
```

## 為什麼這樣設計，方便未來擴充

- **`data/pricing.json` 獨立成一份資料**：目前直接讀 JSON，之後要換成 Supabase，
  只需要改寫 `lib/pricing.ts` 裡的 `getProjectTypeItems` / `buildInitialEstimate`，
  其他元件完全不用動。
- **AI 分析與估價邏輯分離**：`AIAnalysisPanel` 只負責「顯示 AI 說了什麼」，
  实際把 AI 結果轉成估價項目的邏輯在 `handleAnalysisResult`（`app/estimate/page.tsx`）
  裡，之後要接派工、材料管理都可以在這一層插入，不影響 UI。
- **沒有登入 / 會員 / 後台**：`app/estimate/page.tsx` 目前用 React state 存資料，
  之後要加會員系統，只需要把這些 state 換成從 Supabase 讀寫，頁面結構不用重建。
- **PDF 版面獨立成 `PdfDocument.tsx`**：之後要換公司 Logo、調整報價單格式，
  只需要改這一個檔案。

## 刻意不做的事（維持 MVP 範圍）

登入、會員、付款、發票、LINE Bot、排程、庫存、CRM、派工——這些都不在這一版，
只專注把「拍照 → AI 分析 → 自動估價 → 修改 → PDF」這條路做到順。
