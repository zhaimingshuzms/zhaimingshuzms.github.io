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

根据[基础笔记 01 的良序表示定理](/blog/ordinal-numbers-foundations/#从任意良序集合回归标准序数)，每个良序集合都与唯一的序数序同构。记

$$
P(\beta):=\operatorname{otp}(X_\beta,\prec).
$$

也就是说，存在一个双射 $h:X_\beta\to P(\beta)$，使得

$$
x\prec y\iff h(x)\in h(y).
$$

在刚才的例子中，按顺序给五个点编号，就得到了这个双射。

| 拼接中的点 $x$ | $a_{\underline0}$ | $a_{\underline1}$ | $a_{\underline2}$ | $b_{\underline0}$ | $b_{\underline1}$ |
| --- | --- | --- | --- | --- | --- |
| 标准序号 $h(x)$ | $\underline0$ | $\underline1$ | $\underline2$ | $\underline3$ | $\underline4$ |

这里 $P(\underline2)=\underline5$。留意 $b_{\underline0}$ 的两个编号。它在第二块内部的下标是 $\underline0$，在整个良序中的序号却是 $\underline3$，恰好等于它前面那一段的序型。极限情形也会用到这个观察。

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

取序同构 $h:X_\lambda\to P(\lambda)$。对任意 $Y\subseteq X_\lambda$，记 $h[Y]=\{h(x):x\in Y\}$。下面计算一个初段的像。

$$
\begin{aligned}
h[X_\gamma]
&=\{h(x):x\in X_\lambda,\ x\prec b_\gamma\}\\
&=\{\eta\in P(\lambda):\eta\in h(b_\gamma)\}\\
&=h(b_\gamma).
\end{aligned}
$$

第二个等号成立，因为 $h$ 保持并反映顺序，且每个 $\eta\in P(\lambda)$ 都有原像。最后一个等号用到了序数的传递性。因为 $h(b_\gamma)\in P(\lambda)$，所以 $h(b_\gamma)\subseteq P(\lambda)$，它的元素一个也没有被漏掉。

再看限制映射 $h\restriction X_\gamma$。它把 $X_\gamma$ 序同构地映到 $h[X_\gamma]$，而上式已经说明这个像就是序数 $h(b_\gamma)$。由标准序型的唯一性，

$$
\boxed{P(\gamma)=h[X_\gamma]=h(b_\gamma).}
$$

这正是五点例子中观察到的规律。第二块里一个点在整个良序中的序号，等于这个点之前那一段的序型。

### 6.3 合并这些初段

现在可以使用第 5 节证明的覆盖关系。由于 $h$ 是满射，且同一个映射下并集的像等于各个像的并集，

$$
\begin{aligned}
P(\lambda)
&=h[X_\lambda]\\
&=h\left[\bigcup_{\gamma<_{\mathrm{ord}}\lambda}X_\gamma\right]\\
&=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}h[X_\gamma]\\
&=\bigcup_{\gamma<_{\mathrm{ord}}\lambda}P(\gamma)\\
&=\sup_{\gamma<_{\mathrm{ord}}\lambda}P(\gamma).
\end{aligned}
$$

最后一步是[基础笔记 01 的定理 5](/blog/ordinal-numbers-foundations/#第一个无限序数与极限构造)。至此，极限规则也得到了验证。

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
