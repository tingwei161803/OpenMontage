# OpenMontage — 指令驅動的 AI 影片製作系統（中文導覽）

> 一頁讀懂 OpenMontage：開源、由 AI agent 驅動的影片製作系統。智慧寫在「指令」裡，不在程式碼裡。

這是一個單頁、可互動的繁體中文導覽網站，把 OpenMontage 這個 repo 的全貌——身分定位、指令驅動架構、三層知識架構、生產管線狀態機、13 條管線、120+ 工具、三種合成引擎、真實產出成本與多平台支援——整理成易讀、可瀏覽、可分享的形式。內容整理自本專案的 `AGENT_GUIDE.md`、`PROJECT_CONTEXT.md`、`README.md` 與 `pipeline_defs/`。

視覺採「工業／戰術遙測（Tactical Telemetry）」風格：暗色終端基底、等寬遙測字體、剛性網格、危險紅 accent，並提供切換至「瑞士工業印刷（Swiss Industrial）」淺色模式。

---

## ✨ 功能特色

- 🌏 **雙語全頁切換** — 繁體中文 / English 一鍵切換，整頁（含卡片、詳情、導航、標題）即時重繪
- 🌗 **深色 / 淺色模式** — 預設暗色終端風，可切換至淺色工業印刷風，選擇記憶於 `localStorage`
- 🧭 **區段導航 + Scrollspy** — 頂部黏性導覽列，捲動時自動高亮當前區段
- 🃏 **卡片詳情 Modal** — 點擊管線 / 工具 / 引擎卡片展開詳細說明，`Esc` 關閉
- 🔗 **深連結** — 每張卡片都有專屬 `#<slug>`，可直接分享到特定項目
- 📊 **互動圖表** — 內嵌 SVG 長條圖呈現真實產出成本（無圖表函式庫）
- 📱 **響應式設計** — 手機、平板、桌機皆適配（375px 起無水平溢出）
- ⚡ **純靜態零 build** — 無後端、無打包工具、載入快、可離線瀏覽

---

## 📂 內容結構 / 資料來源

本站內容整理自 **OpenMontage 專案文件**（`AGENT_GUIDE.md`、`PROJECT_CONTEXT.md`、`README.md`、`pipeline_defs/`、`styles/`、`tools/`）。

```
openmontage-explainer/
├── index.html          # 入口頁（meta / OG / JSON-LD / 字體）
├── data/
│   └── data.js         # 資料層：SITE_META + SITE_SECTIONS（12 區段，雙語）
├── assets/
│   ├── styles.css      # 工業／戰術遙測主題（暗色 + 淺色雙模式）
│   └── app.js          # 前端邏輯：區段渲染、scrollspy、modal、i18n、主題
├── .nojekyll           # 告訴 GitHub Pages 略過 Jekyll 處理
└── README.md
```

> ⚠️ **非官方導覽**：本網站為基於 OpenMontage repo 內容整理之導覽頁，如有錯誤或出入，請以專案原始文件（`AGENT_GUIDE.md` 等）為準。

---

## 🛠 本機使用

```bash
# 1. 取得專案
git clone git@github.com:tingwei161803/OpenMontage.git
cd OpenMontage/openmontage-explainer

# 2a. 最簡單：直接開啟 index.html
open index.html

# 2b. 或啟動本機伺服器（建議，深連結才正常）
uv run python -m http.server 4173
# 然後瀏覽 http://localhost:4173
```

> 本站為純靜態網站，不需安裝任何依賴。若要跑本機伺服器，一律使用 `uv`。

### （選用）部署到 GitHub Pages

本站可直接部署到 GitHub Pages：在 repo 設定中將 Pages 來源指向包含此資料夾的分支，網址形如 `https://tingwei161803.github.io/OpenMontage/openmontage-explainer/`。`.nojekyll` 已內附。

---

## 📝 聲明 / License

- 本站為基於 OpenMontage 內容之非官方導覽，內容著作權歸原專案所有。
- OpenMontage 本體以 **AGPLv3** 授權；本導覽頁隨附於同一 repo。
- 如為權利人且希望調整或移除內容，請開 issue 聯絡。
