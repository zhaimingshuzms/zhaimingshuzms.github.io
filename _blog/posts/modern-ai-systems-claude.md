---
title: "05 · Final Boss：Claude"
date: 2026-12-20
slug: modern-ai-systems-claude
project: modern-ai-systems
epigraph: "最后一页，留给你来写。"
tags: [Claude, GoldCage, Docker, VPS, SSH, Claude Pro]
summary: "我在 GoldCage 里用上了 Claude 免费版。桌面在本机，VPS 做什么？我能收到第一条短信，下一条呢？最后留一道开放题，试着请 Claude 帮你研究怎样订阅它自己。"
---

# 05 · Final Boss：Claude

在 GoldCage 里，Claude 终于回了我第一句话。

照[第二篇](/blog/modern-ai-systems-chatgpt/)的进度，接下来该拿出 iPad，打开支付宝，买一张 Apple 礼品卡了。

先等等。

**如果把第二篇里所有的 ChatGPT 都替换成 Claude，那篇教程还成立吗？**

我已经用 Apple 账户余额订阅过 ChatGPT，也已经用上了 Claude 免费版。可这两件事加起来，离“我能给这个账号订阅 Claude Pro”还有多远？

回头看，从准备到收到第一条回复，有两个问题绕不开。

- 谈**环境**时，我们说的究竟是哪台电脑？
- 有了**账号**，今天能登录，往后还能不能一直用？

## 环境 · 我租了一台服务器，桌面却在自己电脑上 {#environment}

我的服务器只有 1 个 CPU 核心、2 GB 内存。要在上面跑一整套桌面，再开浏览器和 Claude，够用吗？

