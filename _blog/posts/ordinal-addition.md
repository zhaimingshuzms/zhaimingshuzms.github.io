---
title: "序数加法的递归定义"
date: 2026-12-08
slug: ordinal-addition
project: cardinal-arithmetic
tags: [集合论, 序数, 序数加法, 超限递归, 极限序数, 基数算术]
summary: "从一次后继出发，用超限递归定义序数加法。先验证有限序数的加法，再证明从任意序数 α 出发加上 ω，恰好到达严格大于 α 的第一个极限序数 L(α)。"
---

# 序数加法的递归定义

*基数算术的抽象代数结构与公理化研究 · 基础笔记 04*

## 0. 前置结论

- **基础笔记 01、02** 建立了序数的比较关系、后继 $S(\alpha)=\alpha\cup\{\alpha\}$，以及序数集合的上确界公式 $\sup C=\bigcup C$。[基础笔记 01](/blog/ordinal-numbers-foundations/) · [基础笔记 02](/blog/ordinal-limit-structure/)
- **基础笔记 03** 的定理 16 证明了超限递归定理。给定一条合法规则 $\Phi$，存在唯一的序数值类函数 $F$，使得 $F(\beta)=\Phi(F\restriction\beta)$。现在可以直接调用这个定理来定义加法。[基础笔记 03，第 9 节](/blog/ordinal-transfinite-recursion/#超限递归定理及证明)
- **Side Quest 01** 从任意序数 $\alpha$ 出发，反复取有限次后继，再取并集，构造出了严格大于 $\alpha$ 的最小极限序数 $L(\alpha)$。文末预告了 $L(\alpha)=\alpha+_{\mathrm{ord}}\omega$。有了加法的独立定义，我们就能证明这个等式。[Side Quest 01，第 6 节](/blog/ordinal-limit-construction/#与序数算术的联系)

沿用前文的记号，$n,m$ 表示自然数编号，$\underline n,\underline m$ 表示相应的有限序数。本文把自然数的通常加法当作已知，$m+_{\mathrm{nat}}n$ 表示从编号 $m$ 起向后数 $n$ 步。$+_{\mathrm{ord}}$ 表示本篇将要定义的序数加法。

## 1. 从一次后继到任意序数步

固定起点 $\alpha$，用右参数 $\beta$ 记录走到了哪个阶段。我们约定，走零步留在 $\alpha$，每多走一步就对上一步的结果取一次后继。这样，一步得到 $S(\alpha)$，两步得到 $S(S(\alpha))$，每个有限阶段的值都确定了。

到了 $\beta=\omega$，我们已经知道每个有限阶段的值，却找不到最后一个有限阶段来取后继。回想 Side Quest 01 的构造，当时我们对所有有限次后继取了上确界。现在把这个选择推广到每个非零极限阶段。

先回顾[基础笔记 03 的定义 13](/blog/ordinal-transfinite-recursion/#函数定义域与值域)。只要集合函数 $g$ 的定义域是一个序数，且每个函数值都是序数，它就能作为递归规则的输入。下文称它为**历史函数**。定义规则时，$g$ 可以任取，无须先满足加法的递归关系。

**定义 18（序数加法）。** 固定序数 $\alpha$。对于第三篇定义的任意序数值历史函数 $g$，记 $\theta=\operatorname{dom}(g)$，规定

$$
\Phi_\alpha(g)=
\begin{cases}
\alpha, & \theta=\underline 0,\\[2mm]
S(g(\gamma)), & \theta=S(\gamma),\\[2mm]
\displaystyle\bigcup\operatorname{ran}(g),
   & \theta\text{ 是非零极限序数}.
\end{cases}
$$

这条规则满足定理 16 的条件。序数三分类保证恰有一条分支适用。在后继分支，$\gamma\in S(\gamma)=\operatorname{dom}(g)$，所以 $g(\gamma)$ 有定义。在极限分支，$\operatorname{ran}(g)$ 是由序数组成的集合，所以它的并集也是序数。

因此存在唯一的类函数 $A_\alpha$，满足

$$
A_\alpha(\beta)=\Phi_\alpha(A_\alpha\restriction\beta).
$$

这时传入规则的具体历史是 $g=A_\alpha\restriction\beta$。它的定义域恰好是 $\beta$，记录了每个 $\xi<_{\mathrm{ord}}\beta$ 处的值，还不包含正要求出的 $A_\alpha(\beta)$。

现在正式定义

$$
\boxed{\alpha+_{\mathrm{ord}}\beta:=A_\alpha(\beta)}.
$$

将定义展开，就得到以后实际用于计算的三式。

$$
\begin{aligned}
\alpha+_{\mathrm{ord}}\underline 0
  &=\alpha,\\
\alpha+_{\mathrm{ord}}S(\beta)
  &=S(\alpha+_{\mathrm{ord}}\beta),\\
\alpha+_{\mathrm{ord}}\lambda
  &=\sup_{\gamma<_{\mathrm{ord}}\lambda}
       (\alpha+_{\mathrm{ord}}\gamma)
  &&(\lambda\text{ 为非零极限序数}).
\end{aligned}
$$

最后一式里，历史函数 $A_\alpha\restriction\lambda$ 的元素是有序对。先取值域，得到所有先前的序数值，再取并集，才得到新值 $A_\alpha(\lambda)$。

## 2. 第一次计算，以及支线留下的等式

由零步和后继步，

$$
\alpha+_{\mathrm{ord}}\underline 1
=S(\alpha+_{\mathrm{ord}}\underline 0)=S(\alpha).
$$

也就是说，加上 $\underline1$ 就是取一次后继。更一般地，取 Side Quest 01 中的同一列序数

$$
a_0=\alpha,\qquad a_{n+1}=S(a_n).
$$

普通数学归纳给出

$$
\boxed{\alpha+_{\mathrm{ord}}\underline n=a_n.}
$$

零步两边都是 $\alpha$。若第 $n$ 步相等，对两边取后继就得到第 $n+1$ 步。

这个计算同时给出两个结论。首先，若起点也是有限序数 $\underline m$，从它出发取 $n$ 次后继得到 $\underline{m+_{\mathrm{nat}}n}$，所以

$$
\underline m+_{\mathrm{ord}}\underline n
=\underline{m+_{\mathrm{nat}}n}.
$$

这证明了序数加法与自然数加法在有限情形下相容。

其次，保持起点 $\alpha$ 任意，把右参数取为 $\omega$。因为 $\omega$ 的元素恰好是所有有限序数，极限规则给出

$$
\alpha+_{\mathrm{ord}}\omega
=\sup_{n\in\mathbb N}(\alpha+_{\mathrm{ord}}\underline n)
=\bigcup_{n\in\mathbb N}a_n
=\boxed{L(\alpha)}.
$$

这里的第二个等号用到了两个事实。每个 $\alpha+_{\mathrm{ord}}\underline n$ 都等于 $a_n$，而序数集合的上确界等于它的并集。最后一个等号正是 $L(\alpha)$ 的定义。

由 [Side Quest 01 的定理 SQ1.2](/blog/ordinal-limit-construction/#推广任意序数之后的最小极限序数)，**$\alpha+_{\mathrm{ord}}\omega$ 是严格大于 $\alpha$ 的最小极限序数**。例如，从 $\underline3$ 出发，$\underline3,\underline4,\underline5,\ldots$ 的上确界是 $\omega$。从 $\omega$ 本身出发，$\omega,S(\omega),S(S(\omega)),\ldots$ 的上确界就是第二个非零极限序数 $\omega+_{\mathrm{ord}}\omega$。

最小性也可以从这列序数直接看出。若 $\mu$ 是任意严格大于 $\alpha$ 的极限序数，则 $a_0<_{\mathrm{ord}}\mu$。只要 $a_n<_{\mathrm{ord}}\mu$，就有 $S(a_n)\leq_{\mathrm{ord}}\mu$，而 $\mu$ 是极限序数，故等号不成立。于是所有 $a_n$ 都严格小于 $\mu$，它们的上确界自然不超过 $\mu$。

[为什么这三条递归规则恰好描述了良序拼接？]{#为什么这三条规则描述的是良序拼接} [Side Quest 02](/blog/ordinal-order-sum/) 给出了完整证明。关于[反例与代数律]{#第一个反例与第一条代数律}，接着读 [基础笔记 05《序数加法的结合律与交换律反例》](/blog/ordinal-addition-laws/)。
