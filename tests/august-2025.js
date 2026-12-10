/*
 * Practice test: August 2025 (18 questions).
 * Written in the same text format as the admin builder (see the "Syntax" guide there).
 * Note: the content lives inside String.raw`...` — do not use backticks (`) inside the test.
 */
SATLibrary.register({
  id: 'august-2025',
  source: String.raw`
---
title: August 2025
author: tungtks18022
date: 2025-08
description: A 18-question SAT Math practice set mixing multiple-choice and student-produced response questions.
time: 50
---

1. In the relationship between variables $x$ and $y$, each increase of $7$ in the value of $x$ decreases the value of $y$ by $3$. When the value of $x$ is $14$, the value of $y$ is $9$. Which equation represents this relationship?
A. $y = \dfrac{-3}{7}x + 9$
B. $y = \dfrac{-3}{7}x + 15$
C. $y = \dfrac{-7}{3}x + 9$
D. $y = \dfrac{-7}{3}x + \dfrac{125}{3}$
Answer: B
Domain: Algebra
Skill: Linear Functions
Difficulty: Medium
Explanation: The slope is $-\frac{3}{7}$, so $y = -\frac{3}{7}x + b$. Substituting $x = 14$ and $y = 9$ gives $9 = -6 + b$, so $b = 15$ and $y = \frac{-3}{7}x + 15$.

2.

| $x$ | $y$ |
|:---:|:---:|
| 0 | $n$ |
| 5 | $n + 24$ |
| 10 | $n + 48$ |

There is a linear relationship between $x$ and $y$. The table shows three values of $x$ and their corresponding values of $y$ in terms of a constant $n$. What is the slope of the line that represents this relationship in the $xy$-plane?
Answer: 24/5 | 4.8
Domain: Algebra
Skill: Linear Functions
Difficulty: Easy
Explanation: Each increase of $5$ in $x$ increases $y$ by $24$, so the slope is $\frac{24}{5}$ (or $4.8$).

3. Kai used fabric measuring $4$ yards in length to make each costume for a school play. The relationship between the number of costumes that Kai made, $x$, and the total length of fabric that he purchased, $y$, in yards, is represented by the equation $y - 4x = 5$. What is the best interpretation of $5$ in this context?
A. Kai made $5$ costumes.
B. Kai purchased a total of $5$ yards of fabric.
C. Kai used a total of $5$ yards of fabric to make the costumes.
D. Kai purchased $5$ yards more fabric than he used to make the costumes.
Answer: D
Domain: Algebra
Skill: Linear Functions
Difficulty: Easy
Explanation: The equation can be rewritten as $y = 4x + 5$. Kai used $4x$ yards of fabric to make $x$ costumes, so the total length purchased, $y$, is $5$ yards more than the length he used.

4. On a plot of land, $48.0\%$ of the square footage is farmland and the remaining square footage is pasture. There are buildings on exactly $23.5\%$ of the square footage of the farmland, and there are buildings on exactly $16.0\%$ of the square footage of the pasture. If there are buildings on exactly $p\%$ of the square footage of the plot of land, what is the value of $p$?
Answer: 19.6
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: The pasture is $100\% - 48.0\% = 52.0\%$ of the plot, so $p = 0.480(23.5) + 0.520(16.0) = 11.28 + 8.32 = 19.6$.

5. Line $p$ is defined by $kx + 8y = 17$. Line $p$ passes through the points $(r, 0)$ and $(0, t)$ in the $xy$-plane, where $k$, $r$, and $t$ are nonzero constants and $r$ is not equal to $t$. Which expression represents the value of $k$?
A. $\dfrac{17}{t}$
B. $\dfrac{17}{r}$
C. $\dfrac{8}{t}$
D. $\dfrac{8}{r}$
Answer: B
Domain: Algebra
Skill: Linear Functions
Difficulty: Easy
Explanation: Substituting the point $(r, 0)$ into the equation gives $kr + 8(0) = 17$, so $kr = 17$ and $k = \frac{17}{r}$.

6.

| Survey Results | |
|:---:|---:|
| Annuals | 159 |
| Perennials | 295 |

A total of $454$ gardeners selected at random were asked if they preferred perennials or annuals. The results of the survey are shown in the table above. According to these results, if $5{,}448$ gardeners were choosing plants, how many more would prefer perennials than would prefer annuals?
A. $136$
B. $1{,}632$
C. $1{,}908$
D. $3{,}540$
Answer: B
Domain: Problem-Solving and Data Analysis
Skill: Percent/Ratio & Proportion
Difficulty: Medium
Explanation: Since $\frac{5{,}448}{454} = 12$, each count in the survey is multiplied by $12$. The difference is $12(295 - 159) = 12(136) = 1{,}632$.

7.

![Two dot plots on number lines from 10 to 16, each labeled Value. Data set A has 1, 4, 2, 3, 2, 4, and 1 dots at the values 10 through 16, respectively; data set B has 2, 4, 2, 1, 2, 4, and 2 dots at those values.](tests/images/august-2025/q12.svg)

The dot plots represent the distributions of values in data sets A and B. Which of the following statements must be true?

I. The median of data set A is equal to the median of data set B.

II. The standard deviation of data set A is equal to the standard deviation of data set B.
A. I only
B. II only
C. I and II
D. Neither I nor II
Answer: A
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: Each data set has $17$ values, so each median is the $9$th value in order, which is $13$ for both data sets; statement I is true. Both distributions are symmetric about $13$, but data set B has more values at the extremes ($10$ and $16$) and fewer at the center, so its standard deviation is greater; statement II is false.

8. A circle in the $xy$-plane has its center at $(-4, -7)$. Line $k$ is tangent to this circle at the point $(-7, -8)$. What is the slope of line $k$?
A. $-3$
B. $-\dfrac{1}{3}$
C. $\dfrac{1}{3}$
D. $3$
Answer: A
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: The radius to the point of tangency has slope $\frac{-8 - (-7)}{-7 - (-4)} = \frac{-1}{-3} = \frac{1}{3}$. A tangent line is perpendicular to the radius at the point of tangency, so the slope of line $k$ is $-3$.

9.

![Quadrilateral KLMN shaped like a kite, with vertex L on the left, M at the top, N on the right, and K at the bottom. Sides LM and LK are short, and sides MN and KN are long.](tests/images/august-2025/q15.svg)

In quadrilateral $KLMN$ shown, $KL = 3$, $LM = 3$, $KN = 27$, and $MN = 27$. Diagonals $\overline{KM}$ and $\overline{LN}$ (not shown) intersect at point $G$ (not shown), where $GK = 1$ and $GM = 1$. If the length of diagonal $LN$ is $\sqrt{p} + \sqrt{w}$, where $p$ and $w$ are integers, what is the value of $p + w$?
Answer: 736
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Points $L$ and $N$ are each equidistant from $K$ and $M$, so $\overline{LN}$ is the perpendicular bisector of $\overline{KM}$ and triangles $LGK$ and $NGK$ are right triangles. Then $LG = \sqrt{3^2 - 1^2} = \sqrt{8}$ and $GN = \sqrt{27^2 - 1^2} = \sqrt{728}$, so $LN = \sqrt{8} + \sqrt{728}$ and $p + w = 8 + 728 = 736$.

10. For what value of $a$ is $\sqrt[a]{r^{42}}$ equivalent to $r^{6/7}$, where $r > 1$?
Answer: 49
Domain: Advanced Math
Skill: Exponents & Radicals
Difficulty: Easy
Explanation: Since $\sqrt[a]{r^{42}} = r^{42/a}$, the exponents must be equal: $\frac{42}{a} = \frac{6}{7}$, so $6a = 294$ and $a = 49$.

11.

![A right circular cone with apex A at the top and point B on the circumference of its circular base.](tests/images/august-2025/q18.svg)

*Note: Figure not drawn to scale.*

For the right circular cone shown, $B$ is a point on the circumference of the base, and the length of segment $AB$ (not shown) is $22$ centimeters. If the height of the cone is $11$ centimeters and the volume of the cone is $k\pi$ cubic centimeters, what is the value of $k$?
Answer: 1331
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: Segment $AB$ is a slant height, so the radius $r$ of the base satisfies $r^2 + 11^2 = 22^2$, which gives $r^2 = 363$. The volume is $\frac{1}{3}\pi(363)(11) = 1{,}331\pi$ cubic centimeters, so $k = 1{,}331$.

12.

Data Set A
| Value | Frequency |
|:---:|---:|
| $c$ | 12 |
| $2c$ | 21 |
| $3c$ | 30 |

Data Set B
| Value | Frequency |
|:---:|---:|
| $c$ | 30 |
| $2c$ | 21 |
| $3c$ | 12 |

The frequency tables represent data sets A and B, where $c$ is a negative integer constant. The mean of data set A is $r$ and the mean of data set B is $q$. What is the value of $\dfrac{r}{q}$?
A. $-\dfrac{4}{3}$
B. $1$
C. $\dfrac{4}{3}$
D. There is not enough information to determine the value of $\dfrac{r}{q}$.
Answer: C
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: Each data set has $12 + 21 + 30 = 63$ values, so $r = \frac{12c + 42c + 90c}{63} = \frac{144c}{63}$ and $q = \frac{30c + 42c + 36c}{63} = \frac{108c}{63}$. Since $c \ne 0$, $\frac{r}{q} = \frac{144}{108} = \frac{4}{3}$.

13.

![Points A, G, F, and E lie in that order on a horizontal segment. Segment AB is vertical with a right angle at A, and segment ED is vertical with a right angle at E. Segments BF and DG cross at point C.](tests/images/august-2025/q25.svg)

*Note: Figure not drawn to scale.*

In the figure, triangle $ABF$ is congruent to triangle $EDG$, where $B$ corresponds to $D$. The measure of angle $BCG$ is $56^\circ$. What is the measure, in degrees, of angle $EDG$?
A. $28$
B. $34$
C. $56$
D. $62$
Answer: D
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: Since $F$ corresponds to $G$, angles $AFB$ and $EGD$ have the same measure; call it $\theta$. In triangle $GCF$, angle $GCF$ measures $180^\circ - 2\theta$, and angle $BCG$ is its supplement, so $2\theta = 56^\circ$ and $\theta = 28^\circ$. In right triangle $EDG$, angles $EDG$ and $EGD$ are complementary, so angle $EDG$ measures $90^\circ - 28^\circ = 62^\circ$.

14.

![Triangle ABC, with vertex A at the top left, B at the top right, and C at the bottom; the angle at A is labeled 60 degrees and side AC is labeled d. A larger triangle XYZ has the same orientation, with X at the top left, Y at the top right, and Z at the bottom.](tests/images/august-2025/q26.svg)

*Note: Figures not drawn to scale.*

For the triangles shown, triangle $ABC$ is dilated by a scale factor of $4$ to obtain triangle $XYZ$, where $d = 18$. What is the measure, in degrees, of angle $X$?
A. $15$
B. $56$
C. $60$
D. $64$
Answer: C
Domain: Geometry and Trigonometry
Difficulty: Easy
Explanation: A dilation preserves angle measures. Angle $X$ corresponds to angle $A$, so angle $X$ measures $60^\circ$; the scale factor and the value of $d$ affect only the side lengths.

15.

$$nx + 3t = -3x + 4n$$

In the given equation, $n$ and $t$ are constants. The equation has no solution. What **CANNOT** be the value of $n + t$?
Answer: -7
Domain: Algebra
Skill: Linear Equations
Difficulty: Hard
Explanation: Rearranging gives $(n + 3)x = 4n - 3t$. The equation has no solution when $n + 3 = 0$ and $4n - 3t \ne 0$, so $n = -3$ and $-12 - 3t \ne 0$, which means $t \ne -4$. Therefore $n + t = -3 + t$ cannot equal $-3 + (-4) = -7$.

16.

| | Volume (cubic units) |
|:---|:---:|
| **Right circular cylinder A** | $32\pi$ |
| **Right circular cylinder B** | $864\pi$ |

The table shows the volume of two similar solids, right circular cylinder A and right circular cylinder B. The radius of right circular cylinder A is $2$ units. The surface area of right circular cylinder A is $k\pi$ square units, and the surface area of right circular cylinder B is $n\pi$ square units, where $k$ and $n$ are constants. What is the value of $n - k$? (The surface area of a right circular cylinder with radius $r$ and height $h$ is $2\pi r^2 + 2\pi rh$.)
Answer: 320
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Hard
Explanation: For cylinder A, $\pi(2)^2h = 32\pi$, so $h = 8$ and its surface area is $2\pi(2)^2 + 2\pi(2)(8) = 40\pi$, so $k = 40$. The volume ratio is $\frac{864\pi}{32\pi} = 27 = 3^3$, so the scale factor is $3$ and the ratio of the surface areas is $3^2 = 9$. Then $n = 9(40) = 360$, and $n - k = 360 - 40 = 320$.

17.

![Points P, R, and T lie on a horizontal segment. Right triangle QPR has its right angle at P, with Q above P, and right triangle STR has its right angle at T, with S above T. Angles QRP and SRT are each labeled x degrees.](tests/images/august-2025/q30.svg)

*Note: Figure not drawn to scale.*

$\triangle QPR$ is similar to $\triangle STR$. The lengths represented by $\overline{ST}$, $\overline{QP}$, $\overline{PR}$, and $\overline{QR}$ in the figure are $10$, $16$, $30$, and $34$, respectively. What is the length of $\overline{SR}$?
A. $\dfrac{340}{16}$
B. $\dfrac{340}{30}$
C. $\dfrac{160}{30}$
D. $\dfrac{160}{34}$
Answer: A
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: In the similarity, $Q$, $P$, and $R$ correspond to $S$, $T$, and $R$, so $\frac{SR}{QR} = \frac{ST}{QP}$. Then $\frac{SR}{34} = \frac{10}{16}$, which gives $SR = \frac{340}{16}$.

18.

![A hollow steel pipe in the shape of a right circular cylinder, standing upright. Labels mark its outside diameter across the top, its wall thickness at the rim, and its height along the side.](tests/images/august-2025/q31.svg)

*Note: Figure not drawn to scale.*

In the figure, a hollow steel pipe is in the shape of a right circular cylinder. The steel pipe has an outside diameter of $48$ inches, a wall thickness of $\dfrac{3}{8}$ inches, and a height of $138$ inches. Which of the following is closest to the volume, in cubic inches, of the wall of this steel pipe?
A. $61$
B. $325$
C. $1{,}242$
D. $7{,}743$
Answer: D
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Medium
Explanation: The outside radius is $24$ inches, and the inside radius is $24 - \frac{3}{8} = 23.625$ inches. The volume of the wall is the difference of two cylinder volumes: $\pi(24^2 - 23.625^2)(138) \approx 7{,}742.7$ cubic inches, which is closest to $7{,}743$.
`
});
