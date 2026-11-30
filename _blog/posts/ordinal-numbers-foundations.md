---
title: "序数的集合论定义：从成员关系到超限顺序"
date: 2026-11-28
slug: ordinal-numbers-foundations
project: cardinal-arithmetic
tags: [集合论, 序数, 基数算术, 数学基础]
summary: "区分自然数记号与冯·诺依曼序数，从传递集合、严格良序和后继运算出发，建立序数的定义、比较关系及标准序型。"
---

# 序数的集合论定义：从成员关系到超限顺序

*基数算术的抽象代数结构与公理化研究 · 基础笔记 01*

本文的目标是从集合论的基本概念出发定义序数，并解释为什么任意良序集合可以用序数表示。我们尤其关注自然数记号与集合论对象之间的区别。暂不定义序数加法、乘法和指数运算，也不假设连续统假设（CH）或广义连续统假设（GCH）。背景理论采用 ZFC。

## 0. 理论背景：ZFC 公理系统

本文在 Zermelo–Fraenkel 集合论及选择公理（Zermelo–Fraenkel set theory with the Axiom of Choice，简称 ZFC）的框架下展开。ZFC 以一阶逻辑为基础，非逻辑基本关系为成员关系 $\in$（等号属于逻辑符号）。在标准 ZFC 中，所有对象都是集合；自然数、序数、函数等数学对象均可通过集合构造。

公理规定集合的基本性质以及哪些集合可以被构造。本文不展开公理的完整形式化表述，只列出后续证明所需的背景。

| 公理或公理模式 | 基本含义 |
| --- | --- |
| 外延公理（Extensionality） | 两个集合相等，当且仅当它们具有完全相同的元素。 |
| 配对公理（Pairing） | 给定集合 $a,b$，存在集合 $\{a,b\}$；特别地，取 $a=b$ 可构造单元素集合 $\{a\}$。 |
| 并集公理（Union） | 对任意集合 $A$，存在由 $A$ 的各元素的全部元素组成的集合 $\bigcup A$。 |
| 幂集公理（Power Set） | 对任意集合 $A$，存在由其全部子集组成的集合 $\mathcal P(A)$。 |
| 无穷公理（Infinity） | 存在集合 $I$，使得 $\varnothing\in I$，且 $x\in I\Rightarrow x\cup\{x\}\in I$。 |
| 分离公理模式（Separation） | 对已有集合 $A$，可以按一阶公式 $\varphi$ 筛选元素，得到子集 $\{x\in A:\varphi(x)\}$。 |
| 替换公理模式（Replacement） | 若一阶公式为集合 $A$ 中每个元素唯一确定一个集合，则这些对应结果也组成一个集合。 |
| 正则公理（Foundation） | 任意非空集合 $A$ 都有元素 $x\in A$ 满足 $x\cap A=\varnothing$。 |
| 选择公理（Choice） | 对任意由非空集合组成的集合族，存在一个从每个成员集合中选取一个元素的选择函数。 |

这里按九组公理或公理模式列出 ZFC。分离与替换是公理模式，而非各自仅有一条公理；空集公理在一些教材中单独列出，在这里可以由无穷公理与分离公理推出。因此，不同教材列出的公理数量可能不同。

### 0.1 本文如何使用这些公理

- **构造有限序数（第 4 节）：** 配对公理与并集公理保证后继集合 $S(\alpha)=\alpha\cup\{\alpha\}$ 的存在；外延公理用于判断集合相等。
- **比较序数（第 5 节）：** 分离公理保证交集与差集的存在；外延公理用于由相互包含推出集合相等。
- **构造无限序数与上确界（第 6 节）：** 无穷公理保证归纳集存在，分离公理用于构造最小归纳集 $\omega$，并集公理用于构造序数的上确界。本文还利用正则公理证明有关成员关系的良序性。
- **良序的标准化（第 7 节）：** 使用良基递归定理；替换公理模式是建立一般集合递归、收集递归结果的重要基础。本文将该递归定理作为已知结果，不从公理重新证明。

