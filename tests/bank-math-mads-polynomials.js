SATLibrary.register({
  id: 'bank-math-mads-polynomials',
  source: String.raw`---
title: Polynomials — MADS Math
section: topic
subject: math
category: Polynomials
description: Question bank — MADS Math: 33 Polynomials questions from SAT-MADS-Math-21-subtype.pdf (curated collection).
---

## Math

1.

Which of the following is a factor of $4x^2 + 20x − 75$?
I. $x − 3$
II. $2x − 5$
A. I only
B. II only
C. I and II
D. Neither I nor II
Answer: B
Domain: Advanced Math
Skill: Polynomials
Difficulty: Hard
Explanation: Choice B is correct. 4x² + 20x − 75 = (2x − 5)(2x + 15). So 2x − 5 is a factor. x − 3 is not: at x = 3 the value is 36 + 60 − 75 = 21 ≠ 0.


2.

$P(x) = (x + 3)Q(x) + R$ The equation above shows when $P(x)$ is divided by $(x + 3)$, the remainder is $R$, where $Q(x)$ is the quotient. If $P(x) = 5x^2 − 3x + 4$, what is the value of $R$?
Answer: 58
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: The correct answer is 58. The remainder when dividing by x + 3 is P(−3) = 5(9) + 9 + 4 = 58.


3.

Which of the following is NOT a factor of $x^5 + x^3 + 2x^2 − 12x + 8$?
A. $x − 1$
B. $x + 2$
C. $x^2 + 4$
D. $x − 2$
Answer: D
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice D is correct. Test x = 2: 32 + 8 + 8 − 24 + 8 = 32 ≠ 0, so x − 2 is not a factor.

x = 1 and x = −2 give 0, and the polynomial equals (x − 1)²(x + 2)(x² + 4), so A, B, C are factors.


4.

The graph of which of the following functions has exactly three distinct $x$-intercepts?
A. $f(x) = (x^2 − 324)(x + 18)$
B. $f(x) = (x^2 + 18)(x + 18)^2$
C. $f(x) = (x^2 + 32x + 324)(x + 18)$
D. $f(x) = (x^2 + 32x − 324)(x + 18)$
Answer: D
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: Choice D is correct. x² + 32x − 324 has two real roots (discriminant 1,024 + 1,296 > 0), and neither is −18. With x + 18, that makes three distinct intercepts.

A: (x − 18)(x + 18)² has 2. B: x² + 18 has no real roots, so 1. C: x² + 32x + 324 has no real roots, so 1.


5.

![Graph of a function in the xy-plane|260](tests/images/bank-math-mads-polynomials/fig-1.svg)

Which of the following could be the equation of the graph shown in the $xy$-plane?
A. $y = −(1/10)x(x − 4)(x + 5)$
B. $y = −(1/10)x(x − 4)(x + 5)^2$
C. $y = −(1/10)x(x − 5)(x + 4)$
D. $y = −(1/10)x^2(x − 4)(x + 5)$
Answer: B
Domain: Advanced Math
Skill: Polynomials
Difficulty: Hard
Explanation: Choice B is correct. The graph crosses the x-axis at 0 and 4 and just touches it at −5, so (x + 5) is squared. B is the only choice with roots 0, 4 and a double root at −5.


6.

![Graph of a function in the xy-plane|260](tests/images/bank-math-mads-polynomials/fig-2.svg)

If the graph of the function $f$ has $x$-intercepts at −2 and 1, and a $y$-intercept at 0, which of the following could define $f$?
A. $f(x) = −2x(x − 1)(x + 2)$
B. $f(x) = −2x(x − 1)(x + 2)^2$
C. $f(x) = 2x(x + 1)(x − 2)$
D. $f(x) = 2x(x + 1)(x − 2)^2$
Answer: B
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice B is correct. The intercepts are −2, 0, 1. The graph touches (does not cross) at −2, so (x + 2) is squared: f(x) = −2x(x − 1)(x + 2)².


7.

| x | f(x) |
| --- | --- |
| −2 | −2 |
| −1 | 3 |
| 0 | 2 |
| 1 | 7 |
| 2 | 30 |

The table gives some values of $x$ and the corresponding values of $f(x)$ for polynomial function $f$. Which of the following could be the graph of $f$ in the $xy$-plane, where $y = f(x)$?
A. Graph A: local max about 6 near x = −1.5, local min 2 at x = 0, steep rise
B. Graph B: monotone increasing curve with an inflection near x = 0
C. Graph C: small bump about 2 near x = −1, dip below the axis near x = 0, steep rise
D. Graph D: local max about 4 near x = −1, local min 2 at x = 0, steep rise
Answer: D
Domain: Advanced Math
Skill: Polynomials
Difficulty: Hard
Explanation: Choice D is correct. The table gives f(−2) = −2, f(−1) = 3, f(0) = 2, f(1) = 7, f(2) = 30. So the graph rises to a high point near x = −1 (about 3 to 4), dips to 2 at x = 0, then rises steeply. Graph D matches.


8.

Function $f$ is defined by $f(x) = (x + 6)(x + 5)(x + 1)$. Function $g$ is defined by $g(x) = f(x − 5)$. The graph of $y = g(x)$ in the $xy$-plane has $x$-intercepts at $(a, 0)$, $(b, 0)$, and $(c, 0)$, where $a$, $b$, and $c$ are distinct constants. What is the value of $a + b + c$?
A. −12
B. −27
C. 3
D. 15
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: Choice C is correct. f has zeros −6, −5, −1. g(x) = f(x − 5) shifts them right 5: −1, 0, 4. Sum = 3.


9.

$39z^{38} + bz^{19} + 80$
In the given expression, $b$ is a positive integer. If the remainder of expression divided by $qz^{19} + r$ is 17, where $q$ and $r$ are positive integers, what is the greatest possible value of $b$?
Answer: 2458
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: The correct answer is 2458. Let u = z¹⁹. A remainder of 17 means 39u² + bu + 63 is divisible by qu + r, so 39u² + bu + 63 = (qu + r)(su + t) with qs = 39 and rt = 63. b = qt + rs is largest with q = 39, t = 63, r = s = 1: b = 2,457 + 1 = 2,458.


10.

Which of the following is a factor of $3x^2 + 20x − 63$?
I. $x − 9$
II. $3x − 7$
A. I only
B. II only
C. I and II
D. Neither I nor II
Answer: B
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice B is correct. 3x² + 20x − 63 = (3x − 7)(x + 9). So 3x − 7 is a factor, but x − 9 is not.


11.

$8x^2(2x − 11)(2x − u) = 0$
The total value of solutions in this polynomial function is 16. What is value of $u$?
Answer: 21
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: The correct answer is 21. The solutions are 0, 11/2, and u/2. Their sum: 11/2 + u/2 = 16, so u = 21.


12.

The polynomial $p(x) = 3(x + 5)(x − \sqrt{8k − 3})(x + \sqrt{8k − 3})$ has product of 3 solutions is 135. Find the value of $k$?
Answer: 3.75
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: The correct answer is 3.75. The solutions are −5 and ±√(8k − 3). Product: −5 × (−(8k − 3)) = 5(8k − 3) = 135. So 8k − 3 = 27 and k = 3.75.


13.

| x | p(x) |
| --- | --- |
| 5 | 8 |
| −6 | 10 |
| −10 | 0 |

The table below gives selected values of a polynomial function $p$. Based on the values in the table, which of the following must be a factor of $p$?
A. $(x + 5)$
B. $(x + 6)$
C. $(x − 10)$
D. $(x + 10)$
Answer: D
Domain: Advanced Math
Skill: Polynomials
Difficulty: Hard
Explanation: Choice D is correct. p(−10) = 0, so x = −10 is a zero and (x + 10) is a factor.


14.

One of the factors of $2x^3 + 42x^2 + 208x$ is $x + b$, where $b$ is a positive constant. What is the smallest possible value of $b$?
Answer: 8
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: The correct answer is 8. 2x³ + 42x² + 208x = 2x(x² + 21x + 104) = 2x(x + 8)(x + 13). The smallest positive b is 8.


15.

![Graph of a function in the xy-plane|260](tests/images/bank-math-mads-polynomials/fig-3.svg)

The graph of $y = x^4 + 10x^3 + 10x^2 − 96x + c$ is shown below. Which of the following could be the value of $c$?
A. −120
B. −140
C. −8
D. 1
Answer: A
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: Choice A is correct. c is the y-intercept (the value at x = 0). The graph crosses the y-axis near −120.


16.

Which of the following has $x − 3b$ as a factor where $b$ is a positive integer?
A. $8x^2 + 29x + 15b$
B. $x^2 + 6x − 18b$
C. $3x^2 − 11x + 6b$
D. $2x^2 + 5x − 24b$
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice C is correct. x − 3b is a factor when x = 3b gives 0. C: 27b² − 33b + 6b = 27b(b − 1) = 0 when b = 1 ✓.

A and B give positive values (72b² + 102b and 9b²). D gives 9b(2b − 1), which needs b = 1/2, not an integer.


17.

![Graph of a function in the xy-plane|260](tests/images/bank-math-mads-polynomials/fig-4.svg)

If the graph of the function $f$ has $x$-intercepts at −1 and 5, and a $y$-intercept at −5/2, which of the following could define $f$?
A. $f(x) = (−1/3)(x − 1)^2(x + 5)$
B. $f(x) = (−1/10)(x − 1)(x + 5)^2$
C. $f(x) = (−1/10)(x + 1)(x − 5)^2$
D. $f(x) = (−1/10)(x − 5)(x + 1)^2$
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice C is correct. C has zeros −1 and 5, and f(0) = (−1/10)(1)(25) = −5/2 ✓.


18.

![Graph of a function in the xy-plane|260](tests/images/bank-math-mads-polynomials/fig-5.svg)

$f(x) = (x − a)(x + b)(x + c)$
The function $f$ is defined above where $a, b,$ and $c$ are positive constants. Which of the following could be the graph of $f$ in the $xy$-plane?
A. Graph A: negative leading coefficient, roots one negative and two positive
B. Graph B: negative leading coefficient, roots two negative and one positive
C. Graph C: positive leading coefficient, roots two negative and one positive
D. Graph D: positive leading coefficient, roots one negative and two positive
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: Choice C is correct. The zeros are a (positive), −b and −c (both negative), and the leading coefficient is +1. Graph C: rises to the right, with two negative zeros and one positive zero.


19.

Which expression is equivalent to $(4x^3 − x^2 + 3)(7x^2 + 6x)$?
A. $28x^5 + 17x^4 − 6x^3 − 21x + 18$
B. $28x^5 + 17x^4 − 6x^3 − 24x^2 + 18$
C. $28x^5 + 17x^4 − 6x^3 + 21x^2 + 18x$
D. $28x^5 + 31x^4 − 6x^3 + 21x^2 + 18x$
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice C is correct. 4x³(7x² + 6x) = 28x⁵ + 24x⁴. −x²(7x² + 6x) = −7x⁴ − 6x³. 3(7x² + 6x) = 21x² + 18x. Total: 28x⁵ + 17x⁴ − 6x³ + 21x² + 18x.


20.

$P(x) = 2x^3 − kx^2 + 4x − 5$
In the expression above, $k$ is a constant. If $P(x)$ is divisible by $x + 1$, what is the value of $k$?
A. −13
B. −11
C. 11
D. 13
Answer: B
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: Choice B is correct. Divisible by x + 1 means P(−1) = 0: −2 − k − 4 − 5 = 0, so k = −11.


21.

$(x^2 − c)/(x − b)$
In the expression above, $b$ and $c$ are positive integers. If the expression is equivalent to $x + b$ and $x \neq b$, which of the following could be the value of $c$?
A. 236
B. 440
C. 729
D. 999
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice C is correct. (x − b)(x + b) = x² − b², so c = b² must be a perfect square. 729 = 27².


22.

$26z^{18} + bz^9 + 35$
In the given expression, $b$ is a positive integer. If $qz^9 + r$ is a factor of the expression, where $q$ and $r$ are positive integers, what is the smallest possible value of $b$?
Answer: 61
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: The correct answer is 61. Let u = z⁹: 26u² + bu + 35 = (qu + r)(su + t), with qs = 26, rt = 35, and b = qt + rs. The smallest is q = 1, t = 35, r = 1, s = 26 (or the reverse): b = 35 + 26 = 61.


23.

$(x + 25)^2(x^2 − 49)^2 = 0$
What is one possible value of $x$?
Answer: 7 | -7 | -25
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: The correct answer is 7. (x + 25)² = 0 gives x = −25, and (x² − 49)² = 0 gives x = ±7. Any of 7, −7, −25 is accepted.


24.

$34z^{14} + bz^7 + 70$
In the given expression, $b$ is a positive integer. If $qz^7 + r$ is a factor of the expression, where $q$ and $r$ are positive integers, what is the greatest possible value of $b$?
Answer: 2381
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: The correct answer is 2381. Let u = z⁷: 34u² + bu + 70 = (qu + r)(su + t) with qs = 34, rt = 70, and b = qt + rs. Largest: q = 34, t = 70, r = s = 1: b = 2,380 + 1 = 2,381.


25.

Which of the following is a factor of $4x^2 + 31x − 45$?
I. $x − 9$
II. $4x − 5$
A. I only
B. II only
C. I and II
D. Neither I nor II
Answer: B
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice B is correct. 4x² + 31x − 45 = (4x − 5)(x + 9). So 4x − 5 is a factor and x − 9 is not.


26.

$58z^{14} + bz^7 + 70$
In the given expression, $b$ is a positive integer. If $qz^7 + r$ is a factor of the expression, where $q$ and $r$ are positive integers, what is the greatest possible value of $b$?
Answer: 4061
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: The correct answer is 4061. Let u = z⁷: 58u² + bu + 70 = (qu + r)(su + t), and b = qt + rs. Largest: q = 58, t = 70, r = s = 1: b = 4,060 + 1 = 4,061.


27.

Which expression is equivalent to $(x^3 + 6x^2 − 8x) + 8(x^2 + 4)$?
A. $x^3 + 4x^2 − 8x + 32$
B. $x^3 + 14x^2 − 8x + 32$
C. $x^3 + 8x^2 − 8x + 32$
D. $x^3 + 6x^2 − 8x + 32$
Answer: B
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice B is correct. 8(x² + 4) = 8x² + 32. Add: x³ + 14x² − 8x + 32.


28.

The function $f$ is defined by $f(x) = (x − 5)(x − 8)(x + k)$, where $k$ is a constant. In the $xy$-plane, the graph of $y = f(x)$ passes through the point $(−2, 0)$. What is the value of $f(0)$?
A. −140
B. 80
C. 140
D. 160
Answer: B
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: Choice B is correct. f(−2) = 0 means k = 2. f(0) = (−5)(−8)(2) = 80.


29.

$f(x) = x + 4$
$g(x) = 3x^2 − rx + 48$
The functions $f$ and $g$ are given. In function $g$, $r$ is a constant. If $f(x) \cdot g(x) = 3x^3 + 192$, what is the value of $r$?
Answer: 12
Domain: Advanced Math
Skill: Polynomials
Difficulty: Easy
Explanation: The correct answer is 12. (x + 4)(3x² − rx + 48) = 3x³ + (12 − r)x² + (48 − 4r)x + 192. To get 3x³ + 192, 12 − r = 0, so r = 12.


30.

The expression $(9x − 28)(15x + 4)$ is equivalent to the expression $ax^2 + bx + c$, where $a$, $b$, and $c$ are constants. What is the value of $b$?
Answer: -384
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: The correct answer is -384. b = 9(4) + (−28)(15) = 36 − 420 = −384.


31.

Which of the following expressions has a factor of $x + 5b$, where $b$ is a positive integer constant?
A. $3x^2 + 4x + 20b$
B. $3x^2 + 14x + 20b$
C. $3x^2 + 34x + 20b$
D. $3x^2 + 44x + 20b$
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice C is correct. x + 5b is a factor when x = −5b gives 0. C: 75b² − 170b + 20b = 75b(b − 2) = 0 when b = 2 ✓.

A gives 75b², B gives 75b² − 50b (b = 2/3), D gives 75b² − 200b (b = 8/3).


32.

The graph of which of the following functions has exactly three distinct $x$-intercepts?
A. $f(x) = (x^2 − 4)(x + 2)$
B. $f(x) = (x^2 + 4)(x + 2)^2$
C. $f(x) = (x^2 + 4x + 4)(x + 2)$
D. $f(x) = (x^2 + 4x − 4)(x + 2)$
Answer: D
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice D is correct. x² + 4x − 4 = 0 gives x = −2 ± 2√2, two roots different from −2. With x + 2 there are three distinct intercepts.

A and C have only 2 and −2 or just −2. B has only −2.


33.

$(x^2 − c)/(x − b)$
In the expression above, $b$ and $c$ are positive integers. If the expression is equivalent to $x + b$ and $x \neq b$, which of the following could be the value of $c$?
A. 222
B. 336
C. 625
D. 999
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: Choice C is correct. (x − b)(x + b) = x² − b², so c must be a perfect square: 625 = 25².

`});
