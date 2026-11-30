---
title: "序数的极限结构：从实无限到超限递归"
date: 2026-11-30
slug: ordinal-limit-structure
project: cardinal-arithmetic
tags: [集合论, 序数, 基数算术, 超限递归, 数学基础]
summary: "从无穷公理和分离公理证明最小归纳集的存在唯一性，研究序数上确界、并集、后继与极限结构，并引出超限递归。"
---

# 序数的极限结构：从实无限到超限递归

*基数算术的抽象代数结构与公理化研究 · 基础笔记 02*

在[上一篇文章](/blog/ordinal-numbers-foundations/)中，我们从 ZFC 公理系统出发，建立了冯·诺依曼序数的定义、比较关系、后继运算以及良序表示定理。在正式定义序数算术之前，本文进一步考察三个问题：无限序数 $\omega$ 为什么是一个确定的集合？为什么并集运算能够刻画序数的极限结构？为什么自然数递归需要增加极限规则才能推广到全体序数？

本文仍采用 ZFC 作为背景理论，但不需要选择公理，也不依赖 CH 或 GCH。

## 1. 记号与前置结论

延续上一篇文章的记号规范：

| 记号 | 含义 |
| --- | --- |
| $0,1,2,\ldots$ | 元语言中的自然数编号 |
| $\underline{0},\underline{1},\underline{2},\ldots$ | 有限冯·诺依曼序数 |
| $\alpha,\beta,\gamma$ | 一般序数 |
| $\lambda$ | 非零极限序数 |
| $\omega$ | 最小归纳集 |
| $\mathrm{Ord}$ | 全体序数构成的真类 |
| $S(\alpha)$ | 序数 $\alpha$ 的后继 |
| $<_{\mathrm{ord}}$ | 序数严格比较关系 |
| $\bigcup A$ | 集合 $A$ 的各元素的并集 |
| $\sup C$ | 序数集合 $C$ 的上确界 |

上一篇文章的定义 4 给出了后继运算：

$$
S(\alpha)=\alpha\cup\{\alpha\}.
$$

该构造尚不依赖任何算术运算。我们也可以对任意集合 $x$ 使用同一集合操作 $S(x):=x\cup\{x\}$，但只有当 $x$ 是序数时，才称之为序数后继。

根据上一篇文章的定理 3，

$$
\alpha<_{\mathrm{ord}}\beta
\iff\alpha\in\beta
\iff\alpha\subsetneq\beta.
$$

相应地，

$$
\alpha\leq_{\mathrm{ord}}\beta
\iff\alpha\subseteq\beta.
$$

上一篇文章的定理 5 还证明了任意由序数组成的集合的并集仍然是序数。本篇沿用这些结果，新增定义与定理分别从编号 7 开始。

## 2. 最小归纳集的存在性与唯一性

### 2.1 无穷公理并未直接确定 $\omega$

**定义 7（归纳集）.** 若集合 $I$ 包含空集且对后继操作封闭，则称 $I$ 为归纳集（inductive set）。记

$$
\operatorname{Ind}(I)
\iff
\left(
\varnothing\in I
\land
\forall x\in I,\ S(x)\in I
\right).
$$

无穷公理断言至少存在一个归纳集：

$$
\exists I\ \operatorname{Ind}(I).
$$

然而，归纳集并不唯一；无穷公理也没有排除其中包含维持归纳性质所不需要的其他元素。因此，不能直接把任意一个归纳集称为 $\omega$。

**命题 1.** 任意两个归纳集的交集仍为归纳集。

证明：设 $I,J$ 均为归纳集。显然 $\varnothing\in I\cap J$。任取 $x\in I\cap J$，则 $x$ 同时属于 $I,J$，所以 $S(x)$ 同时属于二者，从而 $S(x)\in I\cap J$。故 $I\cap J$ 是归纳集。证毕。

这提示我们可以保留所有归纳集都必须包含的元素，剔除不必要的元素。

