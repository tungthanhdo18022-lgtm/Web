/*
 * Practice test: December 2025 (15 questions).
 * Written in the same text format as the admin builder (see the "Syntax" guide there).
 * Note: the content lives inside String.raw`...` — do not use backticks (`) inside the test.
 */
SATLibrary.register({
  id: 'december-2025',
  source: String.raw`
---
title: December 2025
author: tungtks18022
date: 2025-12
description: A 15-question SAT Math practice set mixing multiple-choice and student-produced response questions.
time: 53
---

1. A real estate company offers a series of three webinars. $3{,}125$ people attended the first webinar. $56\%$ of the people who attended the first webinar attended the second webinar, and $26\%$ of the people who attended the first and second webinars attended the third webinar. How many people attended all three webinars?
Answer: 455
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: The number of people who attended the first and second webinars is $0.56(3{,}125) = 1{,}750$. Of these, $0.26(1{,}750) = 455$ people also attended the third webinar.

2.

![A line segment on a grid in the xy-plane, with tick marks labeled every 2 units from -8 to 8 on the x-axis and from 2 to 6 on the y-axis. The segment runs from the point (-7, 4) to the point (5, 7).](tests/images/december-2025/q4.svg)

The line segment shown in the $xy$-plane represents side $JK$ of isosceles triangle $JKL$, where side $JL$ is congruent to side $KL$. The perimeter of this triangle is $13\sqrt{17}$ units. What is the length, in units, of side $JL$ of this triangle?
A. $\sqrt{17}$
B. $3\sqrt{17}$
C. $5\sqrt{17}$
D. $6\sqrt{17}$
Answer: C
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: The endpoints of the segment are $(-7, 4)$ and $(5, 7)$, so $JK = \sqrt{12^2 + 3^2} = \sqrt{153} = 3\sqrt{17}$. Then $JL + KL = 13\sqrt{17} - 3\sqrt{17} = 10\sqrt{17}$, and since $JL = KL$, $JL = 5\sqrt{17}$.

3. The graph of a linear function $h$ (not shown), where $y = h(x)$, is a line completely contained in only quadrants I and II of the $xy$-plane. Which of the following could define the function $h$?
A. $h(x) = 16x + 16$
B. $h(x) = 16x$
C. $h(x) = 16$
D. $h(x) = -16$
Answer: C
Domain: Algebra
Skill: Linear Functions
Difficulty: Easy
Explanation: A line that lies only in quadrants I and II never crosses the $x$-axis, so it must be horizontal and lie above the $x$-axis. Of the choices, only $h(x) = 16$ defines such a line.

4.

$$H = 2.419L + 22.83$$

A group of biology students conducted an experiment to study the relationship between a person's femur length and the person's height. The given equation describes the relationship between the length $L$, in inches, of a student's femur and the student's estimated height $H$, in inches, for the students in the group. Which of the following is the best interpretation of $2.419$ in this context?
A. The increase in a student's estimated height, in inches, for each increase of $1$ inch in the student's femur length
B. The increase in a student's femur length, in inches, for each increase of $1$ inch in the student's estimated height
C. The increase in a student's femur length, in inches, for each increase of $22.83$ inches in the student's estimated height
D. The estimated height, in inches, of a student whose femur has a length of $1$ inch
Answer: A
Domain: Algebra
Skill: Linear Functions
Difficulty: Easy
Explanation: The value $2.419$ is the slope of the linear equation, so each increase of $1$ inch in the femur length $L$ increases the estimated height $H$ by $2.419$ inches.

5. A scientist studied the effects of mixing two chemicals, chemical A and chemical B, by gradually adding more of each chemical to a mixture of the two chemicals. At the start of the study, the mass of chemical A in the mixture was equal to the mass of chemical B in the mixture. From the start of the study to the end of the study, the mass of chemical A in the mixture increased by $2{,}600\%$ and the mass of chemical B in the mixture increased by $380\%$. At the end of the study, approximately how many times greater was the mass of chemical A in the mixture than the mass of chemical B in the mixture?
A. $29.80$
B. $22.20$
C. $6.84$
D. $5.63$
Answer: D
Domain: Problem-Solving and Data Analysis
Skill: Percent/Ratio & Proportion
Difficulty: Medium
Explanation: Let $m$ be the starting mass of each chemical. At the end of the study, chemical A has a mass of $m + 26m = 27m$ and chemical B has a mass of $m + 3.8m = 4.8m$. Since $\frac{27m}{4.8m} = 5.625$, the mass of chemical A is approximately $5.63$ times the mass of chemical B.

6. An isosceles right triangle has a perimeter of $34 + 17\sqrt{2}$ inches. What is the length, in inches, of one leg of this triangle?
A. $17$
B. $17\sqrt{2}$
C. $34$
D. $34\sqrt{2}$
Answer: A
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: If each leg has length $s$, the hypotenuse has length $s\sqrt{2}$, so the perimeter is $2s + s\sqrt{2}$. Setting $2s + s\sqrt{2} = 34 + 17\sqrt{2}$ gives $s = 17$.

7.

$$\dfrac{-22x - 29 + m}{2} = k(x + 5)$$

In the given equation, $k$ and $m$ are constants. The equation has infinitely many solutions. What is the value of $m$?
A. $34$
B. $-11$
C. $-26$
D. $-81$
Answer: D
Domain: Algebra
Skill: Linear Equations
Difficulty: Medium
Explanation: Multiplying both sides by $2$ gives $-22x + (m - 29) = 2kx + 10k$. For infinitely many solutions, the coefficients and the constants must match: $2k = -22$, so $k = -11$, and $m - 29 = 10k = -110$, so $m = -81$.

8. One of the factors of $8x^4 + 50x^2 + 63$ is $ax^2 + b$, where $a$ and $b$ are positive integer constants. Which of the following is a possible value of $ab$?
A. $7$
B. $14$
C. $18$
D. $36$
Answer: C
Domain: Advanced Math
Skill: Polynomials
Difficulty: Hard
Explanation: The expression factors as $8x^4 + 50x^2 + 63 = (4x^2 + 7)(2x^2 + 9)$. So $ax^2 + b$ is a positive integer multiple of $4x^2 + 7$ or of $2x^2 + 9$, which makes $ab = 28n^2$ or $ab = 18n^2$ for some positive integer $n$. Of the choices, only $18$ (from $2x^2 + 9$) is possible.

9. The function $f(t) = 40{,}000(2)^{6t/7}$ gives the number of bacteria in a population $t$ minutes after an initial observation. How much time, in seconds, does it take for the number of bacteria in the population to double?
Answer: 70
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The number of bacteria doubles when the exponent $\frac{6t}{7}$ increases by $1$, that is, when $t$ increases by $\frac{7}{6}$ minutes. Since $\frac{7}{6}(60) = 70$, it takes $70$ seconds.

10.

$$g(x) = \dfrac{x^2 - x - a}{x^3 - x - b}$$

The function $g$ is defined by the given equation, where $a$ and $b$ are constants. In the $xy$-plane, the graph of $y = g(x)$ passes through the point $(0, 47)$, and $g(-47) = 0$. What is the value of $b$?
A. $48$
B. $47$
C. $-47$
D. $-48$
Answer: A
Domain: Advanced Math
Skill: Functions & Function Notation
Difficulty: Hard
Explanation: Since $g(-47) = 0$, the numerator is $0$ at $x = -47$: $(-47)^2 + 47 - a = 0$, so $a = 2{,}256$. Since $g(0) = \dfrac{-a}{-b} = \dfrac{a}{b} = 47$, $b = \dfrac{2{,}256}{47} = 48$.

11. A right circular cone has a volume of $4{,}800\pi$ cubic centimeters, and the area of its base is $1{,}600\pi$ square centimeters. What is the slant height, in centimeters, of this cone?
A. $3$
B. $9$
C. $40$
D. $41$
Answer: D
Domain: Geometry and Trigonometry
Difficulty: Medium
Explanation: Since $V = \frac{1}{3}Bh$, $4{,}800\pi = \frac{1}{3}(1{,}600\pi)h$, so the height is $h = 9$. Since $\pi r^2 = 1{,}600\pi$, the radius is $r = 40$. The slant height is $\sqrt{9^2 + 40^2} = \sqrt{1{,}681} = 41$.

12.

| $x$ | $y$ |
|:---:|:---:|
| $-26$ | $t$ |
| $-13$ | $t + 29$ |
| $0$ | $t + 58$ |

For a linear relationship between $x$ and $y$, the table gives three values of $x$ and their corresponding values of $y$, where $t$ is a constant. Which equation represents this relationship?
A. $y = -2x + t + 29$
B. $y = 2x + t + 29$
C. $y = -\dfrac{20}{11}x + t + 58$
D. $y = \dfrac{29}{13}x + t + 58$
Answer: D
Domain: Algebra
Skill: Linear Functions
Difficulty: Medium
Explanation: Each increase of $13$ in $x$ increases $y$ by $29$, so the slope is $\frac{29}{13}$. When $x = 0$, $y = t + 58$, so the $y$-intercept is $t + 58$. The equation is $y = \frac{29}{13}x + t + 58$.

13. A researcher selected $23$ guinea pigs from one habitat and $19$ wild cavies from another habitat at random in Venezuela. A field of a specific size within each habitat was divided into equally sized virtual squares, and the animals were allowed to wander in the field for a fixed amount of time. To observe their behavior, the researcher counted the number of times the guinea pigs and wild cavies crossed the virtual squares in their field during early adolescence and again during late adolescence. The researcher found that in early adolescence, the number of virtual squares the wild cavies crossed was significantly more than the number of virtual squares the guinea pigs crossed. The researcher also found that the number of virtual squares crossed by both the wild cavies and the guinea pigs decreased from early adolescence to late adolescence.

Based on the researcher's findings, which of the following statements is an appropriate conclusion that can be drawn from this study?
A. The statistically significant difference in behavior between the two age groups was caused by the differences in habitat.
B. The statistically significant difference in behavior between the two age groups was caused by aging.
C. The statistically significant difference in behavior during early adolescence between the two groups of animals can be generalized to all guinea pigs and wild cavies.
D. The statistically significant difference in behavior during early adolescence between the two groups of animals can only be generalized to the habitats in the study.
Answer: D
Domain: Problem-Solving and Data Analysis
Skill: Research Organizing
Difficulty: Hard
Explanation: The animals were selected at random from one habitat each, so the results can be generalized only to the animals in the habitats in the study, not to all guinea pigs and wild cavies. This was an observational study with no random assignment, so no cause-and-effect conclusion can be drawn, which rules out choices A and B.

14. A zoologist observed the nests of wood ducks in an area. Each year, the zoologist recorded the number of eggs in each of the first $50$ nests that were observed and created a frequency table for the data set. Which of the following frequency tables represents the data set with the smallest standard deviation?

A
| Number of eggs | Frequency |
|:---:|---:|
| 12 | 11 |
| 13 | 10 |
| 14 | 8 |
| 15 | 10 |
| 16 | 11 |

B
| Number of eggs | Frequency |
|:---:|---:|
| 12 | 10 |
| 13 | 10 |
| 14 | 10 |
| 15 | 10 |
| 16 | 10 |

C
| Number of eggs | Frequency |
|:---:|---:|
| 12 | 2 |
| 13 | 11 |
| 14 | 24 |
| 15 | 11 |
| 16 | 2 |

D
| Number of eggs | Frequency |
|:---:|---:|
| 12 | 0 |
| 13 | 5 |
| 14 | 40 |
| 15 | 5 |
| 16 | 0 |
A. Table A
B. Table B
C. Table C
D. Table D
Answer: D
Domain: Problem-Solving and Data Analysis
Difficulty: Medium
Explanation: Each data set is symmetric with mean $14$. In table D, $40$ of the $50$ values equal the mean and the other $10$ values are only $1$ away from it, so its values are the most tightly clustered around the mean. Therefore, table D has the smallest standard deviation.

15. The values in data sets $X$ and $Y$ are shown in the table.

| Data set $X$ | 13 | 13 | 14 | 14 | 15 | 16 | 16 | 17 | 17 |
|:---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Data set $Y$ | 2 | 2 | 3 | 3 | 4 | 5 | 5 | 6 | 6 |

The standard deviation of data set $X$ is $q$, and the standard deviation of data set $Y$ is $s$. Which of the following statements about the standard deviation of the data sets is true?
A. $q < s$
B. $q > s$
C. $q = s$
D. The relationship between $q$ and $s$ cannot be determined.
Answer: C
Domain: Problem-Solving and Data Analysis
Difficulty: Easy
Explanation: Each value in data set $X$ is $11$ more than the corresponding value in data set $Y$. Adding the same constant to every value shifts the data but does not change its spread, so $q = s$.
`
});
