---
title: "Borwein 积分的起点：sinc 函数、广义积分与 Dirichlet 积分"
date: 2026-12-06
slug: borwein-integrals-foundations
project: borwein-integrals
tags: [数学分析, 广义积分, sinc 函数, Borwein 积分]
summary: "从黎曼积分与广义积分出发，定义 sinc 函数，证明 Borwein 积分族的收敛性，并通过阻尼参数严格计算 Dirichlet 积分。"
---

*Borwein Integrals · 理论基础 01*

本文是 **Borwein Integrals：从振荡积分到概率与高维几何** 专题的第一篇。我们暂时不使用傅里叶变换、概率论或高维几何，而是先处理更基础的问题：研究对象究竟是什么？这些无穷区间上的积分是否存在？作为起点的 Dirichlet 积分又如何严格计算？

本文使用黎曼积分及其广义积分作为基础。涉及参数求导时，我们会明确说明交换求导与积分的依据，不把形式运算当作证明。

## 1. sinc 函数与研究对象

### 1.1 定义与连续延拓

定义 sinc 函数：

$$
\operatorname{sinc}(x)=
\begin{cases}
\dfrac{\sin x}{x},&x\ne 0,\\[6pt]
1,&x=0.
\end{cases}
$$

在 $x=0$ 处，分式 $\sin x/x$ 原本没有定义，但由基本极限

$$
\lim_{x\to0}\frac{\sin x}{x}=1
$$

可知，将 $\operatorname{sinc}(0)$ 定义为 $1$，恰好使 sinc 函数在整个实数轴上连续。这是对原函数在一个可去间断点处作连续延拓。

### 1.2 基本性质

首先，sinc 是偶函数：

$$
\operatorname{sinc}(-x)
=\frac{\sin(-x)}{-x}
=\operatorname{sinc}(x).
$$

其次，由 $|\sin x|\leq |x|$，得到

$$
|\operatorname{sinc}(x)|\leq 1.
$$

而由 $|\sin x|\leq1$，对 $x\ne0$ 有

$$
|\operatorname{sinc}(x)|\leq\frac1{|x|}.
$$

合并可写成

$$
\boxed{
|\operatorname{sinc}(x)|
\leq \min\left(1,\frac1{|x|}\right)
\quad (x\ne0).
}
$$

因此，sinc 在原点附近有界，在无穷远处则以至多 $1/|x|$ 的量级衰减。它并不单调趋于零，而是在振荡的同时逐渐减小振幅。

<figure>
  <img src="/assets/blog/borwein/sinc-function.svg" alt="sinc 函数在负二十到正二十之间的图像，展示其偶对称性、原点处的连续延拓以及振荡衰减的尾部。" loading="lazy" decoding="async">
  <figcaption>图 1. sinc 函数的图像。它在原点处连续取值为 1，关于纵轴对称，并在两侧振荡衰减；虚线给出 $\min(1,1/|x|)$ 的振幅包络。</figcaption>
</figure>

### 1.3 Borwein 积分族

对非负整数 $n$，定义

$$
\boxed{
I_n=
\int_0^\infty
\prod_{k=0}^{n}
\operatorname{sinc}\left(\frac{x}{2k+1}\right)
\,\mathrm dx.
}
$$

展开前几项：

$$
\begin{aligned}
I_0
&=\int_0^\infty\operatorname{sinc}(x)\,\mathrm dx,\\
I_1
&=\int_0^\infty
\operatorname{sinc}(x)
\operatorname{sinc}\left(\frac{x}{3}\right)\,\mathrm dx,\\
I_2
&=\int_0^\infty
\operatorname{sinc}(x)
\operatorname{sinc}\left(\frac{x}{3}\right)
\operatorname{sinc}\left(\frac{x}{5}\right)\,\mathrm dx.
\end{aligned}
$$

这里 $n$ 表示乘积中除首项外又加入了多少层因子：$I_n$ 一共有 $n+1$ 个 sinc 因子，分母依次为 $1,3,5,\ldots,2n+1$。

## 2. 广义积分与收敛

### 2.1 无穷区间积分的定义

