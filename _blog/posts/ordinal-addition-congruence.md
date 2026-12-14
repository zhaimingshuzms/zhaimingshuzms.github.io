---
title: "Side Quest 03：序数加法的同余关系——从有限尾项到商结构"
date: 2026-12-13
slug: ordinal-addition-congruence
project: cardinal-arithmetic
tags: [集合论, 序数加法, 有限凝聚, 同余关系, 商结构, Side Quest]
summary: "在右边加上 ω，究竟丢掉了哪些信息？从右消去律的反例出发，证明拥有同一个下一极限序数恰好等价于相隔有限步，并在等价类上定义加法。"
---

# Side Quest 03：序数加法的同余关系——从有限尾项到商结构

*基数算术的抽象代数结构与公理化研究 · Side Quest 03*

*An Additive Congruence on the Ordinals and Finite Condensation*

## 1. 在右边加上 ω，究竟丢掉了什么？

[基础笔记 05 的最后一个算例](/blog/ordinal-addition-laws/#如果把这个点接到末尾呢)给出了右消去律的反例。$\omega$ 和 $S(\omega)$ 是两个不同的序数，在右边各加上 $\omega$，却得到相同的结果。

$$
\omega+_{\mathrm{ord}}\omega
=S(\omega)+_{\mathrm{ord}}\omega.
$$

现在把问题倒过来。已知一个序数在右边加上 $\omega$ 后得到了 $\omega+_{\mathrm{ord}}\omega$，能把所有可能的起点都找出来吗？

沿用前文的记号，$m,n$ 是自然数编号，$\underline m,\underline n$ 是相应的有限序数。下文将序数加法 $+_{\mathrm{ord}}$ 简写为 $+$，将序数比较 $<_{\mathrm{ord}}$ 简写为 $<$。自然数加法在需要区分时写作 $+_{\mathrm{nat}}$。

我们已经有一个描述运算结果的办法。由[基础笔记 04，第 2 节](/blog/ordinal-addition/#第一次计算以及支线留下的等式)和 [Side Quest 01 的定理 SQ1.2](/blog/ordinal-limit-construction/#推广任意序数之后的最小极限序数)，

$$
L(\alpha)=\alpha+\omega
$$

是**严格大于 $\alpha$ 的最小极限序数**。这里的“严格大于”很重要。取 $\alpha=\omega$ 时，$L(\omega)$ 已经是 $\omega+\omega$。

**定义 SQ3.1。** 对于任意序数 $\alpha,\beta$，规定

$$
\boxed{\alpha\sim\beta\quad\Longleftrightarrow\quad
L(\alpha)=L(\beta).}
$$

等号的自反性、对称性和传递性保证 $\sim$ 是等价关系。记 $[\alpha]$ 为所有与 $\alpha$ 等价的序数组成的类。开头的问题就成了求 $[\omega]$。

## 2. 怎样找出一个等价类的全部元素？

### 2.1 从任意序数退回到这一段的起点

**前驱与直接前驱。** 对序数 $\alpha$，凡满足 $\beta<\alpha$ 的序数 $\beta$，都称为 $\alpha$ 的**前驱**。若其中某个 $\beta$ 与 $\alpha$ 之间没有其他序数，就称 $\beta$ 为 $\alpha$ 的**直接前驱**。例如，$\underline0$ 和 $\underline1$ 都是 $\underline2$ 的前驱，只有 $\underline1$ 是它的直接前驱。

因为 $\xi<\alpha$ 等价于 $\xi\in\alpha$，所以 $\alpha$ 的全体前驱恰好组成集合 $\alpha$。对给定的 $\beta\in\alpha$，若还有 $\xi\in\alpha$ 满足 $\beta<\xi$，就有 $\beta<\xi<\alpha$。这说明直接前驱恰好是 $\alpha$ 的最大元。写成公式就是

$$
\begin{aligned}
&\beta\text{ 是 }\alpha\text{ 的直接前驱}\\
\iff{}&\beta\in\alpha\ \land\ (\forall\xi\in\alpha,\ \xi\leq\beta)\\
\iff{}&\alpha=\beta\cup\{\beta\}=S(\beta).
\end{aligned}
$$

最后一个等价关系见 [Side Quest 01 的定理 SQ1.1](/blog/ordinal-limit-construction/#极限序数与最大元)。最大元若存在便唯一。因此直接前驱运算 $\operatorname{pred}$ 的定义域是全体后继序数，对任意序数 $\beta$ 都有

$$
\operatorname{pred}(S(\beta))=\beta.
$$

零序数 $\underline0$ 没有前驱。$\omega$ 的前驱则有无穷多个，但任取 $\underline n<\omega$ 都有 $\underline n<S(\underline n)<\omega$，所以 $\omega$ 没有直接前驱。从 $S(S(\omega))$ 出发，能连续取两次直接前驱，到达 $\omega$ 后便停止。一般地，这样的过程一定会在有限步内停止吗？

**定理 SQ3.1（有限尾项分解）。** 任意序数 $\alpha$ 都可以唯一地写成

$$
\alpha=\lambda+\underline n,
$$

其中 $\lambda$ 为零序数或非零极限序数，$n\in\mathbb N$。称 $\lambda$ 为 $\alpha$ 的**极限部分**（limit part），记作 $\pi(\alpha)$，称 $\underline n$ 为 $\alpha$ 的**有限尾项**（finite part）。

**存在性。** 为了在每一步都有确定的取值，沿用[基础笔记 02 第 7 节](/blog/ordinal-limit-structure/#后继与并集的一元代数结构)的并集运算 $U(\xi)=\bigcup\xi$。当 $\xi=S(\beta)$ 时，$U(\xi)=\beta=\operatorname{pred}(\xi)$。当 $\xi$ 为零或非零极限序数时，$U(\xi)=\xi$。例如，$U(\omega)=\omega$ 表示运算已经停在原处，此时 $\operatorname{pred}(\omega)$ 无定义。

由自然数递归定义

$$
\alpha_0=\alpha,\qquad \alpha_{n+1}=U(\alpha_n).
$$

由替换公理，值域 $A=\{\alpha_n:n\in\mathbb N\}$ 是一个集合，且 $\alpha_0=\alpha\in A$。由于 $\alpha_{n+1}\leq\alpha_n$，对每个 $n$ 都有 $\alpha_n\leq\alpha$，即 $\alpha_n\in S(\alpha)$。因此 $A$ 是序数 $S(\alpha)$ 的非空子集，由 $S(\alpha)$ 上的严格良序性可知，$A$ 有最小元，记为 $\alpha_k$。

由于下一项 $\alpha_{k+1}$ 也在 $A$ 中，最小性给出 $\alpha_k\leq\alpha_{k+1}$，所以 $\alpha_{k+1}=\alpha_k$。

现在取使 $\alpha_{n+1}=\alpha_n$ 成立的**最小**自然数 $n$，记 $\lambda=\alpha_n$。由 $U$ 的取值规则，$\lambda$ 为零或非零极限序数。对每个 $i<n$，有 $\alpha_{i+1}<\alpha_i$，所以这一步取到的恰是直接前驱，即 $\alpha_i=S(\alpha_{i+1})$。从 $\lambda$ 起反向取 $n$ 次后继，便得到 $\alpha=\lambda+\underline n$。若 $n=0$，这就是 $\alpha=\lambda+\underline0=\lambda$。

**唯一性。** 假设 $\lambda+\underline m=\mu+\underline n$，两边的起点都满足要求。若 $\lambda<\mu$，则 $\mu$ 是非零极限序数。每当 $\xi<\mu$，便有 $S(\xi)\leq\mu$，而等号会使 $\mu$ 成为后继序数。故 $S(\xi)<\mu$。从 $\lambda$ 出发，有限次使用这个结论得到

$$
\lambda+\underline m<\mu\leq\mu+\underline n,
$$

与假设矛盾。对称地也排除 $\mu<\lambda$。起点相同后，每次取后继都严格增大，故 $m=n$。$\square$

从 $\alpha$ 出发，取 $n$ 次直接前驱，就回到了极限部分 $\pi(\alpha)$。当 $n=0$ 时，$\alpha$ 本身就是这一段的起点。

| 序数 $\alpha$ | 极限部分 $\pi(\alpha)$ | 有限尾项 $\underline n$ |
| --- | --- | --- |
| $\underline3$ | $\underline0$ | $\underline3$ |
| $\omega$ | $\omega$ | $\underline0$ |
| $S(\omega)$ | $\omega$ | $\underline1$ |
| $\omega+\omega+\underline3$ | $\omega+\omega$ | $\underline3$ |

第一行用到的是 $\underline3=\underline0+\underline3$。一般地，有限序数的极限部分都是 $\underline0$。这里仍沿用前文的约定，$\underline0$ 不算作极限序数。

### 2.2 段的起点与下一个极限序数

对每个有限序数 $\underline n$，从 $\underline n$ 出发遇到的第一个极限序数都是 $\omega$，故 $\underline n+\omega=\omega$。利用结合律，

$$
\begin{aligned}
L(\lambda+\underline n)
  &=(\lambda+\underline n)+\omega\\
  &=\lambda+(\underline n+\omega)\\
  &=\lambda+\omega=L(\lambda).
\end{aligned}
$$

同一起点给出同一个 $L$ 值。反过来，若两个起点满足 $\lambda<\mu$，则 $\mu$ 本身就是严格大于 $\lambda$ 的极限序数。由最小性，

$$
L(\lambda)\leq\mu<L(\mu).
$$

不同起点的 $L$ 值必然不同。因此

$$
\boxed{\alpha\sim\beta\quad\Longleftrightarrow\quad
\pi(\alpha)=\pi(\beta).}
$$

下图中记 $\delta=\omega+\omega$。沿中间一列向下看，$\omega$ 和 $S(\omega)$ 都有起点 $\omega$，也有相同的下一极限序数 $\delta$。到了 $\delta$ 本身，就进入了新的一段。

![图 1　每一列是一整个等价类。π 取这一段的起点，L 取下一段的起点。相邻两列共用一个边界，边界上的点属于右边一列。](/assets/blog/cardinal-arithmetic/finite-tail-classes.svg){width=740 height=342 loading=lazy decoding=async}

严格地说，若 $\pi(\alpha)=\lambda$，那么

$$
[\alpha]=\{\lambda+\underline n:n\in\mathbb N\}
=[\lambda,\lambda+\omega).
$$

最后一个等号也可以直接从最小性看出。只要 $\lambda\leq\xi<L(\lambda)$，区间 $(\xi,L(\lambda))$ 中就没有极限序数，所以 $L(\xi)=L(\lambda)$。反过来，从 $\lambda$ 出发的每个有限次后继都严格小于 $L(\lambda)$，两边互相包含。

这个区间包含左端点 $\lambda$，而其中每个元素都大于或等于 $\lambda$。所以，$\alpha$ 的极限部分正是它所在等价类的最小元，即

$$
\boxed{\lambda=\pi(\alpha)=\min[\alpha].}
$$

回到开头的问题，$\omega$ 和 $S(\omega)$ 的极限部分都是 $\omega$，这一段的全部元素就是

$$
[\omega]=\{\omega,S(\omega),S(S(\omega)),\ldots\}.
$$

## 3. 仅凭两点之间的顺序能判断同类吗？

**定理 SQ3.2（有限区间判据）。** 设 $\alpha\leq\beta$，则

$$
\alpha\sim\beta
\quad\Longleftrightarrow\quad
[\alpha,\beta]=\{\xi:\alpha\leq\xi\leq\beta\}
\text{ 是有限集}.
$$

**证明。** 若二者同类，就能写成 $\alpha=\lambda+\underline m$ 与 $\beta=\lambda+\underline n$，其中 $m\leq n$。相邻两次后继之间没有别的序数，所以闭区间恰好由 $\lambda+\underline k$（$m\leq k\leq n$）组成。

若二者不同类，则由第 2 节的半开区间表示，$\beta\geq L(\alpha)$。从 $\alpha$ 出发的每个有限次后继都在 $[\alpha,\beta]$ 中，且彼此不同，故这个闭区间是无限集。$\square$

一般线序上，把闭区间有限的两个点归为同一类，再按原来的先后排列各类，这一构造称为**有限凝聚**（finite condensation）。对任意给定的序数 $\theta$，将本文的关系限制到 $\theta$ 的元素上，就得到这个良序的有限凝聚。若 $\theta$ 在某一段中途结束，最后一类也随之截短。

注意这里“有限”修饰的是**任意两个给定点之间的区间**。例如 $[\omega]$ 整体有无穷多个元素，其中任取两点却只相隔有限步。

## 4. 换一个代表元，和会不会变？

我们希望在等价类上规定

$$
[\alpha]\mathbin{\oplus}[\beta]:=[\alpha+\beta].
$$

例如 $[\underline0]=[\underline1]$，同一个式子 $[\omega]\mathbin{\oplus}[\underline0]$ 可以算成 $[\omega]$，也可以算成 $[S(\omega)]$。这两个答案恰好相同。任意更换左右两边的代表元时，是否总能如此？

**定义 SQ3.2（加法同余）。** 若一个等价关系 $\sim$ 满足

$$
\alpha\sim\alpha',\quad\beta\sim\beta'
\quad\Longrightarrow\quad
\alpha+\beta\sim\alpha'+\beta',
$$

就称它与加法相容，也称它为加法同余。这个条件恰好保证上面的 $\oplus$ 有良好定义。

用 $L$ 判定同类很方便，但它本身并不保持加法。例如 $L(\underline0+\underline0)=\omega$，而 $L(\underline0)+L(\underline0)=\omega+\omega$。换成图 1 中的段首 $\pi$，情形就不同了。

**定理 SQ3.3。** 对任意序数 $\alpha,\beta$，有

$$
\boxed{\pi(\alpha+\beta)=\pi(\alpha)+\pi(\beta).}
$$

**证明。** 写成 $\alpha=\lambda+\underline m$、$\beta=\mu+\underline n$。计算和时，左加数的有限尾项 $\underline m$ 紧接着右加数的起点 $\mu$，因此分两种情况。

**情形一，$\mu=\underline0$。** 右加数是有限序数。两段有限尾项合在一起仍然有限，

$$
\alpha+\beta=\lambda+\underline{m+_{\mathrm{nat}}n}.
$$

所以 $\pi(\alpha+\beta)=\lambda=\lambda+\mu$。

**情形二，$\mu$ 是非零极限序数。** 因为 $\omega\leq\mu$，$\mu$ 的开头包含全部有限序数。将余下部分 $\mu\setminus\omega$ 按原序排列，记它的序型为 $\rho$。由[良序拼接定理](/blog/ordinal-order-sum/#从带标签的点回到标准序数)，$\mu=\omega+\rho$。若 $\mu=\omega$，这里 $\rho=\underline0$。因此

$$
\underline m+\mu
=(\underline m+\omega)+\rho
=\omega+\rho=\mu.
$$

再用结合律，

$$
\begin{aligned}
\alpha+\beta
  &=(\lambda+\underline m)+(\mu+\underline n)\\
  &=(\lambda+(\underline m+\mu))+\underline n\\
  &=(\lambda+\mu)+\underline n.
\end{aligned}
$$

最后还要验证 $\lambda+\mu$ 确实可以作为起点。在这个拼接中，第一块中每个点之后都有第二块的点，而第二块自身没有最大元。故整个拼接非空且没有最大元，其序型 $\lambda+\mu$ 是非零极限序数。由分解的唯一性，$\pi(\alpha+\beta)=\lambda+\mu$。$\square$

现在若 $\alpha\sim\alpha'$、$\beta\sim\beta'$，则

$$
\begin{aligned}
\pi(\alpha+\beta)
 &=\pi(\alpha)+\pi(\beta)\\
 &=\pi(\alpha')+\pi(\beta')
 =\pi(\alpha'+\beta').
\end{aligned}
$$

这就证明了 $\sim$ 是加法同余。下文用 $\mathrm{Ord}/{\sim}$ 表示全体等价类组成的商类，以 $\oplus$ 为加法。它继承了结合律，单位元是 $[\underline0]$。每个等价类都是一个集合。若所有等价类也能组成集合，取它们的并集便会得到包含全体序数的集合，故商类仍是真类。

## 5. 如果只要求零和一等价，会发生什么？

回到最初的交换律反例。$\underline1+\omega=\omega$，而 $\omega+\underline1=S(\omega)$。这两个和原本不同，到了商结构里，$[\underline1]=[\underline0]$ 是加法的单位元，于是

$$
[\underline1]\mathbin{\oplus}[\omega]
=[\omega]
=[\omega]\mathbin{\oplus}[\underline1].
$$

前面我们先规定忽略有限尾项，再验证这样做与加法相容。现在把问题倒过来。**如果一开始只把 $\underline0$ 和 $\underline1$ 归到同一类，又希望在加法里能换用同类的代表元，还得把哪些序数归到一起？**

下文仍用 $\sim$ 表示第 2 节按极限部分划分的关系，另用 $\equiv$ 表示任意一个满足 $\underline0\equiv\underline1$ 的加法同余。我们暂时不知道 $\equiv$ 把序数分成了哪些类。

### 5.1 为什么连 ω 和它的后继也要同类？

先从有限序数试起。既然 $\underline0\equiv\underline1$，就在两边同时左加 $\underline1$，得到

$$
\underline1+\underline0\equiv\underline1+\underline1,
\quad\text{即}\quad
\underline1\equiv\underline2.
$$

再在原式两边同时左加 $\underline2$，就有 $\underline2\equiv\underline3$。这样继续下去，由传递性，每个有限序数都和 $\underline0$ 同类。

那 $\omega$ 附近呢？把 $\omega$ 加在右边，$\underline0+\omega$ 和 $\underline1+\omega$ 都等于 $\omega$，只得到 $\omega\equiv\omega$。换到左边，事情就有意思了。仍从 $\underline0\equiv\underline1$ 出发，分别在两边左加 $\omega$ 和 $\omega+\underline1$，得到

$$
\begin{aligned}
\omega&\equiv\omega+\underline1,\\
\omega+\underline1&\equiv\omega+\underline2.
\end{aligned}
$$

于是 $\omega$、$\omega+\underline1$、$\omega+\underline2$ 也得归到同一类。我们只在最开始要求零和一等价，为什么这个要求会影响到每一段？

关键在于左边可以加**任意序数** $\xi$。由自反性，$\xi\equiv\xi$。把它和 $\underline0\equiv\underline1$ 一起代入第 4 节的加法相容条件，就有

$$
\xi=\xi+\underline0\equiv\xi+\underline1=S(\xi).
$$

换句话说，**每个序数都必须与自己的后继同类。**

### 5.2 “最细”是什么意思？

如果把所有序数都归到一类，上面的要求当然也能满足。我们更想知道，哪些合并是无论如何都避不开的？

说 $\sim$ 比 $\equiv$ 更细或同样细，意思是每个 $\sim$ 等价类都包含在某个 $\equiv$ 等价类里。写成对任意两个序数的判断，就是

$$
\alpha\sim\beta\quad\Longrightarrow\quad\alpha\equiv\beta.
$$

例如，$\sim$ 把 $\underline0$ 和 $\omega$ 分在两类。即使 $\equiv$ 把这两类合在一起，上面的蕴含仍然可以成立。

**推论 SQ3.1。** $\sim$ 是使 $\underline0$ 与 $\underline1$ 等价的最细加法同余。

**证明。** 设 $\alpha\sim\beta$。由第 2 节，它们有相同的极限部分 $\lambda$，可以写成

$$
\alpha=\lambda+\underline m,\qquad
\beta=\lambda+\underline n.
$$

从 $\lambda$ 出发，每取一次后继都留在同一个 $\equiv$ 等价类中。分别走 $m$ 步和 $n$ 步，利用对称性和传递性便有

$$
\alpha=\lambda+\underline m
\equiv\lambda
\equiv\lambda+\underline n=\beta.
$$

所以，$\sim$ 合并的每一对序数，任何满足要求的 $\equiv$ 都必须合并。另一方面，$\pi(\underline0)=\pi(\underline1)=\underline0$，且第 4 节已经证明 $\sim$ 与加法相容。可见 $\sim$ 自己就满足要求，合并到这里已经足够。$\square$

用代数的语言说，$\sim$ 就是**由 $(\underline0,\underline1)$ 生成的加法同余**，记作 $\operatorname{Cg}(\underline0,\underline1)$。把这个结论和第 2 节的判据写在一起，就得到

$$
(\alpha,\beta)\in\operatorname{Cg}(\underline0,\underline1)
\iff \pi(\alpha)=\pi(\beta).
$$

### 5.3 有限序数都和零同类，ω 呢？

每个有限序数都和 $\underline0$ 同类，而 $\omega$ 又是全体有限序数的上确界。能否由此推出 $\underline0\equiv\omega$？

从 $\underline0$ 走到任意一个给定的 $\underline n$，只要取有限次后继。但对每个自然数 $n$ 都有 $\underline n<\omega$，所以有限次后继到不了 $\omega$。这只说明刚才的推法行不通。要证明这两个条件确实允许我们把零和 $\omega$ 分开，还需要一个反例。

刚才证明的最细同余 $\sim$ 就是这样的反例。它满足全部要求，却有

$$
\pi(\underline0)=\underline0\ne\omega=\pi(\omega).
$$

所以 $\underline0$ 和 $\omega$ 可以分属两类。若想看清取上确界时发生了什么，可以把两种计算顺序分开。

- **先取极限部分，再求上确界。** 每个有限序数的极限部分都是 $\underline0$，得到的常值序列的上确界仍是 $\underline0$。
- **先求上确界，再取极限部分。** 有限序数的上确界是 $\omega$，而 $\omega$ 的极限部分就是它自己。

$$
\begin{aligned}
\sup_{n\in\mathbb N}\pi(\underline n)&=\underline0,\\
\pi\left(\sup_{n\in\mathbb N}\underline n\right)&=\omega.
\end{aligned}
$$

第 4 节证明了 $\pi$ 保持二元加法，这两行说明它并不保持递增序列的上确界。回到图 1，在加法同余下，一旦零和一同类，每一列内部的点就必须同类，而不同列仍可以各自成类。

## 6. 压缩一次以后，还有多少个位置？

按各段起点的先后给商类排序，即 $[\alpha]<[\beta]$ 当且仅当 $\pi(\alpha)<\pi(\beta)$。第一点是 $[\underline0]$，紧接着是 $[\omega]$，然后是 $[\omega+\omega]$。既然每一段都压成了一个点，能否按这些点的先后重新编号？

对任意序数 $\xi$，按 $\xi$ 的顺序依次排列 $\xi$ 份 $\omega$，记整个良序的序型为 $D(\xi)$。例如

$$
D(\underline0)=\underline0,\quad
D(\underline1)=\omega,\quad
D(\underline2)=\omega+\omega.
$$

严格地说，取 $\xi\times\omega$，先比较第一分量，再比较第二分量。任意非空子集都有最小的第一分量，固定它后又有最小的第二分量，故这是良序。这一构造在通常的序数乘法中写作 $\omega\cdot\xi$。

**为什么每个起点恰好有一个编号？** 若 $\xi$ 非零，拼接中每个点在自己那份 $\omega$ 里都有更大的点，故 $D(\xi)$ 是极限序数。反过来，任给非零极限序数 $\lambda$，把 $\lambda$ 中的点按第 3 节划分。任一段的起点 $\nu<\lambda$ 都满足 $L(\nu)\leq\lambda$，所以每一段都完整地包含在 $\lambda$ 中。按各段起点的先后排列这些段，取所得良序的序型 $\xi$，便有 $\lambda=D(\xi)$。零序数对应空拼接。若 $\xi<\eta$，则前 $\xi$ 份是 $\eta$ 份拼接的真初段，故 $D(\xi)<D(\eta)$，编号唯一。

**推论 SQ3.2。** 映射 $\xi\mapsto[D(\xi)]$ 是从全体序数到商类的保序双射，并且保持加法。

前面的论证已给出保序性与双射性。将 $\xi$ 份 $\omega$ 接在一起，再接上 $\eta$ 份，正好是按 $\xi+\eta$ 的顺序拼接这些块。因此

$$
\begin{aligned}
[D(\xi+\eta)]
  &=[D(\xi)+D(\eta)]\\
  &=[D(\xi)]\mathbin{\oplus}[D(\eta)].
\end{aligned}
$$

换言之，**整个商仍与原来的序数加法结构同构**。例如取 $\Omega=D(\omega)$，即将可数无穷份 $\omega$ 依次拼接得到的 $\omega^2$。这个同构把 $\underline1$ 送到 $[\omega]$，把 $\omega$ 送到 $[\Omega]$。将基础笔记 05 的交换律反例送到商中，就得到

$$
[\omega]\mathbin{\oplus}[\Omega]=[\Omega],\qquad
[\Omega]\mathbin{\oplus}[\omega]=[\Omega+\omega].
$$

这两个结果属于不同的类，因为 $\Omega+\omega=L(\Omega)$ 正好是下一段的起点。交换律的反例在商中又出现了。

## 7. 怎样再压缩一层？

先注意 $\pi(\pi(\alpha))=\pi(\alpha)$，因为第一次取出的起点已经没有有限尾项。要继续合并，就要在**商序**中重新判断两点之间有多少个位置。

例如，在原序中，从 $\underline0$ 到 $\omega$ 有无穷多个点。到了第一层商序，$[\underline0]$ 与 $[\omega]$ 已经相邻。第二次作有限凝聚时，它们便归入同一类。更一般地，第一层商序中编号为有限序数的点在第二层合成一点。由第 6 节，这些点各代表一份 $\omega$，合起来恰好覆盖 $\omega^2$。

| 凝聚次数 | 回到原序看，哪些点与 $\underline0$ 同类？ | 下一类从哪里开始？ |
| --- | --- | --- |
| 一次 | $[\underline0,\omega)$ | $\omega$ |
| 两次 | $[\underline0,\omega^2)$ | $\omega^2$ |

这也说明了这种分法与基数的区别。$\underline0$ 和 $\underline1$ 在第一层同类，却不等势。反过来，$\omega$ 和 $\omega+\omega$ 等势，把两份自然数分别送到偶数和奇数即可，但它们在第一层分属相邻两类。在全体序数上，这两种等价关系互不包含。

## 8. 文献中的有限凝聚与序数同态

- **有限凝聚及其迭代。** Ilić 与 Tanović 在 2014 年的论文第 229 页例 3 中，讨论了在 $\omega^\omega$ 上反复作有限凝聚。按本专题的约定，第一段取 $\underline0$ 为代表，其余各段取非零极限序数为代表。[《A Definable Condensation of Linear Orderings》，例 3](https://sites.dmi.uns.ac.rs/nsjom/Papers/44_2/NSJOM_44_2_225_234.pdf#page=5)
- **序数初段上的代数先例。** Hogan 在研究双单半群的同态时，使用了序数初段上的同态。他采用反向加法，将源和目标的运算同时反向，同态等式仍成立。把文中式 (2.18) 的参数取为 $\mu=\beta=\underline1$，按本文的记法就得到 $\omega\cdot\underline m+\underline n\mapsto\underline m$。它在 $\omega^2$ 以下按第 6 节的块编号归类。[Hogan，1973，第 442、449 页](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6D973A90115D21CAD3177FB3F249BBF4/S1446788700028809a.pdf/homomorphisms_and_congruences_on_bisimple_semigroups.pdf#page=9)
- **有限尾项分解。** 用序数除法可以把第 2、6 节合写成 $\alpha=\omega\cdot\xi+\underline n$。这里 $\xi$ 是整段的编号，$\underline n$ 是段内位置，$\pi(\alpha)=\omega\cdot\xi$ 是段的起点。[Kaiser，《Cardinal and Ordinal Numbers》，推论 3.38](https://www.math.uh.edu/~klaus/settheor.pdf#page=30)
- **对整个良序取商。** Brown 与 Suárez 研究了线序乘积的有限凝聚，以及凝聚后所得序型的性质。其公开稿引理 5.2 给出 $\omega^{n+1}$ 凝聚一次后的序型为 $\omega^n$。这里要分清两个问题。把 $\omega$ 与 $S(\omega)$ 当作两个点，它们相邻，因而同类。分别把它们当作整个良序，$\omega$ 凝聚后只剩一个点，$S(\omega)$ 还多出末尾的单点类，凝聚后有两个点。[《Order》期刊版，2026](https://doi.org/10.1007/s11083-026-09738-z) · [公开稿，定义 2.3 与引理 5.2](https://arxiv.org/pdf/2505.01936#page=12)