### 2.2 利用分离公理确定最小归纳集

**定理 7（最小归纳集的存在性与唯一性）.** 存在唯一的归纳集 $\omega$，使得对于任意归纳集 $J$，均有 $\omega\subseteq J$。

证明：由无穷公理，取一个归纳集 $I$。利用分离公理，从已有集合 $I$ 中筛选：

$$
\omega:=
\{x\in I:\forall J\
(\operatorname{Ind}(J)\Rightarrow x\in J)\}.
$$

这里的量词 $\forall J$ 是对集合的量化，不要求全体归纳集本身构成集合。因此，该构造符合分离公理的要求。

首先，由于空集属于每一个归纳集，所以 $\varnothing\in\omega$。

任取 $x\in\omega$。对于任意归纳集 $J$，由定义有 $x\in J$，由归纳封闭性有 $S(x)\in J$。特别地，$S(x)\in I$。因此 $S(x)$ 满足筛选公式，即 $S(x)\in\omega$。故 $\omega$ 自身是归纳集。

其次，根据筛选条件，对任意归纳集 $J$ 都有 $\omega\subseteq J$。所以 $\omega$ 是包含关系下的最小归纳集。

最后，若 $\omega_1,\omega_2$ 均为最小归纳集，则由最小性分别得到

$$
\omega_1\subseteq\omega_2,\qquad
\omega_2\subseteq\omega_1.
$$

由外延公理，$\omega_1=\omega_2$。故构造结果不依赖最初选择的归纳集 $I$。证毕。

因此，我们可以用一个不含省略号的逻辑条件唯一确定 $\omega$：

$$
\operatorname{Ind}(\omega)
\land
\forall J\
(\operatorname{Ind}(J)\Rightarrow\omega\subseteq J).
$$

上一篇文章第 6 节已经说明，最小归纳集 $\omega$ 本身是序数，并且是第一个无限序数。本文不重复该部分证明。

### 2.3 潜无限与实无限

通常我们直观地写成

$$
\omega=\{\underline{0},\underline{1},\underline{2},\ldots\}.
$$

这一写法容易造成误解：似乎必须从空集出发完成无限次后继运算，才能得到 $\omega$。

实际上，ZFC 不要求完成这样的过程。

- **潜无限（potential infinity）：** 后继操作可以不断继续，但不存在最后一次有限后继操作。
- **实无限（actual infinity）：** 一个无限集合可以作为完整的数学对象存在，并且可以参与进一步的数学运算。

无穷公理接受了实无限：它首先保证完整的归纳集存在，而分离公理与最小性条件进一步确定唯一的 $\omega$。这种构造不是对一个无限过程的逐步执行，而是对已经由公理保证存在的集合进行逻辑筛选。

因此，$\omega$ 的无限性与确定性并不矛盾。它不是一个不断变化的数，也不是一个等待完成的过程。

这里的唯一性是给定 ZFC 模型内部的唯一性，并不主张不同模型中的自然数对象具有完全相同的外部结构。本文不展开相关模型论问题。

## 3. 序数上确界与集合并集

### 3.1 上确界的定义

**定义 8（序数上确界）.** 设 $C$ 是由序数组成的集合。如果序数 $\eta$ 满足

$$
\forall\gamma\in C,\quad \gamma\leq_{\mathrm{ord}}\eta,
$$

则称 $\eta$ 为 $C$ 的上界。如果序数 $u$ 是 $C$ 的上界，且对于 $C$ 的任意上界 $\eta$ 都有 $u\leq_{\mathrm{ord}}\eta$，则称 $u$ 为 $C$ 的上确界，记为 $u=\sup C$。

注意，上确界是最小上界，并不要求严格大于集合中的每个元素。例如，

$$
\sup\{\underline{1},\underline{2},\underline{3}\}
=\underline{3}.
$$

### 3.2 为什么上确界等于并集？

**定理 5（回顾）.** 对任意由序数组成的集合 $C$，