选择公理不是本文序数定义及上述定理所必需的：给定一个良序集合，将它表示为唯一序数并不要求选择公理。但后续研究任意集合的基数时，通常会利用与选择公理等价的良序定理（每个集合都可以赋予良序）。

特别需要注意，ZFC 不允许仅凭某个性质就断言所有满足该性质的对象组成一个集合。例如，分离公理要求先有一个集合 $A$，再从中筛选元素。这也是后续讨论全体序数 $\mathrm{Ord}$ 与全体基数 $\mathrm{Card}$ 时必须区分集合与真类的原因。

## 1. 记号约定

普通的数学表述往往直接以 $0,1,2,\ldots$ 表示冯·诺依曼序数。为了避免在构造过程中混淆数字、集合及其元素，本文暂时采用如下记号：

| 记号 | 含义 |
| --- | --- |
| $0,1,2,\ldots$ | 熟悉的自然数记号，仅在元语言中用于辅助编号 |
| $\underline{0},\underline{1},\underline{2},\ldots$ | 由集合论构造的有限序数 |
| $\alpha,\beta,\gamma$ | 一般序数 |
| $\omega$ | 第一个无限序数 |
| $x\in A$ | $x$ 是集合 $A$ 的元素 |
| $A\subseteq B$ | $A$ 是 $B$ 的子集 |
| $A\subsetneq B$ | $A$ 是 $B$ 的真子集 |
| $<_{\mathrm{ord}}$ | 序数的严格大小关系 |
| $S(\alpha)$ | 序数的后继 |
| $\operatorname{otp}(X,\prec)$ | 良序集合 $(X,\prec)$ 的标准序型（order type） |

下划线只是本文的区分记号，并非集合论中的额外运算。在通常的 ZFC 自然数模型中，有限冯·诺依曼序数本身就是自然数；这里暂时不混用二者的记号，以便清楚呈现构造的逻辑顺序。

## 2. 基础概念

### 2.1 传递集合（Transitive Set）

**定义 1.** 集合 $A$ 称为传递集合，当且仅当

$$
\forall x\in A,\quad x\subseteq A.
$$

等价地，对任意集合 $x,y$，

$$
x\in y\land y\in A\implies x\in A.
$$

也就是说，集合中元素的元素仍然属于原集合。

例如，$A=\{\varnothing,\{\varnothing\}\}$ 是传递集合，因为 $\varnothing\subseteq A$，且 $\{\varnothing\}\subseteq A$。

相反，$B=\{\{\varnothing\}\}$ 不是传递集合，因为

$$
\varnothing\in\{\varnothing\}\in B,
\qquad \varnothing\notin B.
$$

### 2.2 严格良序（Strict Well-order）

**定义 2.** 设 $X$ 是集合，$\prec$ 是 $X$ 上的二元关系。如果它满足以下条件，就称 $\prec$ 为严格良序：

1. 非自反性：对任意 $x\in X$，$x\not\prec x$。
2. 传递性：若 $x\prec y$ 且 $y\prec z$，则 $x\prec z$。
3. 完全可比较性：对任意不同的 $x,y\in X$，有 $x\prec y$ 或 $y\prec x$。
4. 最小元素存在性：对任意非空子集 $Y\subseteq X$，存在 $m\in Y$，使得对所有 $y\in Y$，$m=y$ 或 $m\prec y$。

前三条定义严格全序，第四条是良序的额外要求。良序并不要求每个元素都有直接后继或直接前驱，也不要求整个集合有最大元素。

例如，通常顺序下的自然数是良序；通常顺序下的整数不是良序，因为整数集合没有最小元素。

## 3. 冯·诺依曼序数的定义

**定义 3.** 一个集合 $\alpha$ 称为冯·诺依曼序数（von Neumann ordinal），当且仅当：

- $\alpha$ 是传递集合；
- 成员关系 $\in$ 限制在 $\alpha$ 上构成严格良序。

第二个条件的意思是，在 $\alpha$ 的元素之间直接规定

$$
x\prec y\iff x\in y,\qquad x,y\in\alpha,
$$

并要求该关系满足定义 2。

因此，序数的定义并不依赖已经定义的数字、算术或基数。它首先是具有特定成员结构的集合。

