# 作者批注发布服务

博客默认使用已部署的私有授权弹窗，文章页在作者通过 GitHub 验证后自动提交所选批注。日常写作和发布见[文章批注说明](../_blog/annotations/)。如需自行托管发布服务，本目录提供可选的 Cloudflare Worker，通过 GitHub 文件接口提交批注。

## 配置

1. 在 Cloudflare 账号中启用 Workers 的 `workers.dev` 子域名。从本目录运行以下命令部署服务，记下返回的 HTTPS 域名。

   ```sh
   npx wrangler@4 login
   npx wrangler@4 deploy
   ```

2. 在 GitHub 的 **Settings → Developer settings → GitHub Apps** 新建一个仅此账号可安装的 App。Homepage URL 填 `https://zhaimingshuzms.github.io/blog/`，Callback URL 填上一步得到的域名并追加 `/auth/callback`。关闭 webhook，在 Repository permissions 下将 Contents 设为 Read and write，其余保留默认。点击 Install App，授权仓库 `zhaimingshuzms/zhaimingshuzms.github.io`。从 App 的 General 页面取得 **Client ID** 并生成 **Client secret**。
3. 在本目录设置 Worker 的三个密钥。前两条命令会分别提示输入 Client ID 和 Client secret，第三条会随机生成一个 32 字节的会话密钥。Worker 配置与仓库中均无需存放密钥值。

   ```sh
   npx wrangler@4 secret put GITHUB_CLIENT_ID
   npx wrangler@4 secret put GITHUB_CLIENT_SECRET
   openssl rand -base64 32 | npx wrangler@4 secret put SESSION_KEY
   ```

4. 把 `_blog/annotation-settings.json` 的 `publish_origin` 设为部署得到的 HTTPS 源地址，仅含协议、域名和端口（若有），提交到 `main`。博客构建完成后，在文章页选中一条自己的草稿进行登录和发布。

## 发布行为

- GitHub 登录使用授权码、PKCE 和十分钟有效的浏览器状态 Cookie。Worker 根据 GitHub 返回的用户数字 ID `29573647` 确认作者身份；此次用户授权限定到仓库 ID `599000228`。
- 写入接口只接受来自博客源的请求。编辑器在内存中持有最多十五分钟有效的加密会话令牌；Worker 仅能在固定的 `main` 分支下更新 `_blog/annotations/<slug>.json`。
- 每次提交最多五十条。多个设备同时提交时，Worker 按批注 ID 合并，重新读取有冲突的文件版本后重试。网络中断后可以再次发布同一批。
- 在公开仓库收到提交时，原句和批注已公开。文章页会在博客构建及 Pages 部署完成后展示批注。

在本目录运行 `node --test test/worker.test.mjs` 可用模拟的 GitHub 服务验证登录和发布。测试使用 Node.js 22 或更新版本。

[GitHub App 用户授权](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app) · [GitHub 仓库文件接口](https://docs.github.com/en/rest/repos/contents#create-or-update-file-contents) · [Cloudflare Workers 密钥](https://developers.cloudflare.com/workers/configuration/secrets/)
