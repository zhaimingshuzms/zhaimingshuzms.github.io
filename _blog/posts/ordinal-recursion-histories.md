---
title: "Side Quest 04：超限递归定理的前提能否进一步弱化？"
date: 2026-12-22
slug: ordinal-recursion-histories
project: cardinal-arithmetic
tags: [集合论, 序数, 超限递归, 超限归纳, 类函数, Side Quest]
summary: "把此前所有函数值组成的集合直接当作下一项，会得到什么？这条规则在某些输入上连序数都给不出，却可以唯一地定义恒等函数。我们从这个例子出发，证明只要每段符合规则的历史都能唯一延伸一步，超限递归就能进行下去。"
---

# Side Quest 04：超限递归定理的前提能否进一步弱化？

*基数算术的抽象代数结构与公理化研究 · Side Quest 04*

*Transfinite Recursion on Compatible Histories*

## 1. 为什么要处理一段永远不会出现的历史？

在[基础笔记 06 第 2.2 节](/blog/ordinal-multiplication/#利用超限递归定理进行定义)中，我们固定左因子 $\alpha$，用规则 $\Psi_\alpha$ 定义序数乘法。验证规则时，有一个量词值得停下来想一想。

规则必须对**任意**序数值历史函数 $g$ 给出唯一的序数。

比如，取 $\alpha=\underline2$，给这条规则一段只有一项的历史

$$
g_*=\{\langle\underline0,\underline3\rangle\}.
$$

它的定义域是 $\underline1=S(\underline0)$。按乘法的后继规则，下一项为

$$
\Psi_{\underline2}(g_*)
=g_*(\underline0)+\underline2
=\underline3+\underline2
=\underline5.
$$

这个计算没有困难。奇怪的是，乘法的初始条件早已规定 $\underline2\cdot\underline0=\underline0$，而 $g_*$ 在第一项就写了 $\underline3$。无论往后递归多少步，这段历史都不会出现。

假如一条规则偏偏在这样的输入上给不出序数，我们还能用它定义函数吗？

### 1.1 试着直接取值域

考虑一条极其简单的规则。

> 把此前出现过的所有函数值收集成一个集合，用这个集合充当下一项。

写成公式，就是想让 $f$ 满足

$$
\boxed{f(\alpha)=\operatorname{ran}(f\restriction\alpha).}
$$

这里直接取值域。若此前只出现过 $\underline0$ 和 $\underline1$，下一项就是 $\{\underline0,\underline1\}=\underline2$。若再对这个集合取并集，得到的却是 $\underline1$。

先把刚才的 $g_*$ 交给这条规则。结果是

$$
\operatorname{ran}(g_*)=\{\underline3\}.
$$

由于 $\underline0\in\underline3$ 且 $\underline3\in\{\underline3\}$，但 $\underline0\notin\{\underline3\}$，这个集合不具有传递性，因而不是序数。因此，直接取值域的规则无法在所有输入上给出序数。

### 1.2 如果从空历史开始呢？

| 当前阶段 $\alpha$ | 此前出现过的值组成的集合 | 规则给出的 $f(\alpha)$ |
| --- | --- | --- |
| $\underline0$ | $\varnothing$ | $\underline0$ |
| $\underline1$ | $\{\underline0\}$ | $\underline1$ |
| $\underline2$ | $\{\underline0,\underline1\}$ | $\underline2$ |
| $\underline3$ | $\{\underline0,\underline1,\underline2\}$ | $\underline3$ |
| $\vdots$ | $\vdots$ | $\vdots$ |
| $\omega$ | $\{\underline0,\underline1,\underline2,\ldots\}$ | $\omega$ |
| $S(\omega)$ | $\omega\cup\{\omega\}$ | $S(\omega)$ |

到了 $\omega$，此前出现的每一个有限序数都被收进值域，恰好组成 $\omega$。再走一步，$\omega$ 自身第一次作为一个元素被收进来。

看起来这条规则在逐个写出序数自己。我们猜想 $f(\alpha)=\alpha$。不过，表格只能提示我们去证明什么。要保证在任意序数阶段都能继续，还需要弄清楚哪些历史值得检查。

## 2. 还没有全局函数，怎样判断一段历史能否出现？

回顾[基础笔记 03 第 8 节](/blog/ordinal-transfinite-recursion/#输入函数与递归规则)。我们用 $\mathcal F$ 表示所有满足下列条件的集合函数 $g$ 组成的类。

1. $\operatorname{dom}(g)$ 是一个序数。
2. 对每个 $\xi\in\operatorname{dom}(g)$，$g(\xi)$ 都是序数。

第二条只要求值域里的**每个元素**是序数。开头的 $g_*$ 就属于 $\mathcal F$，尽管它的值域本身不是序数。

[定理 16](/blog/ordinal-transfinite-recursion/#超限递归定理及证明)要求预先给出一个可定义类函数

$$
\Phi:\mathcal F\longrightarrow\mathrm{Ord}.
$$

由此得到唯一的可定义类函数 $f:\mathrm{Ord}\to\mathrm{Ord}$，使得

$$
f(\alpha)=\Phi(f\restriction\alpha).
$$

直觉上，只要规则在每个 $f\restriction\alpha$ 上有唯一的序数值就够了。困难在于，我们还在证明 $f$ 存在，手里哪来的 $f\restriction\alpha$ 呢？

### 2.1 把检查的方向倒过来

拿到一段已经写好的历史 $g$，我们可以逐项检查它。比如，想知道第三项是否写对，只需要取出前两项，看看规则是否允许接上已经写在第三个位置的值。

为此，引入一个关系 $R(g,y)$，表示给定历史 $g$ 后，规则允许下一项取序数 $y$。暂时允许某些输入没有可取的序数，也允许某些输入有多个选择。下文的 $R$ 由固定的 ZFC 一阶公式给出，可以带固定的集合参数。

**定义 SQ4.1（与规则相容的历史）。** 给定 $g\in\mathcal F$，记 $\theta=\operatorname{dom}(g)$。若

$$
\boxed{\forall\xi<\theta,\quad
R(g\restriction\xi,g(\xi)),}
$$

就称 $g$ 是一段与 $R$ 相容的历史，简记为 $g\in\mathcal H_R$。

这里的“相容”描述一段历史是否遵守给定规则。[基础笔记 03 定义 15](/blog/ordinal-transfinite-recursion/#函数的限制与合并)中两个函数相容，指它们在公共定义域上取值一致。

对直接取值域的规则，写作

$$
R(g,y)\iff y=\operatorname{ran}(g),
\qquad y\in\mathrm{Ord}.
$$

检查 $g_*$ 时，只需要看它唯一的一项。它之前的历史为 $g_*\restriction\underline0=\varnothing$，规则要求这一项等于 $\operatorname{ran}(\varnothing)=\underline0$，实际却写了 $\underline3$。因此

$$
g_*\in\mathcal F,\qquad g_*\notin\mathcal H_R.
$$

整个检查只用到了 $g_*$ 自身和关系 $R$，没有调用任何尚待构造的全局函数。

### 2.2 已经写对了哪些项，下一项又在哪里？

设 $\operatorname{dom}(g)=\theta$。把两个问题并排写出来，就能看到它们相差的恰好是一步。

| 问题 | 数学表达 |
| --- | --- |
| 已写下的每一项都符合规则吗？ | $\forall\xi<\theta,\ R(g\restriction\xi,g(\xi))$ |
| 在位置 $\theta$ 上能唯一地写下一个序数吗？ | $\exists!y\in\mathrm{Ord},\ R(g,y)$ |

第一行只检查严格小于 $\theta$ 的位置，第二行才决定 $\theta$ 处的值。若第二行成立，便可以把 $g$ 延长为

$$
g\cup\{\langle\theta,y\rangle\}.
$$

它的定义域是 $S(\theta)$。

特别地，空历史没有任何一项需要检查，所以 $\varnothing\in\mathcal H_R$。要求每段相容历史都能唯一延伸，已经包含了对初始值的要求。

相容历史的每个初段也相容。若 $\beta\leq\theta$，那么对于每个 $\xi<\beta$，都有

$$
(g\restriction\beta)\restriction\xi=g\restriction\xi,
\qquad
(g\restriction\beta)(\xi)=g(\xi).
$$

因此截短历史不会改变对保留下来的任何一项的检查结果。这正是[基础笔记 03 第 9.2 节](/blog/ordinal-transfinite-recursion/#辅助引理限制保留递归条件)用过的限制性质。

## 3. 只要求相容历史能够唯一延伸

**定理 SQ4.1（弱化前提的超限递归定理）。** 设 $R$ 是上文给定的可定义关系。若

$$
\boxed{
\forall g\in\mathcal H_R,\quad
\exists!y\in\mathrm{Ord},\ R(g,y),
}
$$

则存在唯一的可定义类函数 $f:\mathrm{Ord}\to\mathrm{Ord}$，使得

$$
\forall\alpha\in\mathrm{Ord},\quad
R(f\restriction\alpha,f(\alpha)).
$$

与定理 16 一样，这是对每个给定公式成立的定理模式。$\mathcal F$ 和 $\mathcal H_R$ 都是类记号。对 $g\in\mathcal H_R$ 的量化，可以直接展开为对满足定义 SQ4.1 的集合函数的量化。

### 3.1 在其余输入上暂时填零

**证明。** 我们仍然使用基础笔记 03 的定理 16。为了满足它的前提，先给每段不相容的历史指定一个输出。

$$
\widehat\Phi(g)=
\begin{cases}
\text{满足 }R(g,y)\text{ 的唯一序数 }y,
&g\in\mathcal H_R,\\[2mm]
\underline0,&g\in\mathcal F\setminus\mathcal H_R.
\end{cases}
$$

第一条分支由定理的假设保证。第二条分支固定为零。判断 $g\in\mathcal H_R$ 的条件已经写成了公式，所以 $\widehat\Phi$ 是定义在整个 $\mathcal F$ 上的可定义序数值类函数。

由定理 16，存在唯一的可定义类函数 $f:\mathrm{Ord}\to\mathrm{Ord}$，满足

$$
f(\alpha)=\widehat\Phi(f\restriction\alpha).
$$

现在需要证明，在构造这个 $f$ 的过程中，一次也不会用到临时填上的零。确切地说，即使某一步的结果恰好为零，也一定是第一条分支给出的。

### 3.2 为什么第二条分支永远不会用到？

对 $\alpha$ 作超限归纳，证明

$$
P(\alpha):\quad f\restriction\alpha\in\mathcal H_R.
$$

给定 $\alpha$，假设对所有 $\xi<\alpha$，$P(\xi)$ 成立。令 $g=f\restriction\alpha$。按照定义 SQ4.1，我们需要逐项检查 $g$。

任取 $\xi<\alpha$。由归纳假设，$f\restriction\xi\in\mathcal H_R$，所以计算

$$
f(\xi)=\widehat\Phi(f\restriction\xi)
$$

时用的是第一条分支。于是

$$
R(f\restriction\xi,f(\xi)).
$$

再将这一步放回 $g$ 中。由于

$$
g\restriction\xi
=(f\restriction\alpha)\restriction\xi
=f\restriction\xi,\qquad
g(\xi)=f(\xi),
$$

就得到了 $R(g\restriction\xi,g(\xi))$。这对每个 $\xi<\alpha$ 都成立，因此 $g\in\mathcal H_R$，即 $P(\alpha)$ 成立。

当 $\alpha=\underline0$ 时，上面的检查自动通过。当 $\alpha$ 是非零极限序数时，每个需要检查的位置依然严格小于 $\alpha$，同一段论证就够了。这里没有要求 $R$ 在极限阶段取上确界。

由超限归纳，对任意序数 $\alpha$ 都有 $f\restriction\alpha\in\mathcal H_R$。因此每一步都使用第一条分支，从而

$$
R(f\restriction\alpha,f(\alpha)).
$$

### 3.3 唯一性

假设另有一个可定义类函数 $u:\mathrm{Ord}\to\mathrm{Ord}$ 满足原关系。对于任意 $\alpha$，将 $u$ 已满足的递归条件限制到所有 $\xi<\alpha$，便有 $u\restriction\alpha\in\mathcal H_R$。

由相容历史上下一项的唯一性，

$$
u(\alpha)=\widehat\Phi(u\restriction\alpha).
$$

因此 $u$ 与 $f$ 都满足同一条补全后的递归规则。由定理 16 的唯一性，$u=f$。$\square$

现在也能看出，第二条分支填 $\underline0$、$\underline1$ 或 $\omega$ 都会得到同一个全局函数。

## 4. 相容的历史恰好是实际出现的历史吗？

我们最初想检查的是 $f\restriction\alpha$，后来改为检查 $\mathcal H_R$ 中的每个 $g$。这两个范围究竟相差多少？

**推论 SQ4.1。** 在定理 SQ4.1 的假设下，若 $f$ 为所得的全局函数，则

$$
\boxed{
\mathcal H_R
=\{f\restriction\alpha:\alpha\in\mathrm{Ord}\}.
}
$$

**证明。** 第 3.2 节已经证明了每个 $f\restriction\alpha$ 都属于 $\mathcal H_R$。反过来，任取 $g\in\mathcal H_R$，令 $\theta=\operatorname{dom}(g)$。我们要证明 $g=f\restriction\theta$。

假如两者不同，则由 $\theta$ 的良序性，非空集合

$$
\{\xi\in\theta:g(\xi)\ne f(\xi)\}
$$

有最小元 $\delta$。在第一次分歧之前，两条历史完全相同，即

$$
g\restriction\delta=f\restriction\delta.
$$

另一方面，$g$ 相容且 $f$ 满足递归关系，所以

$$
R(g\restriction\delta,g(\delta)),
\qquad
R(f\restriction\delta,f(\delta)).
$$

同一段相容历史有两个不同的下一项，与唯一延伸的假设矛盾。故 $g=f\restriction\theta$。$\square$

这个等式解释了为什么可以先检查历史，再构造函数。等式左边只需给出 $R$ 就能定义，右边要等到证明了 $f$ 存在才有意义。定理保证了这两种描述最后恰好重合。

## 5. 直接取值域，为什么能写出每一个序数？

现在回到开头那条规则。

$$
R(g,y)\iff y=\operatorname{ran}(g),
\qquad y\in\mathrm{Ord}.
$$

对任意集合函数 $g$，$\operatorname{ran}(g)$ 都是唯一确定的集合。剩下的任务是证明，只要 $g$ 与这条规则相容，$\operatorname{ran}(g)$ 就一定是序数。

### 5.1 先固定任意一段相容历史

取 $g\in\mathcal H_R$，令 $\theta=\operatorname{dom}(g)$。由相容性的定义，对于每个 $\xi<\theta$，都有

$$
g(\xi)=\operatorname{ran}(g\restriction\xi).
$$

这里还不能调用定理 SQ4.1，否则就预先假设了我们想验证的条件。我们先在给定的集合 $\theta$ 上归纳，证明 $g(\xi)=\xi$。

假设对每个 $\eta<\xi$ 都有 $g(\eta)=\eta$。于是

$$
\begin{aligned}
g(\xi)
&=\operatorname{ran}(g\restriction\xi)\\
&=\{g(\eta):\eta<\xi\}\\
&=\{\eta:\eta<\xi\}\\
&=\xi.
\end{aligned}
$$

最后一步恰好用到了冯·诺依曼序数的定义。**一个序数的全体前驱组成的集合，就是这个序数自身。**

当 $\xi=\underline0$ 时，等式中的集合为空集。当 $\xi=\omega$ 且 $\omega<\theta$ 时，它包含所有有限序数。后继与极限两种情形都由同一个等式处理。

### 5.2 再确定下一项

现在我们已经知道 $g$ 在整个定义域上等于恒等函数，因此

$$
\begin{aligned}
\operatorname{ran}(g)
&=\{g(\xi):\xi<\theta\}\\
&=\{\xi:\xi<\theta\}\\
&=\theta=\operatorname{dom}(g).
\end{aligned}
$$

由于 $\theta$ 是序数，下一项存在且唯一。定理 SQ4.1 的前提已经验证完毕。

于是存在唯一的可定义类函数 $f$，满足 $f(\alpha)=\operatorname{ran}(f\restriction\alpha)$。将刚才的结论用于相容历史 $g=f\restriction\alpha$，得到

$$
\boxed{
f(\alpha)
=\operatorname{ran}(f\restriction\alpha)
=\operatorname{dom}(f\restriction\alpha)
=\alpha.
}
$$

这正是全体序数上的恒等函数。

回头再看开篇的 $\{\underline3\}$。关于它的判断依旧成立，它确实不是序数。现在我们知道，若一段历史的长度是 $\underline1$，唯一相容的历史只能是 $\{\langle\underline0,\underline0\rangle\}$。这一阶段唯一可能的值域就是 $\{\underline0\}=\underline1$。

## 6. 我们究竟弱化了什么？

| 要检查的内容 | 基础笔记 03 的定理 16 | 本文的定理 SQ4.1 |
| --- | --- | --- |
| 哪些历史必须有唯一的序数输出？ | 所有 $g\in\mathcal F$ | 所有 $g\in\mathcal H_R$ |
| 验证取值域规则时会遇到什么？ | $\{\underline3\}$ 给出反例 | 每段相容历史都满足 $\operatorname{ran}(g)=\operatorname{dom}(g)$ |
| 假设成立后能得到什么？ | 唯一的全局递归函数 | 唯一的全局递归函数 |

如果 $\Phi$ 已经在整个 $\mathcal F$ 上给出唯一的序数值，取 $R(g,y)\iff y=\Phi(g)$，自然满足定理 SQ4.1 的假设。反过来，第 3 节又从定理 16 推出了定理 SQ4.1。因此两个定理模式可以互相推出。放宽的是直接使用定理时需要检查的输入范围。

还要分清充分性与必要性。若允许一般的关系 $R$，一条规则可能在空历史后允许写下 $\underline0$ 或 $\underline1$，此后只允许首项为 $\underline0$ 的历史继续，每一步都写 $\underline0$。这样首项为 $\underline1$ 的历史在下一步就无法延伸，全局解仍然只有常零函数。因此，唯一延伸是足以保证结论的条件，不能仅从全局解唯一反推它。

回到[序数乘法的定义](/blog/ordinal-multiplication/#利用超限递归定理进行定义)，对任意历史验证三条分支都能得到序数很方便，直接用定理 16 就好。遇到取值域这样的规则时，我们可以先问自己一个问题。

> 让规则失效的那段历史，能由这条规则自己写出来吗？
