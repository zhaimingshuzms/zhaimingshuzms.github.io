---
title: "Side Quest 02：为什么序数加法描述的是良序拼接？"
date: 2026-12-09
slug: ordinal-order-sum
project: cardinal-arithmetic
tags: [集合论, 序数, 序数加法, 良序, 序型, Side Quest]
summary: "把两个良序首尾相接，怎样读出它的序型？从两个分别含有三个点和两个点的良序出发，证明较短的拼接恰好是初段，并解释为什么到了极限阶段只需取上确界。"
---

# Side Quest 02：为什么序数加法描述的是良序拼接？

*基数算术的抽象代数结构与公理化研究 · Side Quest 02*

*Ordinal Addition as the Order Sum of Two Well-Orders*

## 1. 为什么在极限处取上确界？

从 $\alpha$ 出发，每走一步取一次后继，就能确定所有有限阶段的值。到了 $\omega$，为什么要取这些值的上确界？如果取完上确界再取一次后继，会发生什么？

只要规则对每段合法的历史都给出唯一的序数，[超限递归定理](/blog/ordinal-transfinite-recursion/#超限递归定理及证明)就能为它确定唯一的解。上面两种选择都办得到。要理解[基础笔记 04 的定义 18](/blog/ordinal-addition/#从一次后继到任意序数步)为什么选了前一种，我们可以换一个起点。

> 给定两个良序，把第二个接在第一个的末尾，各自内部的先后关系保持不变。所得良序的序型是多少？

我们先只用集合和顺序完成这件事，再把结果与递归定义的加法比较。全文固定第一个序数 $\alpha$，让第二个序数 $\beta$ 变化。沿用主线记号，$n$ 是自然数编号，$\underline n$ 是相应的有限序数。

## 2. 怎样把两个良序接在一起？

### 2.1 三个点和两个点

取 $\alpha=\underline3$，$\beta=\underline2$。如果直接取并集，

$$
\{\underline0,\underline1,\underline2\}
\cup\{\underline0,\underline1\}
=\{\underline0,\underline1,\underline2\}.
$$

第二组里的 $\underline0$ 和 $\underline1$ 在第一组里已经出现过。为了区分同一个序数在两组中的位置，我们给每个点加一个标签。记

$$
a_\xi=\langle\underline0,\xi\rangle,\qquad
b_\eta=\langle\underline1,\eta\rangle.
$$

例如 $a_{\underline0}$ 与 $b_{\underline0}$ 的第二分量相同，第一分量不同，因而是两个不同的有序对。现在把这五个点排成

$$
\underbrace{a_{\underline0}\prec a_{\underline1}\prec a_{\underline2}}_{\text{第一块}}
\ \prec\
\underbrace{b_{\underline0}\prec b_{\underline1}}_{\text{第二块}}.
$$

标签保证两块中的点不重合，顺序 $\prec$ 则规定了哪一块排在前面。

### 2.2 对任意两个序数作同样的构造

**定义 SQ2.1（良序拼接）。** 令

$$
\begin{aligned}
A&=\{\underline0\}\times\alpha,\\
B_\beta&=\{\underline1\}\times\beta,\\
X_\beta&=A\cup B_\beta.
\end{aligned}
$$

对 $X_\beta$ 中的两个点，先比较标签，标签相同再比较第二分量。严格地说，

$$
\begin{aligned}
&\langle i,\xi\rangle\prec\langle j,\eta\rangle\\
\iff{}&
i<_{\mathrm{ord}}j
\ \lor\
(i=j\land \xi<_{\mathrm{ord}}\eta).
\end{aligned}
$$

这个顺序叫作字典序。下文在不同的 $X_\beta$ 上都沿用符号 $\prec$，因为两点一旦出现，它们的先后关系就不会再变。

**为什么这是良序？** 同一个点不可能严格排在自己之前。任意两个不同的点，若标签不同就能比较标签，若标签相同就能比较第二分量。对于 $x\prec y\prec z$，三个标签依次不减。首尾标签不同时，$x\prec z$ 由标签决定。首尾标签相同时，三个标签全相同，$x\prec z$ 由块内顺序的传递性得到。这就验证了严格全序。

再取任意非空子集 $C\subseteq X_\beta$。

- 若 $C\cap A\ne\varnothing$，则 $\{\xi\in\alpha:a_\xi\in C\}$ 有最小元 $\xi_0$。点 $a_{\xi_0}$ 在第一块的所选点中最早，又排在整个第二块之前，故为 $C$ 的最小元。
- 若 $C\cap A=\varnothing$，则 $\{\eta\in\beta:b_\eta\in C\}$ 非空。取它的最小元 $\eta_0$，就得到 $C$ 的最小元 $b_{\eta_0}$。

所以 $(X_\beta,\prec)$ 是良序集合。

## 3. 从带标签的点回到标准序数

固定右参数 $\beta$。我们想给 $X_\beta$ 中的点逐个编号，使得从两个编号就能读回这两个点的先后。设 $\kappa$ 是一个序数。一个双射 $h:X_\beta\to\kappa$ 给每个点分配一个编号，$\kappa$ 中的每个编号也恰好用一次。如果对任意 $x,y\in X_\beta$ 还有

$$
x\prec y\quad\Longleftrightarrow\quad h(x)\in h(y),
$$

就称 $h$ 为从 $(X_\beta,\prec)$ 到 $(\kappa,\in)$ 的**序同构**。右边的成员关系正是序数之间的严格顺序。

良序表示定理保证这样的序数 $\kappa$ 存在且唯一，给出这一配对的 $h$ 也唯一。我们把整个拼接的序型记为 $P(\beta)$，把给它编号的映射记为 $h_\beta$。[基础笔记 01 的良序表示定理](/blog/ordinal-numbers-foundations/#从任意良序集合回归标准序数)

$$
\begin{aligned}
P(\beta)&:=\operatorname{otp}(X_\beta,\prec),\\
h_\beta&:X_\beta\longrightarrow P(\beta).
\end{aligned}
$$

固定 $\beta$ 时也可以把 $h_\beta$ 简写成 $h$。一个点 $x$ 分到什么编号？若 $h_\beta(x)=\xi$，排在 $x$ 之前的点就依次占据 $\xi$ 以下的全部编号。这些编号按原顺序构成的良序，其序型正是 $\xi$。因此，$h_\beta(x)$ 给出的是 $x$ 之前那一段的序型。

这也解释了编号映射为什么唯一。假设两个序同构在某处给出不同编号，由良序性可以取第一个分歧点 $x$。在 $x$ 之前，它们给每个点的编号都相同，而 $x$ 的编号恰是这些前驱编号组成的集合。于是两个映射在 $x$ 处也相同，与 $x$ 的选取矛盾。

回到三个点后面接两个点的例子。此时 $\beta=\underline2$，这张表写出的就是 $h_{\underline2}$。

| 拼接中的点 $x$ | $a_{\underline0}$ | $a_{\underline1}$ | $a_{\underline2}$ | $b_{\underline0}$ | $b_{\underline1}$ |
| --- | --- | --- | --- | --- | --- |
| 标准序号 $h_{\underline2}(x)$ | $\underline0$ | $\underline1$ | $\underline2$ | $\underline3$ | $\underline4$ |

整行的序型是 $P(\underline2)=\underline5$。点 $b_{\underline0}$ 的下标 $\underline0$ 表示它在第二块排第一。看整行，它前面依次有三个 $a$ 点，所以 $h_{\underline2}(b_{\underline0})=\underline3$。

在有限例子里，数一数前面的点就能得到编号。现在把两个新点依次接在通常次序的自然数后面。这两个新点的前驱段有同样多的点，都是可数无穷集。它们的序型分别是 $\omega$ 和 $S(\omega)$（即 $\omega+_{\mathrm{ord}}\underline1$）。第二段在所有自然数之后多了一个末点，正是刚接上的第一个新点。

**定理 SQ2.1（序数加法的拼接解释）。** 对任意序数 $\alpha,\beta$，都有

$$
\boxed{\operatorname{otp}(X_\beta,\prec)
=\alpha+_{\mathrm{ord}}\beta.}
$$

**证明思路。** 左边的 $P(\beta)$ 由拼接和取序型得到，构造它时没有用到加法。右边的 $A_\alpha(\beta)$ 由递归规则 $\Phi_\alpha$ 唯一确定。只要证明 $P$ 也满足这条规则，超限递归定理的唯一性就给出 $P=A_\alpha$。

## 4. 空块与末尾新增的点

**零步。** 当 $\beta=\underline0$ 时，$B_{\underline0}=\varnothing$。映射 $a_\xi\mapsto\xi$ 是从 $X_{\underline0}$ 到 $\alpha$ 的序同构，故

$$
P(\underline0)=\alpha.
$$

**后继步。** 由 $S(\beta)=\beta\cup\{\beta\}$，

$$
X_{S(\beta)}=X_\beta\cup\{b_\beta\}.
$$

容易混淆的是 $b_\beta$ 究竟在哪一步出现。$X_\beta$ 的第二块只包含下标严格小于 $\beta$ 的点，所以 $b_\beta$ 到了 $X_{S(\beta)}$ 才首次出现，并且排在所有旧点之后。

取序同构 $h:X_\beta\to P(\beta)$。保留旧点的编号，给新点分配序号 $P(\beta)$，即

$$
h'(x)=
\begin{cases}
h(x),&x\in X_\beta,\\
P(\beta),&x=b_\beta.
\end{cases}
$$

所有旧序号都属于 $P(\beta)$，所以新序号严格大于它们。这个扩展恰好给出到 $P(\beta)\cup\{P(\beta)\}$ 的序同构。于是

$$
P(S(\beta))=S(P(\beta)).
$$

## 5. 到了极限阶段，所有点都已出现

### 5.1 先看右参数为 ω 的情形

仍令 $\alpha=\underline3$。请沿着图中 $b_{\underline2}$ 所在的那一列往下看。它在 $X_{\underline2}$ 中还没有出现，从 $X_{\underline3}$ 开始就一直留在原位。

![固定第一块的三个点，逐次延长第二块。最下一行把所有有限阶段合在一起，右端的省略号表示第二块没有最后一个点。](/assets/blog/cardinal-arithmetic/order-sum-initial-segments.svg){loading=lazy decoding=async}

换成任意有限下标也是一样。每个 $b_{\underline n}$ 都已经属于 $X_{S(\underline n)}$，而 $S(\underline n)$ 仍然小于 $\omega$。第一块早在 $X_{\underline0}$ 就已完整出现。于是

$$
X_\omega=\bigcup_{n\in\mathbb N}X_{\underline n}.
$$

那么 $b_\omega$ 在哪里？它的下标 $\omega$ 不属于 $\omega$，所以它不在 $X_\omega$ 里。要等到 $X_{S(\omega)}$，才会在所有有限下标的点之后添上这个新点。

### 5.2 任意非零极限序数

设 $\lambda$ 是非零极限序数。先证明集合的等式

$$
\boxed{X_\lambda=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}X_\gamma.}
$$

若 $\gamma<_{\mathrm{ord}}\lambda$，则 $\gamma\subseteq\lambda$，故 $X_\gamma\subseteq X_\lambda$。这证明了右边包含于左边。

反过来，取 $x\in X_\lambda$。若 $x\in A$，则 $x\in X_{\underline0}$，且 $\underline0<_{\mathrm{ord}}\lambda$。若 $x=b_\xi$，则 $\xi<_{\mathrm{ord}}\lambda$，从而 $S(\xi)\leq_{\mathrm{ord}}\lambda$。因为 $\lambda$ 是极限序数，等号不成立，所以

$$
x=b_\xi\in X_{S(\xi)},\qquad
S(\xi)<_{\mathrm{ord}}\lambda.
$$

每个点都落在右边某个集合中，反向包含也成立。

这里正好能看出极限条件的作用。若把 $\lambda$ 换成后继序数 $S(\beta)$，所有更早的 $X_\gamma$ 都缺少最后一点 $b_\beta$，取并集也补不上它。

## 6. 从初段的并集到序型的上确界

还差一步。刚才的等式说的是带标签的点，而递归规则要求的是序数的等式

$$
P(\lambda)=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}P(\gamma).
$$

