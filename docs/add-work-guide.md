# 后续添加作品素材说明

这个网站目前是个人作品集模板，不默认假装所有项目都有公开视频或完整素材。后续上传图片、视频、封面或过程图时，按下面流程接入。

## 1. 先判断素材属于哪个项目

- `short-drama-first`：第一部公开 AI短剧项目
- `character-realization`：游戏角色真人化图片创作
- `stay-here`：梦境短片《停在这里》概念开发
- `ue5-forest-cabin`：UE5 森林小屋场景作品
- `ancient-props`：古风短剧场景与道具提示词设计
- `tiktok-product`：海外 TikTok 产品种草短视频

## 2. 放入对应目录

```text
public/assets/projects/short-drama-first/
  cover.jpg
  preview.mp4
  still-01.jpg
  still-02.jpg

public/assets/projects/character-realization/
  cover.jpg
  image-01.jpg
  image-02.jpg
  image-03.jpg

public/assets/projects/stay-here/
  cover.jpg
  concept-01.jpg
  concept-02.jpg
  concept-03.jpg

public/assets/projects/ue5-forest-cabin/
  cover.jpg
  preview.mp4
  image-01.jpg
  image-02.jpg

public/assets/projects/ancient-props/
  cover.jpg
  process-01.jpg
  process-02.jpg
  prompt-structure.jpg

public/assets/projects/tiktok-product/
  cover.jpg
  preview.mp4
  still-01.jpg
```

## 3. 更新数据文件

编辑 `src/data/portfolio.ts` 中对应项目：

- 上传封面：更新 `cover`
- 上传视频：更新 `video`，并把 `mediaType` 改为 `video` 或 `mixed`
- 上传多张图：更新 `gallery`
- 上传过程图：更新 `processImages`
- 素材齐了：把 `isReady` 改为 `true`
- 素材未齐：保持 `isReady: false`
- 根据展示状态更新 `status`、`publicLevel` 和 `comingSoonText`

路径示例：

```ts
cover: '/assets/projects/short-drama-first/cover.jpg',
video: '/assets/projects/short-drama-first/preview.mp4',
gallery: [
  '/assets/projects/short-drama-first/still-01.jpg',
  '/assets/projects/short-drama-first/still-02.jpg',
],
isReady: true,
```

## 4. 显示规则

- 有视频才显示播放控件。
- 只有图片时显示图片画廊，不显示视频播放按钮。
- 概念项目显示概念图占位或概念图画廊。
- 过程项目显示过程图或提示词结构图。
- 素材未上传时显示“素材整理中”“视频待补充”“图片待补充”等占位提示。

视频使用 `preload="metadata"`，不会在首页自动加载所有视频。页面不提供下载按钮，视频带基础 `controlsList="nodownload"`，图片设置 `draggable=false`。

## 5. 检查

每次接入素材后运行：

```bash
npm run build
```

如果当前电脑没有 `npm` 命令，可以使用项目已有的包管理器或本地运行环境完成同等构建检查。