$$
\boxed{\sup C=\bigcup C.}
$$

证明：令 $u=\bigcup C$。由上一篇文章定理 5 的封闭性结论，$u$ 是序数。

对于任意 $\gamma\in C$，由并集定义有 $\gamma\subseteq u$，等价于 $\gamma\leq_{\mathrm{ord}}u$。因此 $u$ 是上界。

另一方面，若 $\eta$ 是任意上界，则对每个 $\gamma\in C$ 有 $\gamma\subseteq\eta$。于是 $\bigcup C\subseteq\eta$，即 $u\leq_{\mathrm{ord}}\eta$。

故 $u$ 是最小上界。证毕。

例如，令 $C=\{\underline{1},\underline{2},\underline{3}\}$，则

$$
\begin{aligned}
\bigcup C
&=\underline{1}\cup\underline{2}\cup\underline{3}\\
&=\{\underline{0}\}
\cup\{\underline{0},\underline{1}\}
\cup\{\underline{0},\underline{1},\underline{2}\}\\
&=\underline{3}.
\end{aligned}
$$

该结论的根本原因是序数的比较关系与集合包含关系完全一致，而并集恰好是包含关系下的最小公共上界。

## 4. 并集运算究竟保留了什么？

对于任意集合 $A$，并集的定义是

$$
x\in\bigcup A
\iff\exists y\in A,\ x\in y.
$$

并集不是直接保留 $A$ 的元素，而是保留其各元素内部的元素。例如，若 $A=\{\{a,b\},\{b,c\}\}$，则 $\bigcup A=\{a,b,c\}$。这里的并集只展开一层，而不是递归地展开所有嵌套层次。

一般而言，并集并不是删除元素的操作。但对于序数，它具有以下特殊性质。

**定理 8.** 对任意序数 $\alpha$，

$$
\boxed{
\bigcup\alpha=
\{x\in\alpha:\exists y\in\alpha,\ x<_{\mathrm{ord}}y\}.
}
$$

证明：如果 $x\in\bigcup\alpha$，则存在 $y\in\alpha$ 使得 $x\in y$。由 $\alpha$ 的传递性，$x\in\alpha$。由于序数的元素仍然是序数，$x\in y$ 等价于 $x<_{\mathrm{ord}}y$。

反之，若 $x\in\alpha$ 且存在 $y\in\alpha$ 满足 $x<_{\mathrm{ord}}y$，则 $x\in y$，由并集定义得到 $x\in\bigcup\alpha$。由外延公理得到结论。证毕。

该定理表明，序数中的元素能否在并集运算后保留下来，取决于原序数中是否存在比它更大的元素。由于序数的成员关系是全序，并集恰好保留所有非最大元素。

以 $\underline{4}$ 为例：

$$
\underline{4}=\{\underline{0},\underline{1},
\underline{2},\underline{3}\}.
$$

| 元素 $x$ | 能否找到 $y\in\underline{4}$ 使得 $x\in y$？ |
| --- | --- |
| $\underline{0}$ | 能，例如 $y=\underline{1}$ |
| $\underline{1}$ | 能，例如 $y=\underline{2}$ |
| $\underline{2}$ | 能，例如 $y=\underline{3}$ |
| $\underline{3}$ | 不能，它是最大元素 |

因此

$$
\bigcup\underline{4}
=\{\underline{0},\underline{1},\underline{2}\}
=\underline{3}.
$$

最大元素消失并不是因为并集主动删除了它，而是因为它不属于原序数中的任何元素。

## 5. 后继序数与极限序数

### 5.1 对后继序数取并集

**推论 1.** 对任意序数 $\alpha$，

$$
\boxed{\bigcup S(\alpha)=\alpha.}
$$

证明：由后继定义以及集合并集的基本恒等式，