黎曼积分首先定义在有限区间上。对无穷区间，我们使用广义积分（improper integral）：

$$
\int_a^\infty f(x)\,\mathrm dx
:=
\lim_{R\to\infty}
\int_a^R f(x)\,\mathrm dx,
$$

前提是右侧极限存在且有限。

等价地，广义积分收敛的 Cauchy 准则是：

$$
\forall\varepsilon>0,\ \exists R> a,\ 
\forall T>S\geq R,\quad
\left|\int_S^T f(x)\,\mathrm dx\right|<\varepsilon.
$$

这个条件强调的是：无论尾部区间 $[S,T]$ 如何选取，只要它整体位于足够远的地方，尾部积分就必须足够小。

### 2.2 Dirichlet 积分的收敛性

我们先研究最简单的一项：

$$
D=\int_0^\infty\frac{\sin x}{x}\,\mathrm dx.
$$

对任意 $T>R\geq1$，在有限区间 $[R,T]$ 上分部积分：

$$
\begin{aligned}
\int_R^T\frac{\sin x}{x}\,\mathrm dx
&=\left[-\frac{\cos x}{x}\right]_R^T
-\int_R^T\frac{\cos x}{x^2}\,\mathrm dx.
\end{aligned}
$$

因此

$$
\begin{aligned}
\left|\int_R^T\frac{\sin x}{x}\,\mathrm dx\right|
&\leq\frac1T+\frac1R
+\int_R^T\frac1{x^2}\,\mathrm dx\\
&=\frac1T+\frac1R+
\left(\frac1R-\frac1T\right)\\
&=\frac2R.
\end{aligned}
$$

右侧与 $T$ 无关，并且当 $R\to\infty$ 时趋于零。因此满足广义积分的 Cauchy 收敛准则：

$$
\boxed{
\int_0^\infty\frac{\sin x}{x}\,\mathrm dx
\text{ 收敛。}
}
$$

这也是 Dirichlet 判别法在本例中的直接体现：$\sin x$ 的原函数 $-\cos x$ 有界，而 $1/x$ 单调趋于零。

### 2.3 它不是绝对收敛的

收敛并不意味着绝对收敛。我们进一步考察

$$
\int_0^\infty\frac{|\sin x|}{x}\,\mathrm dx.
$$

对每个正整数 $m$，在区间

$$
A_m=
\left[m\pi+\frac\pi6,\,
m\pi+\frac{5\pi}6\right]
$$

内有 $|\sin x|\geq1/2$。又因为区间长度为 $2\pi/3$，且其中 $x\leq(m+5/6)\pi$，所以

$$
\begin{aligned}
\int_{A_m}\frac{|\sin x|}{x}\,\mathrm dx
&\geq
\frac12\cdot
\frac{2\pi/3}{(m+5/6)\pi}\\
&=\frac1{3(m+5/6)}.
\end{aligned}
$$

这些区间两两不相交，故

$$
\begin{aligned}
\int_0^\infty\frac{|\sin x|}{x}\,\mathrm dx
&\geq
\sum_{m=1}^\infty
\frac1{3(m+5/6)}
=\infty.
\end{aligned}
$$

因此

$$
\boxed{
\int_0^\infty\frac{\sin x}{x}\,\mathrm dx
\text{ 条件收敛，但不绝对收敛。}
}
$$

这里的关键是振荡带来的正负抵消。取绝对值后，抵消消失，积分便发散。

<figure>
  <img src="/assets/blog/borwein/dirichlet-signed-area.svg" alt="从零到六倍圆周率的 sinc 函数图像，曲线与横轴之间的正区域以青绿色填充，负区域以紫色填充。" loading="lazy" decoding="async">
  <figcaption>图 2. Dirichlet 积分的带符号面积示意。横轴上方的区间贡献正值，下方的区间贡献负值；原积分依赖振荡抵消，而绝对值积分会把两类贡献都变成正值。</figcaption>
</figure>

## 3. Dirichlet 积分的计算：引入阻尼参数

收敛性已经得到证明，但我们还没有计算 $D$ 的值。直接处理振荡积分并不方便，因此引入一个正参数 $t$，定义

