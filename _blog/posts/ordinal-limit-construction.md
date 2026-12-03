---
title: "Side Quest 01：超越 ω——非零极限序数的构造"
date: 2026-12-03
slug: ordinal-limit-construction
project: cardinal-arithmetic
tags: [集合论, 序数, 基数算术, 极限序数, Side Quest]
summary: "不依赖序数算术与超限递归定理，通过有限次后继和序数并集构造严格大于任意序数的最小非零极限序数，并证明非零极限序数在 Ord 中无界。"
---

# Side Quest 01：超越 ω——非零极限序数的构造

*基数算术的抽象代数结构与公理化研究 · Side Quest 01*

*Beyond ω: Construction of Nonzero Limit Ordinals*

## 1. 研究动机

在[第一篇](/blog/ordinal-numbers-foundations/)与[第二篇](/blog/ordinal-limit-structure/)中，我们建立了序数的集合论基础，构造了最小归纳集 $\omega$，并证明了它是最小的非零极限序数。然而，在[第三篇](/blog/ordinal-transfinite-recursion/)的超限归纳与超限递归定理中，我们讨论的是任意非零极限序数 $\lambda$，而非仅仅是 $\omega$。

因此，一个自然的问题是：

**在尚未定义序数加法、乘法以及超限递归的情况下，我们能否直接构造严格大于 $\omega$ 的极限序数？**

本篇将利用后继运算、普通自然数递归及序数并集定理回答这一问题。作为独立的补充笔记，本文不承接主线文章的定理编号。

沿用主线记号：$n,m$ 是元语言中的自然数编号，$\underline n,\underline m$ 为对应的冯·诺依曼有限序数。记 $\operatorname{Lim}(\lambda)$ 为“$\lambda$ 是非零极限序数”。对于序数 $\alpha,\beta$，

$$
\alpha<_{\mathrm{ord}}\beta\iff\alpha\in\beta,
\qquad
\alpha\leq_{\mathrm{ord}}\beta\iff\alpha\subseteq\beta.
$$

## 2. 极限序数与最大元

**定理 SQ1.1（后继序数与最大元）.** 序数 $\alpha$ 是后继序数，当且仅当 $\alpha$ 存在最大元。

即：

$$
\exists\beta\in\mathrm{Ord},\quad \alpha=S(\beta)
$$

当且仅当

$$
\exists m\in\alpha,\quad
\forall x\in\alpha,\quad x\leq_{\mathrm{ord}}m.
$$

**证明。** 首先，假设 $\alpha=S(\beta)$。根据后继序数的定义：

$$
\alpha=\beta\cup\{\beta\}.
$$

显然 $\beta\in\alpha$。对于任意 $x\in\alpha$，都有

$$
x\in\beta\lor x=\beta.
$$

因此：

$$
x\leq_{\mathrm{ord}}\beta.
$$

所以 $\beta$ 是 $\alpha$ 的最大元。

反过来，假设 $\alpha$ 存在最大元 $m$。由于序数的元素仍为序数，$m\in\mathrm{Ord}$。

对于任意 $x\in\alpha$，根据最大元的定义：

$$
x\leq_{\mathrm{ord}}m.
$$

即：

$$
x\in m\lor x=m.
$$

因此：

$$
\alpha\subseteq m\cup\{m\}.
$$

另一方面，由于 $m\in\alpha$，且 $\alpha$ 是传递集合，根据传递性的定义：

$$
m\subseteq\alpha.
$$

同时：

$$
\{m\}\subseteq\alpha.
$$

所以：

$$
m\cup\{m\}\subseteq\alpha.
$$

由外延公理：

$$
\alpha=m\cup\{m\}=S(m).
$$

定理得证。$\square$

对定理两侧取逻辑否定，可得：

$$
\alpha\text{ 不是后继序数}
\iff
\alpha\text{ 不存在最大元}.
$$

排除零序数后，得到非零极限序数的等价刻画。

**定义 SQ1.1（非零极限序数的等价刻画）.** 对于序数 $\lambda$，

$$
\operatorname{Lim}(\lambda)
\iff
\lambda\neq\underline 0
\land
\forall x\in\lambda,\
\exists y\in\lambda,\ x\in y.
$$

这里利用了序数上的全序性：不存在最大元，等价于每个元素都严格小于某个其他元素。因此，非零极限序数恰好是所有非空且不存在最大元的序数。

## 3. 构造严格大于 ω 的极限序数

### 3.1 有限次后继运算

以 $\omega$ 为初始序数，通过普通自然数递归定义序列：

$$
\begin{cases}
a_0=\omega,\\
a_{n+1}=S(a_n).
\end{cases}
$$

这里，下标 $n$ 是自然数编号，而 $a_n$ 是序数。在 ZFC 内部，序列的索引集合为 $\omega$，下标 $n$ 对应 $\underline n\in\omega$。