**定理 1.** 序数的每一个元素仍然是序数。

证明：设 $\alpha$ 是序数，$x\in\alpha$。由传递性，$x\subseteq\alpha$，因此 $\in$ 在 $x$ 上的限制仍然是严格良序。若 $z\in y\in x$，则 $x,y,z\in\alpha$；利用 $\in$ 在 $\alpha$ 上的传递性得到 $z\in x$。故 $x$ 也是传递集合，从而是序数。证毕。

## 4. 后继运算与有限序数

**定义 4.** 对任意序数 $\alpha$，定义其后继为

$$
S(\alpha):=\alpha\cup\{\alpha\}.
$$

这只是集合操作，不依赖加法。原集合的元素全部保留，并且原集合本身作为一个新元素加入其中。

**定理 2.** 空集是序数；如果 $\alpha$ 是序数，则 $S(\alpha)$ 也是序数。

证明：空集的传递性与良序条件均平凡成立。对 $S(\alpha)$，任意元素 $x$ 要么属于 $\alpha$，要么就是 $\alpha$，因此总有 $x\subseteq S(\alpha)$，故它是传递集合。

又由正则公理可知 $\alpha\notin\alpha$，且对每个 $x\in\alpha$，有 $x\in\alpha$ 而不可能有 $\alpha\in x$（否则由传递性推出 $\alpha\in\alpha$），所以新元素 $\alpha$ 在成员关系下是唯一新增的最大元素。给良序添加一个最大元素仍然得到良序：任一非空子集若含原有元素，就从这些元素中取最小者；否则它只有新元素。因此 $S(\alpha)$ 是序数。证毕。

从空集反复执行后继运算：

$$
\begin{aligned}
\underline{0}&:=\varnothing,\\
\underline{1}&:=S(\underline{0})=\{\varnothing\},\\
\underline{2}&:=S(\underline{1})=\{\underline{0},\underline{1}\},\\
\underline{3}&:=S(\underline{2})=\{\underline{0},\underline{1},\underline{2}\},\\
\underline{4}&:=S(\underline{3})=\{\underline{0},\underline{1},\underline{2},\underline{3}\}.
\end{aligned}
$$

例如，将 $\underline{2}$ 和 $\underline{3}$ 中的缩写完全展开：

$$
\begin{aligned}
\underline{2}&=\{\varnothing,\{\varnothing\}\},\\
\underline{3}&=\{\varnothing,\{\varnothing\},\{\varnothing,\{\varnothing\}\}\}.
\end{aligned}
$$

这里的元素全部是集合，而不是预先存在的数值标签。对普通自然数编号 $n$，$\underline{n}$ 表示从空集执行 $n$ 次后继得到的集合。

## 5. 序数的比较关系

**定义 5.** 对序数 $\alpha,\beta$，定义

$$
\alpha<_{\mathrm{ord}}\beta\iff\alpha\in\beta.
$$

相应地，$\alpha\leq_{\mathrm{ord}}\beta$ 表示 $\alpha<_{\mathrm{ord}}\beta$ 或 $\alpha=\beta$。

例如，$\underline{2}\in\underline{3}$，所以 $\underline{2}<_{\mathrm{ord}}\underline{3}$。这里的比较由成员关系决定，不是通过计数定义的。

由定理 1 与定义 5，立即得到

$$
\alpha=\{\beta\in\mathrm{Ord}:\beta<_{\mathrm{ord}}\alpha\},
$$

其中 $\mathrm{Ord}$ 表示全体序数的类。因此，每个序数恰好由所有比它小的序数组成。

### 5.1 成员关系与真子集关系的等价性

**定理 3.** 对任意序数 $\alpha,\beta$，

$$
\alpha<_{\mathrm{ord}}\beta
\iff\alpha\in\beta
\iff\alpha\subsetneq\beta.
$$

证明：第一组等价是定义。若 $\alpha\in\beta$，则由 $\beta$ 的传递性得到 $\alpha\subseteq\beta$，且由于序数不属于自身，$\alpha\neq\beta$，因此 $\alpha\subsetneq\beta$。

