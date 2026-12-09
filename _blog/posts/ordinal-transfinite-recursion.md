---
title: "超限归纳与超限递归：从集合函数到序数上的类函数"
date: 2026-12-02
slug: ordinal-transfinite-recursion
project: cardinal-arithmetic
tags: [集合论, 序数, 基数算术, 超限归纳, 超限递归, 数学基础]
summary: "从有序对、函数限制、相容性、替换公理及类函数出发，严格证明超限归纳原理与序数值超限递归定理，并区分极限阶段的函数合并与极限序数处的取值。"
---

# 超限归纳与超限递归：从集合函数到序数上的类函数

*基数算术的抽象代数结构与公理化研究 · 基础笔记 03*

在[第一篇](/blog/ordinal-numbers-foundations/)中，我们建立了冯·诺依曼序数的定义及比较关系；在[第二篇](/blog/ordinal-limit-structure/)中，我们研究了最小归纳集、序数上确界、后继与极限结构。现在需要回答一个更基础的问题：给出一条依赖此前函数值的规则，为什么一定存在唯一的函数满足它？

本文按照有序对、集合函数、函数限制与合并、替换公理、类函数、超限归纳、超限递归的依赖顺序展开。暂不定义序数加法、乘法或指数运算。

## 1. 记号与前置结论

沿用前两篇的记号。自然数编号与有限序数的区分仅用于辅助理解，并非在 ZFC 中引入另一类基本对象。

| 记号 | 含义 |
| --- | --- |
| $n,m$ | 元语言中的自然数编号 |
| $\underline n,\underline m$ | 对应的冯·诺依曼有限序数 |
| $\alpha,\beta,\gamma,\delta,\theta,\xi$ | 任意序数 |
| $\lambda$ | 非零极限序数 |
| $\omega$ | 最小无限序数 |
| $\mathrm{Ord}$ | 全体序数组成的真类 |
| $S(\alpha)$ | 序数后继 |
| $f,g,h$ | 函数 |
| $\operatorname{dom},\operatorname{ran}$ | 定义域、值域 |
| $f\restriction A$ | 函数在集合 $A$ 上的限制 |
| $\Phi$ | 预先给定的递归规则 |
| $\exists!$ | 存在且唯一 |
| $\land,\lor,\neg,\implies,\iff$ | 且、或、非、蕴含、当且仅当 |
| $:=$ | 定义为 |

此前已经证明：

$$
\alpha<_{\mathrm{ord}}\beta
\iff\alpha\in\beta
\iff\alpha\subsetneq\beta,
\qquad
\alpha\leq_{\mathrm{ord}}\beta\iff\alpha\subseteq\beta.
$$

$$
S(\alpha)=\alpha\cup\{\alpha\},
\qquad
\sup C=\bigcup C
$$

其中 $C$ 必须是由序数组成的集合。对于非零极限序数 $\lambda$，

$$
\bigcup\lambda=\lambda.
$$

任意序数恰好属于零序数、后继序数、非零极限序数三类。特别地，$\omega$ 是极限序数，但 $S(\omega)$ 是后继序数，并且以 $\omega$ 为最大元素。

以下定义及定理的编号分别承接前两篇，从定义 10、定理 11 开始。

## 2. 有序对的集合论定义

普通集合不记录排列顺序，因为 $\{x,y\}=\{y,x\}$。为了描述函数中的输入和输出，需要构造可以恢复两个分量的集合结构。

**定义 10（Kuratowski 有序对）.** 对任意集合 $x,y$，定义

$$
\langle x,y\rangle:=\{\{x\},\{x,y\}\}.
$$

配对公理保证 $\{x\}$ 与 $\{x,y\}$ 存在，再使用一次配对公理即可得到有序对；外延公理保证这些集合唯一。

例如，

$$
\begin{aligned}
\langle\underline1,\underline2\rangle
&=\{\{\underline1\},\{\underline1,\underline2\}\},\\
\langle\underline2,\underline1\rangle
&=\{\{\underline2\},\{\underline1,\underline2\}\}.
\end{aligned}
$$

这两个集合并不相等。

**定理 11（有序对的基本性质）.**

$$
\langle x,y\rangle=\langle u,v\rangle
\iff x=u\land y=v.
$$

证明：从右向左直接由定义成立。反过来，假设两个有序对相等。由于

$$
\bigcap\langle x,y\rangle=\{x\},
\qquad
\bigcap\langle u,v\rangle=\{u\},
$$

得到 $x=u$。这里的交集存在，因为有序对是非空集合，可以从其任一元素中通过分离公理筛选公共元素。

再对两个有序对取并集，得到

$$
\{x,y\}=\{u,v\}=\{x,v\}.
$$