集合的并集未必保留这样的序型等式。例如，在 $a\prec b$ 中，$\{a\}$ 和 $\{b\}$ 的序型都是 $\underline1$。两个序型的并集仍为 $\underline1$，但两个单点集的并集却具有序型 $\underline2$。

我们的拼接多了一个关键条件。每个 $X_\gamma$ 都从 $X_\lambda$ 的起点开始，完整保留了截断位置之前的所有点。

本节固定一个非零极限序数 $\lambda$。第 3 节给每个 $\beta$ 都配了一个 $h_\beta$。现在取 $\beta=\lambda$，用的就是给整个 $X_\lambda$ 编号的映射

$$
h_\lambda:X_\lambda\longrightarrow P(\lambda).
$$

每个较早的 $X_\gamma$ 单独看也有自己的 $h_\gamma:X_\gamma\to P(\gamma)$。我们先把这些 $X_\gamma$ 放回 $X_\lambda$ 中，用同一个 $h_\lambda$ 去看各段在 $P(\lambda)$ 中占据哪些位置。

### 6.1 找到截断位置

**定义 SQ2.2（初段）。** 在良序集合 $(X,\prec)$ 中，若 $Y\subseteq X$ 满足

$$
\forall x\in Y,\ \forall y\in X,\quad
y\prec x\implies y\in Y,
$$

