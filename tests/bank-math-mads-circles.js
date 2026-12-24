SATLibrary.register({
  id: 'bank-math-mads-circles',
  source: String.raw`---
title: Circles — MADS Math
section: topic
subject: math
category: Circles
description: Question bank — MADS Math: 20 Circles questions from SAT-MADS-Math-21-subtype.pdf (curated collection).
---

## Math

1.

A circle in the $xy$-plane has equation $(x + 3)^2 + (y − 1)^2 = 25$. Which of the following points does NOT lie in the interior of the circle?
A. (−7, 3)
B. (−3, 1)
C. (0, 0)
D. (3, 2)
Answer: D
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Easy
Explanation: Choice D is correct. A point is inside if (x + 3)² + (y − 1)² < 25. (3, 2): 36 + 1 = 37 > 25, so it is outside.

(−7, 3): 16 + 4 = 20. (−3, 1): 0. (0, 0): 9 + 1 = 10. All are inside.


2.

![Circle figure|260](tests/images/bank-math-mads-circles/fig-1.svg)

The circle below has center $O$, the length of arc ADC is $5π$, and $x = 100$. What is the length of arc ABC?
A. $9π$
B. $13π$
C. $18π$
D. $(13/12)π$
Answer: B
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: Choice B is correct. Arc ADC has central angle 100°, so 5π is 100/360 of the circumference: C = 18π. Arc ABC = 18π − 5π = 13π.


3.

![Circle figure|260](tests/images/bank-math-mads-circles/fig-3.svg)

In the figure below, $O$ is the center of the circle with radius 1, and line $CD$ is tangent to the circle at $A$. If the measure of $\angle AOC$ is $30°$ and the length of $\overline{CD}$ is 3, what is the length of $\overline{BD}$?
A. 2.62
B. 2.93
C. 3.14
D. 3.42
Answer: C
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Hard
Explanation: Choice C is correct. OA = 1 and angle AOC = 30°, so AC = tan 30° ≈ 0.577 and AD = 3 − 0.577 ≈ 2.423. B is opposite A, so AB = 2 and AB ⊥ AD. BD = √(2² + 2.423²) ≈ √9.87 ≈ 3.14.


4.

In the coordinate plane, the circle whose equation is $(x + 10)^2 + (y + 2)^2 = 36$ is to be translated 3 units to the right, 2 units down and scale factor is $√2$. What is the equation of the translated circle?
A. $(x + 7)^2 + (y + 4)^2 = 72$
B. $(x + 13)^2 + (y + 4)^2 = 72$
C. $(x − 7)^2 + (y − 4)^2 = 36√2$
D. $(x − 7)^2 + (y + 4)^2 = 36√2$
Answer: A
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: Choice A is correct. Center (−10, −2) moves to (−7, −4). The radius 6 becomes 6√2, so r² = 72: (x + 7)² + (y + 4)² = 72.


5.

![Circle figure|260](tests/images/bank-math-mads-circles/fig-4.svg)

In the figure shown, $O$ is the center of the circle with radius 8 and $A$, $B$, and $C$ are points on the circle. If area of $AOB$ is $12.8π$, what is the measure of $\angle ACB$?
A. 32°
B. 36°
C. 40°
D. 72°
Answer: B
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: Choice B is correct. Sector AOB: (θ/360)π(8²) = 12.8π, so θ = 72°. The inscribed angle ACB is half the central angle: 36°.


6.

A circle in the $xy$-plane with center (1, −3) passes through point (7, 5). Which of the following is the equation of the circle?
A. $(x − 7)^2 + (y − 5)^2 = 28$
B. $(x + 7)^2 + (y + 5)^2 = 28$
C. $(x − 1)^2 + (y + 3)^2 = 100$
D. $(x + 1)^2 + (y − 3)^2 = 100$
Answer: C
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: Choice C is correct. r² = (7 − 1)² + (5 + 3)² = 36 + 64 = 100. Equation: (x − 1)² + (y + 3)² = 100.


7.

$x^2 + 2x + y^2 − 6y = 6$
The graph of the equation above on the $xy$-plane is a circle. What is the perimeter of the circle?
A. $2π$
B. $4π$
C. $2√10π$
D. $8π$
Answer: D
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Easy
Explanation: Choice D is correct. Complete the square: (x + 1)² + (y − 3)² = 6 + 1 + 9 = 16, so r = 4. Circumference = 2π(4) = 8π.


8.

In the $xy$-plane, a circle has equation $x^2 + y^2 + 20x + 20y + 100 = 0$, is tangent to the $x$-axis at $R$ and the $y$-axis at $P$, and line $l$ passes through the points of tangency. If the area of the circle is $100\pi$, what is the equation of line $l$?
A. $y = −x + 10$
B. $y = −x − 10$
C. $y = x + 10$
D. $y = x − 10$
Answer: B
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Hard
Explanation: Choice B is correct. Complete the square: (x + 10)² + (y + 10)² = 100. Center (−10, −10), radius 10, so it touches the axes at (−10, 0) and (0, −10). The line through them: y = −x − 10.


9.

![Circles figure|260](tests/images/bank-math-mads-circles/fig-5.svg)

In the figure below, the circles are tangent to each other and their radii are in a ratio of 1:2. If the sum of their areas is $180\pi$, what is the length of $AB$?
A. $2\sqrt{15}$
B. $12\sqrt{15}$
C. 18
D. 36
Answer: D
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Hard
Explanation: Choice D is correct. Radii r and 2r: πr² + 4πr² = 180π, so r = 6 and 2r = 12. AB spans both diameters: 12 + 24 = 36.


10.

A circle in the $xy$-plane has its center at ($−7, 3$) and has a radius of 9. An equation of this circle is $x^2 + y^2 + ax + by + c = 0$, where $a$, $b$, and $c$ are constants. What is the total value of $a$, $b$, $c$?
A. −23
B. −31
C. −43
D. −15
Answer: D
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: Choice D is correct. (x + 7)² + (y − 3)² = 81 expands to x² + 14x + y² − 6y + 49 + 9 − 81 = 0. So a = 14, b = −6, c = −23, and a + b + c = −15.


11.

$(x − 3)^2 + (y + 1)^2 = 100$
$y = 3 − 2k$
What is the value of $k$ so the system has NO solution?
A. −3
B. 0
C. 6
D. 8
Answer: D
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: Choice D is correct. y = 3 − 2k is a horizontal line. The circle's y-values run from −1 − 10 = −11 to −1 + 10 = 9. No solution means the line is above 9 or below −11. k = 8 gives y = −13, below the circle.

k = −3 gives y = 9 (touches the top), k = 0 gives y = 3, and k = 6 gives y = −9: all meet the circle.


12.

In the $xy$-plane, the point (6, 3) is the center of circle I. The line segment with endpoints $(x, 5)$ and $(9, y)$ and cross center I. What is the value of $x + y$?
A. 4
B. 9
C. 14
D. 18
Answer: A
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Easy
Explanation: Choice A is correct. The segment passes through the center, so it is a diameter and the center is its midpoint. (x + 9)/2 = 6 gives x = 3, and (5 + y)/2 = 3 gives y = 1. x + y = 4.


13.

$x^2 + 20x + y^2 + 16y = −20$
The equation above defines a circle in the $xy$-plane. What is the radius of the circle?
A. 6
B. 12
C. 13
D. 26
Answer: B
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Easy
Explanation: Choice B is correct. Complete the square: (x + 10)² + (y + 8)² = −20 + 100 + 64 = 144. Radius = 12.


14.

A square is inscribed in a circle with a radius of $9\sqrt{2}$ inches. What is the perimeter of the square, in inches?
Answer: 72
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Easy
Explanation: The correct answer is 72. The square's diagonal is the circle's diameter: 18√2. A square's side is diagonal/√2 = 18. Perimeter = 4 × 18 = 72.


15.

$(x + a)^2 + (y + b)^2 = 100$
The given equation is a circle. If the given equation is tangent to both axes, what is the minimum value of $(a + b)$?
Answer: -20
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: The correct answer is -20. The center is (−a, −b) and the radius is 10. Tangent to both axes means |a| = |b| = 10. The smallest sum is a = b = −10: a + b = −20.


16.

Which of the following is the equation of a circle in the $xy$-plane that has center $(4, 2)$ and a diameter with an endpoint at $(1, 4)$?
A. $(x − 4)^2 + (y − 2)^2 = 13$
B. $(x − 4)^2 + (y − 2)^2 = \sqrt{13}$
C. $(x + 4)^2 + (y + 2)^2 = 13$
D. $(x + 4)^2 + (y + 2)^2 = \sqrt{13}$
Answer: A
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: Choice A is correct. r² = (4 − 1)² + (2 − 4)² = 9 + 4 = 13, so (x − 4)² + (y − 2)² = 13.

B uses r instead of r². C and D have the wrong signs for the center.


17.

A circle has diameters $AC$ and $BD$. The circumference of the circle is $84\pi$, and the length of arc $DA$ is 2 times the length of arc $AB$. What is the length of arc $BC$?
A. $2\pi$
B. $14\pi$
C. $21\pi$
D. $28\pi$
Answer: D
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Easy
Explanation: Choice D is correct. Arcs AB and DA make up a semicircle (B to D), so AB = 60° and DA = 120°. Arc BC is opposite arc DA, so it is also 120°: (120/360)(84π) = 28π.


18.

A circle in the $xy$-plane has its center at $(−2, −4)$. Line $k$ is tangent to this circle at the point $(−5, −5)$. What is the slope of line $k$?
A. −3
B. −1/3
C. 1/3
D. 3
Answer: A
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Hard
Explanation: Choice A is correct. Slope of the radius from (−2, −4) to (−5, −5): (−1)/(−3) = 1/3. A tangent is perpendicular to the radius, so its slope is −3.


19.

$x^2 − 6x + y^2 − 12y − 36 = 0$
In the $xy$-plane, the graph of the given equation is a circle. If this circle is inscribed in a square, what is the perimeter of the square?
A. 24
B. 36
C. 72
D. 144
Answer: C
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Easy
Explanation: Choice C is correct. (x − 3)² + (y − 6)² = 36 + 9 + 36 = 81, so r = 9. The square's side is the diameter, 18. Perimeter = 72.


20.

![Circle figure|260](tests/images/bank-math-mads-circles/fig-6.svg)

The diagram shows a cross-section of the Earth. Two cities, $X$ and $Y$, lie on the same longitude. Given that the radius of the Earth is 6371 km, calculate the distance, $XY$, between the two cities. Round your answer to the nearest kilometer.
Answer: 13343
Domain: Geometry and Trigonometry
Skill: Circles
Difficulty: Medium
Explanation: The correct answer is 13343. XY is the arc for a 120° central angle: (120/360) × 2π × 6,371 ≈ 13,343.4 km, which rounds to 13,343 km.

`});