若 $y=x$，则右侧只有一个元素，因此 $v=x=y$；若 $y\ne x$，则 $y\in\{x,v\}$ 迫使 $y=v$。故 $x=u$ 且 $y=v$。证毕。

这说明有序对虽然仍然是集合，却能唯一编码第一分量和第二分量。

## 3. 函数、定义域与值域

**定义 11（集合函数）.** 一个集合 $f$ 称为函数，当且仅当它的每个元素都是有序对，并且满足单值性：

$$
\forall x\forall y\forall z,\quad
(\langle x,y\rangle\in f\land\langle x,z\rangle\in f)
\implies y=z.
$$

例如，

$$
f=\{\langle\underline0,\underline3\rangle,
\langle\underline1,\underline5\rangle\}
$$

是函数，而 $\{\langle\underline0,\underline3\rangle,\langle\underline0,\underline5\rangle\}$ 不是函数。

对于函数 $f$，记号 $f(x)=y$ 表示 $\langle x,y\rangle\in f$。只有当 $x$ 属于定义域时，才有这样的唯一 $y$。

**定义 12（定义域和值域）.**

$$
\begin{aligned}
\operatorname{dom}(f)&:=\{x:\exists y\ (\langle x,y\rangle\in f)\},\\
\operatorname{ran}(f)&:=\{y:\exists x\ (\langle x,y\rangle\in f)\}.
\end{aligned}
$$

它们确实是集合：对集合 $f$ 连续两次使用并集公理，得到

$$
D:=\bigcup\bigcup f.
$$

由于 $\bigcup\langle x,y\rangle=\{x,y\}$，每个有序对的两个分量都属于 $D$。所以定义域和值域可以分别从 $D$ 中使用分离公理筛选得到，不需要假设任意性质所描述的对象都构成集合。

上述例子满足

$$
\operatorname{dom}(f)=\{\underline0,\underline1\}=\underline2,
\qquad
\operatorname{ran}(f)=\{\underline3,\underline5\}.
$$

**定义 13（序数值集合函数）.** 若集合函数 $g$ 的定义域为某个序数 $\theta$，且对每个 $x\in\theta$，$g(x)$ 都是序数，则称它为定义域为 $\theta$ 的序数值集合函数。

这个定义不要求 $g$ 单调，也不要求它满足某条递归规则。空函数同样满足定义，其定义域为零序数。

## 4. 函数的限制与合并

**定义 14（函数限制）.** 对任意集合函数 $f$ 与集合 $A$，定义

$$
f\restriction A:=\{\langle x,y\rangle\in f:x\in A\}.
$$

这里从已有集合 $f$ 中筛选有序对，因而分离公理保证其存在。由于原函数满足单值性，限制后的集合也满足单值性。

例如，设

$$
f=\{\langle\underline0,a\rangle,\langle\underline1,b\rangle,
\langle\underline2,c\rangle\}.
$$

因为 $\underline2=\{\underline0,\underline1\}$，

$$
f\restriction\underline2=
\{\langle\underline0,a\rangle,\langle\underline1,b\rangle\}.
$$

注意，限制在 $\underline2$ 上不包含 $\underline2$ 处的函数值。

**定理 12（函数限制的性质）.** 对任意集合函数 $f$ 和集合 $A,B$，

$$
\begin{aligned}
f\restriction A&\subseteq f,\\
\operatorname{dom}(f\restriction A)&=\operatorname{dom}(f)\cap A,\\
(f\restriction A)\restriction B&=f\restriction(A\cap B).
\end{aligned}
$$

证明：第一式来自分离构造。第二式由

$$
\begin{aligned}
x\in\operatorname{dom}(f\restriction A)
&\iff\exists y\ (\langle x,y\rangle\in f\restriction A)\\
&\iff(\exists y\ (\langle x,y\rangle\in f))\land x\in A\\
&\iff x\in\operatorname{dom}(f)\cap A
\end{aligned}
$$

及外延公理得到。第三式由

$$
\begin{aligned}
(f\restriction A)\restriction B
&=\{\langle x,y\rangle\in f:x\in A\land x\in B\}\\
&=f\restriction(A\cap B)
\end{aligned}
$$

得到。证毕。

若 $\gamma\leq_{\mathrm{ord}}\delta=\operatorname{dom}(f)$，则 $\gamma\subseteq\delta$，故 $\operatorname{dom}(f\restriction\gamma)=\gamma$。序数 $\gamma$ 的元素恰好是严格小于它的序数，所以该限制记录了 $\gamma$ 之前的全部函数值。

**定义 15（相容函数）.** 两个函数 $f,g$ 相容，当且仅当

