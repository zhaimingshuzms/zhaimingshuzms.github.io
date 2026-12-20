---
title: "05 · Final Boss：Claude"
date: 2026-12-20
slug: modern-ai-systems-claude
project: modern-ai-systems
epigraph: "最后一页，留给你来写。"
tags: [Claude, GoldCage, Docker, VPS, SSH, Outlook]
summary: "请 AI 帮忙搭好 GoldCage，用自己的邮箱注册 Claude。再试试聊天记忆，看看如何在手机上订阅 Pro，以及怎样给重要任务留出额度。"
---

# 05 · Final Boss：Claude

[这次，我们来用 Claude。]{#access}

先搭好[运行环境](#environment)，再[注册账号](#account)。已经能和 Claude 聊天了？可以直接从[试用免费版](#warmup)、[移动端订阅](#mobile-pro)或[查看用量](#usage)读起。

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

## 养号 · 先用免费版试两三天 {#warmup}

刚发完第一条消息，侧栏里就有个「升级」按钮。现在点，还是过两天再点？

有人把新账号先用两三天的做法叫作“养号”。[Claude 的订阅说明](https://support.claude.com/zh-CN/articles/8325609)里没有规定要等几天。看到升级邀请，也不能据此判断账号是否通过了某种审核。

这两三天，我倒想试一件事。**下次打开 Claude 时，有哪句话不用再说一遍？**

还记得[上一篇](/blog/modern-ai-systems-plugins/#skills)的会议纪要吗？在网页版打开 **设置 → 你的 Claude（Your Claude）**，旧版界面在 **设置 → 记忆（Memory）**。如果愿意让它记住偏好，确认[聊天记忆](https://support.claude.com/zh-CN/articles/11817273)已开启，再告诉它一句。

> 请记住，我的会议纪要分两栏。已经决定的事写在「拍板了」，还在讨论的提议写在「下回再议」。

第二天，新开一段对话，别再提格式。

> 帮我整理这段会议记录。小林提议周五上线。大家决定周四再评估一次。

这次，大家只敲定了周四再评估。看看“周五上线”有没有被写进「下回再议」。**把两件事分对，说明它读懂了记录。连你起的栏目名都用上了，才更像是记住了你的习惯。** 还可以打开记忆设置，核对它实际保存了什么。

接下来，照常拿它做自己的事。免费版够用，就先用着。如果总在工作做到一半时碰到用量限制，可以先试一个月 Pro，再决定是否需要更高档的套餐。

## 移动端订阅 · 在手机或平板上开通 Pro {#mobile-pro}

[第二篇](/blog/modern-ai-systems-chatgpt/)里，我们分清了两个账号。这次也一样。**Apple 账户或 Google 账号负责付款，当前登录的 Claude 账号获得 Pro。**

先在电脑上记下 Claude 账号的邮箱，再在手机或平板上沿用[原来的登录方式](https://support.claude.com/zh-CN/articles/13189465)。打开侧栏，点底部的齿轮或头像，核对邮箱。如果你订过 Claude，先在[网页账单](https://claude.ai/settings/billing)或当初付款的商店确认旧订阅是否还有效。

### iPhone 或 iPad · App Store {#ios-pro}

1. 打开 [Claude 官方应用](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684)，在设置里的 **Get more Claude** 卡片上点 **Upgrade → Get Pro plan**。入口可对照 [iOS 订阅说明](https://support.claude.com/en/articles/9266495-how-do-i-sign-up-for-claude-pro-on-the-claude-app-for-ios)。
2. 先停在 Apple 的确认框，核对套餐、实付金额、续订周期和付款方式。打算用礼品卡时，先查[余额适用范围](https://support.apple.com/zh-cn/118245)。有些订阅仍要求登记其他付款方式。需要兑换时，再回看[第二篇的兑换步骤](/blog/modern-ai-systems-chatgpt/#一张礼品卡怎样变成一个月的-plus)。
3. 确认购买后，在系统的 **设置 → 你的姓名 → 订阅** 里找到 Claude，记下续订日期。

### Android · Google Play {#android-pro}

1. 打开 [Google Play 上的 Claude](https://play.google.com/store/apps/details?id=com.anthropic.claude)。在设置里点 **Upgrade → Pro**，选择月付或年付，再点 **Get Pro plan**。如果直接看到 **Claude Pro** 卡片，从卡片进入即可，详见 [Android 订阅说明](https://support.claude.com/en/articles/9612892-how-do-i-sign-up-for-claude-pro-on-claude-for-android)。
2. 在 Google Play 付款框核对扣款账号、付款方式、金额和续订周期。确认购买后，到 **Google Play → 头像 → 付款和订阅 → 订阅** [查看 Claude 的续订日期](https://support.google.com/googleplay/answer/7018481?hl=zh-Hans)。

### 手机扣了钱，电脑上还是 Free {#paid-but-free}

**先别再买一次。** 在手机和电脑上分别打开 Claude 设置，逐字核对邮箱。确认是同一个账号后，刷新网页，再看套餐。

[移动端内购收据](https://support.claude.com/zh-CN/articles/8325618)由应用商店提供。苹果设备查 [Apple 订阅记录](https://support.apple.com/zh-cn/118428)和收据邮件，安卓设备查 [Google Play 订单记录](https://support.google.com/googleplay/answer/2850369?hl=zh-Hans)。如果商店显示订阅有效，Claude 仍未开通，带上购买日期和订单号联系 [Claude 支持](https://support.claude.com/zh-CN/articles/9015913)。

如果要[申请退款](https://support.claude.com/zh-CN/articles/12386328)，先看收据是谁开的。

- **App Store**　用付款的 Apple 账户登录 [reportaproblem.apple.com](https://reportaproblem.apple.com/)，选择“申请退款”。若不打算续费，还要另外取消订阅。
- **Google Play**　准备好收据上以 `GPA.` 开头的订单号，联系 Claude 支持核查退款资格。

## 日常使用红线 · 用到 70% 就要停吗？ {#usage}

又是周四晚上。明早组会，第七页的图已经画好了，还差最后一遍校对。假设你打开网页版的 [设置 → 使用情况（Usage）](https://claude.ai/settings/usage)，看见两行数字。

| 用量示例 | 已用 | 下次重置 |
| --- | --- | --- |
| 当前会话 | 72% | 今晚 11 点 |
| 本周用量 | 38% | 周六上午 |

以 Pro 为例，[五小时的会话额度和每周额度](https://support.claude.com/zh-CN/articles/11647753)各有一个重置时间。前者从这个时段的第一条消息算起，后者每七天在账号指定的时间重置。假如你现在合上电脑，期间也没有别的任务在跑，**今晚 11 点，第一行归零，第二行仍是 38%。**

把两个百分比换个位置呢？如果本周已经用了 72%，今晚再等几个小时，也等不回用掉的周额度。用同一份订阅登录 Claude Code，照样和网页版共用额度。

我会把 **70% 当作留出余量的提醒**。任一项接近七成，就先保存进度，留出最后校对和返工的份额。如果只是想换一组数据重新画图，直接跑[绘图练习包](/assets/blog/modern-ai-systems/page7-lab.zip)里的小程序就好。官方的[用量说明](https://support.claude.com/zh-CN/articles/12466728)没有把 70% 列为封号线。

日常使用时，还有三件事值得留意。

- **碰到限额，先看重置时间。** 把已经完成的事、改过的文件和下一步记下来，等额度恢复后再继续。别让脚本反复重试。
- **只想付月费，就别开启额外用量。** 启用 [Usage credits](https://support.claude.com/zh-CN/articles/12429409) 后，超出套餐的部分会按量计费。如果确实需要，先设置支出上限，再检查自动充值开关。
- **账号自己用。** 不共享登录凭据，不用脚本绕过限制。要批量处理任务，先查 [Anthropic 的使用条款](https://www.anthropic.com/legal/consumer-terms)，选择官方允许的接口。

## 第七页之后 {#page-seven}

还记得[前言](/blog/modern-ai-systems-outline/)里那张空着的第七页吗？正中间写着四个字。

> 此处放图

[第一篇](/blog/modern-ai-systems-dsh/)，你请 DSH 帮你补上了那张图。今天，你请它读一份安装说明，帮你用上了另一个 AI。

在 Claude 里新开一段对话。眼前又是一片空白，输入框里的光标一闪一闪。

**这一次，连题目也留给你。**