$$
F(t)=
\int_0^\infty
e^{-tx}\frac{\sin x}{x}\,\mathrm dx,
\qquad t>0.
$$

因 $|\sin x/x|\leq1$，有

$$
\int_0^\infty
\left|e^{-tx}\frac{\sin x}{x}\right|
\,\mathrm dx
\leq
\int_0^\infty e^{-tx}\,\mathrm dx
=\frac1t.
$$

所以对每个 $t>0$，$F(t)$ 都是绝对收敛的。

<figure>
  <img src="/assets/blog/borwein/damped-sinc-family.svg" alt="阻尼 sinc 函数族 e 的负 t x 次方乘以 sinc x 的图像，对比 t 等于零、零点二和零点五时振荡尾部的衰减速度。" loading="lazy" decoding="async">
  <figcaption>图 3. 阻尼参数对振荡尾部的影响。青色曲线对应 $t=0$，紫色与橙色曲线分别对应 $t=0.2$ 和 $t=0.5$；$t$ 越大，指数阻尼越强，尾部衰减越快。</figcaption>
</figure>

### 3.1 为什么可以对参数求导？

我们希望证明

$$
F'(t)=
-\int_0^\infty e^{-tx}\sin x\,\mathrm dx.
$$

这一步不能仅凭形式运算完成。下面给出一个适用于本例的严格论证。

令

$$
f(t,x)=
\begin{cases}
e^{-tx}\dfrac{\sin x}{x},&x>0,\\[4pt]
1,&x=0.
\end{cases}
$$

则

$$
\frac{\partial f}{\partial t}(t,x)
=-e^{-tx}\sin x.
$$

固定任意 $t_0>0$，取 $|h|<t_0/2$，定义差商

$$
Q_h(x)=
\frac{f(t_0+h,x)-f(t_0,x)}h.
$$

由关于参数 $t$ 的微积分基本定理，

$$
Q_h(x)=
\frac1h\int_{t_0}^{t_0+h}
\frac{\partial f}{\partial s}(s,x)\,\mathrm ds.
$$

在积分路径上的每个 $s$ 都满足 $s\geq t_0/2$，于是

$$
\boxed{
|Q_h(x)|\leq e^{-t_0x/2}.
}
$$

右侧是与 $h$ 无关的可积函数：

$$
\int_0^\infty e^{-t_0x/2}\,\mathrm dx
=\frac2{t_0}<\infty.
$$

为了看清这个控制条件如何发挥作用，可以把积分区间拆成有限部分与尾部。

- 在任意固定的有限区间 $[0,R]$ 上，$\partial_t f$ 连续，因而在紧集上一致连续。由差商的积分表达式，$Q_h$ 当 $h\to0$ 时一致收敛到 $\partial_t f(t_0,\cdot)$，所以可以在该有限区间上交换极限与积分。
- 在尾部 $[R,\infty)$ 上，差商积分满足

$$
\int_R^\infty |Q_h(x)|\,\mathrm dx
\leq\frac2{t_0}e^{-t_0R/2}.
$$

同时，

$$
\int_R^\infty
\left|\frac{\partial f}{\partial t}(t_0,x)\right|
\,\mathrm dx
\leq\frac1{t_0}e^{-t_0R}.
$$

两项都可以通过增大 $R$ 而一致地变小，与 $h$ 无关。

因此，先控制尾部，再在有限区间上取极限，就能严格得到

$$
\begin{aligned}
F'(t_0)
&=\lim_{h\to0}\int_0^\infty Q_h(x)\,\mathrm dx\\
&=\int_0^\infty
\lim_{h\to0}Q_h(x)\,\mathrm dx\\
&=-\int_0^\infty e^{-t_0x}\sin x\,\mathrm dx.
\end{aligned}
$$

由于 $t_0>0$ 任意，所需等式对所有 $t>0$ 成立。

这就是参数积分法在本例中的依据。测度论中的控制收敛定理（Dominated Convergence Theorem）可以把这种“统一控制尾部、在有限区间取极限”的论证抽象成一个通用定理。

