---
title: "05 · Final Boss：Claude"
date: 2026-12-20
slug: modern-ai-systems-claude
project: modern-ai-systems
epigraph: "最后一页，留给你来写。"
tags: [Claude, GoldCage, Docker, VPS, SSH, Claude Pro]
summary: "用 GoldCage 搭好环境，用 Outlook 注册 Claude。比较接码服务时，别忘了问一句，下一条短信谁能收到？"
---

# 05 · Final Boss：Claude

[这次，我们来用 Claude。]{#access}

先搭好[运行环境](#environment)，再[注册账号](#account)，用免费版聊上几句。怎么升级到 Pro，留作[最后一道开放题](#pro)。

## 环境 · 顺着一条消息看懂 GoldCage {#environment}

> [**GoldCage（金丝笼）**](https://github.com/jidouqie/goldcage) 的作者是 [**jidouqie**](https://github.com/jidouqie)，抖音和 B 站昵称「**吉豆茄**」。感谢作者公开源码和部署文档。[在 B 站观看吉豆茄的演示（12 分 46 秒）](https://www.bilibili.com/video/BV1cwmQzSEJ8/)。

在本机浏览器里打开 GoldCage 桌面，再点开桌面里的 Chrome。现在，屏幕上有了两个浏览器。

假如外面的浏览器能上网，里面的却打不开网页，你会先查哪一个？

回到[上一篇](/blog/modern-ai-systems-plugins/#execution)的那个问题。**工具究竟在哪台电脑上执行？**

### 先分清两条线 {#route}

这张[系统链路图](/assets/blog/modern-ai-systems/goldcage-route.svg?v=2)采用 GoldCage 的[双容器设计](https://github.com/jidouqie/goldcage/blob/main/docs/architecture.md)。为了看清一条请求怎样离开本机，这里选用 SSH 隧道连接一台海外 VPS（虚拟专用服务器）。

![虚线是本机的桌面交互。沿实线从右上角出发，跟着一条消息走到 Claude 服务。图中省略了返回路径。](/assets/blog/modern-ai-systems/goldcage-route.svg?v=2){loading=lazy decoding=async}

**看虚线。** 你在外面的浏览器里敲字，按键传给本机的 `desktop` 容器，桌面画面再传回来。看起来像在远程操作一台电脑，其实这张桌面就运行在本机的 [Docker](https://docs.docker.com/get-docker/) 里。

**看实线。** 点下发送，桌面里的 Claude 客户端或 Chrome 发出请求。`net` 容器里的 sing-box 网关把连接交给本机的 SOCKS5 代理端口，再由 OpenSSH 经加密隧道转到 VPS。VPS 将 HTTPS 流量转发给 Claude 服务。

如果隧道断了，你可能仍能在那张桌面上打字、保存文件，却发不出消息。**虚线还通着，实线中断了。** 外面的浏览器仍走原来的网络，所以能照常打开网页。

### 海外 VPS 需要准备什么？ {#vps}

图里的 VPS 只负责转发连接。桌面占用本机内存，模型推理由云端完成。已有兼容的代理，就可以跳过租用 VPS 这一步。

租用前先核对[支持地区名单](https://support.claude.com/zh-CN/articles/8461763)。截至 2026 年 12 月 20 日，中国大陆尚未列入其中。VPS 能改变请求的出口，Claude 的[使用条件](https://support.claude.com/zh-CN/articles/8325609)仍取决于你本人所在的地区。

1. **选购前**，核对服务条款是否允许预期用途，再看网络延迟、流量限制、续费价格和取消方式。
2. **开通后**，在本机[生成 SSH 密钥对](https://man.openbsd.org/ssh-keygen.1)，只把公钥交给服务器。首次连接时，通过服务商控制台核对主机指纹。另开一个终端，确认普通用户可以用密钥登录。
3. **建立连接时**，可以用 OpenSSH 的 [`-D` 选项](https://man.openbsd.org/ssh.1#D)在本机提供 SOCKS 代理。确认 GoldCage 的网关能访问这个端口。桌面入口和代理端口都无需向公网开放。

登录 VPS、构建镜像、在桌面里打开网页，这三步要分开验证。

### 把搭环境这件事交给已有的助手 {#setup}

从 [GoldCage 仓库](https://github.com/jidouqie/goldcage) 下载源码，解压到单独的文件夹，用 [DSH](/blog/modern-ai-systems-dsh/) 或 [Codex](/blog/modern-ai-systems-codex/) 打开它。先请助手读项目。

> 请读 README、`compose.yaml` 和适用于我这台电脑的启动脚本。找出 desktop、net 和本机代理分别在哪里配置。哪些目录会与本机共享？第一次安装需要下载哪些东西？标出依据，先别运行脚本，也不要读取私钥或 `.env`。

读到[作者写的代理协议说明](https://github.com/jidouqie/goldcage/blob/main/docs/architecture.md)时停一下。上图画的是**启动后的请求**。第一次安装时还要构建镜像，两者用的代理协议不同。

| 什么时候 | 要检查的配置 | 使用的协议 |
| --- | --- | --- |
| 构建镜像，下载软件 | `.env` 里的 `PROXY_URL` | HTTP 代理 |
| 桌面已启动，应用要联网 | `proxy/sing-box.json` 里的上游地址和端口 | SOCKS5 代理 |

单独用 `ssh -D` 开出的端口提供 SOCKS 服务。把这个端口再填进 HTTP 代理栏，下载就可能失败。若使用同一个端口，先确认代理软件明确支持这两种协议。

真正动手前，先让助手列出每一步操作在哪台机器上执行、成功后能看到什么。地址填到一半拿不准，可以接着问。

> 宿主机和容器里的程序都用 `127.0.0.1` 表示“我自己”。它们说的“我”是同一个吗？请对照 [Docker 的网络说明](https://docs.docker.com/desktop/features/networking/networking-how-tos/) 解释 `host.docker.internal` 指向谁，再给出分步检查方法。只用公开网页测试，不要把端口暴露到公网。

按[项目说明](https://github.com/jidouqie/goldcage#readme)选择对应系统的启动脚本。macOS 用 `mac/start.command`，Windows 用 `windows\start.bat`。需要排查时，先别急着重装。

### 打不开时，先查哪一段？ {#diagnosis}

打开终端，进入项目目录，用下面这条[命令](https://docs.docker.com/reference/cli/docker/compose/ps/)查看两个容器的状态。

```sh
docker compose ps -a
```

先在 `SERVICE` 栏找到 `desktop` 和 `net`，再看各自的 `STATUS`。两个容器都在运行，才继续沿图检查。

- **桌面能打开，里面的网页却都打不开。** 先查本机代理和 SSH 隧道。恢复后，可以分别在内外两个浏览器打开 [Net.Coffee](https://ip.net.coffee/claude/)，对照出口 IP、网络归属和 DNS 检测结果，看看是否符合图里的预期。
- **想知道网页能读到哪些环境信息。** 用 [Claude Check](https://claudecheck.top/) 对照两个浏览器显示的时区、语言和字体。试着判断，哪些信息跟着浏览器变，哪些跟着网络出口变。
- **其他网页正常，只有 Claude 不响应。** 先看 [Claude 官方服务状态](https://status.claude.com/)，再根据页面提示检查账号和服务资格。

前两个网站是第三方检测工具。测试时，网页可以读取部分网络和浏览器信息。无需提供账号、验证码或密钥。分数是网站自己的估算，无法替 Anthropic 判断一个账号能否长期使用。

## 账号 · 从一封邮件到一条短信 {#account}

如果已经有能长期使用的邮箱，可以直接跳到[用邮箱注册 Claude](#email-login)。想为 Claude 单独开一个邮箱，可以用 Outlook。

### 注册一个 Outlook 邮箱 {#outlook}

1. 打开 [Outlook.com](https://outlook.com/)，选择“创建免费帐户”。如果浏览器已经登录了其他微软账号，可以另开一个隐私窗口，再进入[微软注册页](https://signup.live.com/)。
2. 选择一个可用的 `@outlook.com` 地址，按页面提示设置登录方式、填写资料并完成验证。记下完整邮箱地址，确认能打开收件箱。
3. 进入 [Microsoft 账户安全页](https://account.microsoft.com/security)，选择“管理我的登录方式”，添加一个常用的备用邮箱或验证器，按提示完成验证。入口有变化时，可以对照微软的[注册说明](https://support.microsoft.com/zh-cn/accounts-billing/manage/how-to-create-a-new-microsoft-account)和[安全信息说明](https://support.microsoft.com/zh-cn/accounts-billing/manage/microsoft-account-security-info-verification-codes)。

保留刚才的窗口，换个浏览器试着登录新邮箱。再从常用邮箱给它发一封测试邮件，确认收得到。

### 用邮箱注册 Claude {#email-login}

在 [Claude 登录页](https://claude.ai/login) 输入邮箱，选择“使用电子邮件继续”。回到 Outlook，点开 Claude 发来的登录链接。没收到邮件时，先检查邮箱拼写和垃圾邮件文件夹。

有个细节，刚好和上面那张链路图有关。假如你在 GoldCage 里的 Chrome 发起登录，却在手机上点了邮件里的链接，[页面可能会显示一串验证码](https://support.claude.com/zh-CN/articles/13189465)。把它填回最初发起登录的窗口，也就是 GoldCage 里的 Chrome。

新账号还要完成[手机验证](https://support.claude.com/zh-CN/articles/8287232)。准备一个支持地区的合格手机号，按页面提示填入号码和短信验证码。号码不限于美国。还没决定用哪个号码的话，先读下一节。

### 接码平台怎么选？ {#phone}

接码平台可以代收短信。比较价格之前，先弄清楚**这笔钱能买到一次收码，还是能让你在一段时间内反复使用同一个号码**。

| 要问的问题 | 看服务说明里的哪些细节 |
| --- | --- |
| 号码符合要求吗？ | 核对所属地区和号码类型。Claude 明确不接受 VoIP、Google Voice 等号码。 |
| 谁能看到短信？ | 收件箱是否公开，号码是否多人共用，平台保留短信多久。公开收件箱不适合接收账号验证码。 |
| 以后还能用同一个号码吗？ | 能否续租原号、到期多久会被回收。能再次下单，不代表能拿回原号。 |
| 收不到短信怎么算钱？ | 区分按次和按期计费，查清超时未收码、号码被拒时的退款条件。 |

**最大的风险在下一条短信。** 临时号码到期后可能被重新分配。如果以后需要用原号验证，即使 Outlook 邮箱还在手里，也可能收不到验证码。[Claude 目前不支持更换已验证的手机号](https://support.claude.com/zh-CN/articles/8287232)。打算长期使用或订阅 Pro，优先选择由自己长期持有的合格手机号。

### 给刚认识的 Claude 出一道题 {#first-chat}

还记得[第四篇](/blog/modern-ai-systems-plugins/#换一个条件它会跟着变吗)的会议纪要吗？把“提议”换成“决定”，“周五上线”就要换一栏。这次，我们也只改一个条件。

在 Claude 免费版里新开一段对话，或者直接请 DSH 来做。

> 假设我在支持地区使用 Claude 免费版，自己管理登录邮箱，也能长期保留验证手机号。现在准备订阅 Pro。请按优先级列出付款前最值得确认的三个问题，每个问题附一个验证办法。

等它答完，再发第二句。

> 现在只改一个条件。注册时用的号码来自接码平台，租期已经结束。请保留仍然适用的判断，指出哪一项需要提前处理，并给出依据。

看看它有没有查到手机号能否更换。再检查它是否把“以后可能收不到验证码”写成了“下一次登录一定失败”。前一句说的是风险，后一句还需要证据。

## Final Boss · 如何升级到 Claude Pro？ {#pro}

假设你已经能在免费版里和 Claude 对话了。把[第二篇](/blog/modern-ai-systems-chatgpt/)里的 ChatGPT 都换成 Claude，那篇教程还成立吗？

第一阶段的最后一道题就留在这里。**请你来写第二篇的 Claude 版本。**

桌上放着第二篇里的那台 iPad，Apple 账户余额刚好为零。你准备充值了。动手之前，试着给未来的自己写一页说明。

1. **我有资格订阅吗？** 把自己的实际所在地、手机号和账号情况与[订阅条件](https://support.claude.com/zh-CN/articles/8325609)逐项核对。哪一项会让你在买卡之前停下来？
2. **钱会付给谁？** 对照网页端、[App Store](https://support.claude.com/en/articles/9266495-how-do-i-sign-up-for-claude-pro-on-the-claude-app-for-ios) 和 [Google Play](https://support.claude.com/en/articles/9612892-how-do-i-sign-up-for-claude-pro-on-claude-for-android) 三种订阅渠道。第二篇里有哪些经验可以沿用？哪一步还需要在自己的设备上核实？
3. **怎样知道钱花对了？** 收到了扣款通知，GoldCage 里的 Claude 却仍然显示 Free。先别重复购买。该如何核对商店订单和 Claude 的登录邮箱？去哪里找[收据、续费和取消订阅的入口](https://support.claude.com/zh-CN/articles/8325618)？

还有一道加分题。如果你真正想用的是 [Claude Code](https://support.claude.com/zh-CN/articles/11145838)，怎样确认终端里的一次请求用的是订阅额度，还是另行计费的 API？

你可以请 AI 查资料、读说明，也可以让两个助手互相检查。写完后，在每个关键结论旁标出依据。哪些是官方写明的，哪些是你在设备上亲眼看到的，哪些还只是猜测？

不用真的花钱。哪怕你的结论是“先不充”，只要能说清楚**哪一条新证据会让你改变决定**，也可以交卷。

## 第七页之后 {#page-seven}

[前言](/blog/modern-ai-systems-outline/)里，我们用 $T$ 表示完成一件事所需的能力，用 $A$ 表示手头已有的能力。最麻烦的地方在于，一开始，没人把 $T$ 给你。

那天晚上，你只想给第七页补一张图。程序报错以后，才想起还得有人去文件夹里看一眼。

今天，你只想给一个账号充点钱。收到第一条短信以后，才想起要问一句，下一条呢？

把第 $n$ 次尝试中新学会的本领记作 $\Delta A_n$，下一次出发时，你手里就多了一样东西。

$$
A_{n+1}=A_n\cup\Delta A_n.
$$

这个式子里还藏着一件有趣的事。**帮你学会 $\Delta A_n$ 的，恰好可以是昨天刚刚放进 $A_n$ 的那个助手。**

[第一篇](/blog/modern-ai-systems-dsh/)，我们请 DSH 画图。到了这一篇，你已经可以请它读安装说明，帮你把另一个助手装进电脑里。

至于最后一题，怎样订阅 Claude Pro？

**你现在可以把这道题发给 Claude 了。**
