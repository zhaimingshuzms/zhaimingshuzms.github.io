---
title: "01 · 快速配置 DSH，画出第七页的图"
date: 2026-12-15
slug: modern-ai-systems-dsh
project: modern-ai-systems
epigraph: "用 AI 打败 AI。"
tags: [DeepSeek Harness, DSH, DeepSeek, API]
summary: "用 DeepSeek 账号登录 DSH，让助手自己找到表格、读取数据并保存图片。另附官方 API Key 的配置方法。"
---

# 01 · 快速配置 DSH，画出第七页的图

[上次](/blog/modern-ai-systems-outline/)，程序找不到表格，你替 AI 抄了一遍文件名。这次，给表格起个只有你知道的名字，看它能不能自己找到文件，画出第七页的图。

用 DeepSeek 账号登录即可，**不需要先申请 API Key**。已经装好 DSH、选好模型并核对过余额，可以直接[开始画图](#别告诉它文件名)。

## 安装 DSH，选择 Flash {#直接用-dsh-里的-flash}

1. 打开 [DeepSeek Harness（DSH）下载页](https://www.deepseek.com/harness/)，选择 Windows 64 位或 macOS（Apple 芯片）桌面版，按提示安装。
2. 用 DeepSeek 账号登录，完成初始设置。遇到充值提示可以先跳过。
3. 新建会话，打开模型菜单，选择 **DeepSeek 账号 → Flash**。
4. 从侧栏的账号菜单进入 **设置 → 账号**，等余额加载完成。

**发出第一条消息前，先确认费用。** DSH 调用官方模型按用量计费，优先扣赠金，用完后会继续扣充值余额。只想免费试用，就先确认还有赠金，并留意用量。看不到赠金余额时，别假定有免费额度。

本文写于 2026 年 12 月 15 日。当时 `deepseek-flash` 已[更新到 V4.1 Flash 1214](https://api-docs.deepseek.com/zh-cn/news/news261214/)。菜单里选 Flash 即可，当前模型版本和费用见[官方价格表](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)。

## 让助手自己找表、画图 {#别告诉它文件名}

1. 新建一个空文件夹 `page7`，把[练习表格 run_2.csv](/assets/blog/modern-ai-systems/run_2.csv)放进去。如果浏览器直接显示表格，右键点链接，选“链接另存为”。
2. 给表格改名，保留 `.csv` 后缀。文件内容可能交给云端模型处理，文件夹里只放这份练习数据。
3. 在 DSH 点 **选择工作区**，选中 `page7`。新建会话，在输入框上方选择 **标准模式**。[聊天模式](https://deepseek-harness.github.io/deepseek-harness/guide/deepseek-chat-import)读不到工作区里的表格。

确认模型仍是刚才选的 Flash，把下面这段话发给它。

> 请找出当前文件夹里唯一的 CSV 文件，读取两组分数。画一张从零开始的柱状图，在柱顶标出分数，保存为同一文件夹里的 page7.svg。只读这份表，只新建这张图，不安装软件。完成后告诉我你读的是哪个文件。

遇到权限请求，只同意这次练习需要的读写操作。如果它只给了代码，先核对工作区和模式，再请它直接保存图片。

**怎样算成功？** 核对它报出的文件名，再把 `page7.svg` 拖进浏览器。A 组应为 **60**，B 组应为 **90**，第二根柱子的高度应为第一根的 1.5 倍。

还记得上次你来回复制的文件名吗？这回，轮到助手把它告诉你了。

## 可选步骤 · 使用官方 API Key {#第一个输入框先空着}

如果你想用开放平台的密钥接入模型，可以走这条路径。API 是程序之间约定的调用接口，API Key 是调用时用来表明身份的密钥。换用密钥不会多出一份免费额度。

### 在 DSH 中配置密钥 {#把模型接进-dsh}

1. 登录 [DeepSeek 开放平台](https://platform.deepseek.com/api_keys)，确认余额，创建并复制一把密钥。
2. 在 DSH 欢迎页选 **API Key**，粘贴密钥并保存。已经进入主界面就打开 **设置 → 模型 → DeepSeek API**，填入密钥，保留默认地址。
3. 新建会话，这次在 **DeepSeek API** 下选 **Flash**。它在[官方示例](https://api-docs.deepseek.com/zh-cn/)里的模型名是 `deepseek-flash`。

**密钥只填在专门的输入栏里。** 界面和教程不一致时，把 [DSH 配置说明](https://deepseek-harness.github.io/deepseek-harness/guide/providers)和你看到的按钮名发给平时用的 AI，别发送密钥或带有密钥的截图。

> 我想在 DSH 里使用 DeepSeek 官方 API，当前页面有【按钮名】。请对照说明，告诉我下一步点哪里、怎样确认选对了。需要付款时先停下，密钥由我自己填。

[下一篇 · 用 iOS 订阅 ChatGPT](/blog/modern-ai-systems-chatgpt/)
