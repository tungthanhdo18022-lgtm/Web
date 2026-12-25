SATLibrary.register({
  id: 'bank-american-study-exponential-functions',
  source: String.raw`---
title: Exponential Functions — American Study
section: topic
subject: math
category: Exponential Functions
source: curated
description: Question bank — American Study: 81 Exponential Functions questions.
---

## Math


1.

Mountain $A$ erodes every year, causing a decrease in height by 0.1% compared to the previous year. If the current height of mountain $A$ is $M$ feet, which choice best models the height of mountain $A$, in feet, after $x$ years?

A. $M(0.1)^{x}$

B. $M(1 − 0.9)^{x}$

C. $M(1 − 0.001)^{x}$

D. $M(0.001)^{x}$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice C is correct. A 0.1% decrease each year leaves 100% − 0.1% = 99.9% of the height, so the factor is 1 − 0.001. The model is M(1 − 0.001)<sup>x</sup>.

Choices A and D keep only 0.1% or 0.001 of the height each year. Choice B uses 0.1 as the factor, which is a 90% decrease.


2.

$f(x) = 2,260(1.05)^{\frac{x}{6}}$

$f(x)$ models the population of certain fungi per square centimeter of an experimental medium $x$ hours after the initial observation. Which of the following functions best models the population of the fungi per square centimeter of the medium $y$ days after the initial observation?

A. $24 × 2,260(1.05)^{\frac{y}{6}}$

B. $2,260(1.05)^{4y}$

C. $2,260(1.05)^{\frac{y}{6}}$

D. $2,260(1.05 × 24)^{\frac{y}{6}}$

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice B is correct. y days = 24y hours, so substitute x = 24y: the exponent becomes 24y/6 = 4y. So f = 2,260(1.05)<sup>4y</sup>.

Choice C keeps the exponent for hours. Choices A and D multiply by 24 in the wrong place.


3.

$f(x) = 39.1(0.98)^{\frac{x}{12}}$

$f(x)$ models the air pressure of a car tire, in $psi$, after $x$ hours of filling the tire with air. What does the number 0.98 mean in this context?

A. An average rate of decrease in the tire pressure per 12 hours in percent

B. The ratio of the tire pressure at a certain time to the tire pressure 12 hours after the certain time

C. An average decrease in the tire pressure per 12 hours in $psi$/hour

D. The ratio of the tire pressure 12 hours after a certain time to the tire pressure at the certain time

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice D is correct. When x increases by 12, the exponent x/12 increases by 1, so the pressure is multiplied by 0.98. That makes 0.98 the ratio (pressure 12 hours later) ÷ (pressure now).

Choice B is the reciprocal ratio. The rate of decrease would be 2%, not 0.98 (A, C).


4.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b000201-0-ext16_pt5_math_m1_q22.svg)

A researcher models the population of lizards on an island using the equation $p(t) = 80(1 + a)^{t}$, where $t$ is the number of years after the initial observation and $0 < a < 1$. The partial graph of $p(t)$ is shown. What is the best interpretation of $a$ in this context?

A. It takes $a$ days in the year for the population to reach 80.

B. The population of lizards will increase by 80 every $a$ years.

C. The population of lizards will increase by 100$a$ percent each year.

D. The population of lizards will decrease by 100$a$ percent each year.

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Hard

Explanation: Choice C is correct. p(t) = 80(1 + a)<sup>t</sup> with 0 < a < 1 is exponential growth with a growth factor of 1 + a. The population grows by 100a percent each year.

Choice D describes decay, but 1 + a > 1. Choices A and B misread the constants.


5.

| Time (hours) | Likes |
| --- | --- |
| 0 | 800 |
| 1 | 960 |
| 2 | 1152 |

The likes on a social media post increase at an exponential rate. The table shows the exponential relationship between time, $t$, in hours, after the post was referenced by a celebrity and the total amount of likes, $l$, that the post received.

Which of the following equations best represents the relationship between $t$ and $l$?

A. $l = (1 + 800)^{t}$

B. $l = (1 + 0.20)^{t}$

C. $l = 0.20(1 + 800)^{t}$

D. $l = 800(1 + 0.20)^{t}$

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice D is correct. Start value l = 800 at t = 0. Each hour, 960 ÷ 800 = 1.2 and 1,152 ÷ 960 = 1.2, so the growth is 20% per hour: l = 800(1.20)<sup>t</sup>.

Choice B leaves out the starting value. Choices A and C swap the roles of 800 and 0.20.


6.

$c(t) = 4,000(0.5)^{\frac{t}{5,730}}$
The function $c(t)$ is used to determine the amount of carbon-14 left in a sample $t$ years after the sample is initially measured. How many years will it take the sample to contain half as much carbon-14 from when it was initially measured?

Answer: 5730

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 5730. The amount is half the original when (0.5)<sup>t/5,730</sup> = 0.5, so t/5,730 = 1 and t = 5,730 years (the half-life).


7.

The function $P(t) = 40,000(1.04)^t$ is used to calculate the predicted population for a city $t$ years after the year 2000. Which of the following is the best interpretation of 40,000 in this context?

A. The number of years that the function can be used to predict the population

B. The number that the population increases each year

C. The population of the city in the year 2000

D. The number of people who emigrate out of the city

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice C is correct. At t = 0 (the year 2000), P(0) = 40,000(1.04)<sup>0</sup> = 40,000. So 40,000 is the population in 2000.

The yearly growth rate comes from 1.04, not from 40,000 (B).


8.

A city currently has a population of 215,000 people and is growing at a rate of 3.5% each year. The function $p$ gives the population of the city in $t$ years from today. Which of the following defines $p$?

A. $p(t) = 215,000(.035)^t$

B. $p(t) = 215,000(1.035)^t$

C. $p(t) = 215,000(1.35)^t$

D. $p(t) = 215,000(3.5)^t$

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice B is correct. Growth of 3.5% per year gives a factor of 1 + 0.035 = 1.035, so p(t) = 215,000(1.035)<sup>t</sup>.

Choice A would shrink the population. Choices C and D use 35% and 350% growth.


9.

The function $h$ is defined by $h(t) = 100(1.05)^t$. For what value of $t$ does $h(t) = 100$?

Answer: 0

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: The correct answer is 0. 100(1.05)<sup>t</sup> = 100 gives (1.05)<sup>t</sup> = 1, so t = 0.


10.

Each year, a boat loses 9.4% of its value from the previous year. Which of the following functions best models how the value of the investment changes over time?

A. Decreasing exponential

B. Increasing exponential

C. Decreasing linear

D. Increasing linear

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. Losing the same percent of the value each year means multiplying by 0.906 each year. That is a decreasing exponential.

A linear model would lose the same dollar amount each year.


11.

$V(t) = 25(0.88)^{\frac{t}{3}}$

The given equation models the value that remains, $V(t)$, in millions of dollars, of a new piece of equipment after $t$ years. What is the meaning of 25 in this context?

A. The number of years until the piece of equipment has no value.

B. The value of the equipment, in millions of dollars, after the first year.

C. The number of years until the company expects to replace this piece of equipment.

D. The value of equipment, in millions of dollars, when new.

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. At t = 0, V(0) = 25(0.88)<sup>0</sup> = 25. So 25 million dollars is the value when the equipment is new.

Choice B would be V(1), which is less than 25.


12.

In 2008, 20 invasive water flowers were found in a waterway in Virginia. The number of invasive flowers increases by 125% every year. Which of the following equations best describes the number of flowers, $H(t)$, estimated in the waterway $t$ years after 2008?

A. $H(t) = 20(2.25)^{t}$

B. $H(t) = 20(1.25)^{t}$

C. $H(t) = 1.25(20)^{t}$

D. $H(t) = 1.25(1.20)^{t}$

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. An increase of 125% means each year’s number is 100% + 125% = 225% of the previous year’s, so the factor is 2.25. H(t) = 20(2.25)<sup>t</sup>.

Choice B is only a 25% increase.


13.

$y − 7 = 3^{x} − 5$

What is the $y$-intercept for the given equation?

Answer: 3

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 3. y = 3<sup>x</sup> − 5 + 7 = 3<sup>x</sup> + 2. At x = 0: y = 1 + 2 = 3.


14.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b001340-0-ext4_pt2_math_m2_q08.svg)

Which could be the equation of the graph shown above in the $xy$-plane?

A. $y = 5(0.7)^{x}$

B. $y = 5(1.3)^{x}$

C. $y = 3(0.7)^{x}$

D. $y = 3(1.3)^{x}$

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice D is correct. The graph rises from left to right, so the base must be greater than 1 (1.3). It crosses the y-axis below 5, near 3, so y = 3(1.3)<sup>x</sup>.

Choices A and C use 0.7, which gives a decreasing graph. Choice B has a y-intercept of 5.


15.

Iodine-131 is a radioisotope used in medicine. It has a half-life of about 8 days, which means it takes about 8 days for a sample to decay to half of its original amount. If a patient takes a dose that contains 100mCi of Iodine-131, which of the following functions best expresses the amount of $y$, in mCi, that remains in that patient's system $t$ days after taking that dose?

A. $y = \frac{1}{2}(100)^{8t}$

B. $y = 100(\frac{1}{2})^{8t}$

C. $y = 100(\frac{1}{2})^{\frac{t}{8}}$

D. $y = \frac{1}{2}(100)^{\frac{t}{8}}$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. Start at 100 and multiply by 1/2 every 8 days. The number of halvings after t days is t/8, so y = 100(1/2)<sup>t/8</sup>.

Choice B halves the amount 8 times each day.


16.

If $(5^{b})^{3a} = 25$, what is the value of $36ab$?

A. 3

B. 4

C. 12

D. 24

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. (5<sup>b</sup>)<sup>3a</sup> = 5<sup>3ab</sup> = 25 = 5², so 3ab = 2 and ab = 2/3. Then 36ab = 24.


17.

$f(x) = 3(4)^{x}$

If $f(x)$ is graphed in the $xy$-plane, what is the $y$-intercept?

A. $(0, 1)$

B. $(0, 3)$

C. $(0, 4)$

D. $(0, 12)$

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice B is correct. f(0) = 3(4)<sup>0</sup> = 3, so the y-intercept is (0, 3).

Choice A forgets the coefficient. Choice D is f(1).


18.

During a basketball tournament, the number of teams playing in each round is half the number of teams playing in the previous round. Which of the following types of functions best models the number of teams playing as a function of the number of the round being played?

A. Decreasing linear

B. Increasing linear

C. Decreasing exponential

D. Increasing exponential

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice C is correct. Halving each round means multiplying by the same factor, 1/2. That is a decreasing exponential.


19.

If $27^{x} = 3$ and $4^{x+y} = 16$, what is the value of $y$?

A. $−1$

B. $\frac{1}{3}$

C. $\frac{5}{3}$

D. $\frac{7}{3}$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. 27<sup>x</sup> = 3 means 3<sup>3x</sup> = 3<sup>1</sup>, so x = 1/3. 4<sup>x+y</sup> = 16 = 4² gives x + y = 2, so y = 2 − 1/3 = 5/3.


20.

A school district currently has 2,000 students and expects growth for the next 5 years. The school board is comparing two different growth projections. One model predicts that each year there will be 30 more students than the previous year. The other model predicts that each year there will be 1% more students than the previous year.

To the nearest whole number, what is the difference in the projection of the total number of students these models predict after 5 years?

A. 10

B. 20

C. 29

D. 48

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. Linear model: 2,000 + 5(30) = 2,150. Exponential model: 2,000(1.01)<sup>5</sup> ≈ 2,102. The difference is about 48.


21.

For the years 1990 through 2006, the average number of beverage bottles per person, $w$, not recycled in a year can be represented by the equation $w = 15.61(1.17)^{t}$, where $t$ is the number of years after 1990.

Which of the following is the best interpretation of the number 15.61 in the context of the problem?

A. The maximum number of beverage bottles per person not recycled each year.

B. The increase in the number of beverage bottles per person not recycled each year.

C. The average number of beverage bottles per person not recycled in 1990.

D. The percent increase in the number of beverage bottles per person not recycled each year.

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice C is correct. At t = 0 (1990), w = 15.61(1.17)<sup>0</sup> = 15.61. So it is the average number per person in 1990.

The yearly percent change comes from 1.17 (17%), not 15.61 (B, D).


22.

$c(t) = 1,870(1.025)^t$. The function above models the number of capybaras, $c(t)$, living in a section of tropical forest in Brazil, where $t$ is the number of years since 2010. Which of the following is the best interpretation of the value 1.025 in this context?

A. Each year, the number of capybaras is increasing by approximately 1 from the preceding year.

B. Each year, the number of capybaras is increasing by approximately 25 from the preceding year.

C. Each year, the number of capybaras is increasing by approximately 2.5% from the preceding year.

D. Each year, the number of capybaras is increasing by approximately 125% from the preceding year.

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice C is correct. A factor of 1.025 = 1 + 0.025 means a 2.5% increase each year.

Choice D would need a factor of 2.25. Choices A and B describe linear changes.


23.

A contract for a construction job states that if the job is not completed by the stated deadline, then the construction company will be fined a flat fee of \$1,000 as well as \$200 for each day the construction continues past the deadline. Which of the following equation types would best model this situation, where $y$ is the total amount, in dollars, the company will be fined if construction continues $x$ days beyond the deadline and $a$ and $b$ are constants?

A. $y = abx$

B. $y = a(b)^x$

C. $y = a + (b)^x$

D. $y = a + bx$

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice D is correct. A flat fee plus a fixed amount per day is linear: y = 1,000 + 200x. That has the form y = a + bx.

Choices B and C are exponential.


24.

$P(t) = 60(3)^{\frac{t}{2}}$ The number of microscopic organisms in a petri dish grows exponentially with time. The function P above models the number of organisms after growing for 𝑡 days in the petri dish. Based on the function, which of the following statements is true?

A. The predicted number of organisms in the dish triples every two days.

B. The predicted number of organisms in the dish doubles every three days.

C. The predicted number of organisms in the dish triples every day.

D. The predicted number of organisms in the dish doubles every day.

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. The exponent t/2 increases by 1 every 2 days, and each time the number is multiplied by 3. So it triples every two days.


25.

𝑃 = 2,000𝑥
$P = 500 (2 ^{x})$
A website administrator is considering using one of the two models above to predict the total number of purchases, 𝑃, made 𝑥 weeks after the website’s advertising campaign begins. How many more purchases are predicted by the exponential model than by the linear model 5 weeks after the advertising campaign begins?

A. 6,000

B. 8,000

C. 10,000

D. 16,000

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. At x = 5: exponential 500(2<sup>5</sup>) = 16,000 and linear 2,000(5) = 10,000. 16,000 − 10,000 = 6,000.

Choice D is just the exponential value.


26.

$f(x) = 2(5^x)$

The function $f$ is defined as shown. In the $xy$-plane, in how many points does the graph of $y = f(x)$ intersect the $x$-axis?

A. None

B. One

C. Two

D. More than two

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. 2(5<sup>x</sup>) is always positive, so the graph never reaches y = 0. It has no x-intercepts.


27.

The value, in dollars, of an office machine $t$ years after it has been purchased is modeled by the equation $V(t) = 24,000(0.88)^t$. By what percent does the value of the machine decrease each year?

A. 12%

B. 76%

C. 88%

D. 112%

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. A factor of 0.88 keeps 88% each year, so the value falls by 100% − 88% = 12% per year.

Choice C is the percent that remains, not the percent lost.


28.

There were no jackrabbits in Australia before 1788 when 24 jackrabbits were introduced. By 1920 the population of jackrabbits had reached 10 billion. If the population had grown exponentially, this would correspond to a 16.2% increase, on average, in the population each year. Which of the following functions best models the population p(t) of jackrabbits t years after 1788?

A. $p(t) = 1.162(24)^{t}$

B. $p(t) = 24(2)^{1.162t}$

C. $p(t) = 24(1.162)^{t}$

D. $p(t) = (24 \cdot  1.162)^{t}$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice C is correct. Start at 24 and multiply by 1.162 each year (a 16.2% increase): p(t) = 24(1.162)<sup>t</sup>.

Choice A swaps the start value and the base.


29.

The graph of the exponential function g in the xy-plane passes through the points (0,1), (1,4) and (2,16). Which of the following is NOT true?

A. A line can be drawn that does not intersect the graph of g.

B. A line can be drawn that intersects the graph of g at exactly one point.

C. A line can be drawn that intersects the graph of g at exactly two points.

D. A line can be drawn that intersects the graph of g at exactly three points.

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. The graph of g(x) = 4<sup>x</sup> always curves upward, so a straight line can meet it at most twice. A, B, and C are all possible (for example y = −1, y = 1, and the line through (0, 1) and (1, 4)). Exactly three points is impossible.


30.

The wholesale price of a kilogram of lentils decreased by 1% from the previous month for six consecutive months. If x is the number of months since the price began to drop and y is the cost of a kilogram of lentils, which of the following equations could model the cost of lentils over this time period?

A. y = 0.99x + 1.65

B. y = 1.01x + 1.65

C. $y = 1.65(0.99)^{x}$

D. $y = 1.65(1.01)^{x}$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice C is correct. A 1% monthly decrease multiplies the price by 0.99 each month: y = 1.65(0.99)<sup>x</sup>.

Choices A and B are linear. Choice D is a 1% increase.


31.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b003762-0-pt26-math-m1-q13.svg)

The exponential function g is graphed in the xy-plane shown, where y = g(x). If g(m) = 0, where m is a constant, what is the value of m?

A. −8

B. −7

C. 0

D. 3

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. g(m) = 0 means (m, 0) is where the graph crosses the x-axis. From the graph, that happens at x = 3.


32.

A microbiologist is growing mammalian cells in a liquid culture. At the beginning of each day, there are twice as many cells in the culture as there were at the beginning of the preceding day. If there are 100 cells at the beginning of day 1, how many cells will be in the culture at the beginning of day 6?

Answer: 3200

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 3200. From day 1 to day 6 there are 5 doublings: 100 × 2<sup>5</sup> = 3,200.


33.

$s(t) = 5,500(1.02)^{t}$

The function shown models the relationship between $s(t)$, the number of students enrolled in a certain university and $t$, the number of years after 2010. Which of the following is the best interpretation of the number 1.02 in this context?

A. The number of students enrolled in the university is predicted to increase by about 2% every year after 2010.

B. The number of students enrolled in the university is predicted to decrease by about 2% every year after 2010.

C. The number of students enrolled in the university is predicted to increase by about 102% every year after 2010.

D. The number of students enrolled in the university is predicted to decrease by about 102% every year after 2010.

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. 1.02 = 1 + 0.02, so enrollment grows by about 2% each year.

A factor greater than 1 means growth, not decay (B, D). 102% growth would need a factor of 2.02 (C).


34.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b003957-0-pt3-math-q12-decay.svg)

The graph of the function $f(x) = 200\left(\frac{1}{2}\right)^{\frac{x}{k}}$ shown in the $xy$-plane models the amount $f(x)$ of a 200-gram sample of a certain isotope of uranium that would remain $x$ billion years after the sample is obtained. In the function, $k$ is a positive constant. What is the value of $k$?

Answer: 4.5

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: The correct answer is 4.5. k is the half-life. From the graph, the amount falls from 200 to 100 grams at x = 4.5 billion years, so k = 4.5.


35.

The function $g$ is defined by $g(x) = 2^{x+3}$. What is the value of $g(2)$?

A. 7

B. 10

C. 25

D. 32

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. g(2) = 2<sup>2+3</sup> = 2<sup>5</sup> = 32.

Choice B is 2 × 5. Choice C is 5².


36.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b003977-0-pt3-math-q10-exp.svg)

In the $xy$-plane, the graph of an exponential equation is shown. The graph of a linear equation (not shown) intersects the graph of the exponential equation at $(2, 3)$ and $(7, 6)$. The point $(c, r)$ is on the exponential graph, and the point $(c, t)$ is on the linear graph, where $r < t$. Which of the following could be the value of $c$?

A. 1

B. 4

C. 8

D. 10

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice B is correct. An increasing exponential curve bends upward, so between its two intersections with a line, x = 2 and x = 7, the curve lies below the line (r < t). Of the choices, only 4 is between 2 and 7.

For x < 2 or x > 7, the curve is above the line.


37.

$y = 10x + 5$
$y = 4(2)^{x}$

A linear growth model and an exponential growth model are shown above. If $x$ is a positive integer, which of the following statements is true?

A. The $y$-value of the exponential model exceeds that of the linear model only for positive integer values of $x$ less than 4.

B. The $y$-value of the linear model exceeds that of the exponential model only for positive integer values of $x$ less than 4.

C. The $y$-value of the exponential model exceeds that of the linear model for all positive integer values of $x$.

D. The linear and exponential models have equal $y$-values when $x = 4$

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice B is correct. Compare at x = 1, 2, 3, 4: linear 15, 25, 35, 45 and exponential 8, 16, 32, 64. The linear model is larger only for x = 1, 2, 3, which is x < 4.

At x = 4 the values are 45 and 64, so they are not equal (D).


38.

The mayor of Springfield is proposing that for each of the next 10 years, the city budget will be 1% less than the budget for the previous year. What type of function best models this proposal as a function of time?

A. Increasing exponential

B. Decreasing exponential

C. Increasing linear

D. Decreasing linear

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice B is correct. Each year the budget is 99% of the year before, which is a constant factor less than 1. That is a decreasing exponential.


39.

Banerji currently owns 6,500 baseball cards. He is gradually selling his collection and estimates that the number of cards he owns will decrease by 20 percent every 6 months. Which of the following expressions best models Banerji's estimate of the number of baseball cards he will own m months from now?

A. $6,500(0.2)^{\frac{m}{6}}$

B. $6,500(0.2)^{6m}$

C. $6,500(0.8)^{\frac{m}{6}}$

D. $6,500(0.8)^{6m}$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. A 20% drop keeps 80% each period. Each period is 6 months, so after m months there are m/6 periods: 6,500(0.8)<sup>m/6</sup>.

Choices A and B keep only 20%. Choice D has 6m periods instead of m/6.


40.

| x | f(x) |
| --- | --- |
| 0 | 1.6 |
| 1 | 0.8 |
| 2 | 0.4 |

The given table shows several values of x and the corresponding values of f(x). If f(x) = a(b)<sup>x</sup>, where a and b are constants, what is the value of a?

Answer: 1.6

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 1.6. f(0) = a(b)<sup>0</sup> = a, and the table gives f(0) = 1.6.


41.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b004242-0-pt33-math-m1-q02.svg)

The graph of y = f(x) is shown. What is the value of f(0)?

A. −3

B. −2

C. 2

D. 6

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. f(0) is the y-value where the graph crosses the y-axis. From the graph, it is −3.


42.

| x | f(x) |
| --- | --- |
| 0 | 5 |
| 1 | 15 |
| 2 | 45 |
| 3 | 135 |

For an exponential function f, the table shows several values of x and their corresponding values of f(x). Which of the following could define f?

A. $f(x) = 15^{x}$

B. $f(x) = 5(3^{x})$

C. $f(x) = 5^{3x}$

D. $f(x) = 3^{5x}$

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice B is correct. f(0) = 5, and each step multiplies by 3 (15/5 = 45/15 = 3). So f(x) = 5(3<sup>x</sup>).

Choice A gives f(0) = 1. Choices C and D grow much faster.


43.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b004252-0-pt33-math-m1-q13.svg)

What is an equation of the graph shown?

A. $y = −3^{x} + 3$

B. $y = −0.5^{−x} + 3$

C. $y = (0.5)^{−x} + 2$

D. $y = 2^{x} + 1$

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice B is correct. The graph decreases toward the horizontal asymptote y = 3 on the left and crosses the y-axis at y = 2. y = −(0.5)<sup>−x</sup> + 3 = −2<sup>x</sup> + 3 has asymptote 3, y-intercept −1 + 3 = 2, and decreases.

Choice A has the same shape but its y-intercept is also 2 with base 3; check another point: at x = 1, the graph is at 1 (−2 + 3), not 0 (−3 + 3). Choices C and D increase.


44.

Light intensity below the surface of a lake, P(x), expressed as a percentage of the intensity at the surface, can be modeled with an exponential function, where x is the depth, in meters, below the surface. For every 5 meters the depth increases, the light intensity decreases by 60%. Which function best models this situation?

A. $P(x) = 100(0.4)^{\frac{x}{5}}$

B. $P(x) = 100(0.6)^{\frac{x}{5}}$

C. $P(x) = 100(1.4)^{\frac{x}{5}}$

D. $P(x) = 100(1.6)^{\frac{x}{5}}$

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. A 60% decrease keeps 40% every 5 meters, and P(0) = 100%. So P(x) = 100(0.4)<sup>x/5</sup>.

Choice B keeps 60%, which is a 40% decrease.


45.

The resale value of a boat can be modeled by a decreasing exponential function of time. Which of the following scenarios could describe how the value of the boat changes over time?

A. Each month, the value decreases by \$700.

B. Each year, the value decreases by \$700.

C. Each year, the value decreases by 7% of the prior year's value.

D. Each year, the value decreases by 7% of the original value.

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice C is correct. Exponential decay means losing the same percent of the current value each year. That is 7% of the prior year’s value.

A fixed dollar amount (A, B) or a percent of the original value (D) gives a linear decrease.


46.

$d(t) = 10(2)^{\frac{t}{20}}$ The given function models the number of DNA fragments produced in a solution, where t represents the time, in minutes, and t ≤ 800. Which of the following is the best interpretation of the number 10 in this context?

A. There are 10 DNA fragments in the solution at t = 0

B. There are exactly 2 DNA fragments in the solution at t = 10

C. The number of DNA fragments in the solution increases by 10 every 2 minutes.

D. There are 0 DNA fragments in the solution at t = 10

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. d(0) = 10(2)<sup>0</sup> = 10, so there are 10 fragments at t = 0.


47.

The function f, defined by the given equation, models the number of reindeer in a population t years after 1900, where $0 \leq t \leq 40$. Which of the following equations best models the number of reindeer in the population d decades after 1900? (1 decade = 10 years) $f(t) = 25(1.09)^t$

A. $f(d) = 25(\frac{1.09}{10})^d$

B. $f(d) = 25(1.09 \times 10)^d$

C. $f(d) = 25(1.09)^{\frac{d}{10}}$

D. $f(d) = 25(1.09)^{10d}$

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice D is correct. t years = 10d, so substitute t = 10d: f = 25(1.09)<sup>10d</sup>.

Choice C divides by 10 instead of multiplying.


48.

If $(8^x)^x × 4^{2x}$ is equivalent to $\left(\frac{2^{ax}}{2^{−b}}\right)^x$, what is the value of $a$?

Answer: 3

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: The correct answer is 3. Left side: 8<sup>x²</sup> × 4<sup>2x</sup> = 2<sup>3x²</sup> × 2<sup>4x</sup> = 2<sup>3x² + 4x</sup>. Right side: (2<sup>ax + b</sup>)<sup>x</sup> = 2<sup>ax² + bx</sup>. Matching the x² terms gives a = 3.


49.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b004444-0-pt35-math-m1-q09.svg)

Which of the following equation best represents the graph below?

A. $y = 5(0.7)^x$

B. $y = 5(1.3)^x$

C. $y = 3(0.7)^x$

D. $y = 3(1.3)^x$

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice D is correct. The curve increases from left to right, so the base is greater than 1 (1.3). Its y-intercept is about 3, not 5, so y = 3(1.3)<sup>x</sup>.

Choices A and C decrease. Choice B starts at 5.


50.

A researcher studies bacteria in a pond and models a function that shows how the bacteria populate in the pond. Let $t$ be the number of days since the bacteria began to populate the pond. Which of the following is the best interpretation of $(3)^{\frac{t}{14}}$ in the equation: $p(t) = 2,034(3)^{\frac{t}{14}}$?

A. The number of bacteria at the beginning of the study

B. The number of bacteria triples every two weeks

C. The number of bacteria increases by 3 every two weeks

D. The number of bacteria in the pond after two weeks

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice B is correct. The exponent t/14 increases by 1 every 14 days (two weeks), and each time the population is multiplied by 3. So it triples every two weeks.

Choice A is 2,034. Choice C describes linear growth.


51.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b004545-0-pt37-math-m1-q12.svg)

What is an equation of the graph shown?

A. $y = (\frac{1}{4}) ^{x}$

B. $y = (\frac{1}{4}) ^{x} + 1$

C. $y = (\frac{5}{4}) ^{x}$

D. $y = (\frac{5}{4}) ^{x} + 1$

Answer: B

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Hard

Explanation: Choice B is correct. The graph decreases and levels off at y = 1, and it crosses the y-axis at 2. y = (1/4)<sup>x</sup> + 1 decreases (base < 1), has asymptote y = 1, and gives 1 + 1 = 2 at x = 0.

Choice A has its asymptote at y = 0. Choices C and D increase.


52.

$(√8)^{a} = 4^{\frac{b}{3}}$ If 𝑎 and 𝑏 are positive numbers in the equation above, what is the value of $\frac{𝑎}{𝑏}$?

A. $\frac{4}{9}$

B. $\frac{2}{3}$

C. $\frac{3}{2}$

D. $\frac{9}{4}$

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. (√8)<sup>a</sup> = 2<sup>3a/2</sup> and 4<sup>b/3</sup> = 2<sup>2b/3</sup>. So 3a/2 = 2b/3, which gives 9a = 4b and a/b = 4/9.


53.

𝐻 (𝑛) = 1000 (1 − 0.05) <sup>𝑛</sup> As a beam of X-ray photons passes through a metal block, the metal absorbs several of the photons. The function 𝐻, defined by the equation shown, models the relationship between the predicted number of photons, 𝐻 (𝑛), remaining in a beam and the number of blocks of metal, 𝑛, the beam has passed through. Based on this model, the percentage of photons remaining after passing through 1 metal block is 𝑝%. What is the value of 𝑝?

Answer: 95

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: The correct answer is 95. After 1 block, H(1) = 1,000(0.95) = 950, which is 95% of 1,000. So p = 95.


54.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b004644-0-pt38-math-m1-q13.svg)

The graph of 𝑦 = 2<sup>𝑥</sup> − 𝑎 is shown, where 𝑎 is a constant. What is the value of 𝑎?

A. 4

B. 3

C. 2

D. 1

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. The graph levels off at y = −4 on the left, so the shift is −4 and a = 4. Check: at x = 0, y = 1 − 4 = −3, the y-intercept shown.


55.

$b (t) = 100 (1.11) ^{t}$ The given function 𝑏 models the number of flour beetles in the certain area, where 𝑡 represents the number of days after June 1. Which of the following is the best interpretation of the number 1.11 in this context?

A. The model predicts that there were approximately 1.11 flour beetles in this area on June 1.

B. The model predicts that the number of flour beetles in this area increases by approximately 1.11 each day.

C. The model predicts that it will take approximately 1.11 days for the number of flour beetles to double.

D. The model predicts that the number of flour beetles grows by a factor of approximately 1.11 each day.

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice D is correct. 1.11 is the growth factor: each day the number of beetles is multiplied by about 1.11 (an 11% increase).

Choice B describes adding 1.11 each day, which is linear. Choice A is 100.


56.

($\sqrt{𝑥^{3}}$)<sup>𝑎</sup>, where 𝑥 ≥ 0 In the given expression, 𝑎 is a constant. The expression is equivalent to 𝑥<sup>6</sup>, where 𝑥 ≥ 0. What is the value of 𝑎?

Answer: 4

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 4. √(x³) = x<sup>3/2</sup>, so (x<sup>3/2</sup>)<sup>a</sup> = x<sup>3a/2</sup> = x<sup>6</sup>. 3a/2 = 6, so a = 4.


57.

After a new car purchased, the value of the car is modeled by a function that decreased exponentially over time. Which of the following could describe how the value of the car changes each year?

A. Each year, the value of the car is \$800 more than the previous year.

B. Each year, the value of the car is \$800 less than the previous year.

C. Each year, the value of the car is 8% more than the previous year.

D. Each year, the value of the car is 8% less than the previous year.

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. Exponential decay means the value is the same percent smaller each year, here 8% less than the previous year.

Choices A and B are linear. Choice C is growth.


58.

A group of students participated in a study. It was determined that for each hour of experience performing a certain task, the time necessary for each student to complete the task decreased by 5%. Wendy took 30 minutes to complete the task with no experience. Which function models the amount of time 𝑇, in minutes, it will take Wendy to complete the task after 𝑥 hours of experience?

A. $T = 30 (0.05) ^{x}$

B. $T = 30 (0.50) ^{x}$

C. $T = 30 (0.95) ^{x}$

D. $T = 95 (0.30) ^{x}$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. A 5% decrease each hour keeps 95%, starting from 30 minutes: T = 30(0.95)<sup>x</sup>.

Choice A keeps only 5%.


59.

The function 𝑓 is defined by 𝑓 (𝑥) =− 3<sup>𝑥</sup>. Which of the following is the graph of 𝑦 = 𝑓 (𝑥) in the 𝑥𝑦 -plane?

A. ![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004736-0-pt40-math-m1-q07-choice-a.svg)

B. ![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004736-1-pt40-math-m1-q07-choice-b.svg)

C. ![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004736-2-pt40-math-m1-q07-choice-c.svg)

D. ![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004736-3-pt40-math-m1-q07-choice-d.svg)

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. f(x) = −3<sup>x</sup> is the graph of 3<sup>x</sup> flipped over the x-axis. It passes through (0, −1), stays below the x-axis, approaches 0 on the left, and falls steeply on the right. Graph C shows this.


60.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b004744-0-pt40-math-m1-q15.svg)

The graph of the exponential equation 𝑦 = (1.495) <sup>𝑥</sup> + 𝑘 is shown in the 𝑥𝑦 -plane, where 𝑘 is a constant. What is the value of 𝑘?

Answer: 5

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 5. The graph levels off at y = 5 on the left (its asymptote), and it crosses the y-axis at 1 + 5 = 6. So k = 5.


61.

For the function 𝑔 defined by 𝑔 (𝑥) = 3 (6) <sup>𝑥</sup>, what is the value of 𝑔 (4)?

Answer: 3888

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 3888. g(4) = 3(6<sup>4</sup>) = 3(1,296) = 3,888.


62.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b004769-0-pt40-math-m2-q18.svg)

An equation of the graph shown is 𝑝 = 18.5 ($\frac{1}{2}$)<sup>ℎ/𝑐</sup>, where 𝑐 is a constant. Which of the following is closest to the value of 𝑐?

A. 4,000

B. 8,500

C. 14,500

D. 23,000

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. c is the number of feet over which the pressure halves. From the graph, the pressure falls to about half every 14,500 ft or so, for example from about 3.5 at 35,000 ft to about 1.7 at 50,000 ft. With c = 14,500, 18.5(1/2)<sup>35,000/14,500</sup> ≈ 3.5, which matches the graph.

The other values give pressures that are far from the plotted points.


63.

![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004828-0-math-m1-q01-graph-a.svg)

![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004828-1-math-m1-q01-graph-b.svg)

![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004828-2-math-m1-q01-graph-c.svg)

![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004828-3-math-m1-q01-graph-d.svg)

What is the graph of the equation of y = 3<sup>x</sup>?

A. Graph A

B. Graph B

C. Graph C

D. Graph D

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. y = 3<sup>x</sup> passes through (0, 1) and (1, 3), increases, and approaches 0 on the left. Graph A shows this.


64.

![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b004834-0-math-m1-q07-f-graph.svg)

The graph of the function f is shown. What is the value of x for f(x) = 0?

A. −6

B. −3

C. 0

D. 3

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice D is correct. f(x) = 0 where the graph crosses the x-axis. From the graph, that happens at x = 3.


65.

A calf, the offspring of a cow, weighed 62 pounds at birth. The calf is expected to gain 2 pounds every day for the first 2 years of its life. For this time period, which of the following types of functions best models the weight of the calf as a function of time?

A. Increasing linear

B. Decreasing linear

C. Increasing exponential

D. Decreasing exponential

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. Gaining the same 2 pounds each day is a constant rate of increase, so it is increasing linear.


66.

A function f has the property that if point (a, b) is on the graph of the equation y = f(x) in the xy-plane, then the point (a + 1, $\frac{1}{2}$b) is also on the graph. Which of the following could define f?

A. $f(x) = \frac{1}{2}(\frac{1}{2})^{x}$

B. $f(x) = 12(\frac{1}{3})^{x}$

C. $f(x) = 12(3)^{x}$

D. $f(x) = \frac{1}{3}(12)^{x}$

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. Moving 1 to the right multiplies y by 1/2, so the base is 1/2. Only f(x) = (1/2)(1/2)<sup>x</sup> has base 1/2.

Choice B multiplies by 1/3. Choices C and D grow.


67.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b004937-0-math-m1-q12-decay.svg)

What is an equation of the graph shown?

A. $y = 0.5^{x}$

B. $y = 1^{x}$

C. $y = 1.5^{x}$

D. $y = 2^{x}$

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Hard

Explanation: Choice A is correct. The graph decreases from left to right and passes through (0, 1), so the base is between 0 and 1. That is y = 0.5<sup>x</sup>.

y = 1<sup>x</sup> is a flat line (B). Choices C and D increase.


68.

$g(n) = 12,000(0.66)^{\frac{n}{12}}$
The function g above can be used to determine the value, in dollars, of a piece of equipment after n months. If the value of the equipment decreases each year by x% of its value the preceding year, what is the value of x?

Answer: 34

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: The correct answer is 34. Every 12 months the value is multiplied by 0.66, keeping 66% of it. The yearly decrease is 100% − 66% = 34%.


69.

An exponential model indicates that 136 thousand humanities degrees were earned in 1975, and this number decreased by 8% each year until 1985. According to the model, when rounded to the nearest thousand, x thousand degrees were earned in 1977. What is the value of x?

Answer: 115

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 115. 1977 is 2 years after 1975: 136(0.92)² = 136 × 0.8464 ≈ 115.1, so about 115 thousand.


70.

The number of employees in Jorge's business can be modeled by the equation E(t) = 4(1.2)<sup>t</sup>, where t is the number of years since the business opened. Which of the following is the best interpretation of the number 4 in this context?

A. The increase in the number of employees each year

B. The number of years the business has been open

C. The number of employees when the business opened

D. The percent increase in the number of employees each year

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. At t = 0, E = 4(1.2)<sup>0</sup> = 4. So 4 is the number of employees when the business opened.

The 20% yearly increase comes from 1.2 (A, D).


71.

Ms. Hamid has established a trust fund for her daughter, Aisha. Aisha will be allowed to withdraw 4% annually from this fund once she reaches 21 years of age. Ms. Hamid uses the formula $A = 5,000r^{n}$ to approximate the amount of money, in dollars, remaining in the trust fund $n$ years after Aisha turns 21. What should Ms. Hamid use for the value of $r$?

Answer: 0.96

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: The correct answer is 0.96. Withdrawing 4% each year leaves 96%, so r = 0.96.


72.

If a − 3b = 5, what is the value of $\frac{3^{a}}{27^{b}}$?

A. $3^{−5}$

B. $27^{−5}$

C. $3^{5}$

D. The value cannot be determined from the information given.

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. 3<sup>a</sup> ÷ 27<sup>b</sup> = 3<sup>a</sup> ÷ 3<sup>3b</sup> = 3<sup>a − 3b</sup> = 3<sup>5</sup>.


73.

If m = 2<sup>k</sup>, which of the following is equivalent to $(\frac{8}{m})^{2}$?

A. $2^{6−2k}$

B. $2^{2k−6}$

C. $2^{\frac{6}{k}}$

D. $2^{\frac{k}{6}}$

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. (8/m)² = (2³ ÷ 2<sup>k</sup>)² = (2<sup>3 − k</sup>)² = 2<sup>6 − 2k</sup>.

Choice B has the sign reversed.


74.

| Time (hours) | Number of bacteria |
| --- | --- |
| 0 | 1,000,000 |
| 2 | 100,000 |
| 4 | 10,000 |
| 6 | 1,000 |
| 8 | 100 |
| 10 | 10 |

The table shows the estimated number of bacteria in a laboratory culture over a span of 10 hours. What type of function best models the relationship between the number of bacteria and time?

A. Decreasing exponential

B. Decreasing linear

C. Increasing exponential

D. Increasing linear

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice A is correct. Every 2 hours the number is divided by 10, the same factor each time. So it is a decreasing exponential.

The amount lost is not constant (900,000, then 90,000, ...), so it is not linear.


75.

A student's score on a standardized test is projected to increase by a% for every 4 practice tests the student takes. The function 𝑆 (p) = 1,200$(1.2)^{\frac{p}{4}}$ represents this situation, where p is the number of practice tests the student takes. What is the value of a?

A. 0.25

B. 1.2

C. 2

D. 20

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. Every 4 tests multiplies the score by 1.2 = 1 + 0.20, a 20% increase. So a = 20.

Choice B is the factor, not the percent.


76.

![Graph|260](tests/images/bank-american-study-exponential-functions/fig-b005620-0-test1-math-m1-q09-graph.svg)

Which of the following equation best represents the graph below?

A. $y = 5(0.7)^{x}$

B. $y = 5(1.3)^{x}$

C. $y = 3(0.7)^{x}$

D. $y = 3(1.3)^{x}$

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Hard

Explanation: Choice D is correct. The curve rises from left to right, so the base is greater than 1 (1.3). It crosses the y-axis near 3, so y = 3(1.3)<sup>x</sup>.

Choices A and C decrease. Choice B starts at 5.


77.

What is the $y$-intercept of the function below? $y = 300^x + 5$

Answer: 6

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: The correct answer is 6. At x = 0: y = 300<sup>0</sup> + 5 = 1 + 5 = 6.


78.

![Figure|260](tests/images/bank-american-study-exponential-functions/fig-b005726-0-test4-math-m1-q17-exp.svg)

Which of the following expressions is represented by the graph below?

A. $400(1.03)^{0.2x}$

B. $180(0.97)^{0.2x}$

C. $180(1.03)^{0.2x}$

D. $400(0.97)^{0.2x}$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. The graph crosses the y-axis at 180 and rises from left to right. So the coefficient is 180 and the base is greater than 1: 180(1.03)<sup>0.2x</sup>.

Choices A and D start at 400. Choice B would decrease.


79.

Amanda is planning a trip and decides to save for it. She saves 30 dollars during the first week and doubles the amount she saves every week thereafter. Which type of function below best represents the amount that she will save in a given week?

A. Exponential growth

B. Linear growth

C. Exponential decay

D. Linear decay

Answer: A

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice A is correct. Doubling each week multiplies by the same factor, 2. That is exponential growth.


80.

If $\frac{27^{x−1}}{81^y} = 9$, what is the value of $6x − 8y$?

A. 2

B. 5

C. 4

D. 10

Answer: D

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Easy

Explanation: Choice D is correct. 27<sup>x−1</sup> ÷ 81<sup>y</sup> = 3<sup>3x − 3</sup> ÷ 3<sup>4y</sup> = 3<sup>3x − 3 − 4y</sup> = 3². So 3x − 4y = 5, and 6x − 8y = 2(5) = 10.


81.

A researcher created a model $p(t)$, which is a function for the height of a girl in feet. Where $t$ is in years and $t$ is $2 \leq t \leq 5$. If $p(t) = 1.23(1.32)^t$, which of the following best represents the model in $m$ months?

A. $p(t) = 1.23(1.32)^{12m}$

B. $p(t) = 1.23\left(\frac{1.32}{12}\right)^m$

C. $p(t) = 1.23(1.32)^{\frac{m}{12}}$

D. $p(t) = 1.23(1.32)^m$

Answer: C

Domain: Advanced Math

Skill: Exponential Functions

Difficulty: Medium

Explanation: Choice C is correct. m months is m/12 years, so substitute t = m/12: p = 1.23(1.32)<sup>m/12</sup>.

Choice A multiplies by 12 instead of dividing.

`});