$$
\forall x\in\operatorname{dom}(f)\cap\operatorname{dom}(g),
\quad f(x)=g(x).
$$

例如，$f=\{\langle\underline0,a\rangle\}$ 与 $g=\{\langle\underline0,a\rangle,\langle\underline1,b\rangle\}$ 相容。但若将 $g$ 的第一个输出改成 $c\ne a$，两个函数便不相容，其并集也不再是函数。定义域之间存在包含关系并不足以保证相容性。

**定理 13（相容函数的合并）.** 若 $\mathcal C$ 是一个由两两相容的集合函数组成的集合，则

$$
F:=\bigcup\mathcal C
$$

仍是集合函数，且

$$
\operatorname{dom}(F)=\bigcup_{g\in\mathcal C}\operatorname{dom}(g).
$$

证明：由并集公理，$F$ 是集合，其中每个元素均为有序对。若 $\langle x,y\rangle,\langle x,z\rangle\in F$，则存在 $g,h\in\mathcal C$ 使得

$$
\langle x,y\rangle\in g,\qquad \langle x,z\rangle\in h.
$$

由相容性，$y=g(x)=h(x)=z$，所以 $F$ 满足单值性。再利用并集定义：

$$
\begin{aligned}
x\in\operatorname{dom}(F)
&\iff\exists g\in\mathcal C\ \exists y\ (\langle x,y\rangle\in g)\\
&\iff\exists g\in\mathcal C\ (x\in\operatorname{dom}(g)).
\end{aligned}
$$

右侧正是所述定义域并集的成员条件。该定义域族可由替换公理（下一节）构成集合，也可用已有的 $\operatorname{dom}(F)$ 及分离公理验证。证毕。

特别地，若 $\mathcal C$ 中任意两个函数均满足 $g\subseteq h$ 或 $h\subseteq g$，则它们相容。这将在极限阶段使用。

## 5. 替换公理：如何收集无限多个对象

配对公理与并集公理足以构造有限多个给定集合的集合。例如，

$$
\{a,b,c\}=\bigcup\{\{a,b\},\{c\}\}.
$$

但一个有限证明不能通过无限次配对公理来构造无限集合。即使我们证明了对于每个输入都存在唯一的输出，也需要解释这些输出何以形成一个集合。

**替换公理模式（Axiom Schema of Replacement）.** 设 $A$ 为集合，$\varphi(x,y)$ 为一个 ZFC 一阶公式（允许固定的集合参数）。若

$$
\forall x\in A,\quad\exists!y\ \varphi(x,y),
$$

则存在集合 $B$，满足

$$
\forall y,\quad y\in B\iff\exists x\in A\ \varphi(x,y).
$$

即 $B$ 是所有对应输出组成的集合。这是替换公理的像集形式。之所以称为公理模式，是因为每个公式对应一个公理实例。

注意：输入范围必须是已存在的集合；公式必须唯一确定输出；不同输入允许对应同一输出；不需要事先存在一个记录该对应关系的集合函数。

### 5.1 例子：构造无穷多个有序对的集合

希望证明

$$
F=\{\langle x,S(x)\rangle:x\in\omega\}
$$

是一个集合。取已知集合 $A=\omega$，定义公式

$$
\varphi(x,p)\iff p=\langle x,S(x)\rangle.
$$

这不依赖待构造的 $F$。由配对公理、并集公理及外延公理，每个 $x\in\omega$ 唯一确定一个 $S(x)$ 及有序对 $p$。于是

$$
\forall x\in\omega,\quad\exists!p\ \varphi(x,p).
$$

由替换公理，

$$
F=\{\langle x,S(x)\rangle:x\in\omega\}
$$

存在。它满足单值性，因为若 $\langle x,y\rangle,\langle x,z\rangle\in F$，由定理 11 可知 $y=S(x)=z$。其定义域为 $\omega$，且后继封闭性保证其值均属于 $\omega$。

这个例子中还可以借助幂集与分离公理构造有界的函数图像；替换公理的关键价值在于一般情形下无须预先给出包含全部输出的集合。

## 6. 可定义类函数

在 ZFC 中，所有量化变量均表示集合。写作 $\mathcal A=\{x:P(x)\}$ 的可定义类只是用公式描述满足条件的集合，并不保证它本身是集合。

全体序数 $\mathrm{Ord}$ 是真类。若它是集合，则 $\sup\mathrm{Ord}$ 是序数，而其后继又是一个严格大于该上确界的序数，矛盾。

因此，不可能存在一个定义域为 $\mathrm{Ord}$ 的集合函数，否则由定义域的集合存在性可知 $\mathrm{Ord}$ 是集合。