$$
\begin{aligned}
\bigcup S(\alpha)
&=\bigcup(\alpha\cup\{\alpha\})\\
&=(\bigcup\alpha)\cup(\bigcup\{\alpha\})\\
&=(\bigcup\alpha)\cup\alpha\\
&=\alpha.
\end{aligned}
$$

其中最后一步使用了 $\alpha$ 的传递性，即 $\bigcup\alpha\subseteq\alpha$。证毕。

这个结论不依赖 $\alpha$ 是有限序数还是无限序数。特别地，

$$
\bigcup S(\omega)=\omega.
$$

为了理解这一等式，需要区分三个对象：

| 对象 | 含义 |
| --- | --- |
| $\omega$ | 最小归纳集，即所有有限序数组成的集合 |
| $\{\omega\}$ | 仅包含 $\omega$ 这一个元素的集合 |
| $S(\omega)=\omega\cup\{\omega\}$ | 包含所有有限序数以及 $\omega$ 本身的集合 |

对于任意集合 $A$，都有 $\bigcup\{A\}=A$。因此对 $S(\omega)$ 取并集时，作为其中一个元素的 $\omega$ 被展开为其内部的所有有限序数；其他元素展开后的结果也包含于 $\omega$。

更严格地说，对任意 $x\in\omega$，有 $x\in\omega\in S(\omega)$，所以 $x\in\bigcup S(\omega)$。而 $\omega$ 是 $S(\omega)$ 的最大元素，不属于 $S(\omega)$ 中的任何元素，因此 $\omega\notin\bigcup S(\omega)$。这与上述等式完全一致。

### 5.2 对极限序数取并集

上一篇文章的定义 6 将非零且不是任何序数后继的序数称为极限序数（limit ordinal）。

**定理 9.** 对任意非零序数 $\lambda$，以下三个条件等价：

1. $\lambda$ 是极限序数。
2. $\lambda$ 不存在最大元素。
3. $\bigcup\lambda=\lambda$。

证明：如果 $\lambda$ 存在最大元素 $\beta$，则对任意 $x\in\lambda$，有 $x=\beta$ 或 $x\in\beta$，所以 $\lambda\subseteq\beta\cup\{\beta\}$。另一方面，由 $\beta\in\lambda$ 及 $\lambda$ 的传递性，$\beta\cup\{\beta\}\subseteq\lambda$。故 $\lambda=S(\beta)$。

反过来，任意后继序数 $S(\beta)$ 的最大元素为 $\beta$。因此条件 1 与条件 2 等价。

若 $\lambda$ 不存在最大元素，则由全序性，

$$
\forall x\in\lambda,\quad
\exists y\in\lambda,\ x<_{\mathrm{ord}}y.
$$

等价地，

$$
\forall x\in\lambda,\quad
\exists y\in\lambda,\ x\in y.
$$

根据并集定义，这意味着 $\lambda\subseteq\bigcup\lambda$。另一方面，传递性保证 $\bigcup\lambda\subseteq\lambda$，所以 $\lambda=\bigcup\lambda$。

反过来，如果存在最大元素，则定理 8 表明该元素不会被并集保留，因而 $\bigcup\lambda\neq\lambda$。故条件 2 与条件 3 等价。证毕。

注意，这里的量词顺序是 $\forall x\,\exists y$，不是 $\exists y\,\forall x$。对于每一个给定的元素，可以找到一个比它更大的元素，并不意味着存在一个比所有元素都大的公共元素。

### 5.3 为什么 $\omega$ 取并集不变？

取任意 $x\in\omega$。由归纳集的后继封闭性，

$$
S(x)\in\omega.
$$

根据后继定义，$x\in S(x)$，于是

$$
x\in S(x)\in\omega.
$$

由并集定义，$x\in\bigcup\omega$。因此 $\omega\subseteq\bigcup\omega$。又由 $\omega$ 的传递性，$\bigcup\omega\subseteq\omega$，最终得到

$$
\boxed{\bigcup\omega=\omega.}
$$

