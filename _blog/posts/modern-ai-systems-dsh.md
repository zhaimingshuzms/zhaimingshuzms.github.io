---
title: "01 · 快速配置 DSH，画出第七页的图"
date: 2026-12-15
slug: modern-ai-systems-dsh
project: modern-ai-systems
epigraph: "用 AI 打败 AI。"
tags: [DeepSeek Harness, DSH, DeepSeek, 阿里云百炼]
summary: "给一份表格起个只有你知道的名字，看看新装的 AI 能不能自己找到它，画出一张图。"
---

# 01 · 快速配置 DSH，画出第七页的图

> **本文写于 2026 年 12 月 15 日。** 下文的界面、模型版本和计费规则按当天的官方说明核对。你读到这里时，同一个模型名可能已经对应了新版本，试用活动也可能已经结束。发出第一条消息前，请以当前账号显示的可用额度和服务商最新的计费说明为准。

你把[刚才剪下来的那行字](/blog/modern-ai-systems-outline/)粘进左边的对话框，按下回车。

“DeepSeek Harness 怎么配置？”

“先别关掉我。”

把你用惯的 AI 留在左边。在右边打开 [DeepSeek Harness（DSH）下载页](https://www.deepseek.com/harness/)，选 Windows 64 位或 macOS（Apple 芯片），下载并安装桌面版。

## 直接用 DSH 里的 Flash

用 DeepSeek 账号登录 DSH，跟着提示完成初始设置。遇到充值提示可以先跳过。用这条路，**不用注册阿里云，也不用自己填 API Key**。

新建会话，打开模型菜单，选 **DeepSeek 账号下的 Flash**。就在写这篇文章的前一天，DeepSeek 把官方的 `deepseek-flash` [更新到了 V4.1 Flash 1214](https://api-docs.deepseek.com/zh-cn/news/news261214/)。即使菜单里没写“1214”，也不用另找一个带日期的选项。想知道今天用的是哪一版，可以看[官方价格表](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)里的“模型版本”一行。

“那我现在画一张图，要花钱吗？”

从侧栏的账号菜单打开 **设置 → 账号**。等余额加载完，留意钱写在哪一行。

- **赠金余额**是平台送的额度。你可以用它做练习。加载成功后如果没有这一行，就先按没有赠金来算。
- **充值余额**是你充进去的钱。DSH 调用官方模型按用量计费，先扣赠金，赠金用完后会接着扣充值余额。

有可用赠金，或者愿意用充值余额，就直接去[画第七页的图](#别告诉它文件名)。如果没有赠金，或想在免费额度用完时自动停下，下面还有一条路。

## 还可以用百炼的免费额度 {#第一个输入框先空着}

两边都能用同一版 Flash，区别在于这笔账记在哪里。选 DeepSeek 账号，用的是 DeepSeek 的余额。选阿里云百炼，用的是百炼的额度。我把百炼写在这里，主要是因为它有一个开关，叫 **免费额度用完即停**。

写作时，[百炼北京区](https://help.aliyun.com/zh/model-studio/model-pricing) 给符合条件的新用户提供 100 万 Token 的试用额度，通常有效 90 天。Token 是模型读写文字时的计量单位。

1. 在电脑上打开[百炼的免费额度页](https://bailian.console.aliyun.com/cn-beijing/costing-balance/free-quota)，登录阿里云，按提示完成实名认证。确认地域为 **华北 2（北京）**。
2. 搜索 `deepseek-v4.1-flash-1214`，核对这一行的**剩余额度和到期时间**。`1214` 别省，带日期和不带日期的型号各算各的额度。
3. 在这一行打开 **免费额度用完即停**，确认显示已开启，等片刻让设置生效。这个开关默认关闭，关着时额度用完会自动转为按量付费。

**没有有效额度，或开不了开关，就先停在这里。** 刚开通的额度通常会在两小时内到账，可以稍后再查。[查看额度规则](https://help.aliyun.com/zh/model-studio/new-free-quota)

### 把模型接进 DSH

已经登录 DSH 的读者可以直接往下做。如果还在欢迎窗口，选 **API Key → 稍后配置**。这里的输入框留给 DeepSeek 官方密钥，百炼的密钥要填在下面的设置里。

打开[北京区的 API Key 页面](https://bailian.console.aliyun.com/cn-beijing/model/settings/api-key)，点 **创建 API Key**。选默认业务空间，权限选 **自定义**，把可访问的模型限定为刚才的 `deepseek-v4.1-flash-1214`。

API Key 就是 DSH 向百炼调用模型时用的密钥。创建成功后，先留着这个窗口，完整的密钥通常只显示一次。拿到它的人可以用你的额度，别把它发进聊天框，也别截进求助的图片里。

回到 DSH，从侧栏的账号菜单打开 **设置 → 模型 → 添加模型提供商**，切换到 **自定义模型 API**。把两个窗口并排放好。

| DSH 里的字段 | 填什么 |
| --- | --- |
| 提供商 ID（Provider ID） | `bailianpage` |
| 基础 URL（API 地址） | `https://dashscope.aliyuncs.com/compatible-mode/v1` |
| API 协议 | `OpenAI Chat Completions` |
| API 密钥 | 从刚才的百炼窗口复制，直接粘贴到这里 |
| 模型 ID | 手动添加 `deepseek-v4.1-flash-1214` |

这里选 OpenAI Chat Completions，只是告诉 DSH 用哪种格式和百炼通信。你不用注册 OpenAI 账号。

保存后，**新建会话，在模型选择器里选中 `bailianpage` 下的 `deepseek-v4.1-flash-1214`**。

要是你看到的界面和这里对不上，左边那位还在。把 [DSH 的配置说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/providers.zh.md)和你看见的按钮名称一起发给它。

> 我想在 DSH 里用百炼北京区的免费额度接入 deepseek-v4.1-flash-1214。我现在看到的按钮有……请根据这份说明，只告诉我下一步点哪里。遇到可能收费的操作先停下，密钥我自己填。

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