**定义 16（可定义类函数）.** 对给定的可定义类 $\mathcal A,\mathcal B$，若某个 ZFC 公式 $\varphi(x,y)$ 满足

$$
\forall x\in\mathcal A,\quad\exists!y\in\mathcal B\ \varphi(x,y),
$$

则用 $F:\mathcal A\longrightarrow\mathcal B$ 表示由该公式确定的对应关系，并记 $F(x)=y$ 当且仅当 $\varphi(x,y)$（在指定定义域和值域范围内成立）。

这里的类函数记号只是公式的简写；不是把真类作为集合元素或量化变量。

例如，序数后继 $S:\mathrm{Ord}\longrightarrow\mathrm{Ord}$ 可以由 $y=x\cup\{x\}$ 定义，但其完整函数图像不可能是集合。

**定理 14（类函数的集合限制）.** 若 $F$ 是可定义类函数，$A$ 是包含于其定义域的集合，则

$$
F\restriction A=\{\langle x,F(x)\rangle:x\in A\}
$$

是定义域为 $A$ 的集合函数。

证明：对每个 $x\in A$，由定义公式唯一确定 $F(x)$，进而唯一确定有序对 $\langle x,F(x)\rangle$。替换公理保证这些有序对组成集合；由定理 11 和对应关系的单值性，所得集合是函数，定义域为 $A$。证毕。

所以定义在全体序数上的可定义类函数在任意固定序数 $\alpha$ 上的限制均为集合函数。这并不意味着全体序数上的函数图像也是集合。

## 7. 超限归纳原理

归纳用于证明命题，递归用于定义函数。前者是后者证明的基础。

**定理 15（超限归纳原理）.** 设 $P(\alpha)$ 为关于序数 $\alpha$ 的 ZFC 公式。若

$$
\forall\alpha\in\mathrm{Ord},\quad
\left[(\forall\beta\in\alpha,\ P(\beta))\implies P(\alpha)\right],
$$

则

$$
\forall\alpha\in\mathrm{Ord},\quad P(\alpha).
$$

证明：假设归纳条件成立，但结论不成立。取一个反例序数 $\theta$，即 $\neg P(\theta)$。从已存在的集合 $S(\theta)$ 中使用分离公理构造

$$
A=\{\beta\in S(\theta):\neg P(\beta)\}.
$$

由于 $\theta\in A$，故 $A$ 非空。又因为 $S(\theta)$ 是序数，成员关系在其上为严格良序，所以 $A$ 有最小元 $\mu$。因此 $\neg P(\mu)$。

任取 $\gamma\in\mu$。由 $S(\theta)$ 的传递性，$\gamma\in S(\theta)$。若 $\neg P(\gamma)$，则 $\gamma\in A$，且 $\gamma<_{\mathrm{ord}}\mu$，与 $\mu$ 为 $A$ 的最小元矛盾。

所以

$$
\forall\gamma\in\mu,\quad P(\gamma).
$$

应用归纳条件得到 $P(\mu)$，与 $\neg P(\mu)$ 矛盾。证毕。

注意，反例集合被限制在 $S(\theta)$ 内，避免了未经论证地将所有反例组成集合。

### 7.1 零、后继与极限三种情况

由序数三分类定理，以下三个条件足以证明归纳条件：

| 情况 | 需要证明 |
| --- | --- |
| 零序数 | $P(\underline0)$ |
| 后继序数 | 对任意 $\gamma$，$P(\gamma)\implies P(S(\gamma))$ |
| 非零极限序数 | 对任意 $\lambda$，$(\forall\gamma\in\lambda,\ P(\gamma))\implies P(\lambda)$ |

后继阶段也可以采用更一般的强归纳假设，即假设所有小于 $S(\gamma)$ 的序数均满足 $P$。

极限阶段允许假设所有严格小于 $\lambda$ 的序数都满足 $P$，并不是因为我们已经实际执行了无限多次证明，而是因为我们正在证明一个逻辑蕴含式：

$$
\underbrace{\forall\gamma\in\lambda,\ P(\gamma)}_{\text{假设}}
\implies
\underbrace{P(\lambda)}_{\text{结论}}.
$$

例如 $\lambda=\omega$ 时，这一假设覆盖每个有限序数上的命题，却不包含 $P(\omega)$ 本身。整个超限归纳仍然是有限的逻辑证明，良序性排除了最小反例。

## 8. 超限递归究竟在构造什么？

普通的初始值与后继规则可以确定有限序数上的函数值，但 $\omega$ 没有直接前驱。一个更一般的规则应当允许根据当前序数之前的全部函数值，唯一确定当前值。

### 8.1 输入函数与递归规则

