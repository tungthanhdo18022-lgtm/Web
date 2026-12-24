SATLibrary.register({
  id: 'bank-math-mads-probability',
  source: String.raw`---
title: Probability — MADS Math
section: topic
subject: math
category: Probability
description: Question bank — MADS Math: 8 Probability questions from SAT-MADS-Math-21-subtype.pdf (curated collection).
---

## Math

1.

In a used car market, 50% of the cars are white, and 30% of all the cars have two doors. The colour of a car and the number of doors it has are independent. What is the probability of choosing a car with more than two doors that is not painted white?
A. 0.20
B. 0.35
C. 0.65
D. 0.85
Answer: B
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: Choice B is correct. Not white: 0.5. More than two doors: 0.7. Independent: 0.5 × 0.7 = 0.35.


2.

In a junior high school with seventh and eighth graders, there is the same number of girls as boys. The eighth grade has 220 students, and there are 5 boys for every 6 girls. In the seventh grade there are 5 boys for every 4 girls. What is the probability that chosen randomly a girl will be in seventh graders?
Answer: 0.4
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: The correct answer is 0.4. 8th grade: 100 boys, 120 girls. 7th grade: 5k boys, 4k girls. Equal totals: 100 + 5k = 120 + 4k, so k = 20: 80 seventh-grade girls. Girls total 200, so 80/200 = 0.4.


3.

|  | 0-9 years | 10-19 years | 20+ years | Total |
| --- | --- | --- | --- | --- |
| Group A | 7 | 14 | 9 | 30 |
| Group B | 6 | 4 | 20 | 30 |
| Group C | 17 | 12 | 1 | 30 |
| Total | 30 | 30 | 30 | 90 |

The table summarizes the distribution of age and assigned group for 90 participants in a study.
One of these participants will be selected at random. What is the probability of selecting a participant from group A, given that the participant is at least 10 years of age? (Express your answer as a decimal or fraction, not as a percent.)
Answer: 23/60
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: The correct answer is 23/60. At least 10 years old: 30 + 30 = 60 participants. Of these, group A has 14 + 9 = 23. Probability = 23/60.


4.

In a survey of 240 television viewers, $3/5$ indicated that they like comedies, some indicated that they do not like comedies, and the rest did not respond. If one of the 240 viewers is selected at random, the probability is $1/15$ that the viewer selected did not respond. How many of the 240 viewers indicated that they do not like comedies?
Answer: 80
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: The correct answer is 80. Like: (3/5)(240) = 144. No response: (1/15)(240) = 16. Don't like: 240 − 144 − 16 = 80.


5.

At a convention center, there are a total of 325 visitors. Each visitor is located in either room A, room B, or room C. If one of these visitors is selected at random, the probability of selecting a visitor who is located in the room A is 0.48, and the probability of selecting a visitor who is located in room B is 0.16. How many visitors are located in room C?
A. 25
B. 36
C. 104
D. 117
Answer: D
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: Choice D is correct. P(room C) = 1 − 0.48 − 0.16 = 0.36. 0.36 × 325 = 117.


6.

| Age group | Proportion |
| --- | --- |
| Less than 18 years old | 27% |
| 18-40 years old | 24% |
| 41-65 years old | 28% |
| Greater than 65 years old | 21% |

The table shows the distribution of people in a certain city by age group. If a person in this city is selected at random, which of the following is closest to the probability of selecting a person who is greater than 65 years old, given that the person is at least 18 years old?
A. 0.21
B. 0.29
C. 0.22
D. 0.24
Answer: B
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: Choice B is correct. At least 18: 24 + 28 + 21 = 73%. Greater than 65: 21%. 21/73 ≈ 0.29.


7.

|  | 0-9 years | 10-19 years | 20+ years | Total |
| --- | --- | --- | --- | --- |
| Group A | 5 | 19 | 11 | 35 |
| Group B | 4 | 8 | 23 | 35 |
| Group C | 26 | 8 | 1 | 35 |
| Total | 35 | 35 | 35 | 105 |

The table summarizes the distribution of age and assigned group for 105 participants in a study. One of these participants will be selected at random. What is the probability of selecting a participant from group A, given that the participant is at least 10 years of age?
A. 2/7
B. 3/7
C. 19/35
D. 6/7
Answer: B
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Medium
Explanation: Choice B is correct. At least 10 years: 35 + 35 = 70. Group A among them: 19 + 11 = 30. 30/70 = 3/7.


8.

A choir of 48 singers has 12 members who sing bass. If one singer from the choir is selected at random, what is the probability of selecting a singer who sings bass?
A. 1/48
B. 12/48
C. 36/48
D. 48/48
Answer: B
Domain: Problem-Solving and Data Analysis
Skill: Probability
Difficulty: Easy
Explanation: Choice B is correct. 12 bass singers out of 48: 12/48.

`});