反过来，假设 $\alpha\subsetneq\beta$。令 $m$ 为非空差集 $\beta\setminus\alpha$ 在成员关系下的最小元素。

对任意 $y\in m$，由 $m\in\beta$ 和传递性有 $y\in\beta$。如果 $y\notin\alpha$，那么 $y$ 就是差集中比 $m$ 更小的元素，矛盾。因此 $m\subseteq\alpha$。

对任意 $x\in\alpha$，由于 $x,m\in\beta$ 且 $x\neq m$，由完全可比较性可知 $x\in m$ 或 $m\in x$。后一种情况将由 $\alpha$ 的传递性推出 $m\in\alpha$，矛盾。所以 $x\in m$，即 $\alpha\subseteq m$。

因此 $m=\alpha$。再由 $m\in\beta$ 得到 $\alpha\in\beta$。证毕。

### 5.2 任意两个序数都可以比较

**定理 4.** 对任意序数 $\alpha,\beta$，下列三种情况恰有一种成立：

$$
\alpha\in\beta,\qquad \alpha=\beta,\qquad \beta\in\alpha.
$$

证明：令 $\delta=\alpha\cap\beta$。它是传递集合，且成员关系是从 $\alpha$ 上继承的严格良序，因此 $\delta$ 是序数。

若 $\delta$ 同时是真子集于 $\alpha$ 和 $\beta$，由定理 3 得 $\delta\in\alpha$ 且 $\delta\in\beta$，从而 $\delta\in\delta$，矛盾。

因此 $\delta=\alpha$ 或 $\delta=\beta$，即两个序数必然具有包含关系。结合定理 3，得到上述三种情况之一；由于序数的成员关系非自反且无二元循环，三种情况互斥。证毕。

## 6. 第一个无限序数与极限构造

一个集合 $I$ 称为归纳集（inductive set），如果 $\varnothing\in I$，且 $x\in I$ 蕴含 $x\cup\{x\}\in I$。无穷公理保证至少存在一个归纳集。

从一个归纳集出发，利用分离公理取得其中属于每一个归纳集的元素，得到最小归纳集 $\omega$。由最小性可得通常的数学归纳原理：任何包含空集且对后继封闭的 $\omega$ 的子集都等于 $\omega$。

因此我们可以直观地写成

$$
\omega=\{\underline{0},\underline{1},\underline{2},\ldots\}.
$$

由归纳原理和定理 2，$\omega$ 的元素都是序数；再次归纳可知每个 $x\in\omega$ 都满足 $x\subseteq\omega$。由定理 4，成员关系在 $\omega$ 上全序，而正则公理保证任一非空子集具有成员关系下的最小元。因此 $\omega$ 本身是序数。它是第一个无限序数（这里使用了有限集合的标准理论）。

对于任意有限序数 $\underline{n}$，有

$$
\underline{n}\in\omega,
\qquad\underline{n}<_{\mathrm{ord}}\omega.
$$

之后仍然可以继续执行后继构造：

$$
S(\omega)=\omega\cup\{\omega\},
$$

$$
S(S(\omega))=\omega\cup\{\omega,S(\omega)\}.
$$

它们之间的关系为

$$
\omega<_{\mathrm{ord}}S(\omega)<_{\mathrm{ord}}S(S(\omega)).
$$

这里仍未定义序数加法，因此不以 $\omega+1$ 或 $\omega+2$ 作为构造的依据。

**定义 6.** 非零且不等于任何序数后继的序数，称为极限序数（limit ordinal）。例如 $\omega$。

**定理 5.** 对任意由序数组成的集合 $C$，其并集 $\bigcup C$ 仍是序数，并且是 $C$ 的序数上确界。

**证明。** 令 $\delta:=\bigcup C$。由并集公理，$\delta$ 是集合，且

$$
\forall x\,
\bigl(x\in\delta\iff
\exists\gamma\,(\gamma\in C\land x\in\gamma)\bigr).
\tag{1}
$$

已知 $C$ 的每个元素都是序数。我们首先依据定义 3 证明 $\delta$ 是序数，再证明它是最小上界。

为便于逐步核对，以下各步骤均使用同一个有限实例：

