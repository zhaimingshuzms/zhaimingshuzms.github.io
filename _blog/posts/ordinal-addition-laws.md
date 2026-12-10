---
title: "序数加法的结合律与交换律反例"
date: 2026-12-10
slug: ordinal-addition-laws
project: cardinal-arithmetic
tags: [集合论, 序数, 序数加法, 良序, 结合律, 交换律, 基数算术]
summary: "在所有自然数之前添一个点，可以怎样重新编号？把它接到所有自然数之后，又会留下什么差别？从这个交换律反例出发，用同一条三块良序证明结合律，再看空块为什么给出双侧单位元。"
---

# 序数加法的结合律与交换律反例

*基数算术的抽象代数结构与公理化研究 · 基础笔记 05*

给每个自然数写一张卡片，按通常的次序排好，再拿一张标着 $p$ 的新卡。如果把 $p$ 放在 $0$ 之前，从头编号时，原来的每张卡都向后移一位。如果规定 $p$ 排在每个自然数之后，该给它哪个编号？

上一回已经证明，两块良序依次拼接，所得序型就是第一块的序型加上第二块的序型。这里的**序型**是与给定良序序同构的唯一序数。本文用这条结论算出新卡的编号，再把两块增加到三块，看看括号能怎样移动。[基础笔记 04 的加法定义](/blog/ordinal-addition/#从一次后继到任意序数步) · [Side Quest 02 的拼接定理](/blog/ordinal-order-sum/#从带标签的点回到标准序数)

## 1. 把一个点放在自然数列的两端

记 $u_n$ 为写着 $n$ 的卡，$n$ 从自然数 $0$ 开始。沿用前文记号，$\underline n$ 是与编号 $n$ 对应的有限序数，$\omega$ 是所有有限序数按通常次序组成的第一个无限序数。下文用 $+_{\mathrm{ord}}$ 表示序数加法。

**先放新卡。** 把排成 $p\prec u_0\prec u_1\prec u_2\prec\cdots$ 的这条良序记为 $X$。按拼接定理，它的序型是 $\underline1+_{\mathrm{ord}}\omega$。现在给出从 $X$ 到 $\omega$ 的编号映射 $f$，规定

$$
f(p)=\underline0,\qquad f(u_n)=\underline{n+1}.
$$

每个编号恰好用一次。$\underline0$ 分给 $p$，任意正的有限序数都有唯一的前一个编号 $\underline n$，所以 $\underline{n+1}$ 恰好分给 $u_n$。顺序也能从编号读回。$p$ 拿到最小编号，而对两张旧卡，$m<n$ 恰好等价于 $m+1<n+1$。因此 $f$ 是序同构，$\underline1+_{\mathrm{ord}}\omega=\omega$。

也可以用基础笔记 04 的极限规则验算一次。从 $\underline1$ 出发，有限步得到 $\underline1,\underline2,\underline3,\ldots$。$\omega$ 是它们的上界，而每个小于 $\omega$ 的序数都被下一项超过，所以这列序数的最小上界正是 $\omega$。

**让新卡排在所有旧卡之后。** 记这条良序为 $Y$。这回 $u_n$ 前面仍是原来的 $n$ 张卡，它继续取编号 $\underline n$。新卡 $p$ 的前段由全部 $u_n$ 组成，前段的序型是 $\omega$，所以 $p$ 的编号就是 $\omega$。这些编号合起来恰好构成后继序数

$$
S(\omega)=\omega\cup\{\omega\}.
$$

具体说，$g:Y\to S(\omega)$ 把 $u_n$ 送到 $\underline n$，把 $p$ 送到 $\omega$。每个有限序数都小于 $\omega$，因此 $g$ 在保留旧卡顺序的同时也把新卡放在最后。这给出 $\omega+_{\mathrm{ord}}\underline1=S(\omega)$，与基础笔记 04 的后继公式吻合。

两次拼接都有可数无穷多个点。分辨它们只要看最大元。$Y$ 有最大元 $p$，而 $X$ 中每一点之后都还有一点。一个序同构会把最大元送到目标良序的最大元。于是我们有了交换律的反例。[Francis Su 等《Ordinal Numbers》](https://math.hmc.edu/funfacts/ordinal-numbers/)

$$
\underline1+_{\mathrm{ord}}\omega
=\omega
<_{\mathrm{ord}} S(\omega)
=\omega+_{\mathrm{ord}}\underline1.
$$

## 2. 一整块可以怎样重新编号？

证明结合律时，我们想把相邻的两块先看成一块，再用它的序型代替它。先说明这样做为什么保留整条良序。

设 $U,V$ 是两块互不相交的良序，把 $U$ 中所有点放在 $V$ 中所有点之前，各块内部照原顺序排列。记 $U,V$ 的序型分别为 $\rho,\sigma$。由良序表示定理，有序同构 $u:U\to\rho$ 和 $v:V\to\sigma$。也就是说，$u$、$v$ 各自都是双射，同一块里两点的先后恰好等于它们编号的先后。[基础笔记 01 的良序表示定理](/blog/ordinal-numbers-foundations/#从任意良序集合回归标准序数)

现在把两套编号装进同一个目标良序 $W$。它的第一块由所有 $\langle\underline0,\xi\rangle$（$\xi\in\rho$）组成，第二块由所有 $\langle\underline1,\eta\rangle$（$\eta\in\sigma$）组成。比较时先看块标签，再看块内编号。整条队列的对应 $H:U\cup V\to W$ 就是

$$
H(x)=
\begin{cases}
\langle\underline0,u(x)\rangle, & x\in U,\\
\langle\underline1,v(x)\rangle, & x\in V.
\end{cases}
$$

给定 $W$ 中一个点，它的标签确定该回哪一块找原像，再用这一块的编号映射就能找回唯一的点，所以 $H$ 是双射。比较同一块的两个点时，$u$ 或 $v$ 保留并反映次序。比较跨块的两个点时，$U$ 中的点在前，它的像也恰好在标签为 $\underline0$ 的第一块。因此 $H$ 是序同构。按拼接定理，$W$ 的序型是 $\rho+_{\mathrm{ord}}\sigma$，原来那条由 $U,V$ 拼成的良序也就有这个序型。

## 3. 同一条三块良序的两种读法

**定理 17（序数加法的结合律）。** 对任意序数 $\alpha,\beta,\gamma$，

$$
(\alpha+_{\mathrm{ord}}\beta)+_{\mathrm{ord}}\gamma
=\alpha+_{\mathrm{ord}}(\beta+_{\mathrm{ord}}\gamma).
$$

取序型依次为 $\alpha,\beta,\gamma$ 的三块 $A,B,C$，给每块加上自己的标签，使它们互不相交。依次拼接这三块，得到有序集 $T$。这是良序，因为对任意非空子集，先找它碰到的第一块，再取该子集在这一块里的最小元，就得到了整个子集的最小元。以下各块都沿用 $T$ 中的次序，用 $\operatorname{otp}(T)$ 表示 $T$ 的序型。

**先合前两块。** $A\cup B$ 在 $T$ 的开头，第 2 节给出它的序型为 $\alpha+_{\mathrm{ord}}\beta$。把 $A\cup B$ 整体当作第一块，把 $C$ 当作第二块。每个第一块的点都排在每个第二块的点之前，可以再用一次第 2 节，得到

$$
\operatorname{otp}(T)
=(\alpha+_{\mathrm{ord}}\beta)+_{\mathrm{ord}}\gamma.
$$

**先合后两块。** $B\cup C$ 按照先 $B$ 后 $C$ 的次序排列，序型是 $\beta+_{\mathrm{ord}}\gamma$。现在把 $A$ 当作第一块，把 $B\cup C$ 整体当作第二块。第 2 节给出

$$
\operatorname{otp}(T)
=\alpha+_{\mathrm{ord}}(\beta+_{\mathrm{ord}}\gamma).
$$

两次求的都是同一个 $T$ 的序型，故等式成立。括号记录的是先给哪两块一起编号。例如当 $A,C$ 都非空时，任取 $A$ 中一点和 $C$ 中一点，无论先算哪对括号，前者都排在后者之前。[Klaus Sutner《Computation and Discrete Mathematics》，第 5 章 Ordinal Arithmetic](https://www.cs.cmu.edu/~DMPrimer/pdf/main-fund.pdf#page=108)

## 4. 空块和夹在两段中间的一个点

最后再看 $\underline0$。右边是空块时，$\alpha+_{\mathrm{ord}}\underline0=\alpha$ 是递归定义的零步。左边是空块时，拼接中只剩第二块的点。把其中每个 $\langle\underline1,\xi\rangle$ 映到原来的 $\xi\in\alpha$，就得到整个拼接到 $\alpha$ 的序同构。因此对每个序数 $\alpha$，

$$
\underline0+_{\mathrm{ord}}\alpha
=\alpha
=\alpha+_{\mathrm{ord}}\underline0.
$$

这就是 $\underline0$ 作为**双侧单位元**的含义。第 3 节的证明也允许空块。比如 $B$ 为空时，先合 $A,B$ 会留下 $A$，先合 $B,C$ 会留下 $C$，两种分组都回到 $A$ 后面接 $C$。

用一个算例收笔。在两份 $\omega$ 之间插入一个点，先把这个点和右边那份 $\omega$ 放进同一对括号。由结合律和第 1 节的计算，

$$
\begin{aligned}
(\omega+_{\mathrm{ord}}\underline1)+_{\mathrm{ord}}\omega
  &=\omega+_{\mathrm{ord}}(\underline1+_{\mathrm{ord}}\omega)\\
  &=\omega+_{\mathrm{ord}}\omega.
\end{aligned}
$$

中间那个点去了哪里？它占据了第二份 $\omega$ 的第一个位置，右边原来的每张卡都向后移了一位。若真把它搬到两份 $\omega$ 之后，它就会成为整条良序的最大元，得到的才是 $S(\omega+_{\mathrm{ord}}\omega)$。
