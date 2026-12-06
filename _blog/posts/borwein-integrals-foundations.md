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

![图 1. sinc 函数的图像。它在原点处连续取值为 1，关于纵轴对称，并在两侧振荡衰减；虚线给出 min(1, 1/|x|) 的振幅包络。](/assets/blog/borwein/sinc-function.svg){loading=lazy decoding=async}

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

![图 2. Dirichlet 积分的带符号面积示意。横轴上方的区间贡献正值，下方的区间贡献负值；原积分依赖振荡抵消，而绝对值积分会把两类贡献都变成正值。](/assets/blog/borwein/dirichlet-signed-area.svg){loading=lazy decoding=async}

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

![图 3. 阻尼 sinc 函数族的图像。比较 t = 0、t = 0.2 和 t = 0.5 时的振荡尾部；t 越大，指数阻尼越强，尾部衰减越快。](/assets/blog/borwein/damped-sinc-family.svg){loading=lazy decoding=async}

### 3.1 为什么可以对参数求导？

我们希望证明

$$
F'(t)=-\int_0^\infty e^{-tx}\sin x\,\mathrm dx,\qquad t>0.
$$

这一节真正要解决的不是偏导数如何计算，而是为什么可以交换求导与积分。下面从导数和广义积分的定义出发，直接估计误差，不需要预先使用勒贝格积分或控制收敛定理。

#### 3.1.1 从导数定义出发

令

$$
f(t,x)=e^{-tx}\operatorname{sinc}(x),\qquad
F(t)=\int_0^\infty f(t,x)\,\mathrm dx.
$$

其中 $f$ 是二元函数，而 $F$ 是对 $x$ 积分后得到的关于 $t$ 的一元函数。固定任意 $t_0>0$，取非零增量 $h$，且 $t_0+h>0$。

由导数定义及积分的线性性质（此处两个积分均绝对收敛），有

$$
\begin{aligned}
F'(t_0)
&=\lim_{h\to0}\frac{F(t_0+h)-F(t_0)}h\\
&=\lim_{h\to0}\int_0^\infty
\frac{f(t_0+h,x)-f(t_0,x)}h\,\mathrm dx,
\end{aligned}
$$

前提是该极限存在。定义差商函数

$$
Q_h(x):=\frac{f(t_0+h,x)-f(t_0,x)}h.
$$

对每个固定的 $x\geq0$，由偏导数的定义，

$$
\lim_{h\to0}Q_h(x)
=\partial_t f(t_0,x)
=-e^{-t_0x}\sin x.
$$

当 $x=0$ 时，$f(t,0)=1$，两侧均为零。现在的问题是：能否把上述逐点极限移入积分号？

$$
\lim_{h\to0}\int_0^\infty Q_h(x)\,\mathrm dx
\stackrel{?}{=}
\int_0^\infty\lim_{h\to0}Q_h(x)\,\mathrm dx.
$$

![图 4. 参数求导的两条运算路径：从同一个差商函数出发，先积分再取极限得到原积分函数的导数；先取极限再积分得到偏导数的积分。两者相等并非定义，而是需要证明的交换关系。](/assets/blog/borwein/difference-quotient-paths.svg){loading=lazy decoding=async}

#### 3.1.2 为什么逐点收敛还不够？

考虑一列定义在 $[0,\infty)$ 上的函数：

$$
g_n(x)=
\begin{cases}
1,&n\leq x\leq n+1,\\
0,&\text{其他情况},
\end{cases}
\qquad n=1,2,\ldots
$$

对任意固定的 $x$，当 $n$ 足够大时，$g_n(x)=0$，因此 $g_n(x)\to0$。但是每个函数的非零部分都是宽度为 $1$、高度为 $1$ 的矩形，所以

$$
\int_0^\infty g_n(x)\,\mathrm dx=1.
$$

由此得到

$$
\lim_{n\to\infty}\int_0^\infty g_n(x)\,\mathrm dx
=1\ne0
=\int_0^\infty\lim_{n\to\infty}g_n(x)\,\mathrm dx.
$$

矩形不断向右移动，每个固定位置最终都看不到它，但整个无穷区间上的积分始终为 $1$。这说明逐点收敛并不保证积分收敛。

因此，对于 $Q_h$，我们还需要控制整个积分区间上的误差，而不只是每一个固定点上的误差。

#### 3.1.3 将差商改写为导数的平均值

固定 $x$，把 $f(t,x)$ 看作关于 $t$ 的一元函数。由微积分基本定理，

$$
f(t_0+h,x)-f(t_0,x)
=\int_{t_0}^{t_0+h}\partial_t f(s,x)\,\mathrm ds.
$$

除以 $h$，再作变量替换 $s=t_0+\theta h$，得到

$$
\begin{aligned}
Q_h(x)
&=\frac1h\int_{t_0}^{t_0+h}\partial_t f(s,x)\,\mathrm ds\\
&=\int_0^1\partial_t f(t_0+\theta h,x)\,\mathrm d\theta\\
&=-\sin x\int_0^1e^{-(t_0+\theta h)x}\,\mathrm d\theta.
\end{aligned}
$$

这一表达式对正负 $h$ 都成立。它表明差商是参数区间内导数的平均值，而不是某个固定位置的导数。

为了统一控制所有足够小的增量，我们限制