定义可定义类

$$
\mathcal F:=\{g:g\text{ 是定义域为序数的序数值集合函数}\}.
$$

其中 $g$ 只是一个任意合法输入，与尚待构造的函数 $f$ 不必有任何关系。例如空函数，以及

$$
g=\{\langle\underline0,\underline3\rangle,
\langle\underline1,\underline5\rangle\}
$$

均属于 $\mathcal F$。

**定义 17（递归规则）.** 本文所说的递归规则是一个预先给定的可定义类函数

$$
\Phi:\mathcal F\longrightarrow\mathrm{Ord}.
$$

即给定任意 $g\in\mathcal F$，其输出 $\Phi(g)$ 是唯一确定的序数。

例如，可以定义

$$
\Phi(g):=S\left(\bigcup\operatorname{ran}(g)\right).
$$

对上面的具体输入，$\operatorname{ran}(g)=\{\underline3,\underline5\}$。由于 $\underline3\subseteq\underline5$，

$$
\begin{aligned}
\Phi(g)&=S(\bigcup\{\underline3,\underline5\})\\
&=S(\underline5)=\underline6.
\end{aligned}
$$

对空函数则有 $\Phi(\varnothing)=S(\varnothing)=\underline1$。值域是集合，且其每个元素均为序数，故上确界及其后继存在且唯一，说明该规则确实合法。

### 8.2 目标函数与递归规则的关系

我们希望构造 $f:\mathrm{Ord}\longrightarrow\mathrm{Ord}$，满足

$$
f(\alpha)=\Phi(f\restriction\alpha).
$$

三个核心符号必须区分：

| 符号 | 含义 |
| --- | --- |
| $g$ | $\Phi$ 的任意合法输入，一个集合函数 |
| $\Phi$ | 已经定义的规则，输入函数，输出序数 |
| $f$ | 尚待证明存在的目标类函数，输入序数，输出序数 |

对于给定的 $\alpha$，选择 $g=f\restriction\alpha$ 作为输入，再要求 $f(\alpha)=\Phi(g)$。因此 $\Phi$ 本身始终不变，只是每个阶段输入的集合函数不同。

### 8.3 从有限序数到无限序数的例子

仍取 $\Phi(g)=S(\bigcup\operatorname{ran}(g))$。暂时假设满足规则的 $f$ 存在，可以推导：

$$
\begin{aligned}
f(\underline0)&=\Phi(\varnothing)=\underline1,\\
f(\underline1)&=\Phi(\{\langle\underline0,\underline1\rangle\})=\underline2,\\
f(\underline2)&=\Phi(\{\langle\underline0,\underline1\rangle,
\langle\underline1,\underline2\rangle\})=\underline3.
\end{aligned}
$$

通过普通归纳得到 $f(\underline n)=\underline{n+1}$：零序数情况已证；若有限序数 $\underline n$ 处及之前的函数值均符合该公式，则限制在 $S(\underline n)$ 上的值域有最大元 $\underline{n+1}$，其并集为该最大元，再取后继即得到 $\underline{n+2}$。这是一项关于此前全部有限序数的归纳。

到了 $\omega$，输入是

$$
g=f\restriction\omega
=\{\langle\underline0,\underline1\rangle,
\langle\underline1,\underline2\rangle,\ldots\}.
$$

其值域为所有非零有限序数，故

$$
\Phi(g)=S(\bigcup\operatorname{ran}(g))=S(\omega).
$$

但是以上只是推导假定存在的 $f$ 必须满足的取值，并未证明它存在。特别是，必须保证无限历史 $f\restriction\omega$ 可以作为合法集合函数存在。超限递归定理解决的正是存在性与唯一性问题，而不是某个特定的计算结果。

## 9. 超限递归定理及证明

**定理 16（超限递归定理，序数值版本）.** 给定一个由 ZFC 公式定义的类函数 $\Phi:\mathcal F\longrightarrow\mathrm{Ord}$，存在唯一的可定义类函数 $f:\mathrm{Ord}\longrightarrow\mathrm{Ord}$，满足

$$
\forall\alpha\in\mathrm{Ord},\quad f(\alpha)=\Phi(f\restriction\alpha).
$$

每个限制 $f\restriction\alpha$ 都是集合函数。

严格来说，这是对每个定义 $\Phi$ 的合法一阶公式（允许固定集合参数）的定理模式，而不是在 ZFC 内部直接量化任意类函数。本文只证明序数值版本。

### 9.1 证明策略：构造局部函数

定义公式 $\psi(\theta,g)$ 表示下列条件同时成立：

1. $g$ 是序数值集合函数；
2. $\operatorname{dom}(g)=\theta$；
3. $\forall\xi\in\theta,\ g(\xi)=\Phi(g\restriction\xi)$。

