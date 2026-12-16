---
title: "01 · 快速配置 DSH，画出第七页的图"
date: 2026-12-15
slug: modern-ai-systems-dsh
project: modern-ai-systems
epigraph: "用 AI 打败 AI。"
tags: [DeepSeek Harness, DSH, DeepSeek, API]
summary: "给一份表格起个只有你知道的名字，看看新装的 AI 能不能自己找到它，画出一张图。"
---

# 01 · 快速配置 DSH，画出第七页的图

> **本文写于 2026 年 12 月 15 日。** 下文的界面、模型版本和计费规则按当天的官方说明核对。你读到这里时，同一个模型名可能已经对应了新版本，赠金规则也可能有变化。发出第一条消息前，请先核对账号余额和 [DeepSeek 最新的计费说明](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)。

你把[刚才剪下来的那行字](/blog/modern-ai-systems-outline/)粘进左边的对话框，按下回车。

“DeepSeek Harness 怎么配置？”

“先别关掉我。”

把你用惯的 AI 留在左边。在右边打开 [DeepSeek Harness（DSH）下载页](https://www.deepseek.com/harness/)，选 Windows 64 位或 macOS（Apple 芯片），下载并安装桌面版。

## 直接用 DSH 里的 Flash

用 DeepSeek 账号登录 DSH，跟着提示完成初始设置。遇到充值提示可以先跳过。**用账号登录就能选模型，无需再填 API Key。**

新建会话，打开模型菜单，选 **DeepSeek 账号下的 Flash**。就在写这篇文章的前一天，DeepSeek 把官方的 `deepseek-flash` [更新到了 V4.1 Flash 1214](https://api-docs.deepseek.com/zh-cn/news/news261214/)。即使菜单里没写“1214”，也不用另找一个带日期的选项。想知道今天用的是哪一版，可以看[官方价格表](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)里的“模型版本”一行。

“那我现在画一张图，要花钱吗？”

从侧栏的账号菜单打开 **设置 → 账号**。等余额加载完，留意钱写在哪一行。

- **赠金余额**是平台送的额度。你可以用它做练习。加载成功后如果没有这一行，就先按没有赠金来算。
- **充值余额**是你充进去的钱。DSH 调用官方模型按用量计费，先扣赠金，赠金用完后会接着扣充值余额。

确认余额够用，也接受上面的计费方式，就可以直接去[画第七页的图](#别告诉它文件名)。如果只想免费试试，先确认还有赠金，留意用量。换成 API Key 也不会多出一份免费额度。

## 欢迎页上的 API Key 是做什么的？ {#第一个输入框先空着}

“我已经登录了。那把钥匙是给谁的？”

给程序的。你在 DSH 里说“帮我画张图”，DSH 要把请求发给 DeepSeek。程序之间约好怎样发出请求、怎样接收回答，这套接口就叫 API。API Key 是程序调用接口时用来表明身份的密钥。

### 用官方密钥接入 DSH {#把模型接进-dsh}

如果想试试这个入口，用同一个 DeepSeek 账号就够了。

1. 打开 [DeepSeek 开放平台的 API Keys 页面](https://platform.deepseek.com/api_keys)，登录后确认平台余额，创建并复制一把密钥。
2. 在 DSH 欢迎页选 **API Key**，粘贴密钥，点 **保存并继续**。如果已经进入主界面，打开 **设置 → 模型 → DeepSeek API**，把密钥填进 **API 密钥** 一栏并保存。保留默认地址即可。
3. 新建会话，在模型菜单里选 **DeepSeek API** 下的 **Flash**。它在[官方 API 示例](https://api-docs.deepseek.com/zh-cn/)里的模型名是 `deepseek-flash`。

密钥只填在专门的密钥栏里。左边那位可以帮你找按钮，别把密钥或带有密钥的截图发给它。

如果界面和这里对不上，把 [DSH 配置说明](https://deepseek-harness.github.io/deepseek-harness/guide/providers)的链接发给左边的 AI，告诉它你看到了什么。

> 我正在给 DSH 配置 DeepSeek 官方 API，想用 deepseek-flash。我现在看到的按钮有……请根据这份说明，只告诉我下一步点哪里。遇到可能收费的操作先停下，密钥我自己填。

## 别告诉它文件名

昨晚，文件名是个意外。今天，你决定故意为难它一次。

在桌面上新建一个空文件夹，叫 `page7`。下载[练习表格 run_2.csv](/assets/blog/modern-ai-systems/run_2.csv)，从“下载”文件夹里把它拖进 `page7`。如果浏览器直接显示了表格，右键点击链接，选“链接另存为”。

给表格起个只有你知道的名字。看得见末尾的 `.csv` 就保留它，看不见也不用补。文件内容会交给云端模型处理，这次只放这份练习数据。

在 DSH 里点 **选择工作区**，选中 `page7` 文件夹。新建会话，在输入框上方、工作区旁边的模式菜单里选 **标准模式**。[聊天模式](https://deepseek-harness.github.io/deepseek-harness/guide/deepseek-chat-import)只能跟你对话，读不到这张表。

再看一眼模型菜单，确认选的是刚才查过额度的那个账号和模型。把下面这段话发给它。

> 请自己找出当前文件夹里唯一的 CSV 文件，读出两组分数。画一张从零开始的柱状图，在柱顶标出分数，保存为同一文件夹里的 page7.svg。只读这份表，只新建这张图，不安装软件。做完告诉我，你读的是哪个文件？

如果弹出权限请求，先看清它要操作哪些文件。只同意这次练习需要的读写。要是它只贴出一段代码，先检查工作区是否选对，再请它直接把图保存到文件夹里。

打开 `page7`，把新出现的 `page7.svg` 拖进浏览器。A 组应该是 **60**，B 组应该是 **90**，第二根柱子正好是第一根的一倍半。

再看一眼它报出的文件名。

你盯着那个荒唐的名字，忽然觉得好笑。为了不让它猜中，你花在给文件起名上的时间，竟然比画图还长。

左边的对话框还开着。你想了想，敲下一句。

“我每周五都得画这张图。下个星期，连刚才那段话也能省掉吗？”

[下一篇 · 用 iPad 和 Apple 礼品卡订阅 ChatGPT Plus](/blog/modern-ai-systems-chatgpt/)