展开递归定义：

$$
\begin{aligned}
a_0&=\omega,\\
a_1&=\omega\cup\{\omega\},\\
a_2&=a_1\cup\{a_1\},\\
a_3&=a_2\cup\{a_2\},\\
&\vdots
\end{aligned}
$$

根据后继序数定理及普通数学归纳原理：

$$
\forall n\in\mathbb N,\quad a_n\in\mathrm{Ord}.
$$

同时，根据后继运算的定义：

$$
a_n\in a_{n+1}.
$$

因此：

$$
a_0<_{\mathrm{ord}}a_1
<_{\mathrm{ord}}a_2
<_{\mathrm{ord}}\cdots.
$$

普通自然数递归保证每个 $a_n$ 存在且唯一，再利用替换公理，可以得到序数集合：

$$
A=\{a_n:n\in\mathbb N\}.
$$

这里依赖的是普通自然数递归定理，而不是一般的超限递归定理。普通递归也可以通过有限递归序列的存在唯一性、相容性及替换公理独立建立。

### 3.2 对所有有限次后继取并集

定义：

$$
\boxed{
\lambda=\bigcup A
=\bigcup_{n\in\mathbb N}a_n.
}
$$

接下来证明 $\lambda$ 是严格大于 $\omega$ 的非零极限序数。

**命题 SQ1.1：$\lambda$ 是序数。**

由于 $A$ 是一个由序数组成的集合，根据序数并集定理：

$$
\lambda=\bigcup A\in\mathrm{Ord}.
$$

并且：

$$
\lambda=\sup A.
$$

$\square$

**命题 SQ1.2：$\omega<_{\mathrm{ord}}\lambda$。**

由于：

$$
a_1=S(\omega)=\omega\cup\{\omega\},
$$

所以：

$$
\omega\in a_1.
$$

又因为 $a_1\in A$，根据并集的定义：

$$
\omega\in\bigcup A=\lambda.
$$

因此：

$$
\omega<_{\mathrm{ord}}\lambda.
$$

特别地，$\lambda\neq\underline 0$。$\square$

**命题 SQ1.3：$\lambda$ 不存在最大元。**

任取 $x\in\lambda$。根据并集的定义：

$$
x\in\bigcup A
\implies
\exists n\in\mathbb N,\quad x\in a_n.
$$

根据后继运算的定义：

$$
a_n\in a_{n+1}.
$$

又由于 $a_{n+1}\in A$，可得：

$$
a_n\in\bigcup A=\lambda.
$$

因此：

$$
x\in a_n\land a_n\in\lambda.
$$

所以：

$$
\forall x\in\lambda,\
\exists y\in\lambda,\quad x\in y.
$$

即 $\lambda$ 不存在最大元。$\square$

综合以上三个命题：

$$
\boxed{
\lambda\in\mathrm{Ord}
\land
\omega<_{\mathrm{ord}}\lambda
\land
\operatorname{Lim}(\lambda).
}
$$

我们成功构造了一个严格大于 $\omega$ 的非零极限序数。

### 3.3 这个极限序数究竟包含什么？

根据后继序数的定义，通过普通数学归纳可以得到：

$$
a_n=\omega\cup\{a_k:k<n\}.
$$

归纳起点为 $a_0=\omega$；如果等式对 $n$ 成立，则

$$
\begin{aligned}
a_{n+1}
&=a_n\cup\{a_n\}\\
&=\omega\cup\{a_k:k<n\}\cup\{a_n\}\\
&=\omega\cup\{a_k:k<n+1\}.
\end{aligned}
$$

因此：

$$
\lambda
=\omega\cup\{a_n:n\in\mathbb N\}.
$$

这里，任意 $a_n$ 都属于 $a_{n+1}$，故属于 $\lambda$；反过来，任取 $x\in\lambda$，必存在 $n$ 使得 $x\in a_n$，故 $x\in\omega$ 或 $x=a_k$（某个 $k<n$）。又因为 $\omega=a_0\subseteq\lambda$，两个包含关系均成立。

直观地写成：

$$
\lambda=
\{
\underline 0,\underline 1,\underline 2,\ldots,
\omega,S(\omega),S(S(\omega)),\ldots
\}.
$$

这里的省略号仅用于展示集合结构，其严格定义仍然是前面的并集构造。

事实上，$\lambda$ 是严格大于 $\omega$ 的最小极限序数。这是下一节更一般的结论的一个特例。

## 4. 推广：任意序数之后的最小极限序数

上述构造并不依赖于初始序数必须是 $\omega$。

**定义 SQ1.2.** 对于任意序数 $\alpha$，定义：

$$
\begin{cases}
a_0=\alpha,\\
a_{n+1}=S(a_n).
\end{cases}
$$

