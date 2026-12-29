---
title: "序数乘法的结合律与分配律"
date: 2026-12-29
slug: ordinal-multiplication-laws
project: cardinal-arithmetic
tags: [集合论, 序数乘法, 结合律, 分配律, 良序乘积, 基数算术]
summary: "从良序的分组与排列出发，证明乘法结合律与左分配律。固定加数 ω 和 1，计算任意多份 ω + 1 的序型，证明只有右乘 0 或 1 时，右分配律才对所有加数成立。"
---

# 序数乘法的结合律与分配律

*基数算术的抽象代数结构与公理化研究 · 基础笔记 07*

在[上一篇](/blog/ordinal-multiplication/)中，我们通过超限递归定义了序数乘法，并证明了它与良序乘积之间的等价性。

至此，我们已经在全体序数组成的真类上定义了两种二元运算。

$$
(\mathrm{Ord},+,\cdot)
$$

对于自然数而言，加法与乘法之间具有许多我们习以为常的代数性质。例如，对于任意自然数 $a,b,c$，都有

$$
\begin{aligned}
(ab)c&=a(bc),\\
a(b+c)&=ab+ac,\\
(a+b)c&=ac+bc.
\end{aligned}
$$

这些等式使得我们能够自由地展开、合并以及重新组织一个代数表达式。

然而，我们已经知道，当运算对象从自然数扩展到任意序数时，加法与乘法的交换律均不再成立。

那么，结合律和分配律是否仍然成立？

更进一步，如果某条代数律不再普遍成立，我们能否准确地刻画它成立的条件？

## 0. 记号与前置结论

沿用前文的记号，$m,n$ 表示自然数，$\underline m,\underline n$ 表示对应的有限序数，希腊字母表示任意序数。本文将序数加法 $+_{\mathrm{ord}}$ 与序数乘法 $\cdot_{\mathrm{ord}}$ 分别简写为 $+$ 与 $\cdot$。

我们需要用到以下几个已经建立的结论。

