---
title: "05 · Final Boss：Claude"
date: 2026-12-20
slug: modern-ai-systems-claude
project: modern-ai-systems
epigraph: "最后一页，留给你来写。"
tags: [Claude, GoldCage, Docker, VPS, SSH, Outlook]
summary: "第一篇，我们请 AI 画一张图。这一次，请它帮忙搭好 GoldCage，再用自己的邮箱注册 Claude。"
---

# 05 · Final Boss：Claude

[这次，我们来用 Claude。]{#access}

先搭好[运行环境](#environment)，再[注册账号](#account)，用免费版聊上几句。

## 环境 · 顺着一条消息看懂 GoldCage {#environment}

> [**GoldCage（金丝笼）**](https://github.com/jidouqie/goldcage) 的作者是 [**jidouqie**](https://github.com/jidouqie)，抖音和 B 站昵称「**吉豆茄**」。感谢作者公开源码和部署文档。[在 B 站观看吉豆茄的演示（12 分 46 秒）](https://www.bilibili.com/video/BV1cwmQzSEJ8/)。

还记得[上一篇](/blog/modern-ai-systems-plugins/#execution)的那个问题吗？**工具究竟在哪台电脑上执行？**

### 先分清两条线 {#route}

这张[系统链路图](/assets/blog/modern-ai-systems/goldcage-route.svg?v=2)采用 GoldCage 的[双容器设计](https://github.com/jidouqie/goldcage/blob/main/docs/architecture.md)。为了看清一条请求怎样离开本机，这里选用 SSH 隧道连接一台海外 VPS（虚拟专用服务器）。

![虚线是本机的桌面交互。沿实线从右上角出发，跟着一条消息走到 Claude 服务。图中省略了返回路径。](/assets/blog/modern-ai-systems/goldcage-route.svg?v=2){loading=lazy decoding=async}

**看虚线。** 你在本机浏览器里敲字，按键传给本机的 `desktop` 容器，桌面画面再传回来。看起来像在远程操作一台电脑，其实这张桌面就运行在本机的 [Docker](https://docs.docker.com/get-docker/) 里。

**看实线。** 点下发送，桌面里的 Claude 客户端或 Chrome 发出请求。`net` 容器里的 sing-box 网关把连接交给本机的 SOCKS5 代理端口，再由 OpenSSH 经加密隧道转到 VPS。VPS 将 HTTPS 流量转发给 Claude 服务。

这也解释了为什么 SSH 隧道断开后，你还能在桌面上打字，却发不出消息。

### 海外 VPS 需要准备什么？ {#vps}

图里的 VPS 只负责转发连接。桌面占用本机内存，模型推理由云端完成。已有兼容的代理，就可以跳过租用 VPS 这一步。

租用前，先查 [Claude 支持地区名单](https://support.claude.com/zh-CN/articles/8461763)。[注册 Claude](https://support.claude.com/zh-CN/articles/8287232) 时，你本人要在支持地区，验证用的手机号也要来自支持地区。截至 2026 年 12 月 20 日，中国大陆尚未列入名单。VPS 只能改变网络出口。

> **再核对三处地区。** 如果你长期住在 Claude 支持的地区，建议让 **VPS 出口 IP 所在地**、**Outlook 所用 Microsoft 账户的[“国家或地区”](https://support.microsoft.com/zh-cn/accounts-billing/change-your-country-or-region-in-microsoft-store)** 和 **注册 Claude 的手机号归属地** 尽量与你的实际居住地一致。Claude 的公开注册说明没有要求这三项必须相同。

1. **选购前**，核对服务条款是否允许预期用途，再看网络延迟、流量限制、续费价格和取消方式。
2. **开通后**，在本机[生成 SSH 密钥对](https://man.openbsd.org/ssh-keygen.1)，只把公钥交给服务器。首次连接时，通过服务商控制台核对主机指纹。另开一个终端，确认普通用户可以用密钥登录。

### 让 Agent 帮你搭好环境 {#setup}

把 [GoldCage 仓库链接](https://github.com/jidouqie/goldcage)发给 [DSH](/blog/modern-ai-systems-dsh/) 或 [Codex](/blog/modern-ai-systems-codex/)，告诉它你用的操作系统和已有的网络条件。请它读项目说明，帮你完成安装和配置，再确认桌面能打开、里面的浏览器能上网。密码和私钥留在自己手里。

## 账号 · 从一封邮件到一条短信 {#account}

注册时看不懂页面提示，可以隐去个人信息，把提示发给刚才帮你搭环境的 Agent，问问它这一步在验证什么、接下来该在哪个窗口操作。登录链接和验证码留给自己。

如果已经有能长期使用的邮箱，可以直接跳到[用邮箱注册 Claude](#email-login)。想为 Claude 单独开一个邮箱，可以用 Outlook。

### 注册一个 Outlook 邮箱 {#outlook}

1. 打开 [Outlook.com](https://outlook.com/)，选择“创建免费帐户”。如果浏览器已经登录了其他微软账号，可以另开一个隐私窗口，再进入[微软注册页](https://signup.live.com/)。
2. 选择一个可用的 `@outlook.com` 地址，按页面提示设置登录方式、填写资料并完成验证。记下完整邮箱地址，确认能打开收件箱。
3. 进入 [Microsoft 账户安全页](https://account.microsoft.com/security)，选择“管理我的登录方式”，添加一个常用的备用邮箱或验证器，按提示完成验证。入口有变化时，可以对照微软的[注册说明](https://support.microsoft.com/zh-cn/accounts-billing/manage/how-to-create-a-new-microsoft-account)和[安全信息说明](https://support.microsoft.com/zh-cn/accounts-billing/manage/microsoft-account-security-info-verification-codes)。

### 用邮箱注册 Claude {#email-login}

在 [Claude 登录页](https://claude.ai/login) 输入邮箱，选择“使用电子邮件继续”。回到收件箱，点开 Claude 发来的登录链接。

如果在 GoldCage 里的 Chrome 发起登录，却在手机上点了邮件里的链接，[页面可能会显示一串验证码](https://support.claude.com/zh-CN/articles/13189465)。把它填回最初发起登录的窗口，也就是 GoldCage 里的 Chrome。

新账号还要完成[手机验证](https://support.claude.com/zh-CN/articles/8287232)。准备一个支持地区的合格手机号，按页面提示填入号码和短信验证码。号码不限于美国。还没决定用哪个号码的话，先读下一节。

### 接码平台怎么选？ {#phone}

接码平台可以代收短信。比较价格之前，先弄清楚**这笔钱能买到一次收码，还是能让你在一段时间内反复使用同一个号码**。

| 要问的问题 | 看服务说明里的哪些细节 |
| --- | --- |
| 号码符合要求吗？ | 核对所属地区和号码类型。Claude 明确不接受 VoIP、Google Voice 等号码。 |
| 谁能看到短信？ | 收件箱是否公开，号码是否多人共用，平台保留短信多久。公开收件箱不适合接收账号验证码。 |
| 以后还能用同一个号码吗？ | 能否续租原号、到期多久会被回收。能再次下单，不代表能拿回原号。 |
| 收不到短信怎么算钱？ | 区分按次和按期计费，查清超时未收码、号码被拒时的退款条件。 |

**最大的风险在下一条短信。** 临时号码到期后可能被重新分配。如果以后需要用原号验证，即使 Outlook 邮箱还在手里，也可能收不到验证码。[Claude 目前不支持更换已验证的手机号](https://support.claude.com/zh-CN/articles/8287232)。因此，优先选择自己能长期保留的合格手机号。

## 第七页之后 {#page-seven}

还记得[前言](/blog/modern-ai-systems-outline/)里那张空着的第七页吗？正中间写着四个字。

> 此处放图

[第一篇](/blog/modern-ai-systems-dsh/)，你请 DSH 帮你补上了那张图。今天，你请它读一份安装说明，帮你用上了另一个 AI。

眼前又是一片空白。Claude 的输入框里，光标一闪一闪。

**这一次，连题目也留给你。**