### 3.2 用分部积分计算辅助积分

记

$$
J(t)=\int_0^\infty e^{-tx}\sin x\,\mathrm dx,
$$

$$
K(t)=\int_0^\infty e^{-tx}\cos x\,\mathrm dx.
$$

由于 $t>0$，两个积分都绝对收敛。先在有限区间上分部积分，再令上限趋于无穷。

对 $J(t)$，取

$$
u=\sin x,\qquad
\mathrm dv=e^{-tx}\,\mathrm dx.
$$

于是

$$
\mathrm du=\cos x\,\mathrm dx,\qquad
v=-\frac{e^{-tx}}t.
$$

边界项在 $x=0$ 与 $x\to\infty$ 时都为零，因此

$$
J(t)=\frac1tK(t).
$$

接着对 $K(t)$ 分部积分，取

$$
u=\cos x,\qquad
\mathrm dv=e^{-tx}\,\mathrm dx.
$$

这次有

$$
\mathrm du=-\sin x\,\mathrm dx.
$$

边界项为

$$
\left[-\frac{e^{-tx}\cos x}{t}\right]_0^\infty
=\frac1t.
$$

所以

$$
K(t)=\frac1t-\frac1tJ(t).
$$

联立两个等式：

$$
J(t)=\frac1{t^2}-\frac1{t^2}J(t),
$$

从而

$$
\boxed{
J(t)=\frac1{1+t^2}.
}
$$

结合参数求导结果，得到

$$
\boxed{
F'(t)=-\frac1{1+t^2}.
}
$$

### 3.3 恢复参数函数

积分得到

$$
F(t)=-\arctan t+C.
$$

为了确定常数 $C$，注意

$$
\begin{aligned}
|F(t)|
&\leq\int_0^\infty
e^{-tx}\left|\frac{\sin x}{x}\right|\,\mathrm dx\\
&\leq\int_0^\infty e^{-tx}\,\mathrm dx
=\frac1t.
\end{aligned}
$$

所以

$$
\lim_{t\to\infty}F(t)=0.
$$

代入可得 $C=\pi/2$，因此

$$
\boxed{
F(t)=\frac\pi2-\arctan t.
}
$$

### 3.4 去掉阻尼：为什么可以令 $t\to0^+$？

还需要证明

$$
\lim_{t\to0^+}F(t)
=
\int_0^\infty\frac{\sin x}{x}\,\mathrm dx.
$$

不能直接在无穷区间上把 $e^{-tx}$ 替换为 $1$。我们需要控制尾部，并且控制必须对 $t$ 一致。

令

$$
g_t(x)=\frac{e^{-tx}}x,\qquad x\geq R\geq1,\quad t\geq0.
$$

函数 $g_t$ 非负且单调递减。对 $T>R$ 分部积分：

$$
\int_R^Tg_t(x)\sin x\,\mathrm dx
=
[-g_t(x)\cos x]_R^T
+
\int_R^Tg_t'(x)\cos x\,\mathrm dx.
$$

利用单调性：

$$
\begin{aligned}
\left|\int_R^Tg_t(x)\sin x\,\mathrm dx\right|
&\leq g_t(T)+g_t(R)
+\int_R^T|g_t'(x)|\,\mathrm dx\\
&=g_t(T)+g_t(R)+g_t(R)-g_t(T)\\
&=2g_t(R)\\
&\leq\frac2R.
\end{aligned}
$$

这个估计对所有 $t\geq0$ 都成立。

另一方面，在任意固定的有限区间 $[0,R]$ 上，$e^{-tx}\to1$ 一致收敛。因此有限区间上的积分可以直接取极限；尾部又由 $2/R$ 一致控制。先令 $t\to0^+$，再令 $R\to\infty$，便得到

$$
\lim_{t\to0^+}F(t)
=
\int_0^\infty\frac{\sin x}{x}\,\mathrm dx.
$$

结合 $F(t)$ 的表达式：

$$
\begin{aligned}
\int_0^\infty\frac{\sin x}{x}\,\mathrm dx
&=\lim_{t\to0^+}
\left(\frac\pi2-\arctan t\right)\\
&=\boxed{\frac\pi2}.
\end{aligned}
$$