[上一篇](/blog/modern-ai-systems-plugins/#execution)我们学会了先问一句，**工具究竟在哪台电脑上执行？**

在我的方案里，打开 Windows 上的浏览器，就能看到另一张桌面。桌面上有 Chrome，有 Claude，还有一个终端。它看起来很像远程桌面，其实就在眼前这台电脑里。

这张桌面由 [GoldCage（金丝笼）](https://github.com/jidouqie/goldcage) 提供。它用 [Docker](https://docs.docker.com/desktop/setup/install/windows-install/) 在本机运行两个容器。打开项目里的 `compose.yaml`，你会看到两个名字。

| 在哪里 | 做什么 |
| --- | --- |
| 本机的 `desktop` 容器 | 运行桌面、浏览器和 Claude 客户端 |
| 本机的 `net` 容器 | 负责这张桌面的网络连接 |
| 远端的 VPS（虚拟专用服务器） | 在我这套配置里，负责把请求转发到目的地 |

我在 Windows 上用 OpenSSH 连到运行 Ubuntu 的 VPS。这里用到了 [SSH 的 `-D` 选项](https://man.openbsd.org/ssh.1#D)，它会在本机开一个 SOCKS 代理端口。GoldCage 通过这个端口把请求送进加密隧道，再由 VPS 连接目标网站。

所以，桌面占的是本机内存，VPS 负责转发请求，模型推理由 Claude 的云端服务完成。

这也解释了一个看起来有些奇怪的现象。SSH 隧道一断，你可能还能在那张桌面上打开记事本、打字、保存文件，却连一个新网页都打不开。

> **写于 2026 年 12 月 20 日。** Anthropic 要求免费版和 Pro 用户本人身处[支持地区](https://support.claude.com/zh-CN/articles/8461763)，目前名单中没有中国大陆。VPS 改变的是请求从哪里发出，使用资格仍取决于[官方要求](https://support.claude.com/zh-CN/articles/8325609)。即使暂时无法注册，也可以用 DSH 完成下面的读配置和查证练习。

### 把搭环境这件事交给已有的助手 {#setup}

先请助手读一遍安装说明。从 [GoldCage 仓库](https://github.com/jidouqie/goldcage) 下载源码，解压到单独的文件夹，用 [DSH](/blog/modern-ai-systems-dsh/) 或 [Codex](/blog/modern-ai-systems-codex/) 打开它。

> 我用 Windows，想弄清 GoldCage 怎样启动。请先读 README、`compose.yaml` 和 Windows 启动脚本，告诉我需要安装什么、哪些目录会和本机共享、浏览器最后打开的地址从哪里来。每项都指出依据。先别运行脚本，也别读取我的私钥或 `.env`。

读完它找到的几段配置，再把自己手头的条件说清楚。以我这次为例，我已经有一台能用 SSH 登录的 VPS，想把 GoldCage 装在 Windows 上。接下来就可以这样问。

> 请把搭建过程分成三步。先检查本机的 Docker，再确认 SSH 隧道能转发请求，最后启动 GoldCage。每一步请注明在哪台电脑上操作、怎样单独验证，出错时先停在哪一步。先给方案，密钥、密码和验证码由我自己处理。

这里有个很容易踩的坑。Windows 和容器里的程序都可以用 `127.0.0.1` 表示“我自己”，但它们说的“我”不同。如果助手让你把同一个地址照抄两遍，可以请它对照 [Docker 的网络说明](https://docs.docker.com/desktop/features/networking/networking-how-tos/)，解释项目配置中 `host.docker.internal` 指向谁。

如果你已经启动了 GoldCage，可以在项目目录打开 PowerShell，运行下面这条[查看容器状态的命令](https://docs.docker.com/reference/cli/docker/compose/ps/)。

```powershell
docker compose ps -a
```

在 `SERVICE` 一栏找到 `desktop` 和 `net`，看看它们各自的 `STATUS`。再用[项目说明](https://github.com/jidouqie/goldcage#readme)里的入口打开桌面，试着在里面的浏览器访问一个公开网页。

这几步能帮你把一句含糊的“Claude 打不开”说清楚。比如，**两个容器都在运行，桌面也能打开，但桌面里的浏览器连 Docker 的文档都打不开。** 这时就有理由先查网络连接和 SSH 隧道，账号可以暂时放到一边。

## 账号 · 第一条短信和下一条短信 {#account}

我用自己的 Outlook 邮箱注册 Claude，再回到收件箱，打开 Claude 发来的登录链接。

接下来，页面要我填手机号。

我没有能长期持有的美国手机号。这一次，我通过接码平台临时使用了一个号码，收到了注册验证码，完成了验证。到这里，我已经可以在 GoldCage 里和 Claude 免费版对话了。

同一个问题，换个时间问，答案就变了。

- 今天，Claude 给这个号码发一条短信，我能收到吗？这次收到了。
- 半年以后，如果还要往这个号码发一条短信呢？我没有把握。

临时号码可能被收回、重新分配。即使 Outlook 邮箱一直在我手里，如果将来需要用原号码验证，我也可能拿不到那条短信。

**尤其值得在付费前知道的是，Claude 目前不支持更换已经验证的手机号。** [官方的手机号说明](https://support.claude.com/zh-CN/articles/8287232)建议使用自己能长期访问的号码。号码须来自支持地区，并不限于美国。VoIP、Google Voice 等号码不在接受范围内。

假如明天换一台电脑，我还能请助手照着配置重建环境。可要是明天换一个手机号，我却没法把旧账号的绑定也换过去。

### 给刚认识的 Claude 出一道题 {#first-chat}

还记得[第四篇](/blog/modern-ai-systems-plugins/#换一个条件它会跟着变吗)的会议纪要吗？我们只换了一个词，就让“周五上线”从提议变成了决定。

在免费版里新开一段对话，试着把下面这道题发给 Claude。手头只有 DSH，也可以照做。

> 我已经用 Apple 账户余额订阅过 ChatGPT。我打算用同样的办法订阅 Claude Pro。请把这两句话整理成一份极短的纪要，分成“已经做成的事”和“准备做的事”。

确认它把两件事分开了，再补一句。

> 补充一条。我注册 Claude 用的手机号只收过一次短信，我无法保证以后还能收到。现在请把纪要改成一份付款前的调查提纲。标出哪一项需要这条新信息才能判断，并说明原因。

把两次回答放在一起看看。你只多给了一条事实，接下来要调查的事就可能从“怎样付钱”扩展到“付完钱后，我能把这个账号用多久”。

## Final Boss · 如何升级到 Claude Pro？ {#pro}

我在 GoldCage 里的实际体验写到免费版为止。Pro 我还没有订阅。

第一阶段的最后一道题就留在这里。**请你来写第二篇的 Claude 版本。**

假设桌上放着那台 iPad，Apple 账户余额刚好为零。你准备充值了。动手之前，试着给未来的自己写一页说明。

1. **我有资格订阅吗？** 把自己的实际所在地、手机号和账号情况与[订阅条件](https://support.claude.com/zh-CN/articles/8325609)逐项核对。哪一项会让你在买卡之前停下来？
2. **钱会付给谁？** 对照网页端和 [iOS 内购](https://support.claude.com/en/articles/9266495-how-do-i-sign-up-for-claude-pro-on-the-claude-app-for-ios)。第二篇里有哪些经验可以沿用？哪一步还需要在自己的设备上核实？
3. **怎样知道钱花对了？** 如果收到扣款通知，GoldCage 里的 Claude 却仍然显示 Free，你会先核对哪两个账号？去哪里找[收据、续费和取消订阅的入口](https://support.claude.com/zh-CN/articles/8325618)？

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

这个式子里，我最喜欢的地方没有写出来。**帮你学会 $\Delta A_n$ 的，恰好可以是昨天刚刚放进 $A_n$ 的那个助手。**

[第一篇](/blog/modern-ai-systems-dsh/)，我们请 DSH 画图。到了这一篇，你已经可以请它读安装说明，帮你把另一个助手装进电脑里。

至于怎样订阅 Claude Pro，最后这一页我还没写完。

**你现在可以把这道题发给 Claude 了。**
