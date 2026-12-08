---
title: "序数加法的递归定义与良序拼接"
date: 2026-12-08
slug: ordinal-addition
project: cardinal-arithmetic
tags: [集合论, 序数, 序数加法, 超限递归, 良序, 基数算术]
summary: "用超限递归定义序数加法，证明它与有限自然数加法相容，并把支线构造的 L(α) 识别为 α 加 ω。良序拼接解释了加法的结合律，以及它在 1 与 ω 上为何失去交换律。"
---

# 序数加法的递归定义与良序拼接

*基数算术的抽象代数结构与公理化研究 · 基础笔记 04*

## 0. 前置结论

- **基础笔记 01、02** 建立了序数的比较关系、后继 $S(\alpha)=\alpha\cup\{\alpha\}$，以及序数集合的上确界公式 $\sup C=\bigcup C$。我们还知道，每个良序集合都对应唯一的标准序数，称为它的序型。[基础笔记 01](/blog/ordinal-numbers-foundations/) · [基础笔记 02](/blog/ordinal-limit-structure/)
- **基础笔记 03** 的定理 16 证明了超限递归定理。给定一条合法规则 $\Phi$，存在唯一的序数值类函数 $F$，使得 $F(\beta)=\Phi(F\restriction\beta)$。现在可以直接调用这个定理来定义加法。[基础笔记 03，第 9 节](/blog/ordinal-transfinite-recursion/#超限递归定理及证明)
- **Side Quest 01** 从任意序数 $\alpha$ 出发，反复取有限次后继，再取并集，构造出了严格大于 $\alpha$ 的最小极限序数 $L(\alpha)$。文末预告了 $L(\alpha)=\alpha+_{\mathrm{ord}}\omega$。有了加法的独立定义，我们就能证明这个等式。[Side Quest 01，第 6 节](/blog/ordinal-limit-construction/#与序数算术的联系)

沿用前文的记号，$n,m$ 表示自然数编号，$\underline n,\underline m$ 表示相应的有限序数。$+_{\mathrm{nat}}$ 表示自然数加法，$+_{\mathrm{ord}}$ 表示本篇将要定义的序数加法。

## 1. 从一次后继到任意序数步

我们已经知道怎样从 $\alpha$ 走到 $S(\alpha)$，也知道怎样再走一步得到 $S(S(\alpha))$。现在想定义一个二元运算 $\alpha+_{\mathrm{ord}}\beta$，使左参数 $\alpha$ 表示起点，右参数 $\beta$ 记录从这个起点向后接多长的一段良序。

第一个需要作出选择的位置是 $\beta=\omega$。此时每个有限阶段都已经确定，但 $\omega$ 没有直接前驱，所以没有某个“上一步的值”可供我们取后继。为了定义加法，我们规定，在非零极限阶段取所有先前值的上确界。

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

这里可以看清第三篇中特意区分的两个对象。到了 $\lambda$，$A_\alpha\restriction\lambda$ 是已经构造好的**历史函数**，其中的元素是有序对。为了计算**新值** $A_\alpha(\lambda)$，我们取这个函数的值域，再对值域中的序数取并集。

## 2. 第一次计算，以及支线留下的等式

由零步和后继步，

$$
\alpha+_{\mathrm{ord}}\underline 1
=S(\alpha+_{\mathrm{ord}}\underline 0)=S(\alpha).
$$

从现在起，博客里写 $\alpha+_{\mathrm{ord}}\underline1$ 就有了依据。

更一般地，取 Side Quest 01 中的同一列序数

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

因此，$\alpha+_{\mathrm{ord}}\omega$ 就是严格大于 $\alpha$ 的最小极限序数。特别地，支线中从 $\omega$ 出发构造的第二个非零极限序数，现在有了名称 $\omega+_{\mathrm{ord}}\omega$。

## 3. 为什么这三条规则描述的是良序拼接？

给 $\alpha$ 和 $\beta$ 的元素分别加上标签，构造

$$
X_\beta=(\{\underline0\}\times\alpha)
\ \cup\
(\{\underline1\}\times\beta).
$$

规定第一块的每个点都排在第二块的每个点之前，块内保留原有顺序。即使 $\alpha=\beta$，两个标签也能把两份元素区分开。这个顺序是良序，因为任意非空子集都可以先选最早出现的块，再取该块中的最小元素。

**定理 17（序数加法的拼接解释）。** 固定 $\alpha$，记 $P(\beta)$ 为上述良序的标准序型，则

$$
P(\beta)=\alpha+_{\mathrm{ord}}\beta.
$$

**证明。** 只需验证 $P$ 满足定义 18 的三条规则。

- **零步。** 第二块为空，余下的第一块序型是 $\alpha$，故 $P(\underline0)=\alpha$。
- **后继步。** 从 $X_\beta$ 到 $X_{S(\beta)}$，恰好在整个良序末尾增加一个点 $(\underline1,\beta)$，所以 $P(S(\beta))=S(P(\beta))$。
- **极限步。** 设 $\lambda$ 是非零极限序数。每个 $X_\gamma$（$\gamma<_{\mathrm{ord}}\lambda$）都是 $X_\lambda$ 的初段，而且这些初段覆盖 $X_\lambda$。具体地，第一块已包含在 $X_{\underline0}$ 中。第二块的任一点 $(\underline1,\xi)$ 都属于 $X_{S(\xi)}$，而 $\xi<_{\mathrm{ord}}\lambda$ 保证 $S(\xi)<_{\mathrm{ord}}\lambda$。

最后一步为什么能推出序型相等？取标准序同构 $h:X_\lambda\to P(\lambda)$。每个 $h[X_\gamma]$ 都是序数 $P(\lambda)$ 的向下封闭初段，因此本身就是一个序数。它与 $X_\gamma$ 序同构，由标准序型的唯一性，它恰好等于 $P(\gamma)$。于是

$$
P(\lambda)
=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}h[X_\gamma]
=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}P(\gamma).
$$

