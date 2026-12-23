---
title: "拾遗 001｜ Physical Intelligence Sergey Levine 访谈"
date: 2026-12-23
slug: gleanings-001-sergey-levine
project: gleanings
tags: [具身智能, Physical Intelligence, 强化学习]
summary: "为动手而训练，才会涌出更深的感知"
---

# 拾遗 001｜ Physical Intelligence Sergey Levine 访谈

在他看来，路线从来不是秘密，胜负在于专注度和执行力 就像当年 Anthropic 钱比 OpenAI 少，OpenAI 钱比 Google 少。Pi 真正押注的，是率先跑通已部署机器人的经验回流&nbsp;

模型和算法越强，越擅长钻代理目标的空子

他认为这物理世界没有干净的API 大脑规划+小脑执行不能简单拆开

为动手而训练，才会涌出更深的感知

聊到 OpenAI 刚发布的 5Hz 电脑操作模型 Skydive 时，Sergey 指出一个常被忽略的现象：AI 代理的感知能力，恰恰是在各家开始重点做 Computer Use 之后同步跃升的——这绝非巧合，**因为为行动和交互而训练，本身就会倒逼出更深的理解。**

他举了经典的幼猫视觉实验来印证。两只小猫接受几乎相同的视觉刺激，一只自己走动，另一只坐在篮子里被拖着走。

结果，主动走动的那只能够正常根据视觉信息做出动作，被动那只却在伸爪、判断脚下是否有落差等测试中表现很差。四岁小孩看似没接触过那么多训练数据，运动控制能力却远超当下最好的机器人。Sergey 猜测，一个重要原因就在于，**自己动手并立刻看到物理后果**，能带来极高质量的反馈。而人类能够用语言表达出来的认知能力，只是浮在水面上的冰山一角。这一段可能是我认为最重要的。

面对“上下文学习已经够用、不用更新权重”的说法，当年写过元学习经典论文的 Sergey 明确反对：上下文只是短期记忆，适合现场快速微调；要把新经验反刍、和旧知识重新连接，**长期必须靠权重更新**

他认为RL虽然在数学和代码上表现突出，但是这是因为RL擅长仿真环境，而你无法构造现实世界的完美仿真——这点值得怀疑？

原文出自「具身智能之心」，发表于 2026 年 12 月 23 日。

[《π1.0 刚发完，联创却说：Pi 做的事，OpenAI、Anthropic 都能做》↗](https://mp.weixin.qq.com/s?__biz=MzY5NDQyODU2MQ==&mid=2247536508&idx=1&sn=8227deaff38847aa6123e70df65c5a57&chksm=f51f2eae702dfc5db9c80af32ed46fcbdbcd30c1b9b549f160afa298db195a144dd066ec3bad#rd)
