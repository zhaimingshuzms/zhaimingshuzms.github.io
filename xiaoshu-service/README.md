# 晓书的问答服务

网页从 `assets/xiaoshu-config.json` 读取问答接口。接口为空或服务暂时不可用时，访客仍可查阅站内资料。当前形象来自翻书立绘，位于 `assets/xiaoshu.webp`。

## 部署

在仓库根目录，用已登录该 Cloudflare 账号的 Wrangler 部署。

```sh
npx wrangler@4 login
npx wrangler@4 deploy --config xiaoshu-service/wrangler.toml
```

首次部署按 Cloudflare 提示选择自己的账户和 `workers.dev` 子域名。配置文件会同时绑定 Workers AI 和提问频率限制。部署成功后，在 `assets/xiaoshu-config.json` 的 `endpoint` 字段填入部署输出的 HTTPS 地址，并在结尾追加 `/chat`。将配置提交至 `main` 后，打开博客，点击「问晓书」试问「明舒在研究什么？」。

## 资料与测试

博客发布时，`_blog/build.py` 从公开的 About 页面、项目目录和文章生成 `blog/xiaoshu/`。正文按小节保存，沿用网页锚点并保留公式的 TeX。文章不需要新增元数据。

网页按次发送问题、当前页面路径、选中文字和最近三轮成功对话，当前标签页用 `sessionStorage` 保留记录。「新对话」会清除它们。Worker 使用固定站点的发布资料调用 Workers AI，引用链接由检索到的页面和章节生成。

```sh
node --test xiaoshu-service/test/*.test.mjs
npx wrangler@4 deploy --dry-run --config xiaoshu-service/wrangler.toml
```