令

$$
P(\theta):=\exists!g\ \psi(\theta,g).
$$

如果这样的函数存在且唯一，就把它记作 $f_\theta$。这只是记号约定，不是提前假设它存在。

| 记号 | 数学对象 |
| --- | --- |
| $f_\theta$ | 定义域为 $\theta$ 的局部集合函数 |
| $f(\theta)$ | 目标类函数在 $\theta$ 处的取值，是一个序数 |
| $f_\omega$ | 包含所有有限序数处的有序对，不包含 $\omega$ 处的值 |
| $f_{S(\omega)}$ | 包含所有有限序数处及 $\omega$ 处的有序对 |

我们的第一目标是利用定理 15 证明 $\forall\theta\in\mathrm{Ord},\ P(\theta)$。

### 9.2 辅助引理：限制保留递归条件

若 $\psi(\delta,g)$ 且 $\gamma\leq_{\mathrm{ord}}\delta$，令 $h=g\restriction\gamma$。则 $\psi(\gamma,h)$。

证明：由定理 12，$\operatorname{dom}(h)=\gamma$，且 $h$ 的值仍为序数。任取 $\xi\in\gamma$，则 $\xi\subseteq\gamma\subseteq\delta$，因此

$$
\begin{aligned}
h\restriction\xi
&=(g\restriction\gamma)\restriction\xi\\
&=g\restriction(\gamma\cap\xi)=g\restriction\xi.
\end{aligned}
$$

由 $g$ 的递归条件，

$$
h(\xi)=g(\xi)=\Phi(g\restriction\xi)=\Phi(h\restriction\xi).
$$

故 $h$ 满足三个条件。证毕。

### 9.3 零序数阶段

令 $f_{\underline0}=\varnothing$。空集是定义域为 $\underline0$ 的函数，其递归条件因定义域为空而自动成立。任何定义域为空的集合函数都不包含有序对，只能是空集，所以它存在且唯一，即 $P(\underline0)$ 成立。

注意此时并未确定 $f(\underline0)$，只构造了空历史。

### 9.4 后继阶段

任取序数 $\gamma$，假设 $P(\gamma)$ 成立。于是存在唯一满足 $\psi(\gamma,f_\gamma)$ 的集合函数。由于 $f_\gamma\in\mathcal F$，可以取唯一序数 $y=\Phi(f_\gamma)$。

定义候选函数

$$
H=f_\gamma\cup\{\langle\gamma,\Phi(f_\gamma)\rangle\}.
$$

由配对与并集公理，$H$ 是集合。因为 $\gamma\notin\gamma=\operatorname{dom}(f_\gamma)$，新增有序对不与旧有序对冲突，故 $H$ 是序数值函数，且

$$
\operatorname{dom}(H)=\gamma\cup\{\gamma\}=S(\gamma).
$$

任取 $\xi\in S(\gamma)$。若 $\xi\in\gamma$，则新增有序对不影响 $H(\xi)$ 或 $H\restriction\xi$，所以

$$
H(\xi)=f_\gamma(\xi)
=\Phi(f_\gamma\restriction\xi)=\Phi(H\restriction\xi).
$$

若 $\xi=\gamma$，由 $H\restriction\gamma=f_\gamma$ 得

$$
H(\gamma)=\Phi(f_\gamma)=\Phi(H\restriction\gamma).
$$

因此 $\psi(S(\gamma),H)$。

为证明唯一性，设 $\psi(S(\gamma),h)$。由辅助引理，$\psi(\gamma,h\restriction\gamma)$，故归纳假设的唯一性推出 $h\restriction\gamma=f_\gamma$。再由递归条件，

$$
h(\gamma)=\Phi(h\restriction\gamma)=\Phi(f_\gamma).
$$

于是 $h=H$，所以 $P(S(\gamma))$ 成立，且可以记

$$
f_{S(\gamma)}=f_\gamma\cup\{\langle\gamma,\Phi(f_\gamma)\rangle\}.
$$

### 9.5 非零极限阶段

任取非零极限序数 $\lambda$。为了证明归纳条件，暂时假设

$$
\forall\gamma\in\lambda,\quad P(\gamma).
$$

我们的任务是推出 $P(\lambda)$，不是提前假设 $f_\lambda$ 存在。

**第一步：收集局部函数。**

由归纳假设，

$$
\forall\gamma\in\lambda,\quad \exists!g\ \psi(\gamma,g).
$$

因为 $\lambda$ 是集合，且 $\psi$ 是唯一确定输出的公式，替换公理保证