这就严格计算了 Dirichlet 积分。

## 4. Borwein 积分族的收敛性

现在回到

$$
I_n=
\int_0^\infty
\prod_{k=0}^{n}
\operatorname{sinc}\left(\frac{x}{2k+1}\right)
\,\mathrm dx.
$$

当 $x$ 位于有限区间时，被积函数是连续函数的有限乘积，因此没有局部奇异性。只需考察无穷远处。

对 $x\geq1$，利用 $|\sin u|\leq1$：

$$
\left|
\operatorname{sinc}\left(\frac{x}{2k+1}\right)
\right|
\leq\frac{2k+1}{x}.
$$

所以

$$
\begin{aligned}
\left|
\prod_{k=0}^{n}
\operatorname{sinc}\left(\frac{x}{2k+1}\right)
\right|
&\leq
\frac{1\cdot3\cdot5\cdots(2n+1)}
{x^{n+1}}\\
&=\frac{(2n+1)!!}{x^{n+1}},
\end{aligned}
$$

其中

$$
(2n+1)!!=1\cdot3\cdot5\cdots(2n+1)
$$

称为奇数双阶乘。

当 $n\geq1$ 时，

$$
\int_1^\infty
\frac{(2n+1)!!}{x^{n+1}}\,\mathrm dx
=
\frac{(2n+1)!!}{n}<\infty.
$$

由比较判别法：

$$
\boxed{
I_n\text{ 对所有 }n\geq1\text{ 绝对收敛。}
}
$$

而 $I_0$ 就是刚才计算的 Dirichlet 积分，它条件收敛但不绝对收敛。

因此，整个积分族都有明确的数学定义。

## 5. 经典现象：规律在哪里失效？

现在可以正式提出本专题要解释的现象。

对于上述积分族，经典结果是

$$
\boxed{
I_0=I_1=\cdots=I_6=\frac\pi2.
}
$$

但是加入第八个因子，也就是分母为 $15$ 的 sinc 函数后，结果发生变化：

$$
I_7=
\frac\pi2\cdot
\frac{
467807924713440738696537864469
}{
467807924720320453655260875000
}
<\frac\pi2.
$$

这个有理数与 $1$ 极其接近，所以 $I_7$ 与 $\pi/2$ 的差非常小。

但这里真正值得研究的不是小数差值，而是：

- 为什么前七个积分恰好相等？
- 为什么第一个失效点恰好发生在分母 $15$？
- 为什么加入更多 sinc 因子后，积分会继续变化？
- 这个现象与傅里叶变换、卷积以及高维几何有什么关系？

David Borwein 与 Jonathan M. Borwein 在 2001 年的论文中系统研究了这类 sinc 积分，使用的核心工具包括傅里叶变换、卷积与 Parseval 定理。

## 6. 本专题接下来的路线

后续文章按照以下逻辑展开：

1. **傅里叶分析基础：** 从复指数函数与傅里叶变换的定义出发，推导矩形函数与 sinc 函数的关系。
2. **卷积与概率：** 理解傅里叶变换下的乘积—卷积关系，并建立均匀分布随机变量之和的表示。
3. **临界条件：** 解释奇数倒数和为何决定积分保持不变的范围。
4. **高维几何：** 通过单纯形与多面体体积计算第一个偏差。
5. **精确公式与推广：** 研究一般 sinc 积分及其更高维推广。

本篇只完成积分的定义、收敛性和 Dirichlet 积分的计算。经典恒等式及其第一个失效值在这里作为研究对象提出，尚未给出证明；后续将从傅里叶分析开始逐步建立证明。

## 参考文献

- David Borwein and Jonathan M. Borwein, “[Some Remarkable Properties of Sinc and Related Integrals](https://www.carmamaths.org/resources/db90/pdfs/db90-119.00.pdf),” *The Ramanujan Journal*, 5 (2001), 73–89. [DOI: 10.1023/A:1011497229317](https://doi.org/10.1023/A:1011497229317).
