---
title: "序数加法的结合律与交换律反例"
date: 2026-12-10
slug: ordinal-addition-laws
project: cardinal-arithmetic
tags: [集合论, 序数, 序数加法, 良序, 结合律, 交换律, 基数算术]
summary: "证明零序数是双侧单位元，构造三块良序的两种分组之间的序同构，得到序数加法的结合律。再用极限与后继规则分别计算在 ω 前后添一个点所得的两个和，给出交换律的反例。"
---

# 序数加法的结合律与交换律反例

*基数算术的抽象代数结构与公理化研究 · 基础笔记 05*

基础笔记 04 已经证明，两个有限序数相加，结果与自然数加法相容。现在允许加数取任意序数。三个加数保持原来的次序，只移动括号，和是否改变？如果直接交换两个加数，又会怎样？

## 0. 记号与前置结论

沿用前文的记号，$n$ 是自然数编号，$\underline n$ 是相应的有限序数，$\omega=\{\underline n:n\in\mathbb N\}$。序数 $\alpha$ 的后继记为 $S(\alpha)=\alpha\cup\{\alpha\}$。

本文用到序数加法的两种刻画。第一种用于计算。固定左参数 $\alpha$，右参数依次取零、后继或非零极限序数 $\lambda$ 时，定义 18 给出

$$
\begin{aligned}
\alpha+_{\mathrm{ord}}\underline0&=\alpha,\\
\alpha+_{\mathrm{ord}}S(\beta)&=S(\alpha+_{\mathrm{ord}}\beta),\\
\alpha+_{\mathrm{ord}}\lambda
  &=\sup_{\xi<_{\mathrm{ord}}\lambda}(\alpha+_{\mathrm{ord}}\xi).
\end{aligned}
$$