这个证明没有使用无限次后继操作，也不依赖带省略号的集合表达式；它仅使用后继封闭性和传递性。

决定并集是否改变一个序数的，不是元素的数量，而是其内部是否存在最大元素。$S(\omega)$ 与 $\omega$ 都是无限序数，但只有后者取并集后保持不变。

## 6. 序数三分类定理

**定理 10（序数三分类定理）.** 任意序数恰好属于以下三种类型之一。

| 类型 | 集合论特征 | 并集运算结果 |
| --- | --- | --- |
| 零序数 | $\alpha=\varnothing$ | $\bigcup\alpha=\alpha$ |
| 后继序数 | 存在最大元素 $\beta$，且 $\alpha=S(\beta)$ | $\bigcup\alpha=\beta$ |
| 极限序数 | 非空且不存在最大元素 | $\bigcup\alpha=\alpha$ |

证明：若 $\alpha$ 为空集，则为零序数。否则，它或者存在最大元素，或者不存在最大元素。由定理 9 的证明，前者恰好对应后继序数，后者恰好对应非零极限序数。三种情况互斥且穷尽全部序数。后继序数的前驱由其唯一的最大元素确定。证毕。

因此可以得到以下统一表达：

$$
\sup\alpha=\bigcup\alpha=
\begin{cases}
\underline{0}, & \alpha=\underline{0},\\
\beta, & \alpha=S(\beta),\\
\alpha, & \alpha\text{ 为极限序数}.
\end{cases}
$$

这里的 $\sup\alpha$ 指序数 $\alpha$ 的所有元素的上确界，而不是以 $\alpha$ 为唯一元素的集合的上确界。后者始终满足 $\sup\{\alpha\}=\alpha$。

## 7. 后继与并集的一元代数结构

考虑到本系列最终关注基数算术的抽象代数结构，我们在引入二元算术运算之前，先考察后继和并集这两个一元运算。

**定义 9.** 定义一元类运算 $U$：

$$
U:\mathrm{Ord}\longrightarrow\mathrm{Ord},
\qquad U(\alpha):=\bigcup\alpha.
$$

后继运算 $S$ 同样是从 $\mathrm{Ord}$ 到 $\mathrm{Ord}$ 的类运算。这里的“类运算”是 ZFC 中可定义运算的简写；由于 $\mathrm{Ord}$ 是真类，它们不是以全体序数为定义域的集合函数。

### 7.1 左逆关系

由推论 1，

$$
U(S(\alpha))=\alpha.
$$

因而

$$
U\circ S=\operatorname{id}_{\mathrm{Ord}}.
$$

即 $U$ 是 $S$ 的左逆。这还说明 $S$ 是单射，而 $U$ 是满射。

但反向复合不等于恒等运算。例如，

$$
S(U(\omega))=S(\omega)\neq\omega.
$$

因此 $S\circ U\neq\operatorname{id}_{\mathrm{Ord}}$。并集不是后继运算的双侧逆。

### 7.2 不动点

根据定理 10，

$$
U(\alpha)=\alpha
\iff
\alpha=\underline{0}\ \text{或}\ 
\alpha\text{ 是极限序数}.
$$

所以非零极限序数恰好是 $U$ 的非零不动点。这给出了极限序数的一元代数刻画。

与此相对，$S(\alpha)$ 总是严格大于 $\alpha$，故 $S$ 不存在不动点。

### 7.3 单调性、收缩性与幂等性

若 $\alpha\leq_{\mathrm{ord}}\beta$，则 $\alpha\subseteq\beta$，从而 $\bigcup\alpha\subseteq\bigcup\beta$，即

$$
U(\alpha)\leq_{\mathrm{ord}}U(\beta).
$$

因此 $U$ 是单调的，但不是严格单调的，例如 $U(\omega)=U(S(\omega))=\omega$。由传递性还有

$$
U(\alpha)\leq_{\mathrm{ord}}\alpha.
$$