**第一，序数加法的结合律。** 根据[基础笔记 05 中的定理 17](/blog/ordinal-addition-laws/#同一条三块良序的两种读法)，对于任意序数 $\alpha,\beta,\gamma$，有

$$
(\alpha+\beta)+\gamma
=\alpha+(\beta+\gamma).
$$

**第二，序数乘法的递归定义。** 根据[基础笔记 06 中的定义 19](/blog/ordinal-multiplication/#利用超限递归定理进行定义)，对于任意序数 $\alpha,\beta$ 以及任意非零极限序数 $\lambda$，有

$$
\begin{aligned}
\alpha\cdot\underline0&=\underline0,\\
\alpha\cdot S(\beta)&=\alpha\cdot\beta+\alpha,\\
\alpha\cdot\lambda
&=\sup_{\xi<\lambda}(\alpha\cdot\xi).
\end{aligned}
$$

**第三，序数乘法的良序乘积解释。** 根据[定理 19](/blog/ordinal-multiplication/#为什么两种构造完全等价)，

$$
\alpha\cdot\beta
=\operatorname{otp}(\beta\times\alpha,\prec),
$$

其中

$$
(\xi,\eta)\prec(\xi',\eta')
\iff
\xi<\xi'
\quad\lor\quad
(\xi=\xi'\land\eta<\eta').
$$

换言之，$\alpha\cdot\beta$ 描述了按照序型 $\beta$ 排列的若干份序型为 $\alpha$ 的良序。

**第四，以 $\omega$ 为除数的唯一分解。** 根据[定理 20](/blog/ordinal-multiplication/#一个特殊的带余除法定理)，对于任意序数 $\gamma$，存在唯一的序数 $\xi$ 和自然数 $n$，使得

$$
\gamma=\omega\cdot\xi+\underline n.
$$

本文第 6 节将再次用到这一分解。

## 1. 乘法的零元与单位元

在考察乘法的结合律之前，我们先确定两个最基本的序数在乘法中所扮演的角色。

### 1.1 零序数是乘法的双侧吸收元

根据乘法的递归定义，立即得到

$$
\alpha\cdot\underline0=\underline0.
$$

那么，交换两个参数以后呢？

考虑 $\underline0\cdot\alpha$。根据良序乘积的解释，其底层集合为

$$
\alpha\times\underline0
=\alpha\times\varnothing
=\varnothing.
$$

空良序的序型恰好是零序数，因此 $\underline0\cdot\alpha=\underline0$。

综上，对于任意序数 $\alpha$，都有

$$
\boxed{
\underline0\cdot\alpha
=\alpha\cdot\underline0
=\underline0.
}
$$

我们称 $\underline0$ 为序数乘法的**双侧吸收元**（absorbing element）。

### 1.2 序数一是乘法的双侧单位元

首先，根据乘法的后继规则，

$$
\begin{aligned}
\alpha\cdot\underline1
&=\alpha\cdot S(\underline0)\\
&=\alpha\cdot\underline0+\alpha\\
&=\underline0+\alpha\\
&=\alpha.
\end{aligned}
$$

再考虑 $\underline1\cdot\alpha$。对应的良序乘积为

$$
\alpha\times\underline1
=\{(\xi,\underline0):\xi\in\alpha\}.
$$

定义映射

$$
\begin{aligned}
f:\alpha\times\underline1&\longrightarrow\alpha,\\
(\xi,\underline0)&\longmapsto\xi.
\end{aligned}
$$

显然，$f$ 是双射。另一方面，根据字典序的定义，

$$
(\xi,\underline0)\prec(\eta,\underline0)
\iff\xi<\eta.
$$

因此 $f$ 是序同构，从而 $\underline1\cdot\alpha=\alpha$。

于是我们得到

$$
\boxed{
\underline1\cdot\alpha
=\alpha\cdot\underline1
=\alpha.
}
$$

这说明 $\underline1$ 是序数乘法的**双侧单位元**（identity element）。

## 2. 序数乘法的结合律

**定理 21（序数乘法的结合律）。** 对于任意序数 $\alpha,\beta,\gamma$，都有

$$
\boxed{
(\alpha\cdot\beta)\cdot\gamma
=\alpha\cdot(\beta\cdot\gamma).
}
$$

在正式证明之前，我们先来理解等式两侧分别描述了怎样的良序。

### 2.1 同一个良序的两种分组方式

假设

$$
\alpha=\underline2,\qquad
\beta=\underline3,\qquad
\gamma=\underline2.
$$

对于左侧的表达式

$$
(\underline2\cdot\underline3)\cdot\underline2,
$$

我们首先将每两个元素组成一个小块，再将三个小块组成一个大块，最后排列两个这样的大块。

对于右侧的表达式

$$
\underline2\cdot(\underline3\cdot\underline2),
$$

我们首先确定六个小块的排列顺序，再将每一个小块展开为两个元素。

![图 1　两种分组方式中，任意两个元素之间的先后关系均保持不变。](/assets/blog/cardinal-arithmetic/ordinal-regrouping.svg){width=740 height=326 loading=lazy decoding=async}

在有限的例子中，我们很容易观察到这一点。但是，当三个参数均允许取任意无限序数时，我们不能再依赖有限图示来判断两个良序是否具有相同的序型。我们需要构造一个序同构。

### 2.2 良序乘积与序同构的相容性

这里有一个需要提前处理的细节。

根据良序乘积的定义，$\alpha\cdot\beta$ 是一个标准序数，而 $\beta\times\alpha$ 是一个带有字典序的集合。二者具有相同的序型，但作为集合未必相等。

那么，在进行第二次乘法时，我们是否可以直接使用这个带有字典序的集合代替相应的标准序数？

**引理 7.1。** 设 $A,A',B,B'$ 是四个良序集合，且

$$
A\cong A',\qquad B\cong B'.
$$

则在字典序下，

$$
B\times A\cong B'\times A'.
$$

**证明。** 取序同构

$$
f:A\longrightarrow A',
\qquad
g:B\longrightarrow B'.
$$

定义映射

$$
\begin{aligned}
F:B\times A&\longrightarrow B'\times A',\\
(b,a)&\longmapsto(g(b),f(a)).
\end{aligned}
$$

由于 $f,g$ 均为双射，$F$ 也是双射。以下用 $<$ 表示各个良序集合自身的严格序。根据字典序的定义，

$$
\begin{aligned}
&(b,a)\prec(b',a')\\
\iff{}&
b<b'\lor(b=b'\land a<a')\\
\iff{}&
g(b)<g(b')\\
&\lor\bigl(g(b)=g(b')\land f(a)<f(a')\bigr)\\
\iff{}&
F(b,a)\prec F(b',a').
\end{aligned}
$$

故 $F$ 为序同构。$\square$

这个引理意味着，良序乘积的序型只取决于两个参与运算的良序各自的序型。因此，我们可以直接使用尚未回归标准序数的良序乘积继续进行运算。

### 2.3 结合律的证明

现在回到定理 21。

根据定理 19 与引理 7.1，左侧的序数 $(\alpha\cdot\beta)\cdot\gamma$ 可以表示为以下良序的序型。

$$
X=\gamma\times(\beta\times\alpha).
$$

其中的任意一个元素具有形式 $(\zeta,(\eta,\xi))$，满足

$$
\zeta\in\gamma,\qquad
\eta\in\beta,\qquad
\xi\in\alpha.
$$

类似地，右侧的序数 $\alpha\cdot(\beta\cdot\gamma)$ 可以表示为以下良序的序型。

$$
Y=(\gamma\times\beta)\times\alpha.
$$

其中的任意一个元素具有形式 $((\zeta,\eta),\xi)$。

考虑映射

$$
\begin{aligned}
F:X&\longrightarrow Y,\\
(\zeta,(\eta,\xi))
&\longmapsto((\zeta,\eta),\xi).
\end{aligned}
$$

显然，该映射具有逆映射

$$
((\zeta,\eta),\xi)
\longmapsto(\zeta,(\eta,\xi)).
$$

因此 $F$ 是双射。接下来考察两个良序的比较规则。

在 $X$ 中，优先比较 $\zeta$，当 $\zeta$ 相同时比较 $\eta$，最后才比较 $\xi$。

在 $Y$ 中，首先比较有序对 $(\zeta,\eta)$，当它们相同时再比较 $\xi$。

将两者的字典序定义分别展开，得到完全相同的条件。

$$
\begin{aligned}
&\zeta<\zeta'\\
{}\lor{}&
(\zeta=\zeta'\land\eta<\eta')\\
{}\lor{}&
(\zeta=\zeta'\land\eta=\eta'
\land\xi<\xi').
\end{aligned}
$$

因此

$$
x\prec_X y
\iff F(x)\prec_Y F(y).
$$

故 $F$ 为序同构。由序型的唯一性，$\operatorname{otp}(X)=\operatorname{otp}(Y)$，即

$$
\boxed{
(\alpha\cdot\beta)\cdot\gamma
=\alpha\cdot(\beta\cdot\gamma).
}
$$

定理得证。$\square$

至此，我们已经证明，序数乘法在全体序数组成的真类上满足幺半群的两条运算公理，即结合律与双侧单位元律。

而上一篇中的等式 $\underline2\cdot\omega<\omega\cdot\underline2$ 说明这一乘法不具有交换性。

## 3. 序数乘法对加法的左分配律

**定理 22（左分配律）。** 对于任意序数 $\alpha,\beta,\gamma$，都有

$$
\boxed{
\alpha\cdot(\beta+\gamma)
=\alpha\cdot\beta+\alpha\cdot\gamma.
}
$$

### 3.1 如何理解左分配律？

根据上一节的讨论，表达式 $\alpha\cdot(\beta+\gamma)$ 描述了按照序型 $\beta+\gamma$ 排列的若干份 $\alpha$。

而我们已经知道，序数加法本身具有良序拼接的解释。因此，可以将全部的块分为先后排列的两部分。

- 第一部分的块按照序型 $\beta$ 排列。
- 第二部分的块按照序型 $\gamma$ 排列。
- 每一个块内部都具有序型 $\alpha$。

![图 2　图中取 β 为三、γ 为二。将块的编号分成两个连续的部分，所有元素的相对次序保持不变。](/assets/blog/cardinal-arithmetic/ordinal-left-distribution.svg){width=740 height=350 loading=lazy decoding=async}

第一部分整体具有序型 $\alpha\cdot\beta$，第二部分整体具有序型 $\alpha\cdot\gamma$。将它们拼接起来，恰好得到等式右侧。

### 3.2 左分配律的证明

沿用 [Side Quest 02](/blog/ordinal-order-sum/) 中良序拼接的记号，令

$$
B\sqcup C
=
(\{\underline0\}\times B)
\cup
(\{\underline1\}\times C).
$$

分别记

$$
\ell(x)=(\underline0,x),
\qquad
r(y)=(\underline1,y).
$$

在这个拼接良序中，所有带有左标签的点均排在所有带有右标签的点之前，各部分内部保持原有的顺序。

根据良序拼接与良序乘积的解释，等式左侧对应的良序可以取为

$$
X=(\beta\sqcup\gamma)\times\alpha.
$$

等式右侧对应的良序可以取为

$$
Y=(\beta\times\alpha)
\sqcup(\gamma\times\alpha).
$$

定义映射 $F:X\to Y$，令

$$
\begin{aligned}
F\bigl((\ell(\eta),\xi)\bigr)&=\ell((\eta,\xi)),\\
F\bigl((r(\zeta),\xi)\bigr)&=r((\zeta,\xi)),
\end{aligned}
$$

其中 $\eta\in\beta,\ \zeta\in\gamma,\ \xi\in\alpha$。

这一映射仅仅改变了标签所在的位置，因此是双射。下面验证它保持顺序。

任取 $X$ 中的两个元素，分为以下三种情况。

**情况一，两个元素均带有左标签。** 此时两个元素之间的先后关系完全由 $\beta\times\alpha$ 上的字典序决定。经过 $F$ 以后，它们仍然按照相同的字典序排列。

**情况二，两个元素均带有右标签。** 同理，两个元素之间的先后关系完全由 $\gamma\times\alpha$ 上的字典序决定，经过 $F$ 后保持不变。

**情况三，两个元素分别带有不同的标签。** 由良序拼接的定义，在 $X$ 和 $Y$ 中，带有左标签的元素均排在带有右标签的元素之前。

因此，对于任意 $x,y\in X$，均有

$$
x\prec_X y
\iff F(x)\prec_Y F(y).
$$

故 $F$ 为序同构。由序型的唯一性得到

$$
\boxed{
\alpha\cdot(\beta+\gamma)
=\alpha\cdot\beta+\alpha\cdot\gamma.
}
$$

定理得证。$\square$

## 4. 右分配律为什么会失效？

现在，我们自然地希望证明另一条分配律。

$$
(\alpha+\beta)\cdot\gamma
\overset{?}{=}
\alpha\cdot\gamma+\beta\cdot\gamma.
$$

然而，如果尝试模仿上一节的证明，就会遇到一个新的问题。

### 4.1 拼接发生在什么位置？

在左分配律中，发生拼接的是各个块的编号所组成的良序。

而在右分配律中，发生拼接的是每一个块内部的良序。

假设一个块由两个部分 $A$ 和 $B$ 组成，序型分别为 $\alpha$ 和 $\beta$。当我们重复排列三个这样的块时，得到的顺序为

$$
(A+B)+(A+B)+(A+B).
$$

而如果先分别排列三份 $A$ 和三份 $B$，再将它们拼接，得到的顺序为

$$
(A+A+A)+(B+B+B).
$$

这里的加号表示良序拼接。给每一份 $A$ 和 $B$ 标上编号，就能看出哪些部分调换了次序。

![图 3　原本排在 A₂ 之前的 B₁，在重新排列后出现在 A₂ 之后。](/assets/blog/cardinal-arithmetic/ordinal-right-order.svg){width=740 height=352 loading=lazy decoding=async}

这里的重新排列改变了部分元素之间的先后关系。

当然，这只能说明按照原有元素身份建立的自然双射未必是序同构，还不能排除存在其他序同构的可能性。

为了严格否定右分配律，我们需要找到两个确实具有不同序型的良序。

### 4.2 一个最简单的反例

取

$$
\alpha=\beta=\underline1,\qquad
\gamma=\omega.
$$

根据[基础笔记 06 已经得到的计算结果](/blog/ordinal-multiplication/#第一次超限乘法计算)，等式左侧为

$$
\begin{aligned}
(\underline1+\underline1)\cdot\omega
&=\underline2\cdot\omega\\
&=\omega.
\end{aligned}
$$

另一方面，由乘法单位元的性质，等式右侧为

$$
\begin{aligned}
\underline1\cdot\omega
+\underline1\cdot\omega
&=\omega+\omega\\
&=\omega\cdot\underline2.
\end{aligned}
$$

而 $\omega<\omega\cdot\underline2$，因此

$$
\boxed{
(\underline1+\underline1)\cdot\omega
\ne
\underline1\cdot\omega
+\underline1\cdot\omega.
}
$$

![图 4　第一种排列中的每个点之前都只有有限多个点。第二种排列中的每个青色点之前都已经存在无限多个点。](/assets/blog/cardinal-arithmetic/ordinal-right-omega.svg){width=740 height=396 loading=lazy decoding=async}

这也给出了一个直接从良序结构出发的解释。

在第一种排列中，任意一个元素之前都只有有限多个元素。在第二种排列中，第二份 $\omega$ 的第一个元素之前就已经存在无限多个元素。

由于序同构必须保持每一个元素之前的初段的序型，因此这两个良序不可能序同构。

序数乘法的右分配律由此失效。

## 5. 如果右乘数是有限序数呢？

在刚才的反例中，我们使用了无限序数 $\omega$ 作为右乘数。

一个自然的猜想是，右分配律的失效是否源自无限次重复排列的过程？

如果我们只允许重复有限次，右分配律是否仍然成立？

考虑

$$
\alpha=\omega,\qquad
\beta=\underline1,\qquad
\gamma=\underline2.
$$

首先计算左侧。

$$
\begin{aligned}
(\omega+\underline1)\cdot\underline2
&=(\omega+\underline1)+(\omega+\underline1)\\
&=\omega+(\underline1+\omega)+\underline1\\
&=\omega+\omega+\underline1\\
&=\omega\cdot\underline2+\underline1.
\end{aligned}
$$

其中第三步使用了[基础笔记 05](/blog/ordinal-addition-laws/#把一个点放在自然数列的两端)中已经证明的等式

$$
\underline1+\omega=\omega.
$$

再计算右侧。

$$
\omega\cdot\underline2
+\underline1\cdot\underline2
=\omega\cdot\underline2+\underline2.
$$

显然，

$$
\omega\cdot\underline2+\underline1
<
\omega\cdot\underline2+\underline2.
$$

因此，即使右乘数仅仅取为 $\underline2$，右分配律依然可能失效。

![图 5　两个金色点都还在。上排第一个金色点与后面的一段共同组成序型 ω，只有最后一个点形成有限尾项。](/assets/blog/cardinal-arithmetic/ordinal-right-two.svg){width=740 height=434 loading=lazy decoding=async}

这个例子中真正起作用的是 $\underline1+\omega=\omega$。

在重复排列两份 $\omega+\underline1$ 的过程中，第一份末尾的那个点出现在第二份 $\omega$ 之前。它与后面的 $\omega$ 共同组成的良序仍然具有序型 $\omega$。只有最后一个点形成了有限尾项。

如果继续重复三次、四次，甚至任意多次，会发生什么呢？

## 6. 重复排列若干份 $\omega+\underline1$ {#重复排列若干份欧米伽加一}

为了进一步研究右分配律的成立条件，我们先计算一个特殊的序数乘积。

$$
(\omega+\underline1)\cdot\gamma.
$$

### 6.1 重复有限次

先列出前几个结果。

| $\gamma$ | $(\omega+\underline1)\cdot\gamma$ |
| --- | --- |
| $\underline0$ | $\underline0$ |
| $\underline1$ | $\omega+\underline1$ |
| $\underline2$ | $\omega\cdot\underline2+\underline1$ |
| $\underline3$ | $\omega\cdot\underline3+\underline1$ |
| $\underline4$ | $\omega\cdot\underline4+\underline1$ |
| $\vdots$ | $\vdots$ |

**每一份都多了一个点，为什么两份合起来，末尾却只多一个点？**

回到第 5 节的例子。把两份 $\omega$ 中的点分别记作 $a_j$ 和 $b_j$（$j\in\mathbb N$），再把额外添加的两个点记作 $p,q$。按照原来的顺序写下来，就是

$$
\underbrace{a_0,a_1,a_2,\ldots,\ p}_{\omega+\underline1}
\quad
\underbrace{b_0,b_1,b_2,\ldots,\ q}_{\omega+\underline1}.
$$

现在让 $p$ 成为第二段的第一个点。我们只改分组的位置，每个点和其他点的先后关系都保持不变。

$$
\underbrace{a_0,a_1,a_2,\ldots}_{\omega}
\quad
\underbrace{p,\ b_0,b_1,b_2,\ldots}_{\underline1+\omega=\omega}
\quad
\underbrace{q}_{\underline1}.
$$

**点 $p$ 还在。** 把 $p$ 编为 $\underline0$，把 $b_0$ 编为 $\underline1$，把 $b_1$ 编为 $\underline2$，一般地把 $b_j$ 编为 $\underline{j+1}$。这就给出了第二段到 $\omega$ 的一个序同构。

为什么不能把结果写成 $\omega\cdot\underline2+\underline2$？试着删去最大元 $q$。

- 在原来的排列中，$p$ 之后还有整整一份 $\omega$。删去 $q$ 后，每个 $b_j$ 后面都有 $b_{j+1}$，剩下的良序没有最大元。
- 在 $\omega\cdot\underline2+\underline2$ 中，末尾两个点紧挨着。删去最后一个点后，倒数第二个点就成了最大元。

序同构必须把最大元送到最大元，删去两边的最大元后，剩余部分也应当序同构。这里一边有最大元，另一边没有，所以这两个序型确实不同。

**如果每一份末尾都加两个点呢？**

把下面的 $k$ 从 $1$ 调到 $2$，再切换「原始排列」和「重新分组」。按从上到下、每行从左到右的顺序读图。蓝点和省略号表示一份 $\omega$，金点表示额外添加的点。留意上一行末尾的金点在重新分组后去了哪里。

::: {#ordinal-tail-demo data-annotation-ui="true"}
例如，取 $k=2,n=3$。三份良序共添加了六个点。前两份各自末尾的两个点都可以和紧随其后的 $\omega$ 组成一段序型仍为 $\omega$ 的良序，最后一份的两个点留在末尾。因此 $(\omega+\underline2)\cdot\underline3=\omega\cdot\underline3+\underline2$。
:::

**怎样数出有限尾项的长度？** 从末尾开始，每次取走当前的最大元，直到剩下的良序没有最大元为止。能连续取走多少个点，有限尾项就有多长。

在图中，$n$ 份共添加了 $nk$ 个金点。取走最后的 $k$ 个金点后，剩下的排列以一份 $\omega$ 收尾，已经没有最大元了。现在回到每份只加一个点的情形。

我们可以得到以下猜想。

**引理 7.2。** 对于任意正自然数 $n$，都有

$$
\boxed{
(\omega+\underline1)\cdot\underline n
=\omega\cdot\underline n+\underline1.
}
$$

**证明。** 对 $n$ 进行数学归纳。

当 $n=1$ 时，由乘法单位元的性质，结论显然成立。

假设对于某个 $n\geq1$，已有

$$
(\omega+\underline1)\cdot\underline n
=\omega\cdot\underline n+\underline1.
$$

根据乘法的后继规则，

$$
\begin{aligned}
&(\omega+\underline1)\cdot\underline{n+1}\\
={}&(\omega+\underline1)\cdot\underline n
+(\omega+\underline1)\\
={}&(\omega\cdot\underline n+\underline1)
+(\omega+\underline1)\\
={}&\omega\cdot\underline n
+(\underline1+\omega)+\underline1\\
={}&\omega\cdot\underline n+\omega+\underline1\\
={}&\omega\cdot\underline{n+1}+\underline1.
\end{aligned}
$$

故由数学归纳法，结论对于任意正自然数 $n$ 均成立。$\square$

**推广到每份添加 $k$ 个点。** 对任意自然数 $k$，都有 $\underline k+\omega=\omega$。只需把前面的 $k$ 个点依次编到最初的 $k$ 个位置，再把 $b_j$ 编为 $\underline{k+j}$。当 $k=0$ 时，这就是原来的编号。

沿用引理 7.2 的归纳证明，只需把其中的 $\underline1+\omega=\omega$ 换成这条等式，就能得到对任意 $k\in\mathbb N$ 和任意正自然数 $n$ 都成立的公式

$$
\boxed{
(\omega+\underline k)\cdot\underline n
=\omega\cdot\underline n+\underline k.
}
$$

因此，当每一份都加两个点时，结果的有限尾项确实是 $\underline2$。这里要求 $n\geq1$，因为重复零次时没有最后一份，乘积总是 $\underline0$。

### 6.2 重复 $\omega$ 次 {#重复第一个无限序数次}

现在将右乘数取为第一个无限序数 $\omega$。根据乘法的极限规则，

$$
(\omega+\underline1)\cdot\omega
=
\sup_{n\in\mathbb N}
\bigl((\omega+\underline1)\cdot\underline n\bigr).
$$

根据引理 7.2，对于任意正自然数 $n$，均有

$$
\begin{aligned}
\omega\cdot\underline n
&\leq(\omega+\underline1)\cdot\underline n\\
&<\omega\cdot\underline{n+1}.
\end{aligned}
$$

当 $n=0$ 时，上式化为 $\underline0\leq\underline0<\omega$，同样成立。

这里使用了一个简单的事实。对于任意序数 $\rho$，只要 $\mu<\nu$，就有

$$
\rho+\mu<\rho+\nu.
$$

这是因为将 $\rho$ 与 $\mu$ 拼接所得的良序，恰好是将 $\rho$ 与 $\nu$ 拼接所得良序的一个真初段。取 $\rho=\omega\cdot\underline n$，再用 $\underline1<\omega$，便得到上面的严格不等式。

对上述夹在两端之间的乘积取上确界，得到

$$
\begin{aligned}
\sup_{n\in\mathbb N}
(\omega\cdot\underline n)
&\leq(\omega+\underline1)\cdot\omega\\
&\leq\sup_{n\in\mathbb N}
(\omega\cdot\underline{n+1}).
\end{aligned}
$$

左右两端的上确界相等，因为右边的序列仅仅略去了左边的第一项零序数。根据乘法的极限规则，两端均等于 $\omega\cdot\omega$。

因此

$$
\boxed{
(\omega+\underline1)\cdot\omega
=\omega\cdot\omega.
}
$$

这里出现了一个很有意思的现象。每一次非零有限次重复排列之后，所得序数都具有一个长度为一的有限尾项。然而，在取上确界之后，这个有限尾项消失了。

原因在于，每一个位于某一块末尾的点之后，都还存在下一份 $\omega$。整个排列中不存在最后一块，因此也没有最后一个需要单独保留的点。

### 6.3 重复任意序数次

现在，我们可以使用上一篇建立的唯一分解定理，将上述两个结论推广到任意序数。

**定理 23。** 对于任意序数 $\gamma$，都有

$$
\boxed{
(\omega+\underline1)\cdot\gamma
=
\begin{cases}
\omega\cdot\gamma,
&\gamma=\underline0\text{ 或为非零极限序数},\\
\omega\cdot\gamma+\underline1,
&\gamma\text{ 为后继序数}.
\end{cases}
}
$$

**证明。** 根据定理 20，存在唯一的序数 $\xi$ 和自然数 $n$，使得

$$
\gamma=\omega\cdot\xi+\underline n.
$$

于是，根据刚刚证明的左分配律，

$$
\begin{aligned}
&(\omega+\underline1)\cdot\gamma\\
={}&(\omega+\underline1)
\cdot(\omega\cdot\xi+\underline n)\\
={}&(\omega+\underline1)\cdot(\omega\cdot\xi)\\
&+(\omega+\underline1)\cdot\underline n.
\end{aligned}
$$

对于第一项，利用乘法结合律和上一小节的结论，

$$
\begin{aligned}
&(\omega+\underline1)\cdot(\omega\cdot\xi)\\
={}&\bigl((\omega+\underline1)\cdot\omega\bigr)
\cdot\xi\\
={}&(\omega\cdot\omega)\cdot\xi\\
={}&\omega\cdot(\omega\cdot\xi).
\end{aligned}
$$

因此

$$
\begin{aligned}
(\omega+\underline1)\cdot\gamma
={}&\omega\cdot(\omega\cdot\xi)\\
&+(\omega+\underline1)\cdot\underline n.
\end{aligned}
$$

接下来分两种情况讨论。

**情况一，$n=0$。**

此时 $\gamma=\omega\cdot\xi$。根据有限尾项分解定理，$\gamma$ 为零序数或非零极限序数。于是

$$
\begin{aligned}
(\omega+\underline1)\cdot\gamma
&=\omega\cdot(\omega\cdot\xi)+\underline0\\
&=\omega\cdot\gamma.
\end{aligned}
$$

**情况二，$n>0$。**

此时 $\gamma$ 为后继序数。根据引理 7.2，

$$
\begin{aligned}
&(\omega+\underline1)\cdot\gamma\\
={}&\omega\cdot(\omega\cdot\xi)
+(\omega\cdot\underline n+\underline1)\\
={}&\bigl(\omega\cdot(\omega\cdot\xi)
+\omega\cdot\underline n\bigr)+\underline1\\
={}&\omega\cdot(\omega\cdot\xi+\underline n)
+\underline1\\
={}&\omega\cdot\gamma+\underline1.
\end{aligned}
$$

两种情况合并即得结论。$\square$

这个定理还给出了一个统一的不等式。对于任意序数 $\gamma$，都有

$$
\boxed{
\omega\cdot\gamma
\leq(\omega+\underline1)\cdot\gamma
\leq\omega\cdot\gamma+\underline1.
}
$$

无论我们重复排列多少份 $\omega+\underline1$，最终能够保留下来的有限尾项至多只有一个点。

## 7. 右分配律成立的充要条件

现在，我们终于可以回答本文最开始提出的问题。

对于一个固定的序数 $\gamma$，什么时候右分配律能够对任意两个序数成立？

为此，定义右乘映射

$$
\begin{aligned}
R_\gamma:\mathrm{Ord}&\longrightarrow\mathrm{Ord},\\
\alpha&\longmapsto\alpha\cdot\gamma.
\end{aligned}
$$

我们希望知道，哪些右乘映射能够保持序数加法，即满足

$$
R_\gamma(\alpha+\beta)
=R_\gamma(\alpha)+R_\gamma(\beta).
$$

**定理 24（右分配律成立的充要条件）。** 对于任意序数 $\gamma$，以下三个命题等价。

1. 对于任意序数 $\alpha,\beta$，都有

    $$
    (\alpha+\beta)\cdot\gamma
    =\alpha\cdot\gamma+\beta\cdot\gamma.
    $$

2. 对于特定的两个序数 $\omega,\underline1$，有

    $$
    (\omega+\underline1)\cdot\gamma
    =\omega\cdot\gamma+\underline1\cdot\gamma.
    $$

3. $\gamma=\underline0$ 或 $\gamma=\underline1$。

**证明。**

**第一步，证明 $1\Rightarrow2$。** 由于命题 1 对于任意两个序数成立，直接取 $\alpha=\omega,\ \beta=\underline1$ 即可得到命题 2。

**第二步，证明 $2\Rightarrow3$。** 假设命题 2 成立，即

$$
(\omega+\underline1)\cdot\gamma
=\omega\cdot\gamma+\underline1\cdot\gamma.
$$

根据乘法单位元的性质，

$$
(\omega+\underline1)\cdot\gamma
=\omega\cdot\gamma+\gamma.
$$

另一方面，根据[定理 23](#重复任意序数次)，

$$
(\omega+\underline1)\cdot\gamma
\leq\omega\cdot\gamma+\underline1.
$$

因此

$$
\omega\cdot\gamma+\gamma
\leq\omega\cdot\gamma+\underline1.
$$

如果 $\gamma>\underline1$，由[序数加法对右参数的严格递增性](#重复第一个无限序数次)，应当有

$$
\omega\cdot\gamma+\underline1
<
\omega\cdot\gamma+\gamma.
$$

产生矛盾。因此 $\gamma\leq\underline1$。又因为 $\underline1=\{\underline0\}$，所以

$$
\gamma=\underline0
\quad\lor\quad
\gamma=\underline1.
$$

**第三步，证明 $3\Rightarrow1$。** 若 $\gamma=\underline0$，则

$$
\begin{aligned}
(\alpha+\beta)\cdot\underline0
&=\underline0\\
&=\underline0+\underline0\\
&=\alpha\cdot\underline0+\beta\cdot\underline0.
\end{aligned}
$$

若 $\gamma=\underline1$，则

$$
\begin{aligned}
(\alpha+\beta)\cdot\underline1
&=\alpha+\beta\\
&=\alpha\cdot\underline1+\beta\cdot\underline1.
\end{aligned}
$$

因此，两种情况下右分配律均对任意序数 $\alpha,\beta$ 成立。

综上，三个命题等价。$\square$

我们可以将这个结论简洁地写成

$$
\boxed{
\begin{gathered}
\forall\alpha,\beta\in\mathrm{Ord},\\
(\alpha+\beta)\cdot\gamma
=\alpha\cdot\gamma+\beta\cdot\gamma
\end{gathered}
\iff
\gamma\in\{\underline0,\underline1\}.
}
$$

这里需要特别注意**量词的位置**。

这个定理并没有断言当 $\gamma>\underline1$ 时，右分配律对于任意两个加数都不成立。例如，当三个序数都是有限序数时，右分配律依旧成立。

定理真正说明的是，对于每一个大于 $\underline1$ 的右乘数，我们都可以找到一对加数，使得右分配律失效。

而且，这对加数甚至可以始终取为

$$
\boxed{\alpha=\omega,\qquad\beta=\underline1.}
$$

## 8. 序数算术的代数结构

经过前面几篇的讨论，我们现在可以系统地整理序数加法与乘法所满足的代数性质。表中省略了乘号。

| 代数性质 | 运算公式 | 是否成立 |
| --- | --- | --- |
| 加法单位元 | $\underline0+\alpha=\alpha+\underline0=\alpha$ | 成立 |
| 加法结合律 | $(\alpha+\beta)+\gamma=\alpha+(\beta+\gamma)$ | 成立 |
| 加法交换律 | $\alpha+\beta=\beta+\alpha$ | 不成立 |
| 乘法吸收元 | $\underline0\alpha=\alpha\underline0=\underline0$ | 成立 |
| 乘法单位元 | $\underline1\alpha=\alpha\underline1=\alpha$ | 成立 |
| 乘法结合律 | $(\alpha\beta)\gamma=\alpha(\beta\gamma)$ | 成立 |
| 乘法交换律 | $\alpha\beta=\beta\alpha$ | 不成立 |
| 左分配律 | $\alpha(\beta+\gamma)=\alpha\beta+\alpha\gamma$ | 成立 |
| 右分配律 | $(\alpha+\beta)\gamma=\alpha\gamma+\beta\gamma$ | 不成立 |

因此，序数算术

$$
(\mathrm{Ord},+,\cdot,\underline0,\underline1)
$$

具有两个分别满足幺半群公理的运算，同时满足乘法吸收元律与左分配律。

由于加法交换律和右分配律的失效，它不满足通常意义下的半环（semiring）公理。

我们还可以从映射的角度重新理解这种不对称性。对于任意序数 $\gamma$，分别定义左乘映射与右乘映射

$$
\begin{aligned}
L_\gamma(\alpha)&=\gamma\cdot\alpha,\\
R_\gamma(\alpha)&=\alpha\cdot\gamma.
\end{aligned}
$$

根据定理 22，任意左乘映射都保持加法。

$$
L_\gamma(\alpha+\beta)
=L_\gamma(\alpha)+L_\gamma(\beta).
$$

而根据定理 24，所有右乘映射中，只有两个能够保持加法。它们分别是常零映射

$$
R_{\underline0}(\alpha)=\underline0
$$

与恒等映射

$$
R_{\underline1}(\alpha)=\alpha.
$$

![图 6　固定乘数 γ，左乘总能保持加法。右乘只有在 γ 为零或一时才能对所有加数保持加法。](/assets/blog/cardinal-arithmetic/ordinal-multiplication-maps.svg){width=740 height=568 loading=lazy decoding=async}

从这个角度来看，序数乘法的左右两侧具有非常强烈的代数不对称性。

## 9. 一个尚未解决的问题

在 [Side Quest 03](/blog/ordinal-addition-congruence/) 中，我们曾经定义过如下等价关系

$$
\alpha\sim\beta
\iff
\alpha+\omega=\beta+\omega.
$$

根据有限尾项分解定理，这一等价关系恰好忽略了序数的有限尾项。

我们还证明了它与序数加法相容，即

$$
\begin{aligned}
\alpha&\sim\alpha',\\
\beta&\sim\beta'
\end{aligned}
\quad\Longrightarrow\quad
\alpha+\beta\sim\alpha'+\beta'.
$$

因此，我们能够在相应的等价类上良定义加法

$$
[\alpha]+[\beta]=[\alpha+\beta].
$$

现在，我们已经建立了序数乘法，并证明了它的大部分基本代数性质。一个自然的问题随之出现。

既然我们能够在等价类上定义加法，那么是否也能够定义乘法？

具体而言，能否令

$$
[\alpha]\cdot[\beta]
:=[\alpha\cdot\beta]
$$

而不必担心代表元的选取？

回忆

$$
\omega\sim\omega+\underline1.
$$

将两者同时左乘 $\omega$，根据乘法的后继规则，分别得到

$$
\omega\cdot\omega
\quad\text{与}\quad
\omega\cdot\omega+\omega.
$$

原本只有一个点的差异，经过乘法以后，已经变成了整整一份 $\omega$。

这两个新的序数是否仍然属于同一个等价类？

如果原有的等价关系无法与乘法相容，我们是否能够对它进行适当的修正，使得加法与乘法可以同时保留下来？

我们将在下一篇 Side Quest 中继续讨论这个问题。
