/*
 * Practice test: September 2025 (13 questions).
 * Written in the same text format as the admin builder (see the "Syntax" guide there).
 * Note: the content lives inside String.raw`...` — do not use backticks (`) inside the test.
 */
SATLibrary.register({
  id: 'september-2025',
  source: String.raw`
---
title: September 2025
author: tungtks18022
date: 2025-09
description: A 12-question SAT Math practice set mixing multiple-choice and student-produced response questions.
time: 43
---

1. A quadratic function gives the estimated length of daylight $d(t)$, in hours, in a certain city $t$ months after March 1, where $0 \le t \le 7$. According to the function, the estimated length of daylight is $12.66$ hours $6$ months after March 1 and the maximum estimated length of daylight is $13.91$ hours $3.5$ months after March 1. Based on this function, what is the estimated length of daylight, in hours, on March 1?
Answer: 11.46
Domain: Advanced Math
Skill: Quadratics
Difficulty: Medium
Explanation: The vertex of the parabola is $(3.5, 13.91)$, so $d(t) = a(t - 3.5)^2 + 13.91$. Since $d(6) = 12.66$, $a(2.5)^2 = -1.25$ and $a = -0.2$. On March 1, $t = 0$, so $d(0) = -0.2(3.5)^2 + 13.91 = -2.45 + 13.91 = 11.46$.


2.

$$f(x) = 3d(26x + 27) + 18$$

Which of the following represents the $x$-intercept of the graph of $y = f(x) + 6$ in the $xy$-plane, where $d$ is a constant?
A. $(81d + 24, 0)$
B. $\left(\dfrac{-81d - 24}{78d}, 0\right)$
C. $\left(6 - \dfrac{81d + 18}{78d}, 0\right)$
D. $\left(\dfrac{-45}{78d + 6}, 0\right)$
Answer: B
Domain: Algebra
Skill: Linear Functions
Difficulty: Hard
Explanation: Setting $f(x) + 6 = 0$ gives $3d(26x + 27) + 24 = 0$, so $26x + 27 = -\frac{8}{d}$ and $26x = \frac{-27d - 8}{d}$. Then $x = \frac{-27d - 8}{26d} = \frac{-81d - 24}{78d}$.


3. For what value of $a$ is $\sqrt[a]{r^{42}}$ equivalent to $r^{6/7}$, where $r > 1$?
Answer: 49
Domain: Advanced Math
Skill: Exponents & Radicals
Difficulty: Easy
Explanation: Since $\sqrt[a]{r^{42}} = r^{42/a}$, the exponents must be equal: $\frac{42}{a} = \frac{6}{7}$, so $a = 49$.


4. The expression $\dfrac{\sqrt[7]{p^5}}{\sqrt{p^{t+3}}}$, where $t$ is a constant, is equivalent to $\sqrt[7]{p^2}$ for all positive values of $p$. What is the value of $t$?
A. $-\dfrac{15}{7}$
B. $-\dfrac{27}{7}$
C. $-\dfrac{24}{7}$
D. $-\dfrac{18}{7}$
Answer: A
Domain: Advanced Math
Skill: Exponents & Radicals
Difficulty: Hard
Explanation: The expression equals $\frac{p^{5/7}}{p^{(t+3)/2}} = p^{\frac{5}{7} - \frac{t+3}{2}}$, and $\sqrt[7]{p^2} = p^{2/7}$. So $\frac{5}{7} - \frac{t+3}{2} = \frac{2}{7}$, which gives $\frac{t+3}{2} = \frac{3}{7}$, $t + 3 = \frac{6}{7}$, and $t = -\frac{15}{7}$.


5. A freight elevator can hold a maximum weight of $5{,}450$ pounds during one trip. A $190$-pound person needs to deliver several boxes using the freight elevator. Some of these boxes weigh $23$ pounds each and the others weigh $60$ pounds each. Which inequality represents the possible combinations of the number of $23$-pound boxes, $x$, and the number of $60$-pound boxes, $y$, the person can deliver during one trip if only the person and the boxes are on the freight elevator?
A. $60x + 23y \ge 5{,}450$
B. $23x + 60y \ge 5260$
C. $60x + 23y \le 5{,}450$
D. $23x + 60y \le 5260$
Answer: D
Domain: Algebra
Difficulty: Medium
Explanation: The boxes weigh $23x + 60y$ pounds in total, and together with the person they can weigh at most $5{,}450$ pounds. So $23x + 60y + 190 \le 5{,}450$, or $23x + 60y \le 5260$.


6.

$$\begin{gathered} (x + k) + \dfrac{9}{2}(y + t) + 19 = 0 \\[4pt] (x + k) - \dfrac{9}{2}(y + t) - 19 = 0 \end{gathered}$$

In the given system of equations, $k$ and $t$ are constants. The solution to this system is $(x, y)$. What is the value of $18(y + t)$?
A. $-76$
B. $0$
C. $38$
D. $9$
Answer: A
Domain: Algebra
Difficulty: Medium
Explanation: Subtracting the second equation from the first gives $9(y + t) + 38 = 0$, so $9(y + t) = -38$. Multiplying by $2$ gives $18(y + t) = -76$.


7.

| Number of cars | Maximum number of passengers and crew |
|:---:|:---:|
| 2 | 75 |
| 7 | 245 |
| 9 | 313 |

The table shows the linear relationship between the number of cars, $c$, on a commuter train and the maximum number of passengers and crew, $p$, that the train can carry. Which equation represents the linear relationship between $c$ and $p$?
A. $34p - c = 7$
B. $34c - p = 7$
C. $34p - c = -7$
D. $34c - p = -7$
Answer: D
Domain: Algebra
Skill: Linear Functions
Difficulty: Medium
Explanation: The slope is $\frac{245 - 75}{7 - 2} = 34$ (and $\frac{313 - 245}{9 - 7} = 34$). Writing $p = 34c + b$ and using $(2, 75)$ gives $75 = 68 + b$, so $b = 7$. Then $p = 34c + 7$, which is equivalent to $34c - p = -7$.


8. A circle in the $xy$-plane has its center at $(2, 9)$. Line $t$ is tangent to this circle at the point $(a, -4)$, where $a$ is a constant. The slope of line $t$ is $\dfrac{6}{5}$. What is the value of $a$?
A. $-\dfrac{68}{5}$
B. $-\dfrac{53}{6}$
C. $\dfrac{77}{6}$
D. $\dfrac{88}{5}$
Answer: D
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: The radius to the point of tangency is perpendicular to the tangent line, so its slope is $-\frac{5}{6}$. Then $\frac{-4 - 9}{a - 2} = -\frac{5}{6}$, so $a - 2 = \frac{78}{5}$ and $a = \frac{88}{5}$.


9.

| | Black | Brown | Blue | Total |
|:---:|:---:|:---:|:---:|:---:|
| Short | 19 | 20 | 24 | 63 |
| Regular | 17 | 21 | 22 | 60 |
| Long | 14 | 25 | 19 | 58 |
| **Total** | 50 | 66 | 65 | 181 |

A department store sells pants in three lengths: short, regular, and long. The table summarizes the distribution of pant length, by color, for all the pants in the store. A pair of pants is selected at random. What is the probability of selecting a pair of pants that is brown, given that the pair of pants is regular length? (Express your answer as a decimal or fraction, not as a percent.)
Answer: 7/20 | 0.35
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: There are $60$ pairs of regular-length pants, and $21$ of them are brown. The probability is $\frac{21}{60} = \frac{7}{20}$, or $0.35$.


10.

Cell body diameter (micrometers)
| Classification | Less than 20 | 20 to 30 | Greater than 30 |
|:---:|---:|---:|---:|
| **Sensory neuron** | 13 | 7 | 2 |
| **Motor neuron** | 0 | 17 | 18 |
| **Interneuron** | 10 | 33 | 0 |

For $100$ neurons, the table summarizes the distribution of classification and cell body diameter. One of these neurons will be selected at random. What is the probability of selecting a neuron with a cell body diameter that is less than or equal to $30$ micrometers, given that it is **not** classified as a motor neuron? (Express your answer as a decimal or fraction, not as a percent.)
Answer: 63/65
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: The neurons not classified as motor neurons are the $13 + 7 + 2 = 22$ sensory neurons and the $10 + 33 + 0 = 43$ interneurons, $65$ in all. Of these, $13 + 7 + 10 + 33 = 63$ have a cell body diameter less than or equal to $30$ micrometers. The probability is $\frac{63}{65}$ (or $.9692$).


11. While the mass of an object is the same everywhere, the weight of an object is not the same on different planets. An object has a weight of $70.00$ pounds on Earth and a weight of $74.62$ pounds on Saturn. The object's weight on Jupiter is $252.8\%$ of its weight on Earth. If the object's weight on Saturn is $x\%$ of its weight on Jupiter, which of the following is closest to the value of $x$?
A. $42.17$
B. $69.76$
C. $176.96$
D. $269.48$
Answer: A
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: The object's weight on Jupiter is $2.528(70.00) = 176.96$ pounds. So $x = \frac{74.62}{176.96}(100) \approx 42.17$.


12.

![A circle with points A, B, C, and E on it. Chords AC and BE intersect at point D inside the circle, with a right-angle mark at D. Segments AB and BC are drawn, and angle ABC is marked as a right angle.](tests/images/september-2025/q27.svg)

*Note: Figure not drawn to scale.*

In the figure shown, points $A$, $B$, $C$, and $E$ lie on the circle, and $AB < BC$. Segment $AC$ is perpendicular to segment $BE$ at point $D$, and $BD = \sqrt{390}$. The diameter of the circle is $197$. If $\dfrac{CD}{AD} = r$, what is the value of $r$?
Answer: 97.5
Domain: Geometry and Trigonometry
Difficulty: Hard
Explanation: Angle $ABC$ is a right angle inscribed in the circle, so $\overline{AC}$ is a diameter and $AC = 197$. In right triangle $ABC$, the altitude $BD$ satisfies $BD^2 = AD \cdot CD$, so $AD \cdot CD = 390$ and $AD + CD = 197$. Then $AD$ and $CD$ are the solutions of $u^2 - 197u + 390 = 0$, which are $2$ and $195$. Since $AB < BC$, $AD < CD$, so $AD = 2$, $CD = 195$, and $r = \frac{195}{2} = 97.5$.


`
});
