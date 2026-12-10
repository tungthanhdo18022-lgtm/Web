/*
 * Practice test: October 2025 (9 questions).
 * Written in the same text format as the admin builder (see the "Syntax" guide there).
 * Note: the content lives inside String.raw`...` — do not use backticks (`) inside the test.
 */
SATLibrary.register({
  id: 'october-2025',
  source: String.raw`
---
title: October 2025
author: tungtks18022
date: 2025-10
description: A 8-question SAT Math practice set mixing multiple-choice and student-produced response questions.
time: 27
---

1. Hannah and Wyatt are saving money to purchase a car. Hannah saves $1/5$ of her salary each month, and Wyatt saves $2/7$ of his salary each month. Together, they save a total of \$3,270 from their monthly salaries each month. If $h$ and $w$ represent Hannah's and Wyatt's monthly salaries, in dollars, respectively, which equation shows the relationship between $h$ and $w$?
A. $h + w = 3{,}270$
B. $h + 2w = 3{,}270$
C. $10h + 7w = 114{,}450$
D. $7h + 10w = 114{,}450$
Answer: D
Domain: Algebra
Skill: Linear Equations
Difficulty: Medium
Explanation: Each month, Hannah saves $\frac{1}{5}h$ dollars and Wyatt saves $\frac{2}{7}w$ dollars, so $\frac{1}{5}h + \frac{2}{7}w = 3{,}270$. Multiplying both sides of this equation by $35$ gives $7h + 10w = 114{,}450$.


2.

![A shaded rectangle labeled pool sits inside a larger rectangle, and the region between them is labeled concrete path. Double-headed arrows across the path at the top and at the left are each labeled x ft.](tests/images/october-2025/q3.svg)

*Note: Figure not drawn to scale.*

The figure shows a rectangular pool surrounded by a concrete path that is $x$ feet (ft) wide on all sides. The pool is $21$ ft long and $11$ ft wide. The area of the concrete path is $144\text{ ft}^2$. What is the value of $x$?
A. $2$
B. $4$
C. $18$
D. $36$
Answer: A
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: The pool and the path together form a rectangle that is $21 + 2x$ ft long and $11 + 2x$ ft wide, so the area of the path is $(21 + 2x)(11 + 2x) - 21(11) = 4x^2 + 64x$. Setting $4x^2 + 64x = 144$ gives $x^2 + 16x - 36 = 0$, or $(x + 18)(x - 2) = 0$. Since $x > 0$, $x = 2$.


3.

| Number of bald eagles | Number of days |
|:---:|:---:|
| 0 | 1 |
| 1 | 3 |
| 2 | 4 |
| 3 | 5 |
| 4 | 4 |
| 5 | 3 |
| 19 | 1 |

At a nature preserve, a wildlife biologist counted bald eagles from an observation deck at the same time each day for $21$ days. The table summarizes the resulting data set, data set A. The data value $19$ was recorded in error and is removed from data set A to create data set B, which consists of the remaining $20$ data values. Which statement best compares the median of data set A and the median of data set B?
A. The median of data set B is less than the median of data set A.
B. The median of data set B is equal to the median of data set A.
C. The median of data set B is greater than the median of data set A.
D. There is not enough information to compare the medians of the two data sets.
Answer: B
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: In increasing order, data set A has one $0$, three $1$s, four $2$s, and five $3$s, so the $9$th through $13$th values are all $3$. Data set A has $21$ values, so its median is the $11$th value, $3$. Data set B has $20$ values, so its median is the mean of the $10$th and $11$th values, which is also $3$. The medians are equal.


4. A researcher investigated two species of mites: a predator and its prey. At the start of a week, there was an equal number of the two species. At the end of the week, the number of prey had increased by $1{,}900\%$ of the number of prey at the start of the week, and the number of predators had increased by $150\%$ of the number of predators at the start of the week. The number of prey at the end of the week was $p\%$ greater than the number of predators at the end of the week. What is the value of $p$?
Answer: 700
Domain: Problem-Solving and Data Analysis
Skill: Percent/Ratio & Proportion
Difficulty: Medium
Explanation: Let $N$ be the number of each species at the start of the week. At the end of the week, there were $N + 19N = 20N$ prey and $N + 1.5N = 2.5N$ predators. Since $\frac{20N - 2.5N}{2.5N} = 7$, the number of prey was $700\%$ greater, so $p = 700$.


5. A school is ordering tablet computers for its students. The tablets cost \$170 each, and $7\%$ tax is added to the total cost of the order. If the school can spend no more than $53{,}400$ dollars on the tablets, including tax, what is the maximum number of tablets that the school can order?
Answer: 293
Domain: Algebra
Skill: Linear Inequalities
Difficulty: Medium
Explanation: Including tax, each tablet costs $170(1.07) = 181.9$ dollars, so $n$ tablets cost $181.9n$ dollars. Solving $181.9n \le 53{,}400$ gives $n \le \frac{53{,}400}{181.9} \approx 293.6$, so the maximum number of tablets is $293$.


6. A giant panda is predicted to have a mass between $\dfrac{1}{950}$ and $\dfrac{1}{850}$ times its mother's mass when it is born. If its mother is predicted to have a mass of $95{,}950$ grams when the giant panda is born, which inequality best represents the prediction of the giant panda's mass $p$, in grams, when it is born?
A. $10.1 \le p < 11.289$
B. $101 \le p < 112.89$
C. $1{,}010 \le p < 1{,}128.9$
D. $10{,}100 \le p < 11{,}289$
Answer: B
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: The predicted mass is between $\frac{1}{950}(95{,}950) = 101$ grams and $\frac{1}{850}(95{,}950) \approx 112.88$ grams. Of the choices, only $101 \le p < 112.89$ has bounds of this size; each other choice is too small or too large by a factor of $10$ or $100$.


7.

$$18qrt - 2qrs + 10rst = 0$$

In the given equation, $q$, $r$, $s$, and $t$ are positive, and $\dfrac{q}{t}$ is greater than $5$. Which expression is equivalent to $s$?
A. $\dfrac{-9qt}{q - 5t}$
B. $\dfrac{9qt}{q - 5t}$
C. $18qrt$
D. $\dfrac{2qt}{q - 5t}$
Answer: B
Domain: Advanced Math
Skill: Expressions
Difficulty: Hard
Explanation: Dividing both sides by $2r$ gives $9qt - qs + 5st = 0$, so $s(q - 5t) = 9qt$. Since $\frac{q}{t} > 5$, $q - 5t > 0$, so $s = \frac{9qt}{q - 5t}$.


8.

$$\begin{gathered} f(x) = 10x^{10} + 3x^8 \\[4pt] g(x) = -17x^7 + 9x^5 \end{gathered}$$

The polynomial $p(x)$ is defined as the product of the given polynomials, $f(x)$ and $g(x)$. What is the coefficient of $x^{15}$ in $p(x)$?
Answer: 39
Domain: Advanced Math
Skill: Polynomials
Difficulty: Medium
Explanation: In $p(x) = f(x)g(x)$, the $x^{15}$ terms come from $(10x^{10})(9x^5) = 90x^{15}$ and $(3x^8)(-17x^7) = -51x^{15}$. So the coefficient of $x^{15}$ is $90 - 51 = 39$.


`
});
