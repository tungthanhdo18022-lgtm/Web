SATLibrary.register({
  id: 'bank-math-curated-probability',
  source: String.raw`---
title: Probability — Curated
section: topic
subject: math
category: Probability
source: curated
description: Question bank — Curated: 8 Probability questions from Princeton Review and Tutorverse practice books.
---

## Math

1.

A magician has a hat with 18 cards inside. The face of each card has a number from 1 to 18 written on it, with a different number on each card. If the magician takes out a single card, what is the probability that the number written on it is not 6?
A. $\frac{1}{18}$
B. $\frac{6}{18}$
C. $\frac{12}{18}$
D. $\frac{17}{18}$
Answer: D
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: Choice D is correct. Only 1 of the 18 cards shows 6, so 17 cards do not. The probability is $\frac{17}{18}$.

Choice A is the probability of drawing the 6. Choices B and C confuse the number 6 with a count of cards.



2.

|  | Biology | Chemistry | Physics | Anatomy | Total |
| --- | --- | --- | --- | --- | --- |
| Used | 10 | 25 | 30 | 15 | 80 |
| New | 30 | 25 | 10 | 55 | 120 |
| Total | 40 | 50 | 40 | 70 | 200 |

The table above shows the condition and subject type for 200 textbooks at a bookstore. What is the probability that a textbook chosen at random will be a new textbook? (Express your answer as a decimal or fraction, not as a percent.)
Answer: 3/5 | 0.6
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: The correct answer is $\frac{3}{5}$ (or 0.6). There are 120 new textbooks out of 200: $\frac{120}{200} = \frac{3}{5} = 0.6$.



3.

$P = \frac{r}{r + b}$
The probability, P, of picking a red marble out of a bag containing r red marbles and b blue marbles is calculated using the formula above. Let D represent the probability of picking a red marble if $r$ is doubled but b remains the same. Which of the following equations expresses D in terms of P?
A. $D = P$
B. $D = 2P$
C. $D = \frac{2P}{P + 1}$
D. $D = \frac{2P}{2P + 1}$
Answer: C
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: Choice C is correct. $D = \frac{2r}{2r + b}$. Divide the top and bottom by $r + b$: the top becomes $2P$. The bottom is $\frac{2r + b}{r + b} = \frac{r + (r + b)}{r + b} = P + 1$. So $D = \frac{2P}{P + 1}$.

Choice B ignores that the total also grows. Choice D doubles $P$ in the bottom too.



4.

|  | Illegal Tickets Detected | Tickets Allowed | Total |
| --- | --- | --- | --- |
| Illegal Tickets | 38 | 7 | 45 |
| Legal Tickets | 12 | 19,943 | 19,955 |
| Total | 50 | 19,950 | 20,000 |

A sports team is deciding whether to implement new security measures to prevent tickets to games from being resold illegally. Capacity at the stadium is 20,000 people, and the security team estimates that there are 45 people per game who purchased tickets illegally. The security manager estimated the results of a new security measure as shown in the table above. According to the manager's estimates, if illegal tickets are detected, what is the probability that the customer did not attempt to use an illegal ticket?
A. 0.19%
B. 0.25%
C. 24%
D. 76%
Answer: C
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: Choice C is correct. The question is only about tickets that were detected as illegal: 50 in all. Of those, 12 were actually legal. $\frac{12}{50} = 0.24$, or 24%.

Choice A uses 38 out of 20,000 and Choice B uses 50 out of 20,000; both use the wrong total. Choice D is the share that really were illegal.



5.

| Gender | Yes | No |
| --- | --- | --- |
| Male |  |  |
| Female |  |  |
| Total | 110 | 45 |

The incomplete table above summarizes, by gender, the number of students who play at least one sport for a tenth-grade class at a high school. There are twice as many female students who play sports as female students who don't and 3 times as many male students who play a sport as those who don't. Which of the following is closest to the probability that a student who plays a sport selected at random is female?
A. 0.23
B. 0.41
C. 0.45
D. 0.55
Answer: C
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: Choice C is correct. Let $F$ and $M$ be the numbers of females and males who don’t play. Then $2F + 3M = 110$ (play) and $F + M = 45$ (don’t play). From the second, $F = 45 - M$, so $90 - 2M + 3M = 110$ and $M = 20$. Then $F = 25$, and 50 females play.

The probability is $\frac{50}{110} \approx 0.45$. Choice D is the male share, $\frac{60}{110}$.



6.

**Students Enrolled by Geographic Region**
| Class | Northeast | Midwest | South | West |
| --- | --- | --- | --- | --- |
| Freshman | 2,345 | 1,018 | 1,164 | 1,465 |
| Sophomore | 1,987 | 1,672 | 1,011 | 1,234 |
| Junior | 2,015 | 1,212 | 1,332 | 1,115 |
| Senior | 1,874 | 1,341 | 1,216 | 1,102 |
| Total | 8,221 | 5,243 | 4,723 | 4,916 |

The table above shows the number of students enrolled in a large northeastern university, in four geographic regions and class groups. Based on the table, if a student is chosen at random, which of the following is closest to the probability that the student was a junior from the Midwest?
A. 0.05
B. 0.14
C. 0.21
D. 0.25
Answer: A
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: Choice A is correct. There are 1,212 Midwest juniors. The total is $8{,}221 + 5{,}243 + 4{,}723 + 4{,}916 = 23{,}103$. $\frac{1{,}212}{23{,}103} \approx 0.05$.

Choice D uses only the Midwest total, which is a different question.



7.

**T-Shirt Sales**
|  | 18–34 | 35–49 | 50+ | Total |
| --- | --- | --- | --- | --- |
| Before | 82 | 23 | 12 | 117 |
| During | 22 | 18 | 10 | 50 |
| After | 108 | 44 | 23 | 175 |
| Total | 212 | 85 | 45 | 342 |

The table above shows the distribution of t-shirt sales at a theater before, during, and after a concert, arranged by age of concert-goer. If one t-shirt customer will be randomly selected to win tickets to the band's next show, what is the probability that the winner will be someone aged 35–49 who purchased a t-shirt after the concert? (Write your answer as a decimal rounded to the nearest hundredth.)
Answer: 0.13
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: The correct answer is 0.13. There are 44 customers aged 35–49 who bought after the concert, out of 342 total. $\frac{44}{342} \approx 0.13$.



8.

**Biology 101 Exam Results**
|  | Passed | Did Not Pass |
| --- | --- | --- |
| Attended Review Session | 82 | 18 |
| Did Not Attend Review Session | 33 | 17 |

The table above summarizes the results of 150 students in the Biology 101 class at a university.
If one of the students who passed is chosen at random for an interview, what is the probability that the person chosen did not attend the review session?
A. $\frac{17}{72}$
B. $\frac{33}{50}$
C. $\frac{33}{82}$
D. $\frac{33}{115}$
Answer: D
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: Choice D is correct. Only students who passed count: $82 + 33 = 115$. Of these, 33 did not attend. The probability is $\frac{33}{115}$.

Choice B divides by everyone who did not attend. Choice C divides by those who attended and passed.


`});