三条规则都相同，超限递归的唯一性便给出 $P=A_\alpha$。这也解释了加法的极限规则为何取上确界。拼接到极限长度时，所有较短初段已经覆盖了整个良序。$\square$

## 4. 第一个反例与第一条代数律

现在比较 $\underline1+_{\mathrm{ord}}\omega$ 和 $\omega+_{\mathrm{ord}}\underline1$。

对前者，有限阶段依次得到 $\underline1,\underline2,\underline3,\ldots$，所以

$$
\underline1+_{\mathrm{ord}}\omega
=\bigcup_{n\in\mathbb N}S(\underline n)=\omega.
$$

最后一个等号可以逐元素验证。每个 $S(\underline n)$ 都包含于 $\omega$，而每个 $\underline n\in\omega$ 又属于 $S(\underline n)$，所以两边互相包含。

第三篇第 8.3 节的示例规则 $g\mapsto S(\bigcup\operatorname{ran}(g))$ 在所有有限位置也给出 $\underline1,\underline2,\underline3,\ldots$，到了 $\omega$ 却给出 $S(\omega)$。**两种递归在每个有限位置都一致，仍然可以在第一个极限位置分开。** 超限递归的唯一性要等到极限规则也指定之后才能使用。[基础笔记 03，第 8.3 节](/blog/ordinal-transfinite-recursion/#从有限序数到无限序数的例子)

对后者，只用一次后继规则就有

$$
\omega+_{\mathrm{ord}}\underline1=S(\omega)=\omega\cup\{\omega\}.
$$

因此

$$
\boxed{\underline1+_{\mathrm{ord}}\omega=\omega
<_{\mathrm{ord}}\omega+_{\mathrm{ord}}\underline1.}
$$

从拼接看也很直观。在 $\omega$ 前面插入一个点，仍能从头依次编号。在 $\omega$ 后面添加一个点，新点就成了整个良序的最大元。序数加法由此给出一个具体的**非交换运算**。

它却满足**结合律**。给 $\alpha,\beta,\gamma$ 加上三个不同标签，并依次排列。先把前两块看作一组，得到 $(\alpha+_{\mathrm{ord}}\beta)+_{\mathrm{ord}}\gamma$。先把后两块看作一组，得到 $\alpha+_{\mathrm{ord}}(\beta+_{\mathrm{ord}}\gamma)$。两种分组中，任意两点的先后关系完全相同，所以标准序型相等。

$$
(\alpha+_{\mathrm{ord}}\beta)+_{\mathrm{ord}}\gamma
=\alpha+_{\mathrm{ord}}(\beta+_{\mathrm{ord}}\gamma).
$$

空块放在任意一端也都给出原来的序型，故 $\underline0$ 是双侧单位元。这样，从第三篇的一条递归定理出发，我们在全体序数这个真类上得到了第一个二元运算，并具体看到了它为何保留结合律，又在何处失去交换律。
