# 🏎️ 南台科大車展 STUST Motor Show

網頁設計課程作業範本：一頁式（One-Page）活動網站，使用純 **HTML + CSS + JavaScript**，不需要任何框架或外部圖片，可直接部署到 **GitHub Pages**。

> ⚠️ 本網站內容（日期、車款、議程、主辦單位）皆為示意，請依作業需求自行修改。

## 📁 檔案結構

```
stust-car-show/
├── index.html      # 網頁主體（所有區塊）
├── css/
│   └── style.css   # 樣式（含 RWD 響應式）
├── js/
│   └── main.js     # 互動功能
└── README.md       # 說明文件（本檔）
```

## ✨ 網站區塊與功能

| 區塊 | 內容 | 使用到的技術 |
|------|------|--------------|
| 導覽列 | 固定置頂、捲動變色、手機漢堡選單、目前區塊高亮 | `position: fixed`、IntersectionObserver |
| 主視覺 Hero | 活動標題、倒數計時、會跑的車子動畫 | CSS `@keyframes`、`setInterval` |
| 活動介紹 | 簡介、數字跳動統計、特色卡片 | CSS Grid、`requestAnimationFrame` |
| 展出車款 | 車款卡片 + 分類篩選按鈕 | `data-*` 屬性、classList |
| 活動議程 | Day 1 / Day 2 分頁切換時間軸 | Tabs 切換 |
| 交通資訊 | 地址、交通方式、Google 地圖 | `<iframe>` 嵌入 |
| 立即報名 | 表單 + 前端驗證 | 正規表達式驗證 Email |
| 常見問題 | 可展開收合的 FAQ | `<details>` / `<summary>` |
| 頁尾 | 主辦單位、版權、回到頂端按鈕 | — |

另外也有：捲動進場動畫、`prefers-reduced-motion` 無障礙支援、手機／平板／桌機 RWD。

## 🚀 上傳到 GitHub 並開啟網頁

### 方法一：直接在網頁上傳（最簡單）
1. 登入 [GitHub](https://github.com)，右上角 **＋ → New repository**。
2. Repository name 輸入例如 `stust-car-show`，選 **Public**，按 **Create repository**。
3. 點 **uploading an existing file**，把 `index.html`、`css` 資料夾、`js` 資料夾、`README.md` **一起拖進去**（要保持資料夾結構）。
4. 按 **Commit changes**。
5. 到 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 **main**、資料夾選 **/(root)**，按 **Save**。
6. 等 1～2 分鐘，網址會是：
   `https://你的帳號.github.io/stust-car-show/`

### 方法二：使用 Git 指令
```bash
cd stust-car-show
git init
git add .
git commit -m "first commit: 南台科大車展一頁式網站"
git branch -M main
git remote add origin https://github.com/你的帳號/stust-car-show.git
git push -u origin main
```
接著同樣到 **Settings → Pages** 開啟。

## ✏️ 常見修改位置

| 想改的東西 | 檔案 | 位置 |
|------------|------|------|
| 主題顏色 | `css/style.css` | 最上方 `:root` 的 `--red` |
| 倒數的活動日期 | `js/main.js` | `const eventDate = new Date(...)` |
| 顯示的日期文字 | `index.html` | `.hero-tag` 與議程分頁按鈕 |
| 新增車款 | `index.html` | 複製一個 `<article class="car-card">`，修改 `data-category` 與漸層色 `--c1`、`--c2` |
| 主辦單位 | `index.html` | `<footer>` 內 |

### 換成真實汽車照片
把 `.car-img` 裡的 `<svg>` 換成圖片即可：
```html
<div class="car-img"><img src="images/car1.jpg" alt="車款名稱"></div>
```
並在 CSS 加上：
```css
.car-img img { width: 100%; height: 100%; object-fit: cover; }
```
（記得使用自己拍攝或有授權的照片。）

### 讓報名表單真的收到資料
目前表單只在前端驗證、不會送出。可以改用 [Formspree](https://formspree.io) 或 Google 表單：把 `<form>` 加上 `action` 與 `method="POST"`，並移除 `main.js` 裡的 `e.preventDefault()`。

## 🛠️ 本機預覽
直接用瀏覽器開啟 `index.html` 即可；或在 VS Code 安裝 **Live Server** 擴充功能，對 `index.html` 按右鍵 → **Open with Live Server**。

---
© 南台科大車展 — 網頁設計課程作業範本
