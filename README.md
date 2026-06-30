# 何洋洋个人作品集网站

React + Vite + TypeScript 构建的 AI 影像创作者作品集首页。

## 常用命令

```bash
npm install
npm run dev
npm run build
```

如果当前终端没有 npm，也可以使用：

```bash
pnpm install
pnpm dev
pnpm build
```

## 内容维护

主要文字与项目数据集中在 `src/data/portfolio.ts`。作品图片当前使用 CSS 渐变占位，后续可在 `works` 数据中增加图片字段，并在 `src/components/Works.tsx` 中替换占位区域。