$$
C=\{\underline{1},\underline{2},\underline{3}\},
\qquad
\delta=\{\underline{0},\underline{1},\underline{2}\}.
$$

此实例只用于说明推导，以下一般性证明并不假定 $C$ 有限或存在最大元素。

**第一步：证明 $\delta$ 是传递集合。**

根据定义 1，待证

$$
\forall x\forall y\,
((x\in\delta\land y\in x)\Rightarrow y\in\delta).
$$

任取集合 $x,y$，假设 $x\in\delta$ 且 $y\in x$。由 (1)，存在 $\gamma\in C$ 满足 $x\in\gamma$。固定这样一个 $\gamma$。

由于 $\gamma\in C$，根据定理的假设，$\gamma$ 是序数。由定义 3，$\gamma$ 是传递集合；展开定义 1：

$$
\forall u\forall v\,
((u\in\gamma\land v\in u)\Rightarrow v\in\gamma).
$$

令 $u=x,\ v=y$，由 $x\in\gamma$ 且 $y\in x$ 得到 $y\in\gamma$。于是

$$
\gamma\in C\land y\in\gamma
\Rightarrow
\exists B\,(B\in C\land y\in B).
$$

再次使用 (1)，得到 $y\in\delta$。由 $x,y$ 的任意性，$\delta$ 是传递集合。

实例：取 $x=\underline{1},\ y=\underline{0},\ \gamma=\underline{2}$。因为 $\underline{1}\in\underline{2}$ 且 $\underline{0}\in\underline{1}$，由 $\underline{2}$ 的传递性得到 $\underline{0}\in\underline{2}$。又因为 $\underline{2}\in C$，根据并集定义，$\underline{0}\in\delta$。

**第二步：证明 $\delta$ 的每个元素都是序数。**

任取 $x\in\delta$。由 (1)，存在 $\gamma\in C$ 满足 $x\in\gamma$。因为 $\gamma$ 是序数，由定理 1 得到 $x$ 也是序数。故 $\delta$ 的所有元素均为序数。

实例：$\underline{2}\in\delta$，因为 $\underline{2}\in\underline{3}$ 且 $\underline{3}\in C$。根据定理 1，$\underline{2}$ 是序数。

注意，此时我们尚未证明 $\delta$ 本身是序数。

**第三步：证明成员关系在 $\delta$ 上构成严格全序。**

按照定义 2，需分别验证非自反性、关系的传递性和完全可比较性。

（a）非自反性。任取 $x\in\delta$。由第二步，$x$ 是序数。对序数 $x,x$ 应用定理 4，因为 $x=x$ 成立，故 $x\notin x$。由任意性得到

$$
\forall x\in\delta,\quad x\notin x.
$$

实例：$\underline{2}=\{\underline{0},\underline{1}\}$，故 $\underline{2}\notin\underline{2}$。

（b）传递性。任取 $x,y,z\in\delta$，假设 $x\in y$ 且 $y\in z$。由第二步，$z$ 是序数，故由定义 3 和定义 1，

$$
\forall u\forall v\,
((u\in z\land v\in u)\Rightarrow v\in z).
$$

令 $u=y,\ v=x$，得到 $x\in z$。因此

$$
\forall x,y,z\in\delta,\quad
(x\in y\land y\in z)\Rightarrow x\in z.
$$

实例：由 $\underline{0}\in\underline{1}$、$\underline{1}\in\underline{2}$ 和 $\underline{2}$ 的传递性，得到 $\underline{0}\in\underline{2}$。

这里要区分第一步的集合传递性与本步的关系传递性：前者要求 $y\in x\in\delta\Rightarrow y\in\delta$；后者要求 $\delta$ 中任意三个元素满足 $x\in y\in z\Rightarrow x\in z$。

（c）完全可比较性。任取 $x,y\in\delta$ 且 $x\ne y$。由第二步，两者均为序数。根据定理 4，$x\in y$、$x=y$、$y\in x$ 恰有一种成立。排除 $x=y$，得到

$$
\forall x,y\in\delta,\quad
x\ne y\Rightarrow(x\in y\lor y\in x).
$$