就称 $Y$ 是它的一个初段。

例如，在 $a\prec b\prec c\prec d$ 中，$\{a,b,c\}$ 是初段，$\{a,c\}$ 则漏掉了排在 $c$ 之前的 $b$。

任取 $\gamma<_{\mathrm{ord}}\lambda$。在 $X_\lambda$ 里找到点 $b_\gamma$。根据字典序，排在它之前的点包括整个第一块，以及第二块中下标严格小于 $\gamma$ 的所有点。恰好有

$$
\boxed{X_\gamma=\{x\in X_\lambda:x\prec b_\gamma\}.}
$$

例如，图中 $X_{\underline2}$ 正好在 $b_{\underline2}$ 之前截断。截断时保留它之前的所有点，排除它本身。

### 6.2 用同一个序同构给所有初段编号

先分清两种写法。小括号里的 $b_\gamma$ 是一个点，$h_\lambda(b_\gamma)$ 是它的编号。方括号里的 $X_\gamma$ 是一段点，$h_\lambda[X_\gamma]$ 收集这一段里所有点的编号。一般地，对 $Y\subseteq X_\lambda$，写作

$$
h_\lambda[Y]=\{h_\lambda(x):x\in Y\}.
$$

沿用第 5 节图里的 $\alpha=\underline3$、$\lambda=\omega$。在 $b_{\underline2}$ 之前，正好排着第 3 节表里的五个点。给这一段取像，得到五个编号组成的集合。截断点本身在整行的序号也可以直接读出。

