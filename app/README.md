# AURORA · 沉浸式極光體驗 ✨

一個用 **React + 純手工 CSS** 打造、以視覺震撼為目標的一頁式創意網站。
不依賴任何 UI / 動畫函式庫，所有效果皆由 CSS 動畫、漸層、玻璃材質與少量
原生 JS（Canvas、IntersectionObserver、requestAnimationFrame）構成。

## 視覺亮點

| 效果 | 說明 |
| --- | --- |
| 🌌 流動極光背景 | 多層 radial / conic 漸層光球 + 透視網格地平線，永不靜止地呼吸翻湧 |
| 🖱️ 自訂雙環游標 | 外環緩動跟隨、懸停可互動元素時放大、點擊回饋 |
| 🔦 滑鼠 spotlight | 全域光暈跟隨游標位置 |
| ✨ Canvas 星塵 | 漂浮光點 + 近距連線，並對游標產生排斥 |
| 🔤 動態文字 | 標題逐字 3D 翻入、漸層流動文字 |
| 🪟 玻璃 3D 卡片 | Glassmorphism + 游標追蹤光斑 + 立體傾斜 + 掠光 |
| 🧲 磁吸按鈕 | 游標靠近時朝其偏移、離開彈回 |
| 📜 捲動進場 | IntersectionObserver 驅動的錯位淡入 |
| 🎞️ 無限跑馬燈 | 描邊字 hover 填色、滑入暫停 |
| 📊 數字滾動 | easeOutExpo 計數動畫 |
| 🎚️ 捲動進度條 | 頂部漸層進度指示 |
| 🎛️ 噪點質感 | SVG fractalNoise overlay |

> ♿ 全站尊重 `prefers-reduced-motion`：偵測到時自動停用動畫與粒子。

## 開發

```bash
npm install
npm run dev      # 開發伺服器 http://localhost:5173
npm run build    # 產出 dist/
npm run preview  # 預覽正式版本
```

## 結構

```
src/
├─ App.jsx              # 組合 + 全域互動（spotlight / 進度條）
├─ index.css           # 全部視覺語言（設計 tokens / 動畫 / 元件樣式）
├─ components/         # Cursor, ParticleField, Nav, Hero, Marquee,
│                       Features, Showcase, Stats, CTA, Footer, Reveal
└─ hooks/             # useInView, useMagnetic, useTilt, useCountUp
```

以 React + 純 CSS 手工打磨 — 2026。