实例：$\underline{1}\in\underline{2}$，而 $\underline{1}\ne\underline{2}$ 且 $\underline{2}\notin\underline{1}$。

综上，成员关系在 $\delta$ 上构成严格全序。

**第四步：证明任意非空子集存在最小元。**

根据定义 2，待证

$$
\forall A\subseteq\delta,\quad
A\ne\varnothing\Rightarrow
\exists m\in A\,\forall x\in A\,(x=m\lor m\in x).
$$

任取非空集合 $A\subseteq\delta$。正则公理断言

$$
\forall A\,
\bigl(A\ne\varnothing\Rightarrow
\exists m\,(m\in A\land m\cap A=\varnothing)\bigr).
$$

因此存在 $m\in A$ 满足 $m\cap A=\varnothing$。固定一个这样的 $m$。展开交集为空的条件：

$$
\begin{aligned}
m\cap A=\varnothing
&\iff\neg\exists x\,(x\in m\land x\in A)\\
&\iff\forall x\,(x\in A\Rightarrow x\notin m).
\end{aligned}
$$

任取 $x\in A$。由于 $A\subseteq\delta$ 且 $m\in A$，所以 $x,m\in\delta$。根据第三步的严格全序性，

$$
x\in m\lor x=m\lor m\in x.
$$

但由 $m\cap A=\varnothing$ 已知 $x\notin m$，故 $x=m$ 或 $m\in x$。由 $x$ 的任意性，

$$
m\in A\land\forall x\in A\,(x=m\lor m\in x).
$$

这正是 $m$ 为 $A$ 的最小元的定义。由 $A$ 的任意性，最小元存在性得证。

实例：取 $A=\{\underline{1},\underline{2}\}\subseteq\delta$。分别计算

$$
\begin{aligned}
\underline{1}\cap A&=\varnothing,\\
\underline{2}\cap A&=\{\underline{1}\}.
\end{aligned}
$$

正则公理只要求**存在**满足条件的元素，并不要求每个元素都与 $A$ 的交集为空。在此例中，$m=\underline{1}$；结合成员关系的全序性，$\underline{1}$ 就是 $A$ 的最小元。若改取 $A=\{\underline{1},\underline{2},\underline{3}\}$（例如作为 $S(\underline{3})$ 的子集），仍有 $\underline{1}\cap A=\varnothing$，但 $\underline{2}\cap A=\{\underline{1}\}$、$\underline{3}\cap A=\{\underline{1},\underline{2}\}$。

正则公理在这里排除了非空子集中没有最小元的可能性；这一推导依赖于成员关系的严格全序性，并不适用于任意二元关系。

综合第三、第四步，成员关系在 $\delta$ 上构成严格良序。再结合第一步的集合传递性，根据定义 3，$\delta$ 是序数。

**第五步：证明 $\delta$ 是 $C$ 的上界。**

对任意两个序数 $\alpha,\beta$，根据定义 5 和定理 3，

$$
\alpha\leq_{\mathrm{ord}}\beta
\iff(\alpha\in\beta\lor\alpha=\beta)
\iff\alpha\subseteq\beta.
\tag{2}
$$

序数 $\delta$ 为 $C$ 的上界，按定义即

$$
\forall\gamma\in C,\quad
\gamma\leq_{\mathrm{ord}}\delta.
$$

任取 $\gamma\in C$，再任取 $x\in\gamma$。由

$$
\gamma\in C\land x\in\gamma
\Rightarrow\exists B\,(B\in C\land x\in B)
$$

和 (1) 得到 $x\in\delta$。因此

$$
\forall x\,(x\in\gamma\Rightarrow x\in\delta),
$$

即 $\gamma\subseteq\delta$。由于两者都是序数，由 (2) 得 $\gamma\leq_{\mathrm{ord}}\delta$。再由 $\gamma$ 的任意性，$\delta$ 是 $C$ 的上界。

实例：$\gamma=\underline{2}=\{\underline{0},\underline{1}\}$，而 $\delta=\{\underline{0},\underline{1},\underline{2}\}$，故 $\underline{2}\subseteq\delta$，从而 $\underline{2}\leq_{\mathrm{ord}}\delta$。