$$
\begin{aligned}
h_\omega[X_{\underline2}]
  &=\{\underline0,\underline1,\underline2,\underline3,\underline4\}
    =\underline5,\\
h_\omega(b_{\underline2})&=\underline5.
\end{aligned}
$$

两次都得到 $\underline5$，因为冯·诺依曼序数 $\underline5$ 本身就是前五个序号组成的集合。

现在任取 $\gamma<_{\mathrm{ord}}\lambda$，记截断点的编号为 $\delta=h_\lambda(b_\gamma)$。我们来证明 $h_\lambda[X_\gamma]=\delta$。

先取 $\eta\in h_\lambda[X_\gamma]$。按像集的定义，有 $x\in X_\gamma$ 使 $h_\lambda(x)=\eta$。第 6.1 节告诉我们，$x$ 排在 $b_\gamma$ 之前。把这两个点送入 $h_\lambda$，先后关系给出 $h_\lambda(x)\in h_\lambda(b_\gamma)$，即 $\eta\in\delta$。

反过来，取 $\eta\in\delta$。这个 $\eta$ 在哪里能找到原像？因为 $\delta\in P(\lambda)$，而序数 $P(\lambda)$ 是传递集合，所以 $\delta\subseteq P(\lambda)$。于是 $\eta\in P(\lambda)$，属于 $h_\lambda$ 的目标序数。由满射性，存在 $x\in X_\lambda$ 使 $h_\lambda(x)=\eta$。由 $\eta\in\delta$ 可知 $h_\lambda(x)\in h_\lambda(b_\gamma)$。把第 3 节的等价式从右向左读，得到 $x\prec b_\gamma$。所以 $x\in X_\gamma$，从而 $\eta\in h_\lambda[X_\gamma]$。

