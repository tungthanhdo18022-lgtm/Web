SATLibrary.register({
  id: 'bank-math-curated-exponential-functions',
  source: String.raw`---
title: Exponential Functions — Curated
section: topic
subject: math
category: Exponential Functions
source: curated
description: Question bank — Curated: 47 Exponential Functions questions from Princeton Review and Tutorverse practice books.
---

## Math

1.

A certain ant colony contains 96,000 ants. A disease infects the colony, causing the number of ants to decrease by one-half every 4 days. How many ants remained in the colony 20 days after the infection started?
A. 3,000
B. 4,800
C. 6,000
D. 24,000
Answer: A
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice A is correct. In 20 days there are $\frac{20}{4} = 5$ halving periods. So the colony has $96{,}000\left(\frac{1}{2}\right)^5 = \frac{96{,}000}{32} = 3{,}000$ ants.

Choice C halves only 4 times. Choice D halves only twice.



2.

The nth term of a sequence is represented by s, and each term after the first term is one-half of the preceding term. If the first term of the sequence is 56, which of the following equations expresses s in terms of n?
A. $s = 1/2 (56n − 1)$
B. $s = 1/2 (56n)$
C. $s = 56 (1/2)^(n−1)$
D. $s = 56(1/2)^n$
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. Each term is half the one before, so the sequence is geometric with first term 56 and ratio $\frac{1}{2}$. The $n$th term is $56\left(\frac{1}{2}\right)^{n-1}$. Check: $n = 1$ gives 56.

Choice D gives 28 for the first term. Choices A and B are linear, not repeated halving.



3.

The amount, in micrograms, of a certain radioactive isotope h hours after its initial creation is modeled by the function $M(h) = 302(0.87)^((4/5)h)$. According to the model, the amount of the isotope is predicted to decrease by d% every 75 minutes. What is the value of $d$?
A. 0.87
B. 13
C. 16.25
D. 87
Answer: B
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice B is correct. 75 minutes is $1.25$ hours. The exponent becomes $\frac{4}{5}(1.25) = 1$, so every 75 minutes the amount is multiplied by 0.87 once. That is a decrease of $1 - 0.87 = 0.13$, or 13%.

Choice D is the percent that remains, not the percent lost. Choice A is the decay factor itself.



4.

| Time (seconds) | Number of colonies of yeast |
| --- | --- |
| 0 | 5 |
| 1 | 20 |
| 2 | 80 |
| 3 | 320 |

The table above shows the exponential growth of a type of yeast over time s, in seconds. There are c total yeast colonies on the count plate. What is the equation that represents this relationship, assuming that no yeast was added or removed after counting began?
A. $c = (1 + 3)^s$
B. $c = (1 + 5)^s$
C. $c = 3(1 + 5)^s$
D. $c = 5(1 + 3)^s$
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice D is correct. The table starts at 5 colonies, and each second the number is multiplied by 4 ($5 \to 20 \to 80 \to 320$). So $c = 5(4)^s = 5(1 + 3)^s$.

Choice A starts at 1, not 5. Choices B and C use a growth factor of 6.



5.

The amount of money remaining in a scholarship fund is reduced by one-fourth every year. The amount of money in the fund is represented by d and the number of years by y. If the fund starts with \$10,000, which equation below represents this situation after y years?
A. $d = (1/4)(10{,}000)^y$
B. $d = (3/4)(10{,}000)^y$
C. $d = 10{,}000(1/4)^y$
D. $d = 10{,}000(3/4)^y$
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice D is correct. Losing one-fourth each year leaves $\frac{3}{4}$ of the money. Starting at \\$10,000: $d = 10{,}000\left(\frac{3}{4}\right)^y$.

Choice C keeps only one-fourth each year. Choices A and B put the exponent on 10,000 by mistake.



6.

The value of a laptop computer, purchased for \$429, will decrease for the first three years at an annual rate of 25% of the previous year’s value.

If $y ≤ 3$, which of the following equations models the value, v, in dollars, of the laptop y years after it is purchased?
A. $v = 0.75(429)^{y}$
B. $v = 1.25(429)^{y}$
C. $v = 429(0.75)^{y}$
D. $v = 429(1.25)^{y}$
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. A 25% decrease each year leaves 75% of the value, so the factor is 0.75. Starting at \\$429: $v = 429(0.75)^y$.

Choice D models a 25% increase. Choices A and B raise 429 to the power instead of the factor.



7.

$f(x) = 8c^{x}$ The given equation defines an exponential function f, where $c$ is a positive constant.

If $f(2) = 1{,}152$, what is the value of $f(3)$?
Answer: 13824
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 13824. From $f(2) = 8c^2 = 1{,}152$, $c^2 = 144$, so $c = 12$. Then $f(3) = 8(12)^3 = 8(1{,}728) = 13{,}824$.



8.

The population of a town can be represented by the function $p(y) = 29{,}400(3)^{\frac{y}{60}}$, where $y$ is the number of years after 2020.

Based on the function, how many years will it take for the population of the town to triple?
Answer: 60
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 60. The population triples when the exponent of 3 goes up by 1, that is, when $\frac{y}{60} = 1$. So it takes $y = 60$ years.



9.

![Xy_curve_graph|250](tests/images/bank-math-curated-exponential-functions/fig-pt1_m_m2e-1.svg)

For the graph shown, what is the $y$-intercept?
A. $(−4, −4)$
B. $(−4, 0)$
C. $(0, −4)$
D. $(0, 0)$
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. The $y$-intercept is where the graph crosses the $y$-axis, where $x = 0$. The graph crosses at $y = -4$, so the point is $(0, -4)$.

Choices A and B have $x = -4$, so they are not on the $y$-axis. Choice D is the origin, which the graph does not pass through.



10.

A tadpole that has just hatched from an egg weighs t grams. The equation $y = t(3)^{w}$ represents the weight y, in grams, of the tadpole w weeks after it hatches.

If the tadpole reaches a weight of 9.72 grams at 5 weeks after hatching, what is the value of $t$?
Answer: 0.04
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: The correct answer is 0.04. Substitute $y = 9.72$ and $w = 5$: $9.72 = t(3)^5 = 243t$. So $t = \frac{9.72}{243} = 0.04$.



11.

The variable c represents a positive constant in the exponential function $f(x) = \frac{1}{3}c^{x}$.

What is the value of $f(3)$ if $f(4) = 27$?
Answer: 9
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 9. From $f(4) = \frac{1}{3}c^4 = 27$, $c^4 = 81$, so $c = 3$ (positive). Then $f(3) = \frac{1}{3}(3)^3 = \frac{27}{3} = 9$.



12.

$n = 12(2)^{\frac{t}{3}}$
The number of mice in a certain colony is shown by the given formula, such that n is the number of mice and $t$ is the time, in months, since the start of the colony.

If 2 years have passed since the start of the colony, how many mice does the colony contain now?
Answer: 3072
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: The correct answer is 3072. Two years is $t = 24$ months. Then $n = 12(2)^{24/3} = 12(2)^8 = 12(256) = 3{,}072$ mice.



13.

A news website is gaining subscribers at the rate of 3% per year. The company had 4 million subscribers at the start of 2014. Assume the company continues to gain new subscribers at the same rate and that it does not lose subscribers. Which of the following functions, s, models the number of subscribers (in millions) the website gains t years after the start of 2014?
A. $s(t) = 4(1.03)^{t}$
B. $s(t) = 4(0.97)^{t}$
C. $s(t) = 4(0.03)^{t}$
D. $s(t) = 4(1.03)t$
Answer: A
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice A is correct. Growing 3% per year means multiplying by $1 + 0.03 = 1.03$ each year. Starting at 4 million: $s(t) = 4(1.03)^t$.

Choice B models a 3% decrease. Choice C multiplies by 0.03, which would shrink the value. Choice D is linear, not exponential.



14.

A radioactive substance decays 3% each day. If the initial amount of the substance was 400 grams, which of the following functions f models the remaining amount of the substance, in grams, t days later?
A. $f(t) = 400(0.03)^{t}$
B. $f(t) = 0.03(400)^{t}$
C. $f(t) = 400(0.97)^{t}$
D. $f(t) = 0.97(400)^{t}$
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. Losing 3% each day leaves 97%, so the factor is 0.97. Starting with 400 grams: $f(t) = 400(0.97)^t$.

Choice A keeps only 3% each day. Choices B and D raise 400 to the power instead of the factor.



15.

$P(t) = 2{,}000 × 2^{\frac{t}{2}}$
Scientists study cultures of organisms in a lab. The population P of the organisms in the culture t days after the culture began is modeled by the function above. By how many organisms does the population increase from $t = 2$ to $t = 4$?
A. 2,000
B. 4,000
C. 8,000
D. 16,000
Answer: B
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice B is correct. $P(2) = 2{,}000 \cdot 2^1 = 4{,}000$ and $P(4) = 2{,}000 \cdot 2^2 = 8{,}000$. The increase is $8{,}000 - 4{,}000 = 4{,}000$.

Choice C is the population at $t = 4$, not the increase. Choice A is the starting population.



16.

Greg purchased a car for \$20,000. The value of the car decreases 20% every year. The value, in dollars, of the car n years from the date of purchase is given by the function V, where $V(n) = 20{,}000(0.8)^{n}$. How many years from the date of purchase will the value of the car be \$10,240?
A. 1
B. 2
C. 3
D. 4
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice C is correct. Set $20{,}000(0.8)^n = 10{,}240$. Divide: $(0.8)^n = 0.512$. Since $0.8^3 = 0.512$, $n = 3$.

Check the others: $0.8^2 = 0.64$ gives \\$12,800, and $0.8^4 = 0.4096$ gives \\$8,192.



17.

The administration at a large university implemented a new policy to make the university more exclusive, which resulted in a decrease in student population of 10 percent every 4 years. If the population at the university when this policy was adopted was 25,000 students, which of the following expressions represents an estimate of the student population t years from the time of adoption?
A. $25{,}000(0.1)^{4t}$
B. $25{,}000(0.9)^{4t}$
C. $25{,}000(0.1)^{\frac{t}{4}}$
D. $25{,}000(0.9)^{\frac{t}{4}}$
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice D is correct. A 10% decrease leaves 90%, so the factor is 0.9. It happens once every 4 years, so the exponent is $\frac{t}{4}$: $25{,}000(0.9)^{t/4}$.

Choices A and C keep only 10% each time. Choices A and B use $4t$, which would apply the decrease 4 times a year.



18.

The population of bees in a major city is in decline. If the city had an estimated 500,000 bees and they are dying off at the rate of 5% per year, approximately how many bees will there be in the city in ten years?
A. 30,000
B. 100,000
C. 300,000
D. 450,000
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. A 5% loss each year leaves 95%. After 10 years: $500{,}000(0.95)^{10} \approx 500{,}000(0.599) \approx 299{,}000$, which is about 300,000.

Choice D is the number after only 2 years. Choices A and B are far too small for a 5% yearly loss.



19.

Questions 19 and 20 refer to the following information.
The price of one share of stock in a certain company is worth \$270 today. A stock analyst believes the stock will lose 24% of its value each week for the next three weeks. The analyst uses the equation $V = 270(r)^{t}$ to model the value V, of the stock after t weeks.
How many weeks will it take for the value of the stock to decrease by \$114?
Answer: 2
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 2. Losing 24% per week means $r = 0.76$. A drop of \\$114 means $V = 270 - 114 = 156$. After 1 week, $270(0.76) = 205.2$. After 2 weeks, $270(0.76)^2 \approx 155.95 \approx 156$. So it takes 2 weeks.



20.

Questions 19 and 20 refer to the following information.
The price of one share of stock in a certain company is worth \$270 today. A stock analyst believes the stock will lose 24% of its value each week for the next three weeks. The analyst uses the equation $V = 270(r)^{t}$ to model the value V, of the stock after t weeks.
If this trend continues, how many weeks will it take for $V ≤ \$50$?
Answer: 7
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 7. With $V = 270(0.76)^t$: after 6 weeks, $V \approx 270(0.193) \approx 52.0$, still above \\$50. After 7 weeks, $V \approx 270(0.146) \approx 39.5$, which is at most \\$50. So it takes 7 weeks.



21.

The number of cells, c in a test tube after t minutes is modeled by the equation $c = ke^{rt}$. If r in the equation is replaced with $2r$, how will the value of $c$ change?
A. The value of $c$ will be doubled.
B. The value of $c$ will be squared.
C. The value of $c$ will be multiplied by e.
D. The value of $c$ will be multiplied by $e^{rt}$.
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice D is correct. With $2r$, the model is $c = ke^{2rt} = ke^{rt} \cdot e^{rt}$. That is the old value $ke^{rt}$ multiplied by $e^{rt}$.

Choice A would need $2ke^{rt}$. Choice B would need $k^2e^{2rt}$. Choice C would need $ke^{rt+1}$.



22.

The next two questions refer to the below information:
At the beginning of the week a certain pond had 270 cubic meters of water. Evaporation caused the amount of water in the pond to decrease by 12% each day. The equation $V = 270(r)^{t}$ models the volume, V, of the pond after t days.
What is the value of $r$?
Answer: 0.88
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: The correct answer is 0.88. A 12% decrease each day leaves $100\% - 12\% = 88\%$, so $r = 0.88$.



23.

The next two questions refer to the below information:
At the beginning of the week a certain pond had 270 cubic meters of water. Evaporation caused the amount of water in the pond to decrease by 12% each day. The equation $V = 270(r)^{t}$ models the volume, V, of the pond after t days.
To the nearest cubic meter, what is the volume of the pond after 3 days?
Answer: 184
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 184. $V = 270(0.88)^3 = 270(0.681472) \approx 183.998$, which rounds to 184 cubic meters.



24.

Joe's savings account has a balance of \$1,325. The account earns 2% interest compounded annually. If Joe has left the money in the account for 5 years with no additional deposits or withdrawals, how much money did he initially deposit into the account?
Answer: 1200
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: The correct answer is 1200. The balance is $P(1.02)^5 = 1{,}325$. Since $1.02^5 \approx 1.10408$, $P = \frac{1{,}325}{1.10408} \approx 1{,}200$. Joe deposited \\$1,200.



25.

Which of the following functions would describe the total amount, A, a bank customer would receive, in dollars, on a deposit of \$10,000 at an annual percentage rate of 15% compounded annually for $t$ years?
A. $A = 10{,}000(1.015)^{t}$
B. $A = 10{,}000(11.5^{t})$
C. $A = 10{,}000(1 + 0.15)^{t}$
D. $A = 10{,}000(0.15)^{t}$
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. Compound interest at 15% per year multiplies the amount by $1 + 0.15$ each year: $A = 10{,}000(1 + 0.15)^t$.

Choice A uses 1.5%, not 15%. Choice B uses 11.5. Choice D would shrink the money.



26.

Which of the following statements is not an example of exponential growth?
A. Every year, the amount of interest earned at a fixed rate during that year is added to the principal.
B. Every year, the amount of money which earns interest increases by the amount of interest earned the previous year.
C. Every year, the principal increases based on the amount of interest accrued from the previous year.
D. Every year, the amount of money added to the account is constant.
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice D is correct. Adding the same amount every year is linear growth, not exponential growth.

Choices A, B, and C all describe interest being added to the principal, so each year’s growth is based on a larger amount. That is compound, or exponential, growth.



27.

Which one of the following sequences would be considered an example of exponential growth?
A. $\frac{1}{2}, \frac{3}{2}, \frac{5}{2}, \frac{7}{2}, \frac{9}{2}$
B. $\frac{2}{3}, \frac{4}{9}, \frac{8}{27}, \frac{16}{81}, \frac{32}{243}$
C. $\frac{3}{2}, \frac{9}{4}, \frac{27}{8}, \frac{81}{16}, \frac{243}{32}$
D. 4, 8, 12, 16, 20
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. Each term is $\frac{3}{2}$ times the one before (for example, $\frac{3}{2} \cdot \frac{3}{2} = \frac{9}{4}$). A constant ratio greater than 1 is exponential growth.

Choices A and D add a constant amount (linear). Choice B has ratio $\frac{2}{3}$, which is exponential decay.



28.

The rule of 72 is a method of approximation based on the compound interest formula to determine how long an amount will take to double, given a fixed annual rate of interest. By dividing 72 by the annual rate of return, investors can roughly estimate the number of years it will take for the initial amount to double. Approximately how many years will it take for an initial amount of \$240 to accrue enough interest to become \$480 at a fixed annual interest rate of 6%?
A. 6
B. 8.33
C. 12
D. 72
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice C is correct. \\$240 becoming \\$480 is a doubling. By the rule of 72, it takes about $\frac{72}{6} = 12$ years.

Choice A is just the rate. Choice B divides 50 by 6. Choice D is the number 72 itself.



29.

**Expected Number of Bacteria**
| Time of Observation | Number of Bacteria |
| --- | --- |
| 2:00 PM | 100,000 |
| 2:30 PM | 150,000 |
| 3:00 PM | 225,000 |
| 3:30 PM |  |

The chart above displays the number of bacteria observed in a sample. The bacteria's method of reproduction leads to exponential growth. What is the expected number of bacteria at $4:00PM$?
A. 300,000
B. 337,500
C. 375,000
D. 506,250
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice D is correct. Every 30 minutes the count is multiplied by $\frac{150{,}000}{100{,}000} = 1.5$. At 3:30 PM: $225{,}000(1.5) = 337{,}500$. At 4:00 PM: $337{,}500(1.5) = 506{,}250$.

Choice B is the count at 3:30 PM, not 4:00 PM. Choices A and C add a fixed amount, which is linear growth.



30.

An investor earned 100% annually on her investment in a strong performing business and reinvested her earnings into that business. Which of the following choices describes the growth of the amount she originally invested?
A. the amount will double every year
B. the amount will be 100 times larger each year
C. the amount will be unchanged each year
D. the amount will be \$100 greater each year
Answer: A
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice A is correct. Earning 100% means gaining an amount equal to the whole investment each year. So the amount is multiplied by 2 every year: it doubles.

Choice B confuses 100% with 100 times. Choice D treats it as a fixed dollar gain.



31.

Which of the following equations below describes the amount of interest that would be lost as a result of the interest rate on an annually compounded account decreasing from 9% to 7%?
A. $A = P(1 − 0.2)^{t}$
B. $A = P((1 + \frac{9}{100})^{t} − (1 + \frac{7}{100})^{t})$
C. $A = P(1.2)^{t}$
D. $A = P(0.8)^{t}$
Answer: B
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice B is correct. At 9% the account grows to $P(1.09)^t$, and at 7% it grows to $P(1.07)^t$. The amount lost is the difference: $P\left((1 + \frac{9}{100})^t - (1 + \frac{7}{100})^t\right)$.

Choices A, C, and D use 0.2, which is a 20% change, not the 2-point drop from 9% to 7%.



32.

Two banks offer the same interest rate on deposits. One bank compounds annually and the other compounds semiannually. Which formula below would be used to calculate the difference, $A_{D}$, between the total value of an account compounded semiannually versus annual compounding on an initial amount of P dollars at rate r percent for $t$ years?
A. $A_{D} = P((1 + \frac{2}{r})^{\frac{t}{2}}) − (1 + r)^{t}$
B. $A_{D} = P$ · $r^{t} − P$ · r · t
C. $A_{D} = P((1 + \frac{2r}{2})^{2t} − (1 + r)^{t})$
D. $A_{D} = P((1 + \frac{r}{2})^{2t} − (1 + r)^{t})$
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice D is correct. Semiannual compounding uses rate $\frac{r}{2}$ for $2t$ periods: $P(1 + \frac{r}{2})^{2t}$. Annual compounding gives $P(1 + r)^t$. The difference is $P\left((1 + \frac{r}{2})^{2t} - (1 + r)^t\right)$.

Choice C uses $\frac{2r}{2} = r$ each period, which is too large. Choice A uses $\frac{2}{r}$. Choice B is not a compound interest formula.



33.

One bank in town has a promotion to attract new savings accounts. The bank offers three different levels of compounding interest, depending on how much is deposited. All three levels set the savings rate of interest to the same percent as the number of times per year the account is compounded. The highest rate is compounded monthly. If an annual compounding would result in the rate of 1% and a semiannual compounding would set the savings rate equal to 2%, which general formula below would describe the amounts in each of three accounts if $n$ is the number of times the interest is compounded per year?
A. $A = 2^{nt} P$
B. $A = 1.2^{nt} P$
C. $A = P(1 + n)^{2nt}$
D. $A = P(1.01)^{nt}$
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice D is correct. Each account’s annual rate is $n\%$, and it is compounded $n$ times a year. So each period the rate is $\frac{n\%}{n} = 1\%$, and there are $nt$ periods: $A = P(1.01)^{nt}$.

Choices A, B, and C use growth factors that do not match a 1% rate per period.



34.

$\frac{25}{9}, \frac{125}{27}, \frac{625}{81}, \frac{3{,}125}{243}$ In the above sequence of exponentially increasing numbers, what is the common ratio that is being raised to increasing integer powers?
Answer: 5/3
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is $\frac{5}{3}$. Divide a term by the one before it: $\frac{125/27}{25/9} = \frac{125}{27} \cdot \frac{9}{25} = \frac{5}{3}$. The terms are $\left(\frac{5}{3}\right)^2, \left(\frac{5}{3}\right)^3, \dots$



35.

During the first year of life, a certain species of panda increases its weight by 40% every six months. By what percent will the panda have increased its weight after 1 year?
Answer: 96
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: The correct answer is 96. Two 40% increases multiply the weight by $1.4 \times 1.4 = 1.96$. That is a 96% increase, not 80%.



36.

**Wildlife Preserve Rabbit Population**
| Year of Observation | Number of Rabbits Observed |
| --- | --- |
| 1 | 1,600 |
| 2 | 2,000 |
| 3 | 2,500 |
| 4 |  |

Exponential growth has been observed in a certain species of rabbit at a wildlife preserve as summarized in the chart above. At the rate deduced from the chart, what would be the expected number of rabbits in the fourth year?
Answer: 3125
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 3125. Each year the count is multiplied by $\frac{2{,}000}{1{,}600} = 1.25$ (also $\frac{2{,}500}{2{,}000} = 1.25$). Year 4: $2{,}500(1.25) = 3{,}125$ rabbits.



37.

A scientist discovers a new element. When he exposes 48 grams of the element to oxygen, a chemical reaction happens and the amount of the element remaining decreases by $0.6g$ per second. When he exposes 48 grams of the element to hydrogen, a chemical reaction happens and the amount of the element remaining decreases by half of itself every 12 seconds. How many more grams are left of the oxygen-exposed element than the hydrogen-exposed element after one minute?
Answer: 10.5
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 10.5. Oxygen: after 60 seconds, $48 - 0.6(60) = 12$ grams. Hydrogen: 60 seconds is 5 halving periods, so $48\left(\frac{1}{2}\right)^5 = 1.5$ grams. The difference is $12 - 1.5 = 10.5$.



38.

Two competing astrophysicists have each created a computer model that can discover new stars in the universe beyond the Milky Way. The first astrophysicist's model found 10 new stars on the first day and, every day after, finds twice as many new stars as the previous day. The second astrophysicist's model found 200 new stars on the first day and, every day after, finds 125 more new stars than the previous day. How many more stars does the first astrophysicist find than the second astrophysicist on Day 10?
Answer: 3795
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 3795. First model on Day 10: $10(2)^9 = 5{,}120$ stars. Second model on Day 10: $200 + 9(125) = 1{,}325$ stars. The difference is $5{,}120 - 1{,}325 = 3{,}795$.



39.

If the number of bacteria in a petri dish doubles each hour, which of the following graphs could model the number of bacteria?
A.![Graph|260](tests/images/bank-math-curated-exponential-functions/fig-da3-mc-c-13-a.svg)
B.![Graph|260](tests/images/bank-math-curated-exponential-functions/fig-da3-mc-c-13-b.svg)
C.![Graph|260](tests/images/bank-math-curated-exponential-functions/fig-da3-mc-c-13-c.svg)
D.![Graph|260](tests/images/bank-math-curated-exponential-functions/fig-da3-mc-c-13-d.svg)
Answer: A
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice A is correct. Doubling each hour is exponential growth, so the graph should start at a positive value and curve upward more and more steeply.

The other graphs are a straight line, a decreasing curve, or a curve that levels off, which do not show doubling.



40.

Tanisha opened a bank account that earns 1.5% interest compounded annually. Her initial deposit was \$200. If Tanisha does not deposit any additional money, which of the following functions gives the total amount A, in dollars, that will be in Tanisha's account after t years?
A. $A = 200(1.015t)$
B. $A = 200(1.15t)$
C. $A = 200(1.015)^{t}$
D. $A = 200(1.15^{t})$
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. 1.5% annual interest means multiplying by $1 + 0.015 = 1.015$ each year: $A = 200(1.015)^t$.

Choices B and D use 15%. Choices A and B are linear, not compound.



41.

| Year | Population (millions) |
| --- | --- |
| 1650 | 508 |
| 1750 | 790 |
| 1800 | 980 |
| 1850 | 1,260 |
| 1900 | 1,650 |
| 1950 | 2,557 |
| 2000 | 6,088 |
| 2050* | 9,408 |

The years that constitute certain milestones in the population of the world are shown in the table above. *Estimated. Source: U.S. Census Bureau. Which of the following best describes the relationship between time and the estimated world population during these years?
A. Increasing linear
B. Decreasing linear
C. Exponential growth
D. Exponential decay
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Hard
Explanation: Choice C is correct. The population always increases, and the increases get bigger over time (for example, +282 from 1650 to 1750, but +3,531 from 1950 to 2000). Growth that speeds up like this is exponential growth.

Choice A would need roughly equal increases over equal time spans. Choices B and D describe a decreasing population.



42.

Questions 42 & 43 refer to the following information:
A fruit company is concerned because some bananas become rotten while being transported to the store. The company uses the formula $S = B(0.95)^{t}$ to predict how many bananas will be fresh enough to sell by the time they reach the store. B represents the number of bananas that are transported and $t$ represents the number of days that it takes for them to be transported to the store.
If it takes one week for the bananas to reach the store, what percentage of them are no longer fresh enough to sell when they arrive at the store?
A. 5%
B. 7%
C. 30%
D. 35%
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: Choice C is correct. One week is $t = 7$ days. The fraction still fresh is $(0.95)^7 \approx 0.698$, or about 70%. So about $100\% - 70\% = 30\%$ are no longer fresh.

Choice A is the loss for just one day. Choice D treats it as a linear loss of 5% per day ($7 \times 5\% = 35\%$), which ignores compounding.



43.

Questions 42 & 43 refer to the following information:
A fruit company is concerned because some bananas become rotten while being transported to the store. The company uses the formula $S = B(0.95)^{t}$ to predict how many bananas will be fresh enough to sell by the time they reach the store. B represents the number of bananas that are transported and $t$ represents the number of days that it takes for them to be transported to the store.
Last year it took d days to transport the bananas. This year it takes $2d$ days to transport the same number of bananas. How does the value of $S$ change from last year to this year?
A. It is multiplied by 0.95
B. It is multiplied by $0.95^{d}$
C. It is multiplied by $0.95^{2}$
D. It is multiplied by $0.95^{2d}$
Answer: B
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice B is correct. Last year $S = B(0.95)^d$. This year $S = B(0.95)^{2d} = B(0.95)^d \cdot (0.95)^d$. So this year’s value is last year’s value multiplied by $0.95^d$.

Choice D gives this year’s total factor, not the change from last year. Choices A and C do not depend on $d$.



44.

| Year | Average annual subscribership (in thousands) |
| --- | --- |
| 2010 | 318.9 |
| 2011 | 240.5 |
| 2012 | 179.4 |
| 2013 | 134.6 |
| 2014 | 100.9 |
| 2015 | 75.7 |
| 2016 | 56.8 |
| 2017 (estimated) | 42.6 |

A cable company has been losing approximately 25% of its subscribers each year for the past several years, as shown in the chart above:
Which of the following best describes the relationship between time and the cable company's average annual subscribership during these years?
A. Increasing linear
B. Decreasing linear
C. Exponential growth
D. Exponential decay
Answer: D
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Hard
Explanation: Choice D is correct. The subscribership decreases each year by about the same percent (25%), so each value is about 0.75 times the previous one. A constant percent decrease is exponential decay.

Choice B would need the same number lost each year, but the yearly losses shrink (78.4, then 61.1, and so on). Choices A and C describe increases.



45.

Which of the following situations describes exponential growth?
A. An employee gets a job that pays \$1000 per day.
B. An employee's pay increases from \$800 per week to \$825 per week.
C. An employee has a job that pays \$1 the first day, \$2 the second day, \$4 the third day, and doubles the amount each day.
D. The number of employees in a certain company starts at 100 and increases by 50 each year.
Answer: C
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice C is correct. The pay doubles every day, so it is multiplied by the same factor (2) each day. That is exponential growth.

Choice A is a constant amount. Choice B is a single increase. Choice D adds the same number each year, which is linear growth.



46.

From 1980 to 2015, the student body at University A grew approximately 3% per year. By contrast, during the same period, the student body at University B grew by approximately 300 students per year. If both universities had exactly 10,000 students in 1980, what was the difference between the student bodies of University A and University B in 2015?
Answer: 7639
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Medium
Explanation: The correct answer is 7639. From 1980 to 2015 is 35 years. University A: $10{,}000(1.03)^{35} \approx 10{,}000(2.8139) \approx 28{,}139$. University B: $10{,}000 + 300(35) = 20{,}500$. The difference is $28{,}139 - 20{,}500 = 7{,}639$.



47.

The population of a certain city increases by 6% each year. If the city's current population is 5 million, which function models the population, P, measured in millions, as a function of the number of years, t, into the future?
A. $P(t) = 5(1.06)^{t}$
B. $P(t) = 5(0.94)^{t}$
C. $P(t) = 1.06(5)^{t}$
D. $P(t) = 0.94(5)^{t}$
Answer: A
Domain: Advanced Math
Skill: Exponential Functions
Difficulty: Easy
Explanation: Choice A is correct. A 6% increase each year means multiplying by 1.06 each year. Starting at 5 million: $P(t) = 5(1.06)^t$.

Choice B models a 6% decrease. Choices C and D raise 5 to the power $t$ instead of the growth factor.


`});