这里的上确界等于这些序数的并集。[基础笔记 04，第 1 节](/blog/ordinal-addition/#从一次后继到任意序数步) · [基础笔记 01，定理 5](/blog/ordinal-numbers-foundations/#第一个无限序数与极限构造)

第二种用于比较顺序。若两个良序之间的双射 $h:X\to Y$ 满足 $x\prec_X y\iff h(x)\prec_Y h(y)$，就称 $h$ 为**序同构**。记 $\operatorname{otp}(X)$ 为与良序 $X$ 序同构的唯一序数。把 $\alpha$ 的点放在第一块，$\beta$ 的点放在第二块，各块内部保持原序，所得良序的序型就是 $\alpha+_{\mathrm{ord}}\beta$。沿用支线中的有序对标签，分别简记为

$$
\ell(x)=\langle\underline0,x\rangle,\qquad
r(y)=\langle\underline1,y\rangle.
$$

每个 $\ell(x)$ 都排在每个 $r(y)$ 之前。即便 $x=y$，两个标签也把该元素在两块中的位置区分开来。[Side Quest 02，定理 SQ2.1](/blog/ordinal-order-sum/#从带标签的点回到标准序数)

## 1. 零序数是双侧单位元

右边加上 $\underline0$ 时，等式 $\alpha+_{\mathrm{ord}}\underline0=\alpha$ 就是递归定义的第一条。左边加上 $\underline0$ 时，可以直接看拼接。第一块为空，整个良序恰由第二块中的点 $r(\xi)$（$\xi\in\alpha$）组成。映射 $r(\xi)\mapsto\xi$ 是双射，而 $r(\xi)$ 排在 $r(\eta)$ 之前当且仅当 $\xi\in\eta$。这就得到了整个拼接到 $\alpha$ 的序同构。

因此对任意序数 $\alpha$ 都有

$$
\boxed{\underline0+_{\mathrm{ord}}\alpha=\alpha
       =\alpha+_{\mathrm{ord}}\underline0.}
$$

这两个等式合起来，就是说 $\underline0$ 是序数加法的**双侧单位元**。

## 2. 序数加法的结合律 {#同一条三块良序的两种读法}

**定理 17（结合律）。** 对任意序数 $\alpha,\beta,\gamma$，

$$
(\alpha+_{\mathrm{ord}}\beta)+_{\mathrm{ord}}\gamma
=\alpha+_{\mathrm{ord}}(\beta+_{\mathrm{ord}}\gamma).
$$

### 2.1 怎样给已经拼好的一块取序型？ {#一整块可以怎样重新编号}

先拼接 $\alpha$ 和 $\beta$，得到一块带标签的良序。再接上 $\gamma$ 时，为什么可以用 $\alpha+_{\mathrm{ord}}\beta$ 作为左加数？

设 $U,V$ 是任意两个良序，序型分别为 $\rho,\sigma$。取序同构 $u:U\to\rho$ 和 $v:V\to\sigma$。在 $U,V$ 的拼接上逐块定义映射

$$
\ell(x)\longmapsto\ell(u(x)),\qquad
r(y)\longmapsto r(v(y)).
$$

目标是 $\rho,\sigma$ 的带标签拼接。给定目标中的一个点，可以按标签选定 $u^{-1}$ 或 $v^{-1}$，找回它唯一的原像。同块两点的先后由 $u$ 或 $v$ 保留且反映，跨块两点的先后则由标签决定。因此上式给出一个序同构。由定理 SQ2.1，$U,V$ 依次拼接的序型就是 $\rho+_{\mathrm{ord}}\sigma$。这也适用于 $U$ 或 $V$ 本身由若干块拼成的情形。

### 2.2 两种分组之间的对应

**证明定理 17。** 记 $X$ 为先拼接 $\alpha,\beta$，再把 $\gamma$ 接在末尾所得的良序。记 $Y$ 为先拼接 $\beta,\gamma$，再把这一整块接在 $\alpha$ 之后所得的良序。由第 2.1 节，

$$
\begin{aligned}
\operatorname{otp}(X)&=(\alpha+_{\mathrm{ord}}\beta)+_{\mathrm{ord}}\gamma,\\
\operatorname{otp}(Y)&=\alpha+_{\mathrm{ord}}(\beta+_{\mathrm{ord}}\gamma).
\end{aligned}
$$

![图 1　每一列代表同一块良序。上行先合并 α 和 β，下行先合并 β 和 γ。沿虚线追踪 β 中的点 η，可以在下表第二行读出它在两种分组中的标签。](/assets/blog/cardinal-arithmetic/addition-grouping.svg){width=640 height=334 loading=lazy decoding=async}

取中间一块的点 $\eta\in\beta$ 来看。在 $X$ 中，它先是内层右块的点 $r(\eta)$，随后随整块进入外层的左块，成为 $\ell(r(\eta))$。在 $Y$ 中，它先进入内层的左块，再随整块进入外层的右块，成为 $r(\ell(\eta))$。按同一方式追踪三块的点，就得到映射 $H:X\to Y$。

| 点的来源 | 在 $X$ 中的点 $x$ | 在 $Y$ 中的像 $H(x)$ |
| --- | --- | --- |
| $\xi\in\alpha$ | $\ell(\ell(\xi))$ | $\ell(\xi)$ |
| $\eta\in\beta$ | $\ell(r(\eta))$ | $r(\ell(\eta))$ |
| $\zeta\in\gamma$ | $r(\zeta)$ | $r(r(\zeta))$ |

每一行都给出对应两块之间的双射，且 $X,Y$ 中的每个点各属于唯一一行，所以 $H$ 是双射。若两点来自同一行，两边都按原来的序数次序比较。若来自不同行，两边都按 $\alpha$ 块、$\beta$ 块、$\gamma$ 块的次序比较。因此 $x\prec_X y$ 当且仅当 $H(x)\prec_Y H(y)$。某块为空时，相应的一行没有点，其余各行的论证仍然成立。

于是 $X$ 与 $Y$ 序同构。由标准序型的唯一性，$\operatorname{otp}(X)=\operatorname{otp}(Y)$，定理得证。$\square$

## 3. 交换律的反例 {#把一个点放在自然数列的两端}

结合律的证明保留了三块的先后次序。现在把一个点和一份 $\omega$ 交换位置，直接用第 0 节的递归公式计算。

**先算 $\underline1+_{\mathrm{ord}}\omega$。** 右参数 $\omega$ 是非零极限序数。对每个自然数 $n$，由有限加法的相容性，$\underline1+_{\mathrm{ord}}\underline n=\underline{1+_{\mathrm{nat}}n}=S(\underline n)$。因此

$$
\underline1+_{\mathrm{ord}}\omega
=\sup_{n\in\mathbb N}(\underline1+_{\mathrm{ord}}\underline n)
=\bigcup_{n\in\mathbb N}S(\underline n)
=\omega.
$$

最后一个等号可以逐元素验证。每个 $S(\underline n)$ 都只含有限序数，所以并集包含于 $\omega$。反过来，任取 $\underline k\in\omega$，就有 $\underline k\in S(\underline k)$，故并集包含 $\omega$ 的每个元素。

**再算 $\omega+_{\mathrm{ord}}\underline1$。** 这次右参数是后继序数 $\underline1=S(\underline0)$，所以

$$
\omega+_{\mathrm{ord}}\underline1
=S(\omega+_{\mathrm{ord}}\underline0)
=S(\omega)=\omega\cup\{\omega\}.
$$

因为 $\omega\in S(\omega)$，按序数比较的定义，$\omega<_{\mathrm{ord}}S(\omega)$。两式合起来便是所求的反例。

$$
\boxed{\underline1+_{\mathrm{ord}}\omega
=\omega<_{\mathrm{ord}}S(\omega)
=\omega+_{\mathrm{ord}}\underline1.}
$$

也可以在同一个底集合上看出差别。取一个点 $p$ 和依次排列的点 $u_0,u_1,\ldots$。若 $p$ 在最前，把 $p$ 编为 $\underline0$，把 $u_n$ 编为 $S(\underline n)$，恰好按顺序用遍 $\omega$ 的全部编号。若 $p$ 在最后，每个 $u_n$ 仍编为 $\underline n$，而 $p$ 之前的整段序型为 $\omega$，故 $p$ 的编号就是 $\omega$。

![图 2　菱形是新点 p，每个点下方标出它在整条良序中的序号。下行的省略号涵盖其余所有有限下标的点，因此 p 排在整份 ω 之后，成为最大元。](/assets/blog/cardinal-arithmetic/addition-omega-endpoints.svg){width=640 height=362 loading=lazy decoding=async}

两种排列使用同一个底集合，恒等映射就给出了它们之间的双射。要得到序同构，还得把后一种排列的最大元 $p$ 送到前一种排列的最大元。前一种排列中每一点之后都还有点，所以这样的序同构不存在。这说明两个良序可以等势而具有不同的序型。

## 4. 在两份 ω 之间插入一个点 {#空块和夹在两段中间的一个点}

把两份 $\omega$ 依次拼接，再在中间插入一个新点 $p$。右边的第一个点多了一个前驱，序号也随之改变。**为什么整条良序的序型却可以保持不变？**

### 4.1 两份 ω 的交界在哪里？

取两份互不相交的良序 $A=\{a_n:n\in\mathbb N\}$ 和 $B=\{b_n:n\in\mathbb N\}$，各自按自然数下标从小到大排列。把 $A$ 的每个点都排在 $B$ 的每个点之前，记所得良序为 $Y$。它的序型是 $\omega+_{\mathrm{ord}}\omega$。

左边的 $A$ 没有最后一个点，右边的 $B$ 却有第一个点 $b_0$。因此可以用 $b_0$ 确定插入的位置。取 $p\notin A\cup B$，保留所有旧点的先后关系，并规定

$$
\forall m,n\in\mathbb N,\qquad a_m\prec_X p\prec_X b_n.
$$

记插入后的良序为 $X$。在 $X$ 中，$p$ 是 $b_0$ 的直接前驱。反过来看，$p$ 自己有直接前驱吗？排在 $p$ 之前的任一点 $a_m$ 与 $p$ 之间都还有 $a_{m+1}$，所以没有。

先把 $p$ 接在 $A$ 后面，再接上 $B$，就得到下面第一行。由定理 17 改变分组后，括号内恰好是第 3 节计算过的和。

$$
\begin{aligned}
\operatorname{otp}(X)
 &=(\omega+_{\mathrm{ord}}\underline1)+_{\mathrm{ord}}\omega\\
 &=\omega+_{\mathrm{ord}}(\underline1+_{\mathrm{ord}}\omega)\\
 &=\omega+_{\mathrm{ord}}\omega
 =\operatorname{otp}(Y).
\end{aligned}
$$

### 4.2 新点 p 对应到哪里？

从 $X$ 到 $Y$ 构造一个序同构。先让左边的每个 $a_n$ 对应到它自己。接下来，$X$ 中紧接着整个 $A$ 的第一个点是 $p$，$Y$ 中占据这个位置的是 $b_0$。一旦让 $p$ 对应到 $b_0$，那么 $X$ 中的 $b_0$ 就要对应到 $Y$ 中的 $b_1$，再往后依此类推。

![图 3　沿箭头从插入后的 X 读向原来的 Y。同一列的两个点在各自良序中序号相同。上行的 p 对应下行的 b₀，上行的 b₀ 则对应下行的 b₁。](/assets/blog/cardinal-arithmetic/addition-middle-point.svg){width=700 height=332 loading=lazy decoding=async}

图中的箭头给出映射 $f:X\to Y$。对每个自然数编号 $n$，规定

$$
\boxed{f(a_n)=a_n,\qquad f(p)=b_0,\qquad f(b_n)=b_{n+1}.}
$$

**为什么每个点都恰好对应一次？** 从下往上读图。下行的 $a_n$ 只有原像 $a_n$，$b_0$ 只有原像 $p$。对于其余的 $b_k$，因为 $k>0$，存在唯一的自然数 $n$ 使得 $k=n+1$，所以 $b_k$ 的唯一原像是 $b_n$。这就证明了 $f$ 是双射。

**为什么先后次序也相同？** 左段的次序逐点保留。在右段中，$p$ 排在每个 $b_n$ 之前，它的像 $b_0$ 也排在每个 $b_{n+1}$ 之前。任取 $b_m,b_n$，有 $b_m\prec_X b_n$ 当且仅当 $m<n$，这又等价于 $m+1<n+1$，即 $b_{m+1}\prec_Y b_{n+1}$。跨段比较时，两行中都是 $A$ 的点排在前面。故对任意 $x,y\in X$，都有

$$
x\prec_X y\quad\Longleftrightarrow\quad f(x)\prec_Y f(y).
$$

因此 $f$ 是从 $X$ 到 $Y$ 的序同构。这里用到了右边那份 $\omega$ 没有最后一点。若把它换成只有三个点的良序，$p,b_0,b_1$ 依次对应到 $b_0,b_1,b_2$ 后，最后一个点 $b_2$ 就找不到对应的位置了。

### 4.3 点的下标与它在整条良序中的序号

图 3 中，上下两行的 $b_0$ 为什么没有对齐？下标 $0$ 表示它是 $B$ 的第一个点。它在整条良序中的序号，等于排在它之前的所有点构成的初段的序型。[Side Quest 02，第 3 节](/blog/ordinal-order-sum/#从带标签的点回到标准序数)

在 $Y$ 中，$b_0$ 之前恰好是 $A$，故其序号为 $\omega$。在 $X$ 中，$b_0$ 之前是 $A$ 后面再接一个 $p$，故其序号为 $S(\omega)$。此时序号 $\omega$ 由谁占据？正是 $p$。它在重新分组后的右段 $\{p\}\cup B$ 中排第一，段内序号为 $\underline0$。放回整个 $X$，它之前恰好有一整份 $A$，因此序号为 $\omega$。

### 4.4 如果把这个点接到末尾呢？

若把 $p$ 改接在两份 $\omega$ 的末尾，$p$ 就成了最大元。原来的 $Y$ 中，每个 $a_n$ 之后还有 $a_{n+1}$，每个 $b_n$ 之后也还有 $b_{n+1}$，所以 $Y$ 没有最大元。此时两个良序不可能序同构，所得序型严格增大。

$$
(\omega+_{\mathrm{ord}}\omega)+_{\mathrm{ord}}\underline1
=S(\omega+_{\mathrm{ord}}\omega)
>_{\mathrm{ord}}\omega+_{\mathrm{ord}}\omega.
$$

回到中间插入一点的情形。第 4.1 节的计算还给出了**右消去律的反例**。把 $\omega+_{\mathrm{ord}}\underline1$ 写成 $S(\omega)$，就有

$$
S(\omega)+_{\mathrm{ord}}\omega
=\omega+_{\mathrm{ord}}\omega,\qquad S(\omega)\ne\omega.
$$

如果从等号两边消去最右侧的 $\omega$，就会得到错误的结论 $S(\omega)=\omega$。

综上，序数加法在全体序数组成的真类 $\mathrm{Ord}$ 上满足幺半群的两条运算公理，即结合律与双侧单位元律。第 3 节给出了交换律的反例，本节又说明了右消去律也会失效。

在右边加上 $\omega$ 之后，哪些不同的起点会得到相同的结果？[Side Quest 03《序数加法的同余关系——从有限尾项到商结构》](/blog/ordinal-addition-congruence/) 继续讨论这个问题。

**延伸阅读。** [Francis Su 等，《Ordinal Numbers》](https://math.hmc.edu/funfacts/ordinal-numbers/) · [Klaus Sutner，《Computation and Discrete Mathematics》，第 5 章的 “Ordinal Arithmetic” 小节](https://www.cs.cmu.edu/~DMPrimer/pdf/main-fund.pdf#page=108)
