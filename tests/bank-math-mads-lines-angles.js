SATLibrary.register({
  id: 'bank-math-mads-lines-angles',
  source: String.raw`---
title: Lines & Angles — MADS Math
section: topic
subject: math
category: Lines & Angles
description: Question bank — MADS Math: 8 Lines & Angles questions from SAT-MADS-Math-21-subtype.pdf (curated collection).
---

## Math

1.

The measure of an exterior angle of a regular polygon is $2x$, and the number of sides of regular polygon is $y$. Which of the following correctly describes the relationship between $y$ and $x$?
A. $x = 360/y$
B. $x = 720/y$
C. $xy = 180$
D. $x/y = 360$
Answer: C
Domain: Geometry and Trigonometry
Skill: Lines & Angles
Difficulty: Easy
Explanation: Choice C is correct. The exterior angles of a regular polygon add to 360°, so 2x = 360/y. That gives xy = 180.


2.

The measures of the angles of a pentagon are $6x$, $(2x + 20°)$, $(3x − 20°)$, $2x$ and $14x$. Find $x$.
Answer: 20
Domain: Geometry and Trigonometry
Skill: Lines & Angles
Difficulty: Easy
Explanation: The correct answer is 20. A pentagon's angles add to 540°. 6x + 2x + 20 + 3x − 20 + 2x + 14x = 27x = 540, so x = 20.


3.

![Parallel lines figure|260](tests/images/bank-math-mads-lines-angles/fig-1.svg)

In the figure shown, points $Q, R, S,$ and $T$ lie on line segment $PV$, and line segment $RU$ intersects line segment $SX$ at point $W$. The measure of $\angle SQX$ is 48°, the measure of $\angle SXQ$ is 86°, the measure of $\angle SWU$ is 85°, and the measure of $\angle VTU$ is 162°. What is the measure, in degrees, of $\angle TUR$?
Answer: 123
Domain: Geometry and Trigonometry
Skill: Lines & Angles
Difficulty: Hard
Explanation: The correct answer is 123. Triangle SQX: angle QSX = 180 − 48 − 86 = 46°. Triangle RSW: angle RSW = 46°, angle RWS = 180 − 85 = 95°, so angle SRW = 39°. Triangle RTU: angle R = 39°, angle RTU = 180 − 162 = 18°, so angle TUR = 180 − 39 − 18 = 123°.


4.

The measure of an interior angle of a regular polygon with 32 sides is $675p$ degrees. Find the value of $p$.
Answer: 0.25
Domain: Geometry and Trigonometry
Skill: Lines & Angles
Difficulty: Easy
Explanation: The correct answer is 0.25. Each interior angle is 180(30)/32 = 168.75°. 675p = 168.75, so p = 0.25.


5.

![Parallel lines figure|260](tests/images/bank-math-mads-lines-angles/fig-2.svg)

If in the figure below, $l \parallel m$, which of the following is a correct relationship between $x, y,$ and $z$?
A. $y = x$
B. $y = x − z$
C. $x = z − y$
D. $x + y + z = 180$
Answer: C
Domain: Geometry and Trigonometry
Skill: Lines & Angles
Difficulty: Medium
Explanation: Choice C is correct. Draw a line through the vertex of angle z parallel to l and m. It splits z into two parts equal to x and y (alternate interior angles), so z = x + y and x = z − y.


6.

![Parallel lines figure|260](tests/images/bank-math-mads-lines-angles/fig-3.svg)

In the figure shown, line $r$ is parallel to line $s$, and both lines are intersected by line $t$. If $x = 2w + 24$, $y = 5w + 29$, and $7w = a$, where $a$ is a constant, what is the value of $a$?
Answer: 127
Domain: Geometry and Trigonometry
Skill: Lines & Angles
Difficulty: Medium
Explanation: The correct answer is 127. From the figure, angles x and y are supplementary: (2w + 24) + (5w + 29) = 180, so 7w = 127.


7.

![Parallel lines figure|260](tests/images/bank-math-mads-lines-angles/fig-4.svg)

In the figure, line $n$ intersects lines $r$ and $s$. Line $r$ is parallel to line $s$. What is the value of $x$?
Answer: 16
Domain: Geometry and Trigonometry
Skill: Lines & Angles
Difficulty: Medium
Explanation: The correct answer is 16. Since r ∥ s, the angle x and the 164° angle form a straight line pair: x = 180 − 164 = 16.


8.

![Parallel lines figure|260](tests/images/bank-math-mads-lines-angles/fig-5.svg)

In the figure below, $AF$, $BE$, and $CD$ are parallel. Points $B$ and $E$ lie on $AC$ and $FD$, respectively. If $AB = 9$, $BC = 18.5$, and $FE = 8.5$, what is the length of $ED$, to the nearest tenth?
A. 16.8
B. 17.5
C. 18.4
D. 19.6
Answer: B
Domain: Geometry and Trigonometry
Skill: Lines & Angles
Difficulty: Medium
Explanation: Choice B is correct. Parallel lines cut the two transversals proportionally: AB/BC = FE/ED. ED = 8.5 × 18.5/9 ≈ 17.5.

`});
