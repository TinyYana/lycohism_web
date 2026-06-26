# Lycohism 官方介紹網站

Lycohism 的公開介紹站：專案官網 ＋ 玩家導覽 ＋ 下載入口。內容整理自
[`TinyYana/lycohism`](https://github.com/TinyYana/lycohism) repo 的
README / `docs/FEATURES` / `docs/TUTORIAL` 與 `src/main/resources/*.yml`。

## 技術棧

- [Astro](https://astro.build/)（靜態輸出，內容優先）
- React 島嶼（只用在少量互動處）
- Vite（Astro 內建）
- TypeScript
- Astro scoped CSS ＋ CSS Modules（React 元件）

不使用 Next.js、Vue，也不引入大型 UI framework。

## 頁面

| 路徑 | 內容 |
|---|---|
| `/` | Hero、核心賣點、核心循環、新手卡關提示、玩法截圖（placeholder）、功能摘要、安裝摘要、結尾 CTA |
| `/features` | 自然現象、生活工具（分頁）、三大設施、輝能系統、遠征、BOSS、調律之路、世界生成、指令（可搜尋） |
| `/tutorial` | 卡關提示、第一次玩的步驟清單（進度存 localStorage） |
| `/download` | 版本狀態、Releases、建置與安裝、授權摘要、適合誰、目前不保證 |

## 開發

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

## 建置與預覽

```bash
pnpm build      # 產物在 dist/
pnpm preview    # 本地預覽 dist/
pnpm check      # astro check（型別檢查）
```

## 部署

`pnpm build` 產生純靜態的 `dist/`，可直接丟到：

- **Cloudflare Pages**：build command `pnpm build`，output `dist`
- **Vercel**：偵測為 Astro，零設定
- **GitHub Pages**：build `dist/` 後發佈；若部署在子路徑（如 `/lycohism`），
  在 `astro.config.mjs` 設定 `base: '/lycohism'`

## 結構

```txt
src/
  data/lycohism.ts        # 所有文案／資料集中於此（勿散落 JSX）
  layouts/Layout.astro    # SEO / OG / favicon / scroll reveal
  components/              # Astro 靜態元件
  components/react/        # React 互動島嶼（Tabs / Checklist / CommandPalette）
  pages/                   # 四個頁面
  styles/global.css        # 設計 token 與基礎樣式
public/favicon.svg
```

## 注意

- 內容皆來自 repo 文件，未自行發明功能；ALPHA 狀態誠實呈現。
- 未使用任何 Minecraft 官方圖片或受版權保護素材；截圖區為純 CSS placeholder。
- 文案以繁體中文為主；`src/data/lycohism.ts` 預留英文資料結構待補。