两个方向合起来，截断点之前的编号恰好是 $\delta$ 的全体元素。

$$
h_\lambda[X_\gamma]=\{\eta\in P(\lambda):\eta\in\delta\}=\delta.
$$

把 $h_\lambda$ 限制在 $X_\gamma$ 上，并以算出的像集 $\delta$ 为目标，就得到限制映射

$$
h_\lambda\restriction X_\gamma:
(X_\gamma,\prec)\longrightarrow(\delta,\in).
$$

这个限制仍是单射，它取遍 $\delta$，而两个点之间的顺序仍由同一个等价式刻画。因此它是序同构。由代表 $X_\gamma$ 的序数的唯一性，$\delta=P(\gamma)$。这个限制也就是 $X_\gamma$ 自己的编号映射 $h_\gamma$。我们得到了下一步要用的等式

$$
\boxed{P(\gamma)=h_\lambda[X_\gamma]=h_\lambda(b_\gamma).}
$$

### 6.3 合并这些初段

第 5 节证明了 $X_\lambda$ 中的每个点都在某个 $X_\gamma$ 中。对所有这些点用同一个 $h_\lambda$ 取像，所有初段的像合在一起就覆盖 $h_\lambda[X_\lambda]$。由于 $h_\lambda$ 是满射，这个像就是 $P(\lambda)$。

再回忆序数的上确界。对一个由序数组成的集合，各项的并集就是它们的最小上界。这里 $\xi\leq_{\mathrm{ord}}\zeta$ 等价于 $\xi\subseteq\zeta$。并集包含每一项，因而是上界。任何序数上界也都包含每一项，便必然包含整个并集。[基础笔记 01 的定理 5](/blog/ordinal-numbers-foundations/#第一个无限序数与极限构造)

先用第 5 节的覆盖关系，再把每段的像换成第 6.2 节求出的 $P(\gamma)$，就有

$$
\begin{aligned}
P(\lambda)
  &=h_\lambda[X_\lambda]\\
  &=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}h_\lambda[X_\gamma]\\
  &=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}P(\gamma)\\
  &=\sup_{\gamma<_{\mathrm{ord}}\lambda}P(\gamma).
\end{aligned}
$$

这就验证了递归定义在非零极限阶段要求的那条等式。

## 7. 回到递归定义

把三步放在一起，$P$ 满足

$$
\begin{aligned}
P(\underline0)&=\alpha,\\
P(S(\beta))&=S(P(\beta)),\\
P(\lambda)&=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}P(\gamma)
\qquad(\lambda\text{ 为非零极限序数}).
\end{aligned}
$$

在最后一式中取 $g=P\restriction\lambda$，右边恰好就是 $\bigcup\operatorname{ran}(g)$。因此三式合起来等价于 $P(\beta)=\Phi_\alpha(P\restriction\beta)$。拼接与取唯一序型都可由集合论公式描述，故 $P$ 是可定义的序数值类函数。由[基础笔记 03 的定理 16](/blog/ordinal-transfinite-recursion/#超限递归定理及证明)的唯一性，

$$
\boxed{P(\beta)=A_\alpha(\beta)=\alpha+_{\mathrm{ord}}\beta.}
$$

定理 SQ2.1 得证。$\square$

现在可以回答开头的问题了。若在取上确界之后再取一次后继，就会给整个拼接额外添上一个最大元。在图中的例子里，这相当于提前放进了 $b_\omega$。真正的 $X_\omega$ 中，每一个点都已经出现在某个有限阶段，因此取上确界就够了。

回到主线阅读[基础笔记 04《序数加法的递归定义》](/blog/ordinal-addition/)，或回顾 [Side Quest 01 中下一个极限序数的构造](/blog/ordinal-limit-construction/)。