并令：

$$
\boxed{
L(\alpha)=\bigcup_{n\in\mathbb N}a_n.
}
$$

**定理 SQ1.2.** $L(\alpha)$ 是严格大于 $\alpha$ 的最小非零极限序数。

**证明。** 将上一节证明中的初始序数 $\omega$ 替换为任意序数 $\alpha$，立即得到：

$$
L(\alpha)\in\mathrm{Ord},
$$

$$
\alpha<_{\mathrm{ord}}L(\alpha),
$$

以及：

$$
\operatorname{Lim}(L(\alpha)).
$$

下面证明最小性。

设 $\mu$ 是任意满足

$$
\alpha<_{\mathrm{ord}}\mu
$$

的非零极限序数。

通过普通数学归纳证明：

$$
\forall n\in\mathbb N,\quad
a_n<_{\mathrm{ord}}\mu.
$$

当 $n=0$ 时：

$$
a_0=\alpha<_{\mathrm{ord}}\mu.
$$

假设 $a_n<_{\mathrm{ord}}\mu$。

由于 $S(a_n)$ 是严格大于 $a_n$ 的最小序数，因此：

$$
S(a_n)\leq_{\mathrm{ord}}\mu.
$$

但 $\mu$ 不是后继序数，所以：

$$
S(a_n)\neq\mu.
$$

因此：

$$
a_{n+1}=S(a_n)<_{\mathrm{ord}}\mu.
$$

归纳完成。

于是 $\mu$ 是集合 $\{a_n:n\in\mathbb N\}$ 的一个上界。根据上确界的最小性：

$$
L(\alpha)
=\sup_{n\in\mathbb N}a_n
\leq_{\mathrm{ord}}\mu.
$$

所以 $L(\alpha)$ 是严格大于 $\alpha$ 的最小非零极限序数。$\square$

特别地，由最小性及 $\omega$ 是最小非零极限序数可知：

$$
L(\underline 0)=\omega,
$$

而 $L(\omega)$ 就是第二小的非零极限序数。

## 5. 推论

由定理 SQ1.2，可以立即得到以下结论。

**推论 SQ1.1：不存在最大的非零极限序数。**

对于任意非零极限序数 $\lambda$，总可以构造严格大于它的非零极限序数 $L(\lambda)$。

**推论 SQ1.2：非零极限序数在 $\mathrm{Ord}$ 中无界。**

$$
\forall\alpha\in\mathrm{Ord},\
\exists\lambda\in\mathrm{Ord},\quad
\operatorname{Lim}(\lambda)
\land
\alpha<_{\mathrm{ord}}\lambda.
$$

**推论 SQ1.3：所有非零极限序数构成一个真类。**

假设所有非零极限序数组成一个集合 $B$。

根据序数并集定理：

$$
\theta=\bigcup B
$$

是一个序数，且是 $B$ 的上确界。

然而，根据定理 SQ1.2，存在非零极限序数 $L(\theta)$，满足：

$$
\theta<_{\mathrm{ord}}L(\theta).
$$

按照 $B$ 的定义：

$$
L(\theta)\in B.
$$

这与 $\theta$ 是 $B$ 的上界矛盾。

因此，全体非零极限序数不能构成集合。$\square$

## 6. 与序数算术的联系

本节仅为后续序数算术的前瞻，不参与此前的任何证明。

在后续定义序数加法之后，根据其递归规则，通过普通数学归纳可以得到：

$$
a_n=\alpha+_{\mathrm{ord}}\underline n.
$$

因此：

$$
\begin{aligned}
L(\alpha)
&=\sup_{n\in\mathbb N}a_n\\
&=\sup_{n\in\mathbb N}
(\alpha+_{\mathrm{ord}}\underline n)\\
&=\alpha+_{\mathrm{ord}}\omega.
\end{aligned}
$$

特别地，第二小的非零极限序数可以表示为：

$$
L(\omega)=\omega+_{\mathrm{ord}}\omega.
$$

但需要强调的是，序数加法在这里仅仅为已经构造出的序数提供了一种更简洁的表达方式，而不是这些序数存在的前提。

## 7. 总结

本篇在不依赖序数算术与超限递归定理的情况下，建立了以下结论：

- 序数是后继序数，当且仅当它存在最大元。
- 非零极限序数恰好是非空且不存在最大元的序数。
- 通过有限次后继运算与集合并集，可以构造严格大于任意给定序数的最小极限序数。
- 非零极限序数在整个序数真类中无界。
- 全体非零极限序数构成真类。

这些结论填补了从具体的最小无限序数 $\omega$ 过渡到一般极限序数理论之间的知识缺口。

序数的存在性来自集合论公理与集合构造，而超限递归定理则允许我们在这些已经存在的序数上定义新的类函数。两者应当在逻辑上明确区分。