**第六步：证明 $\delta$ 是最小上界。**

上确界除了是上界，还必须不大于任何其他上界。待证

$$
\forall\eta\in\mathrm{Ord},\quad
\bigl((\forall\gamma\in C,\ 
\gamma\leq_{\mathrm{ord}}\eta)
\Rightarrow\delta\leq_{\mathrm{ord}}\eta\bigr).
$$

任取序数 $\eta$，假设 $\eta$ 为 $C$ 的上界。由 (2) 以及子集的定义，

$$
\begin{aligned}
&\forall\gamma\in C,\quad\gamma\leq_{\mathrm{ord}}\eta\\
\iff{}&\forall\gamma\in C,\quad\gamma\subseteq\eta\\
\iff{}&\forall\gamma\,
\bigl(\gamma\in C\Rightarrow
\forall y\,(y\in\gamma\Rightarrow y\in\eta)\bigr).
\end{aligned}
\tag{3}
$$

为证明 $\delta\subseteq\eta$，任取 $x\in\delta$。由 (1)，存在 $\gamma$ 满足 $\gamma\in C$ 且 $x\in\gamma$。将此 $\gamma$ 代入 (3)，得到

$$
\forall y\,(y\in\gamma\Rightarrow y\in\eta).
$$

令 $y=x$，由 $x\in\gamma$ 得 $x\in\eta$。由 $x$ 的任意性，

$$
\forall x\,(x\in\delta\Rightarrow x\in\eta),
$$

即 $\delta\subseteq\eta$。再由 (2)，得到 $\delta\leq_{\mathrm{ord}}\eta$。因为 $\eta$ 是任意一个序数上界，最小上界性质得证。

实例：选择上界 $\eta=\underline{4}$，则 $\underline{1},\underline{2},\underline{3}$ 均为 $\eta$ 的子集。若取 $x=\underline{2}\in\delta$，可取 $\gamma=\underline{3}\in C$ 满足 $x\in\gamma$。由 $\gamma\subseteq\eta$ 得 $x\in\eta$。对 $\delta$ 的任意元素同理，因此 $\delta\subseteq\eta$。

综合第五、六步，根据上确界的定义，

$$
\boxed{\sup C=\bigcup C}.
$$

证毕。

若 $C=\varnothing$，则 $\bigcup C=\underline{0}$；上述全称条件仍然成立，故其序数上确界为 $\underline{0}$。

**证明的关键与无限实例。** 最后两步实际上是一般集合论的性质：对于任意集合族 $C$ 和集合 $\eta$，

$$
\bigcup C\subseteq\eta
\iff
\forall\gamma\in C,\quad\gamma\subseteq\eta.
$$

并集是包含关系下的最小上界；定理 5 的序数特性在于，并集仍为序数，且序数的非严格比较关系等价于包含关系。

例如，取 $C=\{\underline{0},\underline{2},\underline{4},\ldots\}$，即所有偶数编号的有限序数组成的集合（可由分离公理从 $\omega$ 中取得）。对任意有限序数 $\underline{n}$，存在偶数编号 $2k>n$，使得 $\underline{n}\in\underline{2k}$ 且 $\underline{2k}\in C$。由 (1) 得 $\underline{n}\in\bigcup C$，因此 $\omega\subseteq\bigcup C$。反过来，任取 $x\in\bigcup C$，由 (1) 可知 $x$ 属于某个有限序数，所以 $x\in\omega$。故 $\bigcup C\subseteq\omega$。由外延公理得到

$$
\sup C=\bigcup C=\omega.
$$

这里 $C$ 不存在最大元素，且 $\omega\notin C$。这表明上确界并不一定是原集合的元素。

特别地，

$$
\omega=\bigcup_{n\in\mathbb N}\underline{n}.
$$

此处下标的 $n$ 只用于辅助编号；也可不依赖该记号，直接写成 $\omega=\bigcup\omega$。这是由 $\omega$ 的后继封闭性和传递性得到的。

## 7. 从任意良序集合回归标准序数

序数不仅是一类特殊集合，也是任意良序结构的标准代表。

