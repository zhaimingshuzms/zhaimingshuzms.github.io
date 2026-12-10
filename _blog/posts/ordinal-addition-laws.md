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

把两份 $\omega$ 依次拼接，在中间插入一个点 $p$。若先将 $p$ 算入左边一块，得到的三项和是 $(\omega+_{\mathrm{ord}}\underline1)+_{\mathrm{ord}}\omega$。定理 17 允许我们先合并 $p$ 和右边一块，此时就能用上第 3 节的计算。

$$
\begin{aligned}
(\omega+_{\mathrm{ord}}\underline1)+_{\mathrm{ord}}\omega
 &=\omega+_{\mathrm{ord}}(\underline1+_{\mathrm{ord}}\omega)\\
 &=\omega+_{\mathrm{ord}}\omega.
\end{aligned}
$$

怎样在两份 $\omega$ 的拼接中找到 $p$ 对应的位置？左边那份 $\omega$ 的各点保持原位，$p$ 占据右边那份 $\omega$ 的第一个位置，右边原来的每个点依次后移一位。因此 $p$ 在右边一块的编号是 $\underline0$，在整条良序中的编号是 $\omega$，因为排在它之前的全部点正好构成左边那份 $\omega$。若把 $p$ 接在两份 $\omega$ **之后**，和就变成 $(\omega+_{\mathrm{ord}}\omega)+_{\mathrm{ord}}\underline1=S(\omega+_{\mathrm{ord}}\omega)$，比刚才的序数严格大。

因此，序数加法在全体序数组成的真类 $\mathrm{Ord}$ 上满足幺半群的两条运算公理，即结合律与双侧单位元律。交换律则在 $\underline1,\omega$ 这一对序数处失效。

**延伸阅读。** [Francis Su 等，《Ordinal Numbers》](https://math.hmc.edu/funfacts/ordinal-numbers/) · [Klaus Sutner，《Computation and Discrete Mathematics》，第 5 章的 “Ordinal Arithmetic” 小节](https://www.cs.cmu.edu/~DMPrimer/pdf/main-fund.pdf#page=108)
