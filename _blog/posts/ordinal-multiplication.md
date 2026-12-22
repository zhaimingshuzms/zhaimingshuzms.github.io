---
title: "序数乘法的递归定义与良序乘积"
date: 2026-12-21
slug: ordinal-multiplication
project: cardinal-arithmetic
tags: [集合论, 序数乘法, 良序乘积, 超限递归, 有限尾项, 基数算术]
summary: "从 Side Quest 03 中给各段编号的映射 D 出发，用超限递归定义序数乘法，证明它描述了良序的逐块排列。比较 2·ω 与 ω·2，再将有限尾项分解写成 γ = ω·ξ + n。"
---

# 序数乘法的递归定义与良序乘积

*基数算术的抽象代数结构与公理化研究 · 基础笔记 06*

## 0. 前置结论

- [基础笔记 01](/blog/ordinal-numbers-foundations/#从任意良序集合回归标准序数)建立了序数的集合论定义与良序表示定理。
- [基础笔记 02](/blog/ordinal-limit-structure/#序数上确界与集合并集)建立了序数的极限结构与上确界公式。
- [基础笔记 03](/blog/ordinal-transfinite-recursion/#超限递归定理及证明)证明了超限归纳原理与超限递归定理。
- [基础笔记 04](/blog/ordinal-addition/) 和[基础笔记 05](/blog/ordinal-addition-laws/)定义了序数加法，证明了结合律，并给出了交换律与右消去律的反例。
- [Side Quest 02](/blog/ordinal-order-sum/) 证明了序数加法具有良序拼接的解释。
- [Side Quest 03](/blog/ordinal-addition-congruence/) 研究了序数的有限尾项分解与加法同余关系。

沿用前文的记号，$m,n$ 表示自然数，$\underline m,\underline n$ 表示对应的有限序数。本文将序数加法 $+_{\mathrm{ord}}$ 简写为 $+$，序数之间的比较关系 $<_{\mathrm{ord}}$ 简写为 $<$。即将定义的序数乘法记为 $\cdot_{\mathrm{ord}}$，在不会产生歧义时简写为 $\cdot$。

## 1. 从一个尚未命名的运算出发

### 1.1 回顾商结构中的编号

在 [Side Quest 03 第六节](/blog/ordinal-addition-congruence/#压缩一次以后还有多少个位置)中，我们给每一段编了一个号。先回忆一下，那里的一段究竟包含哪些点？

我们当时研究了如下等价关系。

$$
\alpha\sim\beta
\iff
\alpha+\omega=\beta+\omega.
$$

由有限尾项分解定理，任意序数 $\alpha$ 均可以唯一地表示为

$$
\alpha=\lambda+\underline n,
$$

其中 $\lambda$ 是零序数或非零极限序数。上述等价关系恰好忽略了序数的有限尾项。例如，最开始的几个等价类分别是

$$
\begin{aligned}
[\underline0]
&=\{\underline0,\underline1,\underline2,\ldots\},\\
[\omega]
&=\{\omega,\omega+\underline1,\omega+\underline2,\ldots\},\\
[\omega+\omega]
&=\{\omega+\omega,\omega+\omega+\underline1,\ldots\}.
\end{aligned}
$$

每个等价类自身都具有相同的序型 $\omega$。如果将每个等价类压缩成一个点，就可以对这些点重新编号。反过来，如果将重新编号后的每个点展开为一整份 $\omega$，就可以恢复原来的良序结构。

为此，我们定义了映射 $D$。对于任意序数 $\xi$，按照 $\xi$ 的顺序依次排列 $\xi$ 份 $\omega$，记所得良序的序型为 $D(\xi)$。

| 段的编号 $\xi$ | 段的起点 $D(\xi)$ |
| --- | --- |
| $\underline0$ | $\underline0$ |
| $\underline1$ | $\omega$ |
| $\underline2$ | $\omega+\omega$ |
| $\underline3$ | $\omega+\omega+\omega$ |
| $\vdots$ | $\vdots$ |
| $\omega$ | 可数无穷份 $\omega$ 依次拼接所得的序型 |
| $S(\omega)$ | $D(\omega)+\omega$ |

编号从 $\underline0$ 开始。比如，编号为 $\underline2$ 的那一段前面已经排好了两份完整的 $\omega$，所以它的起点是 $\omega+\omega$。

从 $D(\underline1)$ 到 $D(\underline2)$，我们增加了一份 $\omega$。从 $D(\underline2)$ 到 $D(\underline3)$，我们又增加了一份 $\omega$。更一般地，对任意序数 $\xi$，都有

$$
D(S(\xi))=D(\xi)+\omega.
$$

这与我们在自然数中理解乘法的方式非常相似。

### 1.2 如果每一段的长度可以任意指定呢？

考虑自然数乘法

$$
3\times4=3+3+3+3.
$$

这里有两个不同的参数。$3$ 决定了每一份中包含多少个元素，$4$ 决定了这样的份数。

对于之前的 $D(\xi)$，我们同样可以辨认出这两个参数。

- $\omega$ 决定了每一段的序型。
- $\xi$ 决定了这些段的排列方式。

那么，是否有必要要求每一段的序型都是 $\omega$ 呢？如果将它替换为任意序数 $\alpha$，我们就希望得到一个新的二元运算 $\alpha\cdot\beta$，使其具有如下含义。

> 按照序数 $\beta$ 的顺序，依次排列 $\beta$ 份序型为 $\alpha$ 的良序，取所得良序的标准序型。

原来的映射 $D$ 就应当满足

$$
\boxed{D(\xi)=\omega\cdot\xi.}
$$

接下来的任务是严格定义这一运算，并证明它确实具有上述含义。

## 2. 序数乘法的递归定义

### 2.1 从后继运算到加法，再到乘法

回顾序数加法的递归定义。

$$
\begin{aligned}
\alpha+\underline0&=\alpha,\\
\alpha+S(\beta)&=S(\alpha+\beta),\\
\alpha+\lambda&=\sup_{\gamma<\lambda}(\alpha+\gamma).
\end{aligned}
$$

其中 $\lambda$ 为非零极限序数。固定左参数 $\alpha$ 后，序数加法可以理解为从 $\alpha$ 出发，反复施加后继运算，并在极限阶段取上确界。

现在，我们已经拥有了加法这一新的运算。于是可以考虑将每一步所执行的后继运算，替换成加上一个固定的序数 $\alpha$。

| 递归阶段 | 加法 | 乘法 |
| --- | --- | --- |
| 初始值 | $\alpha$ | $\underline0$ |
| 后继阶段 | $x\mapsto S(x)$ | $x\mapsto x+\alpha$ |
| 极限阶段 | 取此前所有值的上确界 | 取此前所有值的上确界 |

为什么乘法从零出发？右参数为 $\underline0$ 时，我们一份也没有排。记排好 $\beta$ 份之后的结果为 $M_\alpha(\beta)$，那么前几个阶段的结果依次为

$$
\begin{aligned}
M_\alpha(\underline0)&=\underline0,\\
M_\alpha(\underline1)&=\alpha,\\
M_\alpha(\underline2)&=\alpha+\alpha,\\
M_\alpha(\underline3)&=(\alpha+\alpha)+\alpha.
\end{aligned}
$$

到了第一个非零极限阶段 $\omega$，我们规定

$$
M_\alpha(\omega)
=\sup_{n\in\mathbb N}M_\alpha(\underline n).
$$

### 2.2 利用超限递归定理进行定义

**定义 19（序数乘法）。** 固定任意序数 $\alpha$。对于任意序数值历史函数 $g$，记 $\theta=\operatorname{dom}(g)$，定义递归规则

$$
\Psi_\alpha(g)=
\begin{cases}
\underline0, &\theta=\underline0,\\[2mm]
g(\gamma)+\alpha, &\theta=S(\gamma),\\[2mm]
\displaystyle\bigcup\operatorname{ran}(g),
&\theta\text{ 为非零极限序数}.
\end{cases}
$$

下面验证该规则满足超限递归定理的要求。

**第一，规则具有确定性。** 根据序数三分类定理，定义域 $\theta$ 恰好属于零序数、后继序数与非零极限序数三种情况之一。

**第二，规则在每种情况下都有定义。** 当 $\theta=S(\gamma)$ 时，有

$$
\gamma\in S(\gamma)=\operatorname{dom}(g),
$$

因此 $g(\gamma)$ 有定义。由于序数加法已经建立，$g(\gamma)+\alpha$ 同样有定义。

**第三，规则的结果仍然是序数。** 前两种情况分别得到零序数与两个序数之和。在极限情况下，$g$ 为序数值集合函数，所以 $\operatorname{ran}(g)$ 是由序数组成的集合。根据序数并集定理，$\bigcup\operatorname{ran}(g)$ 仍为序数。

因此，由[基础笔记 03 的定理 16](/blog/ordinal-transfinite-recursion/#超限递归定理及证明)，存在唯一的序数值类函数

$$
M_\alpha:\mathrm{Ord}\longrightarrow\mathrm{Ord},
$$

使得对于任意序数 $\beta$，都有

$$
M_\alpha(\beta)=\Psi_\alpha(M_\alpha\restriction\beta).
$$

这里传入的历史函数 $M_\alpha\restriction\beta$ 记录了所有 $\gamma<\beta$ 处的值，还不包含正要求出的 $M_\alpha(\beta)$。正式定义

$$
\boxed{\alpha\cdot_{\mathrm{ord}}\beta:=M_\alpha(\beta).}
$$

将其展开，得到序数乘法的三条递归规则。

$$
\boxed{
\begin{aligned}
\alpha\cdot\underline0&=\underline0,\\[2mm]
\alpha\cdot S(\beta)&=\alpha\cdot\beta+\alpha,\\[2mm]
\alpha\cdot\lambda&=\sup_{\gamma<\lambda}(\alpha\cdot\gamma).
\end{aligned}
}
$$

其中 $\lambda$ 为任意非零极限序数。注意，和序数加法一样，我们仍然对**右参数进行递归**。第 5 节将看到交换两个参数会产生什么影响。

定义 19 对任意历史函数 $g$ 都给出了序数值。若某段历史从第一步就违反了规则，我们还需要为它指定下一项吗？[Side Quest 04](/blog/ordinal-recursion-histories/) 从这个问题出发，讨论超限递归定理的前提能否进一步弱化。

### 2.3 与自然数乘法的相容性

**定理 18（有限乘法相容性）。** 对于任意自然数 $m,n$，有

$$
\boxed{\underline m\cdot_{\mathrm{ord}}\underline n
=\underline{m\times_{\mathrm{nat}}n}.}
$$

**证明。** 固定自然数 $m$，对 $n$ 进行数学归纳。

当 $n=0$ 时，

$$
\underline m\cdot\underline0
=\underline0
=\underline{m\times_{\mathrm{nat}}0}.
$$

假设对于某个自然数 $n$，有 $\underline m\cdot\underline n=\underline{m\times_{\mathrm{nat}}n}$。那么由序数乘法的后继规则与[有限序数加法的相容性](/blog/ordinal-addition/#第一次计算以及支线留下的等式)，

$$
\begin{aligned}
\underline m\cdot\underline{n+1}
&=\underline m\cdot S(\underline n)\\
&=\underline m\cdot\underline n+\underline m\\
&=\underline{m\times_{\mathrm{nat}}n}+\underline m\\
&=\underline{(m\times_{\mathrm{nat}}n)+_{\mathrm{nat}}m}\\
&=\underline{m\times_{\mathrm{nat}}(n+1)}.
\end{aligned}
$$

由数学归纳法，结论成立。$\square$

因此，序数乘法确实给出了自然数乘法向超限范围的一种扩展。

## 3. 序数乘法与良序乘积

我们已经通过递归定义了序数乘法。还有一个问题尚未解决。

**为什么上述递归规则恰好描述了重复排列若干份良序的过程？**

为了回答这个问题，我们先独立地构造一个良序集合，然后计算它的序型。

### 3.1 如何表示多份相同的良序？

假设我们希望依次排列三份序型为 $\underline2$ 的良序。如果直接取集合并集，那么

$$
\underline2\cup\underline2\cup\underline2=\underline2.
$$

取并集后，我们无法区分一个元素来自哪一份。这个问题在 [Side Quest 02 构造良序拼接](/blog/ordinal-order-sum/#怎样把两个良序接在一起)时已经遇到过。同样地，我们可以为不同的副本赋予不同的标签。

| 第一份 | 第二份 | 第三份 |
| --- | --- | --- |
| $(\underline0,\underline0)$ | $(\underline1,\underline0)$ | $(\underline2,\underline0)$ |
| $(\underline0,\underline1)$ | $(\underline1,\underline1)$ | $(\underline2,\underline1)$ |

每个有序对包含两部分信息。

- 第一分量决定它属于哪一份良序。
- 第二分量决定它在这一份良序中的位置。

上述所有元素恰好组成笛卡尔积 $\underline3\times\underline2$。从左到右逐列读，每列从上往下读，就得到如下顺序。

$$
\begin{aligned}
(\underline0,\underline0)
&\prec(\underline0,\underline1)\\
&\prec(\underline1,\underline0)\\
&\prec(\underline1,\underline1)\\
&\prec(\underline2,\underline0)\\
&\prec(\underline2,\underline1).
\end{aligned}
$$

所得良序的序型是 $\underline6$。

### 3.2 良序乘积的严格定义

**定义 20（良序乘积）。** 对于任意序数 $\alpha,\beta$，定义集合

$$
X_{\alpha,\beta}:=\beta\times\alpha.
$$

对于任意 $(\xi,\eta),(\xi',\eta')\in X_{\alpha,\beta}$，规定

$$
\boxed{
(\xi,\eta)\prec(\xi',\eta')
\iff
\xi<\xi'\ \lor\ (\xi=\xi'\land\eta<\eta').
}
$$

即优先比较第一分量，在第一分量相同时比较第二分量。这种顺序通常称为字典序（lexicographic order）。

这里有一个容易产生疑惑的地方。为什么我们想要构造 $\alpha\cdot\beta$，却使用了 $\beta\times\alpha$？

在我们的约定中，$\alpha$ 代表每一块的序型，$\beta$ 代表所有块的排列序型。我们需要先确定一个点属于哪一块，再确定它在块内的位置。因此，块的编号被放在了优先比较的第一分量。

### 3.3 为什么这是一个良序？

**引理 6.1。** 对于任意序数 $\alpha,\beta$，上述关系 $\prec$ 是 $X_{\alpha,\beta}$ 上的严格良序。

**证明。** 任何点都不会排在自身之前。对于两个不同的点，若第一分量不同，就由第一分量决定先后。若第一分量相同，则第二分量必不相同，由第二分量决定先后。

再看传递性。设 $(\xi_0,\eta_0)\prec(\xi_1,\eta_1)\prec(\xi_2,\eta_2)$。由定义，$\xi_0\leq\xi_1\leq\xi_2$。若其中至少一处为严格不等式，则 $\xi_0<\xi_2$。若三者相等，则 $\eta_0<\eta_1<\eta_2$。两种情形都有 $(\xi_0,\eta_0)\prec(\xi_2,\eta_2)$。

下面证明每个非空子集都具有最小元。任取非空子集 $A\subseteq X_{\alpha,\beta}$，考虑其中所有点的第一分量组成的集合

$$
B=\{\xi\in\beta:\exists\eta\in\alpha,\;(\xi,\eta)\in A\}.
$$

由于 $A\ne\varnothing$，所以 $B\ne\varnothing$。又因为 $B\subseteq\beta$，而 $\beta$ 是序数，其成员关系构成严格良序，因此存在

$$
\xi_0=\min B.
$$

固定第一分量 $\xi_0$，再考虑

$$
C=\{\eta\in\alpha:(\xi_0,\eta)\in A\}.
$$

由 $\xi_0\in B$ 可知 $C\ne\varnothing$。同理，由于 $C\subseteq\alpha$，存在

$$
\eta_0=\min C.
$$

于是 $(\xi_0,\eta_0)\in A$。对任意 $(\xi,\eta)\in A$，由 $\xi_0$ 的最小性可知 $\xi_0\leq\xi$。

- 若 $\xi_0<\xi$，则根据字典序定义，$(\xi_0,\eta_0)\prec(\xi,\eta)$。
- 若 $\xi_0=\xi$，则 $\eta\in C$。由 $\eta_0$ 的最小性，$\eta_0\leq\eta$。

因此 $(\xi_0,\eta_0)$ 是 $A$ 的最小元。故 $(X_{\alpha,\beta},\prec)$ 为良序集合。$\square$

### 3.4 从良序集合回到标准序数

根据良序表示定理，存在唯一的序数与上述良序集合序同构。固定 $\alpha$，定义

$$
P_\alpha(\beta):=\operatorname{otp}(X_{\alpha,\beta},\prec).
$$

目前我们拥有两种独立的构造。

| 构造 | 得到的序数 |
| --- | --- |
| 超限递归 | $M_\alpha(\beta)$ |
| 笛卡尔积、字典序与良序表示 | $P_\alpha(\beta)$ |

接下来，我们希望证明

$$
\boxed{M_\alpha(\beta)=P_\alpha(\beta).}
$$

## 4. 为什么两种构造完全等价？

**定理 19（序数乘法的良序乘积解释）。** 对于任意序数 $\alpha,\beta$，有

$$
\boxed{\alpha\cdot\beta=\operatorname{otp}(\beta\times\alpha,\prec).}
$$

**证明思路。** 超限递归定理已经保证了满足指定递归规则的类函数具有唯一性。因此，我们只需要证明 $P_\alpha$ 同样满足定义序数乘法的三条递归规则。

下文固定序数 $\alpha$，并简记 $X_\beta=\beta\times\alpha$，各个 $X_\beta$ 都采用第 3.2 节定义的字典序。

### 4.1 初始阶段

当 $\beta=\underline0$ 时，

$$
X_{\underline0}=\varnothing\times\alpha=\varnothing.
$$

空良序的序型为零序数，因此

$$
\boxed{P_\alpha(\underline0)=\underline0.}
$$

### 4.2 后继阶段

考虑 $X_{S(\beta)}=S(\beta)\times\alpha$。根据后继序数的定义，$S(\beta)=\beta\cup\{\beta\}$。于是

$$
\begin{aligned}
X_{S(\beta)}
&=(\beta\cup\{\beta\})\times\alpha\\
&=(\beta\times\alpha)\cup(\{\beta\}\times\alpha)\\
&=X_\beta\cup(\{\beta\}\times\alpha).
\end{aligned}
$$

令 $Y=\{\beta\}\times\alpha$。这两个集合满足三个性质。

1. $X_\beta\cap Y=\varnothing$。
2. $X_\beta$ 中任意元素均排在 $Y$ 中任意元素之前，因为前者的第一分量严格小于 $\beta$，后者的第一分量恰好是 $\beta$。
3. 映射 $\eta\mapsto(\beta,\eta)$ 给出了 $\alpha$ 与 $Y$ 之间的序同构。

因此，$X_{S(\beta)}$ 恰好是将一份序型为 $\alpha$ 的良序拼接在 $X_\beta$ 之后所得的良序。由 [Side Quest 02 的良序拼接定理](/blog/ordinal-order-sum/#从带标签的点回到标准序数)，

$$
\begin{aligned}
P_\alpha(S(\beta))
&=\operatorname{otp}(X_\beta)+\operatorname{otp}(Y)\\
&=P_\alpha(\beta)+\alpha.
\end{aligned}
$$

### 4.3 极限阶段

现在考虑任意非零极限序数 $\lambda$。我们希望证明

$$
P_\alpha(\lambda)=\sup_{\beta<\lambda}P_\alpha(\beta).
$$

先以 $\lambda=\omega$ 为例。编号为 $\underline5$ 的那一块，在排好前六块时已经完整出现了。任意给定一个有限的块号，都能找到一个包含这一块的有限阶段，尽管没有哪一个有限阶段包含所有的块。对于一般的极限序数，同样的理由仍然成立。

**第一步，证明所有的点都已经出现。**

我们先证明

$$
\boxed{X_\lambda=\bigcup_{\beta<\lambda}X_\beta.}
$$

一方面，对于任意 $\beta<\lambda$，由于 $\beta\subseteq\lambda$，有

$$
X_\beta=\beta\times\alpha
\subseteq\lambda\times\alpha=X_\lambda.
$$

因此 $\bigcup_{\beta<\lambda}X_\beta\subseteq X_\lambda$。

另一方面，任取 $(\xi,\eta)\in X_\lambda$，则有 $\xi<\lambda$ 且 $\eta<\alpha$。由 $\xi<\lambda$ 可知 $S(\xi)\leq\lambda$。由于 $\lambda$ 是非零极限序数，等号不成立，所以

$$
S(\xi)<\lambda.
$$

又因为 $\xi\in S(\xi)$，所以

$$
(\xi,\eta)\in S(\xi)\times\alpha=X_{S(\xi)}.
$$

这说明 $X_\lambda$ 中的任意一个点，都已经在某个严格早于 $\lambda$ 的阶段出现。故

$$
X_\lambda\subseteq\bigcup_{\beta<\lambda}X_\beta.
$$

两边包含关系合并即得结论。

**第二步，证明此前的每个阶段都是初段。**

对于任意 $\beta<\lambda$，我们证明 $X_\beta$ 是 $X_\lambda$ 的初段。任取 $(\xi,\eta)\in X_\beta$ 与 $(\xi',\eta')\in X_\lambda$，满足

$$
(\xi',\eta')\prec(\xi,\eta).
$$

由字典序的定义，

$$
\xi'\leq\xi<\beta.
$$

于是 $(\xi',\eta')\in X_\beta$。因此 $X_\beta$ 为 $X_\lambda$ 的初段。这意味着每一个较早的阶段，都完整保留了最终良序中某个截断位置之前的所有元素。

**第三步，将集合的并集转化为序型的上确界。**

正如 [Side Quest 02 第六节](/blog/ordinal-order-sum/#从初段的并集到序型的上确界)中所见，仅有集合的并集等式还不够。我们要用同一个序同构给各个初段编号。取

$$
h_\lambda:X_\lambda\longrightarrow P_\alpha(\lambda).
$$

由于 $X_\beta$ 是 $X_\lambda$ 的初段，它在 $h_\lambda$ 下的像也是序数 $P_\alpha(\lambda)$ 的初段。为什么这个像自身仍是序数？若 $\delta\in h_\lambda[X_\beta]$ 且 $\varepsilon\in\delta$，则 $\varepsilon$ 排在 $\delta$ 之前，由初段性质有 $\varepsilon\in h_\lambda[X_\beta]$。因此该像是传递集合，并且继承了 $P_\alpha(\lambda)$ 上由成员关系给出的严格良序。

又因为限制映射

$$
h_\lambda\restriction X_\beta:
X_\beta\longrightarrow h_\lambda[X_\beta]
$$

是序同构，由标准序型的唯一性，

$$
h_\lambda[X_\beta]=P_\alpha(\beta).
$$

因此

$$
\begin{aligned}
P_\alpha(\lambda)
&=h_\lambda[X_\lambda]\\
&=h_\lambda\left[\bigcup_{\beta<\lambda}X_\beta\right]\\
&=\bigcup_{\beta<\lambda}h_\lambda[X_\beta]\\
&=\bigcup_{\beta<\lambda}P_\alpha(\beta)\\
&=\sup_{\beta<\lambda}P_\alpha(\beta).
\end{aligned}
$$

这就证明了极限阶段的递归规则。注意，当 $\alpha=\underline0$ 时，所有 $X_\beta$ 均为空集，以上结论依然成立。

### 4.4 利用唯一性完成证明

综上所述，

$$
\begin{aligned}
P_\alpha(\underline0)&=\underline0,\\
P_\alpha(S(\beta))&=P_\alpha(\beta)+\alpha,\\
P_\alpha(\lambda)&=\sup_{\beta<\lambda}P_\alpha(\beta).
\end{aligned}
$$

这恰好是定义 $M_\alpha$ 时使用的递归规则。根据超限递归定理的唯一性，$P_\alpha=M_\alpha$。因此

$$
\boxed{\alpha\cdot\beta=\operatorname{otp}(\beta\times\alpha,\prec).}
$$

定理得证。$\square$

## 5. 第一次超限乘法计算

现在，我们终于可以计算两个最简单，同时也最有代表性的超限乘积。

### 5.1 无穷多份二元组

考虑 $\underline2\cdot\omega$。由于右参数 $\omega$ 是非零极限序数，根据极限规则，

$$
\underline2\cdot\omega
=\sup_{n\in\mathbb N}(\underline2\cdot\underline n).
$$

由有限乘法相容性，

$$
\underline2\cdot\omega
=\sup_{n\in\mathbb N}\underline{2n}.
$$

所有有限偶数序数均严格小于 $\omega$，因此

$$
\sup_{n\in\mathbb N}\underline{2n}\leq\omega.
$$

另一方面，对于任意自然数 $m$，都有 $\underline m\leq\underline{2m}$。故

$$
\omega=\sup_{m\in\mathbb N}\underline m
\leq\sup_{n\in\mathbb N}\underline{2n}.
$$

于是

$$
\boxed{\underline2\cdot\omega=\omega.}
$$

我们也可以直接从良序乘积的角度理解这一点。

| 块的编号 | 块内第一个点的标准序号 | 块内第二个点的标准序号 |
| --- | --- | --- |
| $\underline0$ | $\underline0$ | $\underline1$ |
| $\underline1$ | $\underline2$ | $\underline3$ |
| $\underline2$ | $\underline4$ | $\underline5$ |
| $\underline3$ | $\underline6$ | $\underline7$ |
| $\vdots$ | $\vdots$ | $\vdots$ |

映射

$$
f(\underline n,\underline i)=\underline{2n+i},
\qquad i\in\{0,1\},
$$

给出了 $\omega\times\underline2$ 在上述字典序下与 $\omega$ 之间的序同构。每个自然数都恰好以偶数或奇数的形式出现一次。同一块中，偶数排在紧邻的奇数之前，而前一块的两个编号都小于后一块的两个编号。

将每个自然数的位置展开为两个相邻的位置，整个良序仍然具有序型 $\omega$。

### 5.2 两份无穷序列

现在交换两个参数，考虑 $\omega\cdot\underline2$。由后继规则，

$$
\begin{aligned}
\omega\cdot\underline2
&=\omega\cdot S(\underline1)\\
&=\omega\cdot\underline1+\omega\\
&=(\omega\cdot\underline0+\omega)+\omega\\
&=(\underline0+\omega)+\omega\\
&=\omega+\omega.
\end{aligned}
$$

根据[基础笔记 04 的结论](/blog/ordinal-addition/#第一次计算以及支线留下的等式)，$\omega+\omega=L(\omega)$，它是严格大于 $\omega$ 的最小极限序数。因此

$$
\boxed{\omega\cdot\underline2=\omega+\omega>\omega.}
$$

两者合并得到

$$
\boxed{\underline2\cdot\omega<\omega\cdot\underline2.}
$$

序数乘法不满足交换律。

### 5.3 两种排列究竟差在哪里？

我们甚至可以在完全相同的底层集合上观察这种差异。考虑集合

$$
X=\omega\times\underline2.
$$

将其中的点分别记为

$$
a_n=(\underline n,\underline0),
\qquad b_n=(\underline n,\underline1).
$$

我们可以给它施加两种不同的良序。

**第一种排列，优先比较自然数下标。** 下标相同时，$a_n$ 排在 $b_n$ 之前。

$$
a_0\prec b_0\prec a_1\prec b_1
\prec a_2\prec b_2\prec\cdots
$$

其序型为 $\underline2\cdot\omega=\omega$。

**第二种排列，优先比较所属的序列。** 所有 $a_n$ 都排在所有 $b_m$ 之前，每一列内部仍按自然数下标排列。

$$
\underbrace{a_0\prec a_1\prec a_2\prec\cdots}_{\omega}
\quad\prec\quad
\underbrace{b_0\prec b_1\prec b_2\prec\cdots}_{\omega}
$$

交换两个坐标的映射 $(\xi,i)\mapsto(i,\xi)$，将第二种排列序同构地映到 $\underline2\times\omega$ 的字典序。因此它的序型为 $\omega\cdot\underline2=\omega+\omega$。

如何严格看出这两种良序不可能序同构？

在第一种排列中，每个元素都只有有限多个前驱。在第二种排列中，单单是 $b_0$ 就已经拥有无穷多个前驱，因为

$$
\{x\in X:x\prec b_0\}
=\{a_n:n\in\mathbb N\}.
$$

序同构必然将一个点的前驱集合双射到其对应点的前驱集合，因此两种良序不可能序同构。

然而，它们的底层集合完全相同。这也让我们提前看到了序数与基数之间的区别。

**改变元素的排列方式，可以改变一个良序的序型，同时保持集合的大小不变。**

## 6. 回到 Side Quest 03 的有限尾项分解

### 6.1 重新认识映射 D

现在回到本文最开始的问题。在 Side Quest 03 中，我们定义了

$$
D(\xi)=\operatorname{otp}(\xi\times\omega,\prec).
$$

根据刚刚证明的定理 19，立即得到

$$
\boxed{D(\xi)=\omega\cdot\xi.}
$$

因此，之前构造出来的段首可以统一表示为

$$
\begin{aligned}
D(\underline0)&=\omega\cdot\underline0=\underline0,\\
D(\underline1)&=\omega\cdot\underline1=\omega,\\
D(\underline2)&=\omega\cdot\underline2=\omega+\omega,\\
D(\underline3)&=\omega\cdot\underline3=\omega+\omega+\omega,\\
D(\omega)&=\omega\cdot\omega.
\end{aligned}
$$

其中最后一个序数通常简写为 $\omega^2$。一般的序数指数运算将在后续文章中正式定义。

### 6.2 如何确定一个点在整个良序中的位置？

考虑良序乘积 $X_{\alpha,\beta}=\beta\times\alpha$。任取其中一个点 $(\xi,\eta)\in X_{\alpha,\beta}$。我们已经知道 $\xi$ 对应其所在块的编号，$\eta$ 对应其在块内的位置。

那么，这个点在整个良序中的标准序号是多少？

根据字典序的定义，排在它之前的点恰好可以分成两部分。

**第一部分是此前所有完整的块。**

$$
A=\xi\times\alpha,
\qquad
\operatorname{otp}(A)=\alpha\cdot\xi.
$$

**第二部分是当前块中排在它之前的点。**

$$
B=\{\xi\}\times\eta,
\qquad
\operatorname{otp}(B)=\eta.
$$

由于 $A$ 中所有点均排在 $B$ 中所有点之前，由良序拼接定理，整个前驱段的序型为 $\alpha\cdot\xi+\eta$。

回忆[一个点的标准序号就是它的前驱段的序型](/blog/ordinal-order-sum/#从带标签的点回到标准序数)。因此，如果 $h$ 是该良序到其标准序型的序同构，就有

$$
\boxed{h(\xi,\eta)=\alpha\cdot\xi+\eta.}
$$

例如，在依次排列的三份 $\omega$ 中，第三份里的第四个点，其标准序号为

$$
\omega\cdot\underline2+\underline3
=\omega+\omega+\underline3.
$$

从零开始编号时，有

| 信息 | 对应的序数 |
| --- | --- |
| 每一段的序型 | $\omega$ |
| 所在段的编号 | $\underline2$ |
| 所在段的起点 | $\omega\cdot\underline2$ |
| 段内位置 | $\underline3$ |
| 整体序号 | $\omega\cdot\underline2+\underline3$ |

### 6.3 一个特殊的带余除法定理

我们现在可以将 Side Quest 03 中两个重要的结论合并起来。

**定理 20（以 $\omega$ 为除数的唯一分解）。** 对于任意序数 $\gamma$，存在唯一的序数 $\xi$ 和自然数 $n$，使得

$$
\boxed{\gamma=\omega\cdot\xi+\underline n,\qquad\underline n<\omega.}
$$

**证明。** 根据 [Side Quest 03 的有限尾项分解定理](/blog/ordinal-addition-congruence/#从任意序数退回到这一段的起点)，存在唯一的一对 $\lambda,n$，其中 $\lambda$ 为零序数或非零极限序数，$n$ 为自然数，使得

$$
\gamma=\lambda+\underline n.
$$

又根据 [Side Quest 03 第六节](/blog/ordinal-addition-congruence/#压缩一次以后还有多少个位置)的结论，每个这样的 $\lambda$ 都拥有唯一的段编号 $\xi$，满足 $\lambda=D(\xi)$。而本文已经证明 $D(\xi)=\omega\cdot\xi$。代入即得

$$
\gamma=\omega\cdot\xi+\underline n.
$$

若另有 $\gamma=\omega\cdot\xi'+\underline{n'}$，由于 $D(\xi')$ 也为零序数或非零极限序数，由有限尾项分解的唯一性得到 $n=n'$ 且 $D(\xi)=D(\xi')$。再由段编号的唯一性得到 $\xi=\xi'$。$\square$

现在对比自然数中的带余除法。

| 自然数带余除法 | 序数的特殊带余除法 |
| --- | --- |
| $a=bq+r$ | $\gamma=\omega\cdot\xi+\underline n$ |
| 除数 $b>0$ | 除数 $\omega$ |
| 商 $q$ | 商 $\xi$ |
| 余数 $0\leq r<b$ | 余数 $\underline n<\omega$ |

我们之前使用的极限部分映射 $\pi$，现在也拥有了更加明确的代数意义。

$$
\boxed{\pi(\gamma)=\omega\cdot\xi.}
$$

于是，之前提出的等价关系 $\gamma\sim\delta$ 也可以重新表述为**两个序数除以 $\omega$ 后具有相同的商**。

## 7. 总结与后续问题

本文从 Side Quest 03 中已经构造出的映射 $D$ 出发，正式建立了序数乘法，并得到了三个核心结论。

**第一，序数乘法可以通过超限递归定义。** 对任意序数 $\alpha,\beta$ 以及任意非零极限序数 $\lambda$，有

$$
\begin{aligned}
\alpha\cdot\underline0&=\underline0,\\
\alpha\cdot S(\beta)&=\alpha\cdot\beta+\alpha,\\
\alpha\cdot\lambda&=\sup_{\gamma<\lambda}(\alpha\cdot\gamma).
\end{aligned}
$$

**第二，序数乘法具有良序乘积的解释。**

$$
\alpha\cdot\beta=\operatorname{otp}(\beta\times\alpha,\prec).
$$

**第三，任意序数都具有唯一的分解。**

$$
\gamma=\omega\cdot\xi+\underline n,\qquad n\in\mathbb N.
$$

至此，我们已经在全体序数组成的真类上建立了两种二元运算。

$$
(\mathrm{Ord},+,\cdot)
$$

这使得我们可以开始系统地研究序数的代数结构。自然数中熟悉的乘法结合律是否仍然成立？

$$
(\alpha\cdot\beta)\cdot\gamma
\overset{?}{=}
\alpha\cdot(\beta\cdot\gamma).
$$

乘法对于加法的两条分配律是否仍然成立？

$$
\begin{aligned}
\alpha\cdot(\beta+\gamma)
&\overset{?}{=}\alpha\cdot\beta+\alpha\cdot\gamma,\\
(\alpha+\beta)\cdot\gamma
&\overset{?}{=}\alpha\cdot\gamma+\beta\cdot\gamma.
\end{aligned}
$$

还有一个从 Side Quest 03 延续下来的问题。我们在那里建立的加法同余关系，是否仍然与乘法相容？给定 $\alpha\sim\alpha'$ 与 $\beta\sim\beta'$，能否推出

$$
\alpha\cdot\beta\sim\alpha'\cdot\beta'\,?
$$

下一篇将先研究序数乘法的结合律与两条分配律。加法同余与乘法的相容性留到后续的 Side Quest 中讨论。