**定理 6（良序表示定理）.** 任意集合大小的良序集合 $(X,\prec)$ 都与唯一一个序数 $(\alpha,\in)$ 序同构。

定义序同构为保持并反映严格顺序的双射，即

$$
x\prec y\iff f(x)\in f(y).
$$

利用良基递归定理，可以唯一构造函数

$$
f(x):=\{f(y):y\prec x\}.
$$

它将每个元素映射到其所有前驱的像所构成的集合。

证明概要：对 $x$ 作良序归纳。若所有前驱的像都是序数，则 $f(x)$ 的元素都是序数；由递归公式，它还是传递集合，因此借助定理 4 和正则公理可知 $f(x)$ 是序数。若 $y\prec x$，则 $f(y)\in f(x)$，故 $f(y)\neq f(x)$。由原顺序的完全可比较性，$f$ 单射且反映顺序。其值域是传递的序数集合，所以是序数，且 $f$ 到该值域是序同构。

若 $g:X\to\beta$ 是另一个到序数的序同构，则 $g(x)$ 恰好由所有 $g(y)$（$y\prec x$）组成，因而满足同一递归公式。递归的唯一性给出 $g=f$，故 $\beta=\operatorname{ran}(f)$。证毕（良基递归定理本身在此作为已知定理）。

### 7.1 有限实例

设 $X=\{a,b,c,d\}$，赋予良序

$$
b\prec d\prec a\prec c.
$$

按上述公式计算：

| 元素 | 前驱集合 | 标准序数像 |
| --- | --- | --- |
| $b$ | $\varnothing$ | $f(b)=\underline{0}$ |
| $d$ | $\{b\}$ | $f(d)=\underline{1}$ |
| $a$ | $\{b,d\}$ | $f(a)=\underline{2}$ |
| $c$ | $\{b,d,a\}$ | $f(c)=\underline{3}$ |

于是

$$
\operatorname{otp}(X,\prec):=\operatorname{ran}(f)
=\{\underline{0},\underline{1},\underline{2},\underline{3}\}
=\underline{4}.
$$

注意：标准化改变的是元素的表示方式，而非原有的顺序结构。$c$ 并没有变成数字 $3$；$f(c)$ 是其在标准序型中对应的集合 $\underline{3}$。

### 7.2 超越自然数编号

若良序集合的排列为

$$
a_0\prec a_1\prec a_2\prec\cdots\prec b,
$$

即所有 $a_n$ 均位于 $b$ 之前，那么

$$
f(a_n)=\underline{n},\qquad
f(b)=\{f(a_n):n\in\mathbb N\}=\omega.
$$

其标准序型为 $S(\omega)$，而不是 $\omega$。因此标准化不是用有限自然数编号的过程，而是用序数编号的过程。良序表示定理也适用于不可数的良序集合。

## 8. 小结与研究边界

本文的逻辑顺序为：

> ZFC 公理系统 → 集合与成员关系 → 传递集合、严格良序 → 序数 → 后继及比较 → 有限与无限序数 → 良序的标准化。

最重要的三个公式是

$$
\begin{aligned}
\alpha\text{ 是序数}&\iff\alpha\text{ 是由成员关系良序的传递集合},\\
S(\alpha)&=\alpha\cup\{\alpha\},\\
\alpha<_{\mathrm{ord}}\beta&\iff\alpha\in\beta\iff\alpha\subsetneq\beta.
\end{aligned}
$$

序数的构造与比较已经建立，但本文尚未定义序数的加法、乘法及指数运算。后续笔记将分别采用 $+_{\mathrm{nat}}$、$+_{\mathrm{ord}}$、$+_{\mathrm{card}}$ 等记号，并在证明不同运算之间的关系后才考虑简化记号。特别是，良序集合的有序拼接与其标准序型是两个不同层次的对象，不应在定义运算时混淆。

本文为经典集合论知识的学习与证明整理，不主张原创性。第 0 节概述了本文所依赖的集合论公理框架，其中良基递归定理及有限集合理论未在本文中从公理逐项证明。本文不要求选择公理，也不依赖 CH 或 GCH；并未尝试确定各定理所需的最弱公理系统。