$$
\mathcal C_\lambda:=\{f_\gamma:\gamma\in\lambda\}
$$

是集合。这一步不需要预先构造全局函数 $f$。

**第二步：证明相容性。**

任取 $\gamma<_{\mathrm{ord}}\delta<_{\mathrm{ord}}\lambda$。由归纳假设，$f_\gamma,f_\delta$ 均存在且唯一。定义

$$
h:=f_\delta\restriction\gamma.
$$

辅助引理保证 $\psi(\gamma,h)$，即 $h$ 的定义域为 $\gamma$，值为序数，并满足同一递归条件。由于 $f_\gamma$ 也是满足 $\psi(\gamma,g)$ 的函数，而这种函数根据归纳假设唯一，因此

$$
f_\delta\restriction\gamma=f_\gamma.
$$

根据限制的定义，

$$
f_\gamma\subseteq f_\delta.
$$

例如在前述具体规则下，

$$
\begin{aligned}
f_{\underline2}&=\{\langle\underline0,\underline1\rangle,
\langle\underline1,\underline2\rangle\},\\
f_{\underline3}&=f_{\underline2}\cup
\{\langle\underline2,\underline3\rangle\}.
\end{aligned}
$$

较大的局部函数保留较小函数的全部有序对。一般情形下，这不是仅凭定义域包含关系得出的，而是由递归条件及唯一性保证的。因为任意两个序数可比较，$\mathcal C_\lambda$ 中的函数两两相容。

**第三步：构造极限函数。**

令

$$
H:=\bigcup\mathcal C_\lambda=\bigcup_{\gamma\in\lambda}f_\gamma.
$$

由并集公理及定理 13，$H$ 是集合函数；其所有值均来自序数值函数，所以仍为序数。其定义域满足

$$
\begin{aligned}
\operatorname{dom}(H)
&=\bigcup_{\gamma\in\lambda}\operatorname{dom}(f_\gamma)\\
&=\bigcup_{\gamma\in\lambda}\gamma
=\bigcup\lambda=\lambda.
\end{aligned}
$$

最后一个等号是第二篇证明的极限序数性质。

**第四步：验证递归条件。**

任取 $\xi\in\lambda$。由于 $\lambda$ 是极限序数，$S(\xi)\in\lambda$：事实上 $\xi<_{\mathrm{ord}}\lambda$ 推出 $S(\xi)\leq_{\mathrm{ord}}\lambda$，等号会使 $\lambda$ 成为后继序数，故严格小于。

所以 $f_{S(\xi)}\in\mathcal C_\lambda$，且 $f_{S(\xi)}\subseteq H$。二者都是函数，故在 $S(\xi)$ 上的取值一致，并且 $H\restriction\xi=f_{S(\xi)}\restriction\xi$。由归纳假设，

$$
\begin{aligned}
H(\xi)&=f_{S(\xi)}(\xi)\\
&=\Phi(f_{S(\xi)}\restriction\xi)\\
&=\Phi(H\restriction\xi).
\end{aligned}
$$

因为 $\xi$ 任意，$\psi(\lambda,H)$ 成立。

**第五步：验证唯一性。**

设另一函数 $h$ 满足 $\psi(\lambda,h)$。任取 $\gamma\in\lambda$，由辅助引理及归纳假设的唯一性，

$$
h\restriction\gamma=f_\gamma.
$$

对于 $h$ 的任一有序对 $\langle\xi,y\rangle$，有 $\xi\in\lambda$，于是 $S(\xi)\in\lambda$，且该有序对属于 $h\restriction S(\xi)$。反向包含显然成立，所以

$$
h=\bigcup_{\gamma\in\lambda}(h\restriction\gamma)
=\bigcup_{\gamma\in\lambda}f_\gamma=H.
$$

因此 $P(\lambda)$ 成立，并可以记

$$
f_\lambda=\bigcup_{\gamma\in\lambda}f_\gamma.
$$

### 9.6 例子：为什么在后继阶段才计算极限序数处的值？

仍用第 8 节的具体递归规则。有限阶段有

$$
\begin{aligned}
f_{\underline0}&=\varnothing,\\
f_{\underline1}&=\{\langle\underline0,\underline1\rangle\},\\
f_{\underline2}&=\{\langle\underline0,\underline1\rangle,
\langle\underline1,\underline2\rangle\}.
\end{aligned}
$$

在极限阶段，由替换公理、相容性与并集公理构造

$$
f_\omega=\bigcup_{\gamma\in\omega}f_\gamma
=\{\langle\underline0,\underline1\rangle,
\langle\underline1,\underline2\rangle,\ldots\}.
$$

其定义域为 $\omega$。由于 $\omega\notin\omega$，其中还没有 $\omega$ 处的函数值。