$$
0<|h|<\frac{t_0}{2}.
$$

那么对任意 $\theta\in[0,1]$，

$$
t_0+\theta h\geq t_0-|h|>\frac{t_0}{2}.
$$

因为 $x\geq0$，所以

$$
e^{-(t_0+\theta h)x}\leq e^{-t_0x/2}.
$$

再由 $|\sin x|\leq1$，有

$$
\begin{aligned}
|Q_h(x)|
&\leq\int_0^1 e^{-(t_0+\theta h)x}\,\mathrm d\theta\\
&\leq\int_0^1 e^{-t_0x/2}\,\mathrm d\theta\\
&=e^{-t_0x/2}.
\end{aligned}
$$

因此我们找到一个与 $h$ 无关的统一控制函数：

$$
G(x)=e^{-t_0x/2},\qquad
\int_0^\infty G(x)\,\mathrm dx=\frac2{t_0}<\infty.
$$

这里的关键是 $t_0$ 固定为正数，允许变化的只有 $h$。无论 $h$ 如何趋于零，所有差商都受同一个可积函数控制。

在测度论中，上述逐点收敛与统一可积控制已经足以应用控制收敛定理。不过本例还可以利用二阶导数直接给出更明确的误差估计。

#### 3.1.4 直接估计差商与偏导数的误差

记

$$
q(x):=\partial_t f(t_0,x)=-e^{-t_0x}\sin x.
$$

我们希望证明 $\int_0^\infty Q_h(x)\,\mathrm dx$ 趋于 $\int_0^\infty q(x)\,\mathrm dx$。根据积分的三角不等式，只需证明

$$
\lim_{h\to0}\int_0^\infty |Q_h(x)-q(x)|\,\mathrm dx=0.
$$

利用上一小节得到的平均值表达式，

$$
Q_h(x)-q(x)
=\int_0^1
\bigl[\partial_t f(t_0+\theta h,x)
-\partial_t f(t_0,x)\bigr]\,\mathrm d\theta.
$$

再次对参数求偏导：

$$
\partial_t^2 f(t,x)=xe^{-tx}\sin x.
$$

对任意位于 $t_0$ 和 $t_0+\theta h$ 之间的参数 $s$，仍有 $s\geq t_0/2$，因此

$$
|\partial_t^2 f(s,x)|\leq xe^{-t_0x/2}.
$$

由中值定理，

$$
\left|\partial_t f(t_0+\theta h,x)
-\partial_t f(t_0,x)\right|
\leq\theta|h|xe^{-t_0x/2}.
$$

当 $\theta=0$ 时该不等式也显然成立。将此估计代入差商的积分表达式，得到

$$
\begin{aligned}
|Q_h(x)-q(x)|
&\leq |h|xe^{-t_0x/2}
\int_0^1\theta\,\mathrm d\theta\\
&=\frac{|h|}{2}xe^{-t_0x/2}.
\end{aligned}
$$

这个不等式对所有 $x\geq0$ 和 $0<|h|<t_0/2$ 同时成立。与单纯的逐点收敛相比，我们现在有了一个可以对整个无穷区间积分的误差上界。

#### 3.1.5 对误差积分并取极限

两边关于 $x$ 积分：

$$
\int_0^\infty |Q_h(x)-q(x)|\,\mathrm dx
\leq\frac{|h|}{2}\int_0^\infty xe^{-t_0x/2}\,\mathrm dx.
$$

右侧的辅助积分可以在有限区间上分部积分后取极限。令 $a=t_0/2>0$，则

$$
\begin{aligned}
\int_0^\infty xe^{-ax}\,\mathrm dx
&=\left[-\frac{xe^{-ax}}a\right]_0^\infty
+\frac1a\int_0^\infty e^{-ax}\,\mathrm dx\\
&=\frac1{a^2}=\frac4{t_0^2}.
\end{aligned}
$$

因此，

$$
\boxed{
\int_0^\infty |Q_h(x)-q(x)|\,\mathrm dx
\leq\frac{2|h|}{t_0^2}.
}
$$

由于 $t_0>0$ 固定，右侧随 $h\to0$ 趋于零。结合积分的线性性质与三角不等式，

$$
\begin{aligned}
\left|\frac{F(t_0+h)-F(t_0)}h
-\int_0^\infty q(x)\,\mathrm dx\right|
&=\left|\int_0^\infty (Q_h(x)-q(x))\,\mathrm dx\right|\\
&\leq\frac{2|h|}{t_0^2}\to0.
\end{aligned}
$$

这就证明了导数确实存在，并且

$$
\boxed{
F'(t_0)=\int_0^\infty\partial_t f(t_0,x)\,\mathrm dx
=-\int_0^\infty e^{-t_0x}\sin x\,\mathrm dx.
}
$$

由于 $t_0>0$ 任意，等式对所有 $t>0$ 成立。证毕。

**证明的核心：** 从导数定义得到差商，逐点求极限并不足以交换求导与积分；真正保证交换合法的是整个积分区间上的误差趋于零。在本例中，我们甚至得到明确的误差上界 $2|h|/t_0^2$。

注意，该证明不适用于 $t_0=0$。此时指数控制函数不再可积，误差上界也失去意义。因此，第 3.4 节去除阻尼参数时仍需要单独的证明。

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