然而，$U$ 不是幂等运算：

$$
U(\underline{3})=\underline{2},
\qquad
U(U(\underline{3}))=\underline{1}.
$$

后继运算 $S$ 则是严格单调的：若 $\alpha\in\beta$，由传递性得到 $S(\alpha)\subseteq\beta$，所以 $S(\alpha)<_{\mathrm{ord}}S(\beta)$。由于 $\underline{0}$ 不可能是后继序数，$S$ 不是满射。

汇总如下：

| 性质 | 后继运算 $S$ | 并集运算 $U$ |
| --- | --- | --- |
| 封闭性 | 成立 | 成立 |
| 单调性 | 严格单调 | 单调但非严格 |
| 单射性 | 成立 | 不成立 |
| 满射性 | 不成立 | 成立 |
| 幂等性 | 不成立 | 不成立 |
| 不动点 | 无 | 零序数及所有极限序数 |

这些性质只涉及一元运算，尚未预设序数加法或乘法。

## 8. 为什么需要超限递归？

假设希望定义一个以序数为自变量的类函数 $F:\mathrm{Ord}\longrightarrow\mathrm{Ord}$。借鉴自然数递归，可以先给出初始值及后继规则：

$$
\begin{aligned}
F(\underline{0})&=c,\\
F(S(\beta))&=H(\beta,F(\beta)).
\end{aligned}
$$

在规则有定义的前提下，这两条条件足以确定每个有限序数对应的函数值。但是，不存在序数 $\beta$ 满足 $S(\beta)=\omega$，所以第二条规则无法确定 $F(\omega)$。同样的问题会出现在其他极限序数处。

依据序数三分类，我们需要引入第三种规则：

$$
\begin{aligned}
F(\underline{0})&=c,\\
F(S(\beta))&=H(\beta,F(\beta)),\\
F(\lambda)&=L(F\restriction\lambda).
\end{aligned}
$$

其中 $\lambda$ 为非零极限序数，而

$$
F\restriction\lambda
=\{(\beta,F(\beta)):\beta\in\lambda\}
$$

表示函数在所有小于 $\lambda$ 的序数上的限制。

极限规则可以利用此前的整个递归历史，而非仅依赖一个直接前驱。这里的极限规则并不必然是取上确界。例如，若希望定义某种保序、在极限处连续的算术运算，可以考虑规定

$$
F(\lambda)=\sup_{\beta<_{\mathrm{ord}}\lambda}F(\beta).
$$

但这只是具体的规则选择，并不是超限递归定理本身的要求。

给出规则还不等于完成了函数存在性的证明。必须进一步证明：在适当的可定义性与存在唯一性条件下，这些递归规则确实能够确定一个唯一的类函数。超限递归定理将承担这一任务，留待下一篇文章研究。

## 9. 小结与研究边界

本文的逻辑路线为：

> 无穷公理与分离公理 → 唯一的最小归纳集 → 序数上确界与并集 → 后继与极限结构 → 一元运算与不动点 → 超限递归的动机。

核心结论是

$$
\begin{aligned}
\omega&=\text{唯一的最小归纳集},\\
\sup C&=\bigcup C,\\
\bigcup S(\alpha)&=\alpha,\\
\bigcup\lambda&=\lambda
\quad(\lambda\text{ 为非零极限序数}).
\end{aligned}
$$

无限不仅可以描述一个永远能够继续的过程，在 ZFC 中还可以作为一个确定的集合参与数学运算。序数的极限结构正是后续定义序数算术的基础。

本文为经典集合论知识的学习与证明整理，不主张原创性。第 7 节从一元代数运算的角度重新组织已证明的性质。本文未尝试确定各结论所需的最弱公理系统，也未证明一般超限递归定理。下一篇将继续研究超限归纳与超限递归，并在此基础上定义序数算术。

上一篇：[序数的集合论定义：从成员关系到超限顺序](/blog/ordinal-numbers-foundations/)。