接下来，$S(\omega)$ 是后继序数。现在可以对整个已经存在的局部集合函数应用 $\Phi$：

$$
\Phi(f_\omega)=S\left(\bigcup\operatorname{ran}(f_\omega)\right)
=S(\omega).
$$

所以

$$
f_{S(\omega)}=f_\omega\cup\{\langle\omega,S(\omega)\rangle\}.
$$

| 局部函数的阶段 | 数学操作 |
| --- | --- |
| $\omega$：极限阶段 | 合并全部有限历史，不计算 $\omega$ 处的值 |
| $S(\omega)$：后继阶段 | 将 $f_\omega$ 输入 $\Phi$，再加入以 $\omega$ 为第一分量的有序对 |

这里的后继阶段指局部函数定义域的后继，而不是说被计算的输入 $\omega$ 自身是后继序数。计算 $\omega$ 处的值不需要寻找不存在的直接前驱，而是使用整个历史 $f_\omega$。

### 9.7 构造全局类函数并证明唯一性

由定理 15 及以上三种情况，已经证明

$$
\forall\theta\in\mathrm{Ord},\quad\exists!g\ \psi(\theta,g).
$$

现在利用辅助引理和全体局部函数的唯一性，可以得到

$$
\gamma\leq_{\mathrm{ord}}\delta
\implies f_\delta\restriction\gamma=f_\gamma.
$$

定义全局对应关系：

$$
f(\alpha)=y
\iff\exists g\,[\psi(S(\alpha),g)\land\langle\alpha,y\rangle\in g].
$$

因为满足 $\psi(S(\alpha),g)$ 的函数存在且唯一，并且 $\alpha\in S(\alpha)$，所以该公式为每个序数 $\alpha$ 唯一确定一个序数 $y$，从而定义可定义类函数。简记为

$$
f(\alpha):=f_{S(\alpha)}(\alpha).
$$

由定理 14，$f\restriction\alpha$ 是集合函数。任取 $\xi\in\alpha$，则 $S(\xi)\subseteq\alpha$，局部相容性给出

$$
f(\xi)=f_{S(\xi)}(\xi)=f_\alpha(\xi).
$$

二者定义域均为 $\alpha$，由外延公理，

$$
f\restriction\alpha=f_\alpha.
$$

于是

$$
\begin{aligned}
f(\alpha)&=f_{S(\alpha)}(\alpha)\\
&=\Phi(f_{S(\alpha)}\restriction\alpha)\\
&=\Phi(f_\alpha)=\Phi(f\restriction\alpha).
\end{aligned}
$$

这证明了全局递归条件。

最后，若另一可定义类函数 $F$ 满足同样的规则，则由定理 14，其限制 $F\restriction S(\alpha)$ 是集合函数。对每个 $\xi\in S(\alpha)$，该限制在 $\xi$ 之前的历史与 $F\restriction\xi$ 一致，故它满足 $\psi(S(\alpha),F\restriction S(\alpha))$。由局部函数唯一性，

$$
F\restriction S(\alpha)=f_{S(\alpha)}.
$$

因此 $F(\alpha)=f_{S(\alpha)}(\alpha)=f(\alpha)$。对所有序数都成立，即两个类函数描述同一对应关系。定理证毕。

## 10. 总结与研究边界

本文的逻辑路线为：

> 有序对 → 集合函数及限制 → 相容函数的并集 → 替换公理与可定义类函数 → 超限归纳 → 局部递归函数 → 全局超限递归定理。

超限归纳和超限递归的区别如下：

| | 超限归纳 | 超限递归 |
| --- | --- | --- |
| 研究对象 | 命题 $P(\alpha)$ | 函数 $f(\alpha)$ |
| 目的 | 证明命题对所有序数成立 | 证明满足规则的函数存在且唯一 |
| 基本依据 | 序数的严格良序性 | 超限归纳、替换与并集等公理 |

本篇直接使用外延、配对、并集、分离及替换公理；空集、$\omega$ 和序数的相关性质来自前置理论。选择公理并非本篇证明所需。超限归纳和超限递归都是定理，而不是新加入的公理。

本文只建立经典超限递归的序数值版本，不讨论一般集合值递归、任意良基关系上的递归或最弱公理系统，不主张原创性。

[基础笔记 04](/blog/ordinal-addition/) 将用超限递归定理定义序数加法，验证有限情形并计算加上 $\omega$ 的结果。[Side Quest 02](/blog/ordinal-order-sum/) 再从良序拼接出发，说明这个定义的含义。

上一篇：[序数的极限结构：从实无限到超限递归](/blog/ordinal-limit-structure/)。
