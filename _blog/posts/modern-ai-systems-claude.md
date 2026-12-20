---
title: "05 · Final Boss：Claude"
date: 2026-12-20
slug: modern-ai-systems-claude
project: modern-ai-systems
epigraph: "最后一页，留给你来写。"
tags: [Claude, GoldCage, Docker, VPS, SSH, Claude Pro]
summary: "为什么连 Claude 免费版也有两道门槛？跟着系统链路图看懂吉豆茄的 GoldCage、本机与海外 VPS 各自做什么，再判断这个账号值不值得升级。"
---

# 05 · Final Boss：Claude

把这篇教程的目标从“订阅 Claude Pro”改成“用免费版问一句话”，能省掉哪些麻烦？

[第二篇](/blog/modern-ai-systems-chatgpt/)里折腾过的礼品卡、账户余额和扣款，可以统统划掉。

可对身处中国大陆、手里只有 +86 手机号的读者来说，最先遇到的两道门槛，一道也没少。

## 中国大陆用户面对的两道门槛 {#access}

要看清 Claude 的这层“围堵”，可以先翻开 Anthropic 的[支持地区名单](https://support.claude.com/zh-CN/articles/8461763)。截至 2026 年 12 月 20 日，中国大陆还没有列入其中。**这份名单要用两次。**

第一次，看**人在哪里**。Anthropic 要求使用者本人身处支持地区，[免费版和 Pro 都有这一要求](https://support.claude.com/zh-CN/articles/8325609)。浏览器能打开网站，只能说明网络连得上。

第二次，看**号码来自哪里**。创建账号还要用支持地区的合格手机号[接收短信验证码](https://support.claude.com/zh-CN/articles/8287232)。换个网络，手机号码的归属地也不会跟着变。

于是，“怎样用上 Claude”就拆成了两个可以分别研究的问题。

- **弄清运行环境。** 客户端在哪台电脑上运行？请求从哪里发出？一旦连不上，怎样找出是哪一段出了问题？
- **长期使用同一个账号。** 邮箱和手机号分别用来做什么？如果半年后还需要原来的号码，谁能收到下一条短信？

即使眼下无法注册，也可以用手头的 AI 读懂下面的配置，完成文末的开放题。

## 环境 · 顺着一条消息看懂 GoldCage {#environment}

> [**GoldCage（金丝笼）**](https://github.com/jidouqie/goldcage) 的作者是 [**jidouqie**](https://github.com/jidouqie)，抖音和 B 站昵称「**吉豆茄**」。感谢作者公开源码和部署文档。[在 B 站观看吉豆茄的演示（12 分 46 秒）](https://www.bilibili.com/video/BV1cwmQzSEJ8/)。

在 Windows 的浏览器里打开 GoldCage 桌面，再点开桌面里的 Chrome。现在，屏幕上有了两个浏览器。

假如外面的浏览器能上网，里面的却打不开网页，你会先查哪一个？

回到[上一篇](/blog/modern-ai-systems-plugins/#execution)的那个问题。**工具究竟在哪台电脑上执行？**

### 先分清两条线 {#route}

这张[系统链路图](/assets/blog/modern-ai-systems/goldcage-route.svg)采用 GoldCage 的[双容器设计](https://github.com/jidouqie/goldcage/blob/main/docs/architecture.md)。为了看清一条请求怎样离开本机，这里选用 SSH 隧道连接一台海外 VPS（虚拟专用服务器）。

![虚线是本机的桌面交互。沿实线从右上角出发，跟着一条消息走到 Claude 服务。图中省略了返回路径。](/assets/blog/modern-ai-systems/goldcage-route.svg){loading=lazy decoding=async}

**看虚线。** 你在外面的浏览器里敲字，按键传给本机的 `desktop` 容器，桌面画面再传回来。看起来像在远程操作一台电脑，其实这张桌面就运行在本机的 [Docker](https://docs.docker.com/desktop/setup/install/windows-install/) 里。

**看实线。** 点下发送，桌面里的 Claude 客户端或 Chrome 发出请求。`net` 容器里的 sing-box 网关把连接交给本机的 SOCKS5 代理端口，再由 OpenSSH 经加密隧道转到 VPS。VPS 将 HTTPS 流量转发给 Claude 服务。

如果隧道断了，你可能仍能在那张桌面上打字、保存文件，却发不出消息。**虚线还通着，实线中断了。** 外面的浏览器仍走原来的网络，所以能照常打开网页。

### 海外 VPS 怎么选，拿到手先做什么？ {#vps}

沿图往回看，这台 VPS 只负责转发连接。桌面占用本机的内存，模型推理由云端完成。如果已有兼容的代理，可以跳过租用 VPS 这一步。

1. **选购。** 可以从 [TmhHost](https://www.tmhhost.com/) 等服务商的海外 VPS 列表看起。先核对服务条款是否允许预期用途，再看机房到本地的延迟、月流量、超额费用和续费价。初次试用可选按月计费的 Linux 实例，确认有 SSH 登录方式和网页控制台。
2. **登录。** 以 Ubuntu 为例。在 Windows 上[生成 SSH 密钥对](https://learn.microsoft.com/zh-cn/windows-server/administration/openssh/openssh_keymanagement)，只把公钥交给服务器。首次连接时通过服务商控制台核对主机指纹，按 [Ubuntu 的 OpenSSH 文档](https://ubuntu.com/server/docs/how-to/security/openssh-server/)配置普通用户的公钥登录。另开一个终端验证登录。
3. **连接。** OpenSSH 的 [`-D` 选项](https://man.openbsd.org/ssh.1#D)能在本机提供 SOCKS 代理。确认 GoldCage 的网关能访问这个端口。图里的桌面入口和代理端口都留在本机，无需对公网开放。

VPS 能改变请求的出口，不能改变使用者的实际所在地。至于配置是否成功，登录 VPS、构建镜像、在桌面里打开网页，这三步要分开验证。

### 把搭环境这件事交给已有的助手 {#setup}

从 [GoldCage 仓库](https://github.com/jidouqie/goldcage) 下载源码，解压到单独的文件夹，用 [DSH](/blog/modern-ai-systems-dsh/) 或 [Codex](/blog/modern-ai-systems-codex/) 打开它。先请助手读项目。

> 请读 README、`compose.yaml` 和 Windows 启动脚本。找出 desktop、net 和本机代理分别在哪里配置。哪些目录会与本机共享？第一次安装需要下载哪些东西？标出依据，先别运行脚本，也不要读取私钥或 `.env`。

读到[作者写的代理协议说明](https://github.com/jidouqie/goldcage/blob/main/docs/architecture.md)时停一下。上图画的是**启动后的请求**。第一次安装时还要构建镜像，两者用的代理协议不同。

| 什么时候 | 要检查的配置 | 使用的协议 |
| --- | --- | --- |
| 构建镜像，下载软件 | `.env` 里的 `PROXY_URL` | HTTP 代理 |
| 桌面已启动，应用要联网 | `proxy/sing-box.json` 里的上游地址和端口 | SOCKS5 代理 |

单独用 `ssh -D` 开出的端口提供 SOCKS 服务。把这个端口再填进 HTTP 代理栏，下载就可能失败。若使用同一个端口，先确认代理软件明确支持这两种协议。

真正动手前，先让助手列出每一步操作在哪台机器上执行、成功后能看到什么。地址填到一半拿不准，可以接着问。

> Windows 和容器里的程序都用 `127.0.0.1` 表示“我自己”。它们说的“我”是同一个吗？请对照 [Docker 的网络说明](https://docs.docker.com/desktop/features/networking/networking-how-tos/) 解释 `host.docker.internal` 指向谁，再给出分步检查方法。只用公开网页测试，不要把端口暴露到公网。

按照项目的 [Windows 启动说明](https://github.com/jidouqie/goldcage#readme)完成配置并启动桌面。需要排查时，先别急着重装。

### 打不开时，先查哪一段？ {#diagnosis}

在项目目录打开 PowerShell，用下面这条[命令](https://docs.docker.com/reference/cli/docker/compose/ps/)查看两个容器的状态。

```powershell
docker compose ps -a
```

先在 `SERVICE` 栏找到 `desktop` 和 `net`，再看各自的 `STATUS`。两个容器都在运行，才继续沿图检查。

- **桌面能打开，里面的网页却都打不开。** 先查本机代理和 SSH 隧道。恢复后，可以分别在内外两个浏览器打开 [Net.Coffee](https://ip.net.coffee/claude/)，对照出口 IP、网络归属和 DNS 检测结果，看看是否符合图里的预期。
- **想知道网页能读到哪些环境信息。** 用 [Claude Check](https://claudecheck.top/) 对照两个浏览器显示的时区、语言和字体。试着判断，哪些信息跟着浏览器变，哪些跟着网络出口变。
- **其他网页正常，只有 Claude 不响应。** 先看 [Claude 官方服务状态](https://status.claude.com/)，再根据页面提示检查账号和服务资格。

前两个网站是第三方检测工具。测试时，网页可以读取部分网络和浏览器信息。无需提供账号、验证码或密钥。分数是网站自己的估算，无法替 Anthropic 判断一个账号能否长期使用。

## 账号 · 第一条短信和下一条短信 {#account}

回到注册页面。以 Outlook 为例，输入邮箱，打开 Claude 发来的登录链接，随后还要填写手机号。

邮件已经收到了，怎么还要再收一条短信？

邮件里的链接用来确认你能访问这个邮箱。短信验证码则确认你在那一刻能使用这个手机号。

注意“在那一刻”这几个字。假如保留自己的 Outlook 邮箱，只在接码平台临时租用一个号码，能把账号一直用下去吗？

不妨把时间往后推半年。

- **注册当天**，假设平台提供的号码被接受，你顺利拿到验证码。这能证明你当时收得到短信。
- **半年以后**，号码可能已经退租，甚至分配给了别人。如果账号再次需要原号码验证，届时谁能拿到验证码？

**Claude 目前不支持更换已经验证的手机号。** [官方说明](https://support.claude.com/zh-CN/articles/8287232)建议用自己能长期访问的号码，并明确排除了 VoIP、Google Voice 等类型。

没有稳定的美国手机号，是否只能临时租一个？先看清官方条件。美国只是支持地区之一。真正值得在意的是，这个号码是否符合要求，以及你能把它留在自己手里多久。

换一台电脑，可以请助手照着配置重新搭建环境。换一个手机号，目前却没法把旧账号的绑定也换过去。这个区别值得在第一次付费以前想清楚。

### 给刚认识的 Claude 出一道题 {#first-chat}

还记得[第四篇](/blog/modern-ai-systems-plugins/#换一个条件它会跟着变吗)的会议纪要吗？把“提议”换成“决定”，“周五上线”就要换一栏。这次，我们也只改一个条件。

在 Claude 免费版里新开一段对话，或者直接请 DSH 来做。

> 假设一个 Claude 免费账号符合所在地要求，登录邮箱由本人管理，验证手机号也能长期保留。现在准备订阅 Pro。请按优先级列出付款前最值得确认的三个问题，每个问题附一个验证办法。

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
