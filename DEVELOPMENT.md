# Development

`Binshao-Website`（`https://binshao.top`）本地开发与发布指南。

## 环境要求

- Node.js `24.x`（与 `.nvmrc` 和 `package.json#engines` 一致）
- pnpm `11.x`
- Git

## 本地开发

```bash
git clone https://github.com/Heybinshao/Binshao-Website.git
cd Binshao-Website
pnpm install
cp .env.example .env.local   # 按需填写
pnpm dev                     # 访问 http://localhost:3000
```

## 常用修改入口

| 需求                    | 文件路径                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| 个人资料 / 简介 / 关于  | `src/features/portfolio/data/user.ts`                                                            |
| 社交链接                | `src/features/portfolio/data/social-links-v2.tsx`                                                |
| AI / 工具面板数据与渲染 | `src/features/portfolio/data/tech-stack.tsx`、`src/features/portfolio/components/tech-stack.tsx` |
| Projects 作品列表       | `src/features/portfolio/data/projects.ts`                                                        |
| 页边手写批注            | `src/features/portfolio/components/handwritten-note.tsx`                                         |
| 字体与页面 Meta         | `src/app/layout.tsx`                                                                             |
| 暖色主题光影视频        | `src/components/leaves-overlay.tsx`、`public/leaves.mp4`、`public/leaves-poster.jpg`             |
| 博客文章（MDX）         | `src/features/doc/content/<english-slug>.mdx`                                                    |

> 光影视频容器用 `fixed inset-x-0 top-0 h-lvh`，不用 `inset-0`：移动端 Safari / 微信滚动时工具栏收起会改变动态视口高度，`inset-0` 跟随变高会让 `object-cover` 视频缩放偏移并在微信里闪空。

## 同步公众号推文到博客

直接从已发布的真实公众号推文 URL 拉取转换（本机脚本，不随仓库分发）：

```bash
python3 ~/workspace/scripts/wechat-to-blog-mdx.py "https://mp.weixin.qq.com/s/<ARTICLE_ID>" \
  --slug <english-slug> --tags "标签1,标签2"
```

## 推送前校验与部署

`main` 分支直接关联 GitHub Actions CI 和 Vercel Production 自动部署。推送前本地跑一遍全链：

```bash
pnpm format:write
pnpm format:check
pnpm lint
pnpm test:run
pnpm build
pnpm check-types
```

确认无误后提交推送：

```bash
git add -A
git commit -m "描述修改内容"
git push origin main
```

若 CI 已绿但 Vercel 偶发未收到 push 事件，推一条空提交重触发即可：

```bash
git commit --allow-empty -m "chore: trigger Vercel deployment" && git push origin main
```
