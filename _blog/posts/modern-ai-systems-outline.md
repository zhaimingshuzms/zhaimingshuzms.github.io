---
title: "第一阶段大纲 · 用手头的 AI 搭建自己的 AI 系统"
date: 2026-12-15
slug: modern-ai-systems-outline
project: modern-ai-systems
tags: [大模型, DeepSeek Harness, 智能体, 插件]
summary: "当 AI 已经会写代码，为什么还要我复制、运行、把报错贴回去？以 DeepSeek Harness 为例，从这些仍需人来做的步骤里，发现可以交给系统的新任务。"
---

# 第一阶段大纲 · 用手头的 AI 搭建自己的 AI 系统

**起点**　你已经有一个能对话的 AI 助手。如果连工具的名字都不知道，怎样发现哪些事可以交给它做？

**搭建目标**　请已有的助手根据你的电脑和软件版本指导操作。以 [DeepSeek Harness（DSH）](https://www.deepseek.com/harness/) 为例，搭起一套能在练习文件夹中读取数据、生成代码、运行并检查结果的系统。

## 01　AI 已经写好了代码，为什么我还在来回复制？

- 从一段熟悉的对话出发，列出自己仍在做的事。谁在找文件、保存代码、运行程序、把报错送回对话？
- 请助手补充几种自己没想到的做法。选定一种，把所需能力记为 $T$，当前可用的能力记为 $A$。在差集 $T \setminus A$ 中，哪些只需授权，哪些要接入新工具？
- 保持模型不变，只改变它能使用的工具，任务能推进到哪一步？

## 02　拆开一次任务 · 谁做决定，谁让决定生效？

- **模型与工具**　提出“读取这个文件”和真正读到文件，中间发生了什么？
- **运行框架（Harness）**　谁组织上下文、安排工具执行，再把结果交还给模型？
- **智能体（Agent）**　当模型能根据执行结果决定下一步，怎样从任务记录里看出它何时重试、何时停止？
- **插件（Plugin）**　如果缺少一种能力，能否只给系统增加或替换一个部件？在 DSH 中，插件和工具有什么区别？

## 03　准备账号 · 谁在指导搭建，谁在提供模型？

- **日常助手**　已有的 AI 能帮你完成哪些准备？何时才值得订阅 ChatGPT 或 Claude？
- **模型接入**　请 ChatGPT 指导安装 DSH，与让 DSH 调用 GPT 模型，各需要什么？换成 Claude 呢？
- **选择路径**　用符合条件的订阅账号登录 Codex 或 Claude Code，或在 DSH 中用 [API Key 接入 OpenAI 或 Anthropic](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/providers.zh.md)。分别在哪里授权、查看用量和确认费用？

### 按需查阅 · ChatGPT 与 Claude 的订阅方式

- **订阅前**　核对 [OpenAI 支持地区](https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)与 [Anthropic 服务条件](https://www.anthropic.com/legal/supported-regions)。[ChatGPT Plus](https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus) 和 [Claude Pro](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan) 的订阅费均不包含开发者平台的 API 用量。
- **订阅渠道**　[ChatGPT 官网与 iOS](https://help.openai.com/en/articles/7905739-chatgpt-ios-app-upgrading-to-a-paid-subscription)、[Claude 官网](https://support.claude.com/en/articles/8325609-how-do-i-sign-up-for-the-pro-plan)与 [Claude iOS](https://support.claude.com/en/articles/9266495-how-do-i-sign-up-for-claude-pro-on-the-claude-app-for-ios)。
- **Apple 礼品卡**　购买前核对[兑换地区](https://support.apple.com/zh-cn/108285)和[账户余额的适用范围](https://support.apple.com/zh-cn/118245)。付款后到哪里核对权益、收据和续费？

## 04　请已有的 AI 指导搭建 · 以 DSH 为例

- **动手**　把操作系统、目标任务和可用的模型服务告诉助手，请它对照官方文档，分步指导安装、接入和测试。密钥由自己在本机填写。
- **自检**　先确认 DSH 实际调用了哪个模型。再让它从练习文件中读取 60 和 90，编写并运行求平均值的程序。把 90 改成 80 后重新运行，检查输出文件是否从 75 更新为 70。
- **排查**　如果能聊天却不能改文件，或声称运行成功却没有结果，怎样依据工具记录、工作目录和授权范围缩小问题？

## 05　换一个没学过的任务 · 不知道该搜什么时，先问什么？

- 每周都要从一批新论文中整理题录、去重、更新文献库。哪些步骤还在靠人搬运信息？
- 只向已有的助手描述目标和限制，请它列出自己可能没听过的做法。新发现的工具、插件或脚本，各能替你完成哪一步？
- 先拿三篇公开论文在副本里试验，怎样验证没有漏项、没有重复，也没有改动原始文献库？
