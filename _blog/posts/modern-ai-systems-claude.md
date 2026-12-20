---
title: "05 · Final Boss：Claude"
date: 2026-12-20
slug: modern-ai-systems-claude
project: modern-ai-systems
epigraph: "最后一页，留给你来写。"
tags: [Claude, GoldCage, Docker, VPS, SSH, Outlook]
summary: "请 AI 帮忙搭好 GoldCage，用自己的邮箱注册 Claude。再看看如何在手机上订阅 Pro，以及日常使用时要留意哪些限制。"
---

# 05 · Final Boss：Claude

[这次，我们来用 Claude。]{#access}

先搭好[运行环境](#environment)，再[注册账号](#account)。已经能和 Claude 聊天了？可直接看[试用免费版](#warmup)、[付款方式](#payment)、[移动端订阅](#mobile-pro)或[查看用量](#usage)。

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

> **地区选择建议。** 先核对 **VPS 出口 IP 所在地**、**Outlook 所用 Microsoft 账户的[“国家或地区”](https://support.microsoft.com/zh-cn/accounts-billing/change-your-country-or-region-in-microsoft-store)** 和 **注册 Claude 所用手机号的归属地**。这三项要对应同一个 [Claude 支持的国家或地区](https://support.claude.com/zh-CN/articles/8461763)，所选地区尽量与你的实际居住地一致。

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

新账号还要完成[手机验证](https://support.claude.com/zh-CN/articles/8287232)。准备一个支持地区的合格手机号，按页面提示填入号码和短信验证码。还没决定用哪个号码的话，先读下一节。

### 接码平台怎么选？ {#phone}

接码平台可以代收短信。比较价格之前，先弄清楚**这笔钱能买到一次收码，还是能让你在一段时间内反复使用同一个号码**。

| 要问的问题 | 看服务说明里的哪些细节 |
| --- | --- |
| 号码符合要求吗？ | 核对所属地区和号码类型。Claude 明确不接受 VoIP、Google Voice 等号码。 |
| 谁能看到短信？ | 收件箱是否公开，号码是否多人共用，平台保留短信多久。公开收件箱不适合接收账号验证码。 |
| 以后还能用同一个号码吗？ | 能否续租原号、到期多久会被回收。能再次下单，不代表能拿回原号。 |
| 收不到短信怎么算钱？ | 区分按次和按期计费，查清超时未收码、号码被拒时的退款条件。 |

**最大的风险在下一条短信。** 临时号码到期后可能被重新分配。如果以后需要用原号验证，即使 Outlook 邮箱还在手里，也可能收不到验证码。[Claude 目前不支持更换已验证的手机号](https://support.claude.com/zh-CN/articles/8287232)。因此，优先选择自己能长期保留的合格手机号。

## 养号 · 先用免费版两三天 {#warmup}

刚注册好免费账号，**先别急着绑卡付费**。参考《Claude 开通手册》的做法，先用免费版 **2～3 天**。

1. **登录网页版。** 在 GoldCage 桌面里打开 Chrome，登录刚注册的 Claude 账号。这几天先在这里用，暂时不用接入 Claude Code。
2. **设置记忆。** 打开 **设置 → 你的 Claude（Your Claude）**，旧版界面在 **设置 → 记忆（Memory）**。确认[记忆功能](https://support.claude.com/zh-CN/articles/11817273)已开启，告诉她几条你希望她记住的日常偏好。
3. **每天聊几句。** 连续两三天，有空就和她聊聊近况，聊完退出即可。

这期间，页面可能会弹出升级邀请。等你确实需要更多额度时，建议**先按月订阅 Pro**，用一段时间再决定要不要升到 Max 或 Ultra。

[官方订阅流程](https://support.claude.com/zh-CN/articles/8325609)没有规定等待期，看到升级邀请也不代表之后可以免去[身份验证（KYC）](https://support.claude.com/zh-CN/articles/14328960)。

## 升级 Pro · 选 App Store 还是 Google Play？ {#payment}

**iPhone 或 iPad 用户可以通过 [Apple App Store](#ios-pro) 订阅。** 可以像[第二篇](/blog/modern-ai-systems-chatgpt/)那样，用支付宝购买 Apple 礼品卡，在 App Store 兑换成账户余额，再回到 Claude 确认订阅。余额足够时，可以跳过购卡和兑换。

**安卓用户可以通过 [Google Play](#android-pro) 订阅。** 先在 Google Play 里添加一张已开通国际支付业务的 **Mastercard 或 Visa 卡**，再回到 Claude 选择 Pro，在付款框里选这张卡。能否使用取决于商店地区和发卡行。

**购买前，建议先搜一搜同一渠道的近期成功案例。**

Claude 的[用户协议](https://www.anthropic.com/legal/consumer-terms)较严格，订阅规则也可能变化。先对照案例的开通日期、商店地区和付款方式。除了“绑卡成功”或“兑换成功”，还要看对方的 Claude 账号最后是否显示 Pro。

## 移动端订阅 · 在手机或平板上开通 Pro {#mobile-pro}

先在电脑上记下 Claude 登录邮箱，再在手机上用[相同方式登录](https://support.claude.com/zh-CN/articles/13189465)，点头像核对邮箱。**Apple 账户或 Google 账号负责付款，当前登录的 Claude 账号获得 Pro。** 以前订过的，先到[网页账单](https://claude.ai/settings/billing)或原商店确认旧订阅是否还有效。

### iPhone 或 iPad · 通过 App Store 订阅 {#ios-pro}

1. **先看订单。** 打开 [Claude 官方应用](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684)，在设置里找到 **Get more Claude**，点 **Upgrade → Get Pro plan**。在 Apple 订阅框核对币种、实付金额和续订周期。若跳到了网页结账页，就用不了 Apple 账户余额。[查看 iOS 订阅步骤](https://support.claude.com/en/articles/9266495-how-do-i-sign-up-for-claude-pro-on-the-claude-app-for-ios)。
2. **按需购卡。** 打开 App Store，点头像查看余额。要买卡时，可参考[第二篇的支付宝购卡方法](/blog/modern-ai-systems-chatgpt/#一张礼品卡怎样变成一个月的-plus)。礼品卡要与[商店地区](https://support.apple.com/zh-cn/108285)匹配。美区账户选美区 Apple Gift Card。部分订阅即使用余额支付，也可能要求[登记银行卡](https://support.apple.com/zh-cn/118245)。
3. **兑换并订阅。** 在 App Store 头像页点[兑换充值卡或代码](https://support.apple.com/zh-cn/118242)，到账后回 Claude 确认购买。Apple 会[优先尝试用余额全额扣款](https://support.apple.com/zh-cn/118244)。到 **设置 → 你的姓名 → 订阅 → Claude** 查看续订日期。

### Android · 通过 Google Play 订阅 {#android-pro}

1. **添加银行卡。** 打开 **Google Play → 头像 → 付款和订阅 → 付款方式**，查看[可用选项](https://support.google.com/googleplay/answer/2651410?hl=zh-Hans)。选择信用卡或借记卡，按提示[添加银行卡](https://support.google.com/googleplay/answer/4646404?hl=zh-Hans)并完成验证。
2. **选择套餐。** 打开 [Claude 官方应用](https://play.google.com/store/apps/details?id=com.anthropic.claude)，在设置里点 **Upgrade → Pro**，选月付或年付，再点 **Get Pro plan**。如果看到 **Claude Pro** 卡片，也可以从卡片进入。[查看 Android 订阅步骤](https://support.claude.com/en/articles/9612892-how-do-i-sign-up-for-claude-pro-on-claude-for-android)。
3. **确认付款。** 在付款框核对 Google 账号、卡号尾号和金额。若想用 Google Play 礼品卡，先看这笔订阅能否用 [Play 余额](https://support.google.com/googleplay/answer/6080850?hl=zh-Hans)支付，再决定是否购卡。购买后，到 **付款和订阅 → 订阅** 里[查看续订日期](https://support.google.com/googleplay/answer/7018481?hl=zh-Hans)。

## 日常使用 · 风控与 70% 经验法则 {#usage}

**除了网络出口，还要留意短时间内的用量。** 如果新账号一上来就开通高档套餐、接入 Claude Code，几小时内把额度用满，之后又频繁触发限流，就可能被误判为批量调用。这是《Claude 开通手册》对风控风险的经验判断。

打开网页版的 [设置 → 使用情况（Usage）](https://claude.ai/settings/usage)。以 Pro 为例，网页版和 Claude Code 共用额度，重点看[两项用量](https://support.claude.com/zh-CN/articles/11647753)。

- **当前会话（5 小时）**　从本轮第一条消息开始计时，五小时后重置。
- **每周用量（7 天）**　每周在账号指定的时间重置。会话额度恢复后，周用量仍会累计。

手册给了一条简单的经验法则。**任意一项用到 70% 左右，就先保存进度，休息一下或换别的工具。** 跑耗时的 Claude Code 任务前，尤其值得先看一眼这两行。70% 是给后续工作留余量的建议，官方没有把它列为风控阈值。

遇到限流（Rate Limit），按[页面提示](https://support.claude.com/zh-CN/articles/12466728)等额度重置，别让脚本反复重试。[服务条款](https://www.anthropic.com/legal/consumer-terms)明确禁止绕过限制，违规可能导致[账号停用](https://support.claude.com/zh-CN/articles/8241253)。

如果只想付月费，记得检查 [Usage credits](https://support.claude.com/zh-CN/articles/12429409) 是否关闭。开启后，超出套餐的用量会另行计费。

## 第七页之后 {#page-seven}

还记得[前言](/blog/modern-ai-systems-outline/)里那张空着的第七页吗？正中间写着四个字。

> 此处放图

[第一篇](/blog/modern-ai-systems-dsh/)，你请 DSH 帮你补上了那张图。今天，你请它读一份安装说明，帮你用上了另一个 AI。

在 Claude 里新开一段对话。眼前又是一片空白，输入框里的光标一闪一闪。

**这一次，连题目也留给你。**
