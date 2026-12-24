SATLibrary.register({
  id: 'real-2026-06-asia-v5',
  source: String.raw`---
title: June 2026 Asia-v5
author: tunn.sat
date: 2026-06
description: Digital SAT Math test — 44 Math questions.
section: real
time: 70
bank: no
subject: math
---

## Math Module 1 | 35
1.

An online store is offering two different discounts on its sweaters: a bulk discount for large orders and a coupon discount. For orders of $n$ sweaters, where $10 < n < 50$, a bulk discount of $n\%$ off the original price of \$50 is applied to the price of each sweater. If a coupon is applied to the order, a discount of an additional \$4 is applied to the price of each sweater, after the bulk discount is applied. For a certain order with both the bulk discount and the coupon discount applied, the total price after the discounts for the sweaters purchased was \$930. How many sweaters were purchased in this order?

Answer: 30
Domain: Problem-Solving and Data Analysis
Skill: Percent/Ratio & Proportion
Difficulty: Hard
Explanation: The correct answer is $30$. First write the price of one sweater. The bulk discount takes $n\%$ off \$50, so the price becomes $50 - 50 \cdot \frac{n}{100} = 50 - 0.5n$. The coupon takes off \$4 more, so each sweater costs $46 - 0.5n$ dollars.

There are $n$ sweaters, so the total is $n(46 - 0.5n) = 930$. Multiply by $2$ and move everything to one side: $n^{2} - 92n + 1{,}860 = 0$, which factors as $(n - 30)(n - 62) = 0$. So $n = 30$ or $n = 62$. Because $10 < n < 50$, the answer is $30$.

2.

$$x - a = (x - a)(x - 14)$$

Which of the following are solutions to the given equation, where $a$ is a constant and $a > 15$?

I. $a$

II. $14$

III. $15$

A. I and II only
B. I and III only
C. II and III only
D. I, II, and III
Answer: B
Domain: Advanced Math
Skill: Quadratics
Difficulty: Medium
Explanation: Choice B is correct. Move everything to one side: $(x - a)(x - 14) - (x - a) = 0$. Take out the common factor $(x - a)$: $(x - a)(x - 14 - 1) = 0$, or $(x - a)(x - 15) = 0$. So the solutions are $x = a$ and $x = 15$. These are I and III.

$14$ is not a solution. If $x = 14$, the right side is $0$, but the left side is $14 - a$, which is not $0$. Do not divide both sides by $(x - a)$ at the start, because you would lose the solution $x = a$.

3.

The Southern Oscillation Index (SOI) predicts weather patterns in the Pacific Ocean. SOI values less than $-7$ over a period of time predict a temporary decrease in the strength of the Pacific trade winds. Each of the following inequalities represents SOI values, $s$, over a certain period of time. Which inequality represents SOI values that predict a temporary decrease in the strength of the Pacific trade winds?

A. $-21 < s < -13$
B. $-7 < s < 0$
C. $-7 < s < 7$
D. $19 < s < 23$
Answer: A
Domain: Algebra
Skill: Linear Inequalities
Difficulty: Easy
Explanation: Choice A is correct. We need values of $s$ that are less than $-7$. In $-21 < s < -13$, every number is less than $-7$, because even the largest ones are below $-13$.

Choices B and C are wrong because their values are greater than $-7$ (they start at $-7$ and go up). Choice D is wrong because its values are positive, so they are also greater than $-7$.

4.

$$3\left(x + \frac{b}{3} - 20\right) = 3x$$

In the given equation, $b$ is a constant. The equation has infinitely many solutions. What is the value of $b$?

Answer: 60
Domain: Algebra
Skill: Linear Equations
Difficulty: Medium
Explanation: The correct answer is $60$. Multiply out the left side: $3x + b - 60 = 3x$. Subtract $3x$ from both sides: $b - 60 = 0$. An equation has infinitely many solutions when both sides are always equal, so $b - 60$ must be $0$. That gives $b = 60$.

5.

$$x(kx - 120) = -9$$

In the given equation, $k$ is an integer constant. If the equation has two distinct real solutions, what is the greatest possible value of $k$?

Answer: 399
Domain: Advanced Math
Skill: Quadratics
Difficulty: Medium
Explanation: The correct answer is $399$. Multiply out and move everything to one side: $kx^{2} - 120x + 9 = 0$. A quadratic equation has two distinct real solutions when the discriminant $b^{2} - 4ac$ is greater than $0$.

Here that is $(-120)^{2} - 4(k)(9) > 0$, so $14{,}400 - 36k > 0$ and $k < 400$. The greatest integer less than $400$ is $399$.

6.

The expression $4(x - 5)(x + 5)(x^{2} - 3)$ is equivalent to $4x^{4} - rx^{2} + p$, where $r$ and $p$ are constants. What is the value of $p - r$?

A. $188$
B. $412$
C. $-188$
D. $-412$
Answer: A
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice A is correct. First, $(x - 5)(x + 5) = x^{2} - 25$. Then $(x^{2} - 25)(x^{2} - 3) = x^{4} - 28x^{2} + 75$. Multiply by $4$: $4x^{4} - 112x^{2} + 300$.

Match this with $4x^{4} - rx^{2} + p$: $r = 112$ and $p = 300$. So $p - r = 300 - 112 = 188$. Choice C is $r - p$, and Choice B is $p + r$.

7.

![Scatterplot of 11 data points with a line of best fit that falls from about (0, 7.8) to about (11, 1.2)|310](tests/images/real-2026-06-asia-v5/w14js.svg)

In the scatterplot, a line of best fit for the data is shown. Which of the following is closest to the slope of this line of best fit?

A. $-7.77$
B. $-1.73$
C. $-0.58$
D. $-0.13$
Answer: C
Domain: Problem-Solving and Data Analysis
Skill: Scatterplots
Difficulty: Medium
Explanation: Choice C is correct. Read two points on the line of best fit. It starts at about $(0, 7.8)$ and passes near $(10, 1.9)$. The slope is $\frac{1.9 - 7.8}{10 - 0} \approx -0.59$, which is closest to $-0.58$.

Choice A is close to the $y$-intercept with the wrong sign, not the slope. Choice B is $\frac{1}{-0.58}$, which is the run divided by the rise. Choice D is much too flat.

8.

| Number of ducks | Number of days |
| --- | --- |
| 0 | 1 |
| 1 | 7 |
| 2 | 8 |
| 3 | 9 |
| 4 | 8 |
| 5 | 7 |
| 13 | 1 |

At a nature preserve, a wildlife biologist counted ducks from an observation deck at the same time each day for 41 days. The table summarizes the resulting data set, data set A.
The data value 13 was recorded in error and is removed from data set A to create data set B, which consists of the remaining 40 data values. Which statement best compares the median of data set A and the median of data set B?

A. The median of data set B is less than the median of data set A.
B. The median of data set B is equal to the median of data set A.
C. The median of data set B is greater than the median of data set A.
D. There is not enough information to compare the medians of the two data sets.
Answer: B
Domain: Problem-Solving and Data Analysis
Skill: Mean/Median/Mode & Range
Difficulty: Medium
Explanation: Choice B is correct. Data set C has 41 values, so its median is the 21st value. The counts add up as $1 + 7 + 8 = 16$ through 2 ducks and $16 + 9 = 25$ through 3, so the 21st value is 3.

Data set D has 40 values; its median is the average of the 20th and 21st values. Removing 13 (the largest value) does not change the positions of the lower values, so both are 3 and the median is 3. The medians are equal.

9.

The positive number $a$ is 2,132% of the sum of the positive numbers $b$ and $c$, and $b$ is 82% of $c$. $a$ is what percent of $b$?

A. 22.14%
B. 47.32%
C. 2,214%
D. 4,732%
Answer: D
Domain: Problem-Solving and Data Analysis
Skill: Percent/Ratio & Proportion
Difficulty: Hard
Explanation: Choice D is correct. Write both facts with decimals: $a = 21.32(b + c)$ and $b = 0.82c$. We want $a$ and $b$ only, so solve for $c$: $c = \frac{b}{0.82}$.

Then $b + c = b + \frac{b}{0.82} = \frac{1.82}{0.82}b$. So $a = 21.32 \cdot \frac{1.82}{0.82}b = 47.32b$. To write $47.32$ as a percent, multiply by $100$: $4{,}732\%$. Choice B forgets to change the number to a percent.

10.

$$f(x) = 11^{-4(x + 1)}$$

Which of the following equivalent forms of the given function $f$ displays, as the base or the coefficient, the $y$-coordinate of the $y$-intercept of the graph of $y = f(x)$ in the $xy$-plane?

A. $f(x) = \frac{1}{14{,}641}\left(\frac{1}{11}\right)^{4x}$
B. $f(x) = \left(\frac{1}{11}\right)^{4x + 4}$
C. $f(x) = 11^{-4x - 4}$
D. $f(x) = 14{,}641^{-x - 1}$
Answer: A
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice A is correct. The $y$-intercept is where $x = 0$: $f(0) = 11^{-4} = \frac{1}{14{,}641}$. So we need a form that shows $\frac{1}{14{,}641}$ as the coefficient or the base.

Check that Choice A is equivalent: $11^{-4(x + 1)} = 11^{-4x} \cdot 11^{-4} = \frac{1}{14{,}641}\left(\frac{1}{11}\right)^{4x}$. Choices B and C do not show this number. Choice D shows $14{,}641$, which is not the $y$-coordinate.

11.

![Segments LQ and MP intersect at R; triangles LMR and QPR have parallel sides LM and PQ; MR = 6, LR = 7, and RP = 13|260](tests/images/real-2026-06-asia-v5/w14bow.svg)

In the figure, $LQ$ and $MP$ intersect at point $R$, and $LM$ is parallel to $PQ$. The lengths of $MR$, $LR$, and $RP$ are $6$, $7$, and $13$, respectively. What is the length of $LQ$?

Answer: 133/6
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is $\frac{133}{6}$. Because $LM$ is parallel to $PQ$, triangles $LMR$ and $QPR$ are similar. $L$ matches $Q$, and $M$ matches $P$.

So $\frac{LR}{QR} = \frac{MR}{PR}$, or $\frac{7}{QR} = \frac{6}{13}$. Then $QR = \frac{7 \cdot 13}{6} = \frac{91}{6}$. The whole segment is $LQ = LR + RQ = 7 + \frac{91}{6} = \frac{133}{6}$.

12.

In triangle $XYZ$, the measure of angle $X$ is $90^\circ$. Point $W$ lies on segment $YZ$, and segment $WX$ is perpendicular to segment $YZ$. The length of segment $WY$ is $668$, and the length of segment $WX$ is $501$. What is the value of $\tan Z$?

A. $\frac{3}{4}$
B. $\frac{3}{5}$
C. $\frac{4}{5}$
D. $\frac{4}{3}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Trigonometry
Difficulty: Medium
Explanation: Choice D is correct. Triangle $WXY$ has a right angle at $W$, so $\tan Y = \frac{WX}{WY} = \frac{501}{668} = \frac{3}{4}$.

In triangle $XYZ$, angle $X$ is $90^\circ$, so angles $Y$ and $Z$ add up to $90^\circ$. For two angles like this, the tangents are reciprocals. So $\tan Z = \frac{4}{3}$. Choice A is $\tan Y$. Choices B and C are $\sin Y$ and $\cos Y$.

13.

A number $f$ is 140% greater than a positive number $g$. A number $h$ is 65% less than the number $f$. The number $h$ is how many times the number $g$?

A. $0.84$
B. $0.51$
C. $1.26$
D. $2.04$
Answer: A
Domain: Problem-Solving and Data Analysis
Skill: Percent/Ratio & Proportion
Difficulty: Medium
Explanation: Choice A is correct. “140% greater than $g$” means $g$ plus $140\%$ of $g$: $f = 2.4g$. “65% less than $f$” means that $35\%$ of $f$ is left: $h = 0.35f$.

Put them together: $h = 0.35(2.4g) = 0.84g$. So $h$ is $0.84$ times $g$. A common mistake is to use $1.4$ in place of $2.4$.

14.

Hassan put up wire fencing along each edge of a rectangular garden with a length of $x$ feet and a width of $y$ feet. Hassan put up a total length of $28$ feet of wire fencing. Which equation represents this situation?

A. $2x + 2y = 28$
B. $x + y = 28$
C. $2xy = 28$
D. $xy = 28$
Answer: A
Domain: Algebra
Skill: Linear Equations
Difficulty: Easy
Explanation: Choice A is correct. The fence goes around the whole rectangle, so its length is the perimeter. A rectangle has two sides of length $x$ and two sides of length $y$, so the perimeter is $2x + 2y$. This equals $28$ feet.

Choice B counts only two sides. Choices C and D multiply $x$ and $y$, which is used for area, not perimeter.

15.

If $\frac{x}{y} = 4$ and $\frac{5x}{ty} = 100$, what is the value of $t$?

A. $\frac{1}{5}$
B. $\frac{4}{5}$
C. $\frac{5}{4}$
D. $20$
Answer: A
Domain: Algebra
Skill: Linear Equations
Difficulty: Medium
Explanation: Choice A is correct. Rewrite the second equation so that it contains $\frac{x}{y}$: $\frac{5x}{ty} = \frac{5}{t} \cdot \frac{x}{y}$. Since $\frac{x}{y} = 4$, this becomes $\frac{5}{t} \cdot 4 = \frac{20}{t}$.

So $\frac{20}{t} = 100$, and $t = \frac{20}{100} = \frac{1}{5}$. Choice D stops at $20$ and does not divide by $100$.

16.

$$(x - 3)^{2} + (y - 7)^{2} = 16$$

In the $xy$-plane, the graph of the given equation is a circle. The point $(7, c)$, where $c$ is a constant, lies on this circle. What is the value of $c$?

Answer: 7
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Easy
Explanation: The correct answer is $7$. The point $(7, c)$ is on the circle, so put $x = 7$ and $y = c$ into the equation: $(7 - 3)^{2} + (c - 7)^{2} = 16$. This is $16 + (c - 7)^{2} = 16$, so $(c - 7)^{2} = 0$ and $c = 7$.

17.

The function $h$ is defined by $h(x) = 8x + 24$. The graph of $y = h(x)$ in the $xy$-plane has an $x$-intercept at $(a, 0)$ and a $y$-intercept at $(0, b)$, where $a$ and $b$ are constants. What is the value of $a + b$?

A. $21$
B. $18$
C. $24$
D. $27$
Answer: A
Domain: Algebra
Skill: Linear Functions
Difficulty: Medium
Explanation: Choice A is correct. At the $x$-intercept, $h(x) = 0$: $8a + 24 = 0$, so $a = -3$. At the $y$-intercept, $x = 0$: $b = 8(0) + 24 = 24$. So $a + b = -3 + 24 = 21$.

Choice C is only $b$. Choice D is $3 + 24$, which uses the wrong sign for $a$.

18.

What is the greatest solution to the given equation?

$$5z^{2} + 9z + 1 = 0$$

A. $-\frac{9}{10} - \frac{\sqrt{61}}{10}$
B. $-\frac{9}{10} + \frac{\sqrt{61}}{10}$
C. $-\frac{9}{5} - \frac{\sqrt{61}}{5}$
D. $-\frac{9}{5} + \frac{\sqrt{61}}{5}$
Answer: B
Domain: Advanced Math
Skill: Quadratics
Difficulty: Medium
Explanation: Choice B is correct. Use the quadratic formula with $a = 5$, $b = 9$, and $c = 1$: $z = \frac{-9 \pm \sqrt{9^{2} - 4(5)(1)}}{2(5)} = \frac{-9 \pm \sqrt{61}}{10}$.

The greatest solution uses the plus sign: $-\frac{9}{10} + \frac{\sqrt{61}}{10}$. Choice A is the smaller solution. Choices C and D divide by $5$ and not by $2a = 10$.

19.

When several resistors are connected in series in a circuit, the total resistance of the circuit is the sum of the resistances of these resistors. A certain circuit consists of 9 resistors connected in series, where the resistance of each resistor is positive. The total resistance of 4 resistors in this circuit is 60 ohms. Each of the other 5 resistors in this circuit has a resistance of at most 25 ohms. The total resistance of this circuit is $x$ ohms. Which inequality best represents this situation?

A. $0 < x \le 185$
B. $60 < x \le 125$
C. $60 < x \le 185$
D. $x \ge 125$
Answer: C
Domain: Algebra
Skill: Linear Inequalities
Difficulty: Medium
Explanation: Choice C is correct. The first 4 resistors have a total of $60$ ohms. The other 5 are positive, so the total must be more than $60$. Each of the 5 is at most $25$ ohms, so together they are at most $5(25) = 125$ ohms. The greatest total is $60 + 125 = 185$. So $60 < x \le 185$.

Choice A lets the total be less than $60$, which is not possible. Choice B uses $125$, which is the most for only the other 5 resistors. Choice D has no upper limit.

20.

![Right rectangular pyramid with base length ℓ, base width w, and height h|290](tests/images/real-2026-06-asia-v5/w14pyl.svg)

The figure shown is a right rectangular pyramid, where $\ell = 12$ units, $w = 6$ units, and $h = 14$ units. What is the surface area, in square units, of the pyramid?

Answer: 335.2
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Hard
Explanation: The correct answer is $335.2$. The surface area is the base plus four triangles. The base is $12 \cdot 6 = 72$.

The two triangles on the sides of length $12$ have a slant height that goes from the top to the middle of that side. It makes a right triangle with the height $14$ and half the width, $3$: $\sqrt{14^{2} + 3^{2}} = \sqrt{205} \approx 14.318$. Their total area is $2 \cdot \frac{1}{2}(12)(14.318) \approx 171.8$.

The two triangles on the sides of length $6$ use half the length, $6$: $\sqrt{14^{2} + 6^{2}} = \sqrt{232} \approx 15.232$. Their total area is $2 \cdot \frac{1}{2}(6)(15.232) \approx 91.4$.

The sum is $72 + 171.8 + 91.4 \approx 335.2$.

21.

Which expression is a factor of $49p^{19} - 121p^{17}$?

A. $7p + 11$
B. $49p^2 + 121$
C. $11p - 7$
D. $-72p^{40}$
Answer: A
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice A is correct. Factor out $p^{17}$: $p^{17}(49p^2 - 121)$. The difference of squares gives $p^{17}(7p - 11)(7p + 11)$, so $7p + 11$ is a factor. The difference of squares works because $49p^2 = (7p)^2$ and $121 = 11^2$. Choice B has a plus sign, but we have $49p^2 - 121$. Choice C switches the two numbers. Choice D subtracts terms that are not alike.

22.

$$y = -ax^{2} + bx + c$$

A parabola in the $xy$-plane has a vertex at $(1, 24)$. The equation $y = -ax^{2} + bx + c$ represents this parabola, where $a$, $b$, and $c$ are positive integer constants. What is the greatest possible value of $b$?

Answer: 46
Domain: Advanced Math
Skill: Quadratics
Difficulty: Hard
Explanation: The correct answer is $46$. The $x$-coordinate of the vertex is $\frac{-b}{2(-a)} = \frac{b}{2a}$. This equals $1$, so $b = 2a$.

The vertex is on the parabola, so put in $(1, 24)$: $-a + b + c = 24$. With $b = 2a$, this becomes $a + c = 24$. To make $b$ as big as possible, make $a$ as big as possible. Since $c$ is a positive integer, the smallest $c$ is $1$, so the largest $a$ is $23$. Then $b = 2(23) = 46$.

## Math Module 2 | 35
1.

$$\begin{gathered} y > 3x + k \\[4pt] y < 8 - x \end{gathered}$$

In the given system of inequalities, $k$ is a positive constant. Which of the following represents the $x$-coordinates of all the points $(x, y)$ that satisfy this system in the $xy$-plane?

A. $x > \frac{k}{4}$
B. $x < \frac{k}{4}$
C. $x > \frac{8 - k}{4}$
D. $x < \frac{8 - k}{4}$
Answer: D
Domain: Algebra
Skill: Linear Inequalities
Difficulty: Medium
Explanation: Choice D is correct. A point that satisfies the system has a $y$ that is greater than $3x + k$ and less than $8 - x$. Such a $y$ exists only when the lower limit is less than the upper limit: $3x + k < 8 - x$.

Solve for $x$: add $x$ to both sides and subtract $k$ to get $4x < 8 - k$. So $x < \frac{8 - k}{4}$. Choice C has the inequality sign the wrong way around. Choices A and B leave out the $8$.

2.

In a certain colony, one of the bees is a queen bee. Of the bees in this colony that are not the queen bee, 85% are worker bees, and the remaining bees are drones. If there are $11{,}067$ drones in this colony, what is the total number of worker bees in this colony?

Answer: 62713
Domain: Problem-Solving and Data Analysis
Skill: Percent/Ratio & Proportion
Difficulty: Medium
Explanation: The correct answer is $62{,}713$. All bees except the queen are workers or drones. If $85\%$ are workers, then $15\%$ are drones. So $15\%$ of these bees is $11{,}067$, and the number of these bees is $\frac{11{,}067}{0.15} = 73{,}780$.

The worker bees are the rest: $73{,}780 - 11{,}067 = 62{,}713$.

3.

$$f(x) = (x - 5) + 2$$

The function $f$ is defined by the given equation. If $f(a) = 8$, what is the value of $a + 5$?

A. $40$
B. $16$
C. $13$
D. $6$
Answer: B
Domain: Advanced Math
Skill: Functions & Function Notation
Difficulty: Easy
Explanation: Choice B is correct. Put $a$ into the function: $f(a) = (a - 5) + 2 = a - 3$. Since $f(a) = 8$, we get $a - 3 = 8$ and $a = 11$. The question asks for $a + 5$, so the answer is $11 + 5 = 16$.

Always check what the question asks for: it is $a + 5$, not $a$.

4.

| $x$ | $y$ |
|---|---|
| $0$ | $n$ |
| $4$ | $n + 13$ |
| $8$ | $n + 26$ |

There is a linear relationship between $x$ and $y$. The table shows three values of $x$ and their corresponding values of $y$ in terms of a constant $n$. What is the slope of the line that represents this relationship in the $xy$-plane?

Answer: 13/4
Domain: Algebra
Skill: Linear Functions
Difficulty: Easy
Explanation: The correct answer is $\frac{13}{4}$. Slope is the change in $y$ divided by the change in $x$. From the first row to the second row, $x$ goes from $0$ to $4$ (a change of $4$), and $y$ goes from $n$ to $n + 13$ (a change of $13$). The $n$ cancels. So the slope is $\frac{13}{4}$.

5.

How many solutions does the equation $31x = 31x$ have?

A. Zero
B. Exactly one
C. Exactly two
D. Infinitely many
Answer: D
Domain: Algebra
Skill: Linear Equations
Difficulty: Easy
Explanation: Choice D is correct. Both sides of the equation are the same, so it is true for every number. For example, $x = 0$ gives $0 = 0$, and $x = 1$ gives $31 = 31$. So there are infinitely many solutions.

Choice B is wrong because $x = 0$ is a solution, but it is not the only one.

6.

Line $k$ is defined by $y = -\frac{1}{7}x + 4$. Line $j$ is perpendicular to line $k$ in the $xy$-plane and passes through the point $(2, 2)$. Which equation defines line $j$?

A. $y = -7x + 2$
B. $y = 7x + 16$
C. $y = 7x - 12$
D. $y = -7x - 12$
Answer: C
Domain: Algebra
Skill: Linear Functions
Difficulty: Medium
Explanation: Choice C is correct. The slope of line $k$ is $-\frac{1}{7}$. Perpendicular lines have slopes that are negative reciprocals, so the slope of line $j$ is $7$.

Line $j$ passes through $(2, 2)$: $2 = 7(2) + b$, so $b = 2 - 14 = -12$. The equation is $y = 7x - 12$. Choices A and D have slope $-7$, and Choice B does not pass through $(2, 2)$.

7.

$$W(x) = 4x + 20$$

The function $W$ gives the total time, in minutes, it takes for a gardener to plant and mow the grass, where $x$ is the number of plants. According to the function, how many minutes does it take the gardener to mow the grass?

Answer: 20
Domain: Algebra
Skill: Linear Functions
Difficulty: Easy
Explanation: The correct answer is $20$. In $W(x) = 4x + 20$, the part $4x$ depends on the number of plants, so it is the time for planting. The $20$ does not depend on the plants, so it is the time for mowing the grass.

You can also put $x = 0$: with no plants, the gardener only mows, and $W(0) = 20$ minutes.

8.

![Right triangle ABC with the right angle at A, AB = 6, BC = 19, and angle x° at C|280](tests/images/real-2026-06-asia-v5/w14abc.svg)

The expression $k \cdot \cos x^\circ$ represents the area of right triangle $ABC$ shown, with hypotenuse $BC = 19$, leg $AB = 6$, and angle $C = x^\circ$. What is the value of $k$?

Answer: 57
Domain: Geometry and Trigonometry
Skill: Trigonometry
Difficulty: Hard
Explanation: The correct answer is $57$. The right angle is at $A$, so the area of the triangle is $\frac{1}{2}(AB)(AC) = \frac{1}{2}(6)(AC) = 3 \cdot AC$.

Now find $AC$. It is the side next to angle $C$, and $BC = 19$ is the hypotenuse, so $\cos x^\circ = \frac{AC}{19}$ and $AC = 19\cos x^\circ$. The area is $3 \cdot 19\cos x^\circ = 57\cos x^\circ$. So $k = 57$.

9.

A cube has an edge length of $24$ inches. What is the volume, in cubic inches, of the cube?

A. $13{,}824$
B. $3{,}456$
C. $576$
D. $72$
Answer: A
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Easy
Explanation: Choice A is correct. The volume of a cube is the edge length times itself three times: $24 \cdot 24 \cdot 24 = 24^{3} = 13{,}824$ cubic inches.

Choice B is $6 \cdot 24^{2}$, which is the surface area. Choice C is $24^{2}$, the area of one face. Choice D is $3 \cdot 24$.

10.

If $4\sqrt{5x} = 16$, what is the value of $15x$?

A. $24$
B. $48$
C. $96$
D. $180$
Answer: B
Domain: Advanced Math
Skill: Exponents & Radicals
Difficulty: Medium
Explanation: Choice B is correct. Divide both sides by $4$: $\sqrt{5x} = 4$. Square both sides: $5x = 16$. The question asks for $15x$, which is $3$ times $5x$: $15x = 3(16) = 48$.

You do not need to find $x$ by itself.

11.

$$P(x) = 685(1.128)^{x}$$

The function $P(x)$ models the number of gray seal pups each year from $1967$ through $1997$ on Sable Island, Nova Scotia, where $x$ is the number of years after $1967$. Which of the following is the best interpretation of the statement “$P(11)$ is approximately equal to $2{,}577$” in this context?

A. The number of gray seal pups is estimated to be approximately $2{,}577$ in $1978$.
B. The number of gray seal pups is estimated to be $11$ greater in $1978$ than in $1967$.
C. The number of gray seal pups is estimated to be $11$ times greater in $1978$ than in $1967$.
D. The number of gray seal pups is estimated to increase by approximately $2{,}577$ every $11$ years between $1967$ and $1978$.
Answer: A
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice A is correct. In $P(11)$, the number $11$ is $x$, the number of years after $1967$. So it is the year $1967 + 11 = 1978$. The value $2{,}577$ is $P(x)$, the number of pups in that year. So about $2{,}577$ gray seal pups are estimated in $1978$.

Choices B and C use $11$ as a number of pups or as a multiplier, but it is a number of years. Choice D is wrong because $2{,}577$ is the number in one year, not an increase.

12.

$$\begin{gathered} y = 4x - 6 \\[4pt] 3x + y = 43 \end{gathered}$$

The solution to the given system of equations is $(x, y)$. What is the value of $x + y$?

Answer: 29
Domain: Algebra
Skill: Linear System of Equations
Difficulty: Easy
Explanation: The correct answer is $29$. Put $y = 4x - 6$ into the second equation: $3x + 4x - 6 = 43$. So $7x = 49$ and $x = 7$. Then $y = 4(7) - 6 = 22$. The question asks for $x + y = 7 + 22 = 29$.

13.

Line $k$ is defined by $y = 7x + \frac{1}{8}$. Line $j$ is perpendicular to line $k$ in the $xy$-plane. What is the slope of line $j$?

A. $-5$
B. $-\frac{1}{7}$
C. $\frac{1}{7}$
D. $7$
Answer: B
Domain: Algebra
Skill: Linear Functions
Difficulty: Easy
Explanation: Choice B is correct. The slope of line $k$ is $7$. Perpendicular lines have slopes that are negative reciprocals: turn $7$ into $\frac{1}{7}$ and change the sign. So the slope of line $j$ is $-\frac{1}{7}$.

Choice C forgets to change the sign. Choice D is the slope of a parallel line.

14.

Which expression is equivalent to $\frac{6(x + 5)}{(x + 5)^{2}}$, where $x > -5$?

A. $6$
B. $\frac{1}{x + 5}$
C. $\frac{6}{x + 5}$
D. $\frac{6x + 30}{x^{2} + 25}$
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice C is correct. The bottom is $(x + 5)(x + 5)$, and the top has one factor $(x + 5)$. Cancel one $(x + 5)$ from the top and the bottom: $\frac{6(x + 5)}{(x + 5)^{2}} = \frac{6}{x + 5}$.

Choice A cancels too much. Choice B loses the $6$. Choice D is wrong because $(x + 5)^{2}$ is $x^{2} + 10x + 25$, not $x^{2} + 25$.

15.

| Set | Wood finish | Painted | Total |
|---|---|---|---|
| A | $9$ | $6$ | $15$ |
| B | $12$ | $7$ | $19$ |
| Total | $21$ | $13$ | $34$ |

Two sets of blocks include both wood-finish and painted blocks. The table summarizes the types of blocks in each set. If one of these blocks is selected at random, what is the probability of selecting a wood-finish block that is in set A?

Answer: 9/34
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: The correct answer is $\frac{9}{34}$. One block is chosen from all $34$ blocks. The blocks that are both wood-finish and in set A are in row A and the “Wood finish” column: $9$. So the probability is $\frac{9}{34}$. Do not divide by $15$ or $21$, because the block is chosen from both sets and both types.

16.

A circle in the $xy$-plane has its center at $(-5, -6)$ and intersects the line $y = a$ at exactly one point, where $a$ is a positive constant. Which equation defines this circle?

A. $(x - 5)^{2} + (y - 6)^{2} = (a - 6)^{2}$
B. $(x - 5)^{2} + (y - 6)^{2} = (a + 6)^{2}$
C. $(x + 5)^{2} + (y + 6)^{2} = (a - 6)^{2}$
D. $(x + 5)^{2} + (y + 6)^{2} = (a + 6)^{2}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Hard
Explanation: Choice D is correct. A circle with center $(-5, -6)$ has the equation $(x + 5)^{2} + (y + 6)^{2} = r^{2}$. This removes Choices A and B.

The line $y = a$ is horizontal, and it touches the circle at only one point. So the radius is the distance from the center to this line. The center is at $y = -6$, and $a$ is positive, so the distance is $a - (-6) = a + 6$. So $r^{2} = (a + 6)^{2}$. Choice C uses $a - 6$, which is not the distance.

17.

During a trip, a car traveled a total of $480$ miles on city roads and highways and used a total of $16$ gallons of gas. The car traveled an average of $29$ miles per gallon of gas on city roads and $35$ miles per gallon of gas on highways. Which system of equations represents this situation, where $c$ is the number of miles the car traveled on city roads and $h$ is the number of miles the car traveled on highways?

A. $\begin{gathered} c + h = 16 \\[4pt] \frac{c}{29} + \frac{h}{35} = 480 \end{gathered}$
B. $\begin{gathered} c + h = 16 \\[4pt] 29c + 35h = 480 \end{gathered}$
C. $\begin{gathered} c + h = 480 \\[4pt] \frac{c}{29} + \frac{h}{35} = 16 \end{gathered}$
D. $\begin{gathered} c + h = 480 \\[4pt] 29c + 35h = 16 \end{gathered}$
Answer: C
Domain: Algebra
Skill: Linear System of Equations
Difficulty: Medium
Explanation: Choice C is correct. The letters $c$ and $h$ are numbers of miles, and the total trip was $480$ miles. So $c + h = 480$.

The gas used is the miles divided by the miles per gallon: $\frac{c}{29}$ gallons on city roads and $\frac{h}{35}$ gallons on highways. The total gas was $16$ gallons, so $\frac{c}{29} + \frac{h}{35} = 16$. Choices A and B mix up miles and gallons. Choice D multiplies by the miles per gallon, but it should divide.

18.

$$f(x) = (x - a)(x - b)$$

The function $f$ is defined by the given equation, where $a$ and $b$ are integer constants. If $f(20) > 0$, $f(23) < 0$, and $f(26) > 0$, what is one possible value of $a + b$?

Answer: 45 | 46 | 47
Domain: Advanced Math
Skill: Quadratics
Difficulty: Hard
Explanation: The correct answer is $45$, $46$, or $47$. The graph of $f$ is a parabola that opens up. So $f(x)$ is negative only between the two zeros, $a$ and $b$.

$f(23) < 0$ means that $23$ is between the zeros. $f(20) > 0$ and $f(26) > 0$ mean that $20$ and $26$ are outside. So the smaller zero is an integer between $20$ and $23$: $21$ or $22$. The larger zero is an integer between $23$ and $26$: $24$ or $25$. The possible sums are $21 + 24 = 45$, $21 + 25 = 46$, $22 + 24 = 46$, and $22 + 25 = 47$.

19.

A right square pyramid has a surface area of $100 + 20\sqrt{146}$ square inches, which includes a base area of 100 square inches. What is the height, in inches, of this pyramid?

Answer: 11
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Hard
Explanation: The base is a square with side length $10$ inches. The lateral area is $4 \cdot \frac{1}{2}(10)\ell = 20\ell = 20\sqrt{146}$, so the slant height is $\ell = \sqrt{146}$. The slant height, the height, and half a side form a right triangle, so the height is $\sqrt{146 - 5^2} = \sqrt{121} = 11$.

20.

Points $X$, $Y$, and $Z$ lie on a circle. If angle $XYZ$ is equal to $142.1^\circ$, what is the sum of the measure of arcs $XY$ and $YZ$?

Answer: 75.8
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: The correct answer is $75.8$. Angle $XYZ$ has its vertex on the circle, so it is an inscribed angle. It is half of the arc across from it, which is the arc from $X$ to $Z$ that does not contain $Y$. That arc is $2(142.1^\circ) = 284.2^\circ$.

The whole circle is $360^\circ$. Arcs $XY$ and $YZ$ make up the rest: $360 - 284.2 = 75.8$.

21.

$$2x^{2} - x\sqrt{k} + 2y^{2} + y\sqrt{t} - 18 = 0$$

The given equation, where $k$ and $t$ are positive constants, defines a circle in the $xy$-plane. The radius of this circle is $\sqrt{57}$. Which expression represents the value of $t$?

A. $156 - k$
B. $k - 624$
C. $624 - k$
D. $768 - k$
Answer: D
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Hard
Explanation: Choice D is correct. Divide the equation by $2$ and move the constant: $x^{2} - \frac{\sqrt{k}}{2}x + y^{2} + \frac{\sqrt{t}}{2}y = 9$.

Complete the square. Half of $\frac{\sqrt{k}}{2}$ is $\frac{\sqrt{k}}{4}$, and its square is $\frac{k}{16}$. In the same way, for $y$ we add $\frac{t}{16}$. So the right side, which is the radius squared, is $9 + \frac{k}{16} + \frac{t}{16}$.

The radius is $\sqrt{57}$, so $9 + \frac{k + t}{16} = 57$. Then $\frac{k + t}{16} = 48$, so $k + t = 768$ and $t = 768 - k$.

22.

The height of a right circular cylinder is 31 inches, and the circumference of its base is 310 inches. Which expression represents the total surface area, in square inches, of the cylinder?

A. $31(310)$
B. $\pi\left(\frac{155}{\pi}\right)^2(31)$
C. $31(310) + \pi\left(\frac{155}{\pi}\right)^2$
D. $31(310) + 2\pi\left(\frac{155}{\pi}\right)^2$
Answer: D
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Medium
Explanation: Choice D is correct. Circumference $2\pi r = 310$, so $r = \frac{155}{\pi}$. The lateral area is circumference $\cdot$ height $= 31(310)$. Each of the two circular bases has area $\pi r^2 = \pi\left(\frac{155}{\pi}\right)^2$. Total surface area $= 31(310) + 2\pi\left(\frac{155}{\pi}\right)^2$. Choice C counts only one base; choice B is the volume.
`
});
