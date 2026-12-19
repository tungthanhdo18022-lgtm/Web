SATLibrary.register({
  id: 'bank-math-triangles',
  source: String.raw`---
title: Triangles — Real Tests
section: topic
subject: math
category: Triangles
description: Question bank — Real Tests: 163 Triangles questions from Drive Input/Math/Real tests.
---

## Math

1.

In triangle $RST$, the measure of angle $R$ is 10 degrees and the measure of angle $T$ is 50 degrees. Point $L$ lies on $\overline{RS}$, point $K$ lies on $\overline{ST}$, and $\overline{LK}$ is parallel to $\overline{RT}$. What is the measure, in degrees, of angle $SKL$? (Disregard the degree symbol when entering your answer.)
Answer: 50
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 50. Because $\overline{LK}$ is parallel to $\overline{RT}$, angle $SKL$ and angle $STR$ are corresponding angles, so they are equal. Angle $T$ is 50°, so angle $SKL$ is 50°.


2.

Triangle $ABC$ and $DEF$ are congruent, where $A$ corresponds to $D$, and $B$ and $E$ are right angles. The measure of angle $A$ is 62°. What is the measure of angle $F$?
A. 28°
B. 62°
C. 90°
D. 118°
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. In right triangle $ABC$, $C = 180° - 90° - 62° = 28°$. Because $C$ corresponds to $F$ in the congruent triangles, angle $F$ is also 28°.


3.

In triangle $ABC$ and triangle $DEF$, sides $AB$ and $DE$ each have a side length of 10 inches, and angles $A$ and $D$ each have an angle measure of $40^{\circ}$. Which of the following additional pieces of information is(are) sufficient to prove whether triangle $ABC$ is congruent to triangle $DEF$? I. The measures of angles $B$ and $C$ are equal. II. The lengths of sides $AC$ and $DF$ are equal. III. The lengths of sides $BC$ and $EF$ are equal.
A. I is sufficient, but II and III are not.
B. II is sufficient, but I and III are not.
C. III is sufficient, but I and II are not.
D. II is sufficient and III is sufficient, but I is not.
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice B is correct. We already know $AB = DE$ and $\angle A = \angle D$.

Statement II: if $AC = DF$, then two sides and the included angle ($AB$, $AC$ and $\angle A$) match $DE$, $DF$ and $\angle D$. Side-angle-side proves the triangles congruent, so II is sufficient.

Statement III: $BC$ and $EF$ are not next to angles $A$ and $D$. Two sides and a non-included angle (SSA) do not guarantee congruence, because two different triangles can have $AB = 10$, $\angle A = 40^{\circ}$ and the same length $BC$. So III is not sufficient.

Statement I: $\angle B = \angle C$ only describes triangle $ABC$ (it makes $ABC$ isosceles with angles 40°, 70°, 70°). It tells nothing about triangle $DEF$, so I is not sufficient.


4.

![Triangle|360](tests/images/bank-math-triangles/fig-85.svg)

Note: Figure not drawn to scale.

In triangle $PQR$, the measure of $\angle P$ is $47^{\circ}$, and the measure of $\angle Q$ is $83^{\circ}$. What is the measure of $\angle R$?
A. $36^{\circ}$
B. $50^{\circ}$
C. $94^{\circ}$
D. $130^{\circ}$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. The angles of a triangle add to 180°, so $\angle R = 180^{\circ} - 47^{\circ} - 83^{\circ} = 50^{\circ}$.


5.

![Diagram|360](tests/images/bank-math-triangles/fig-104.svg)

Note: Figure not drawn to scale.

In the figure, $\overline{LQ}$ intersects $\overline{MP}$ at point $R$, and $\overline{LM}$ is parallel to $\overline{PQ}$. The lengths of $\overline{MR}$ and $\overline{RP}$ are 9 and 17 units, respectively. The area of $\triangle LMR$ is 45 square units. What is the area of $\triangle PQR$, in square units?
A. $\frac{3{,}645}{289}$
B. $\frac{405}{17}$
C. $85$
D. $\frac{1{,}445}{9}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Hard
Explanation: Choice D is correct. Because $\overline{LM} \parallel \overline{PQ}$, the alternate interior angles $\angle LMR$ and $\angle QPR$ are equal. The vertical angles at $R$ are also equal.

So $\triangle LMR \sim \triangle QPR$, with $M$ matching $P$, so side $MR$ matches side $PR$.

The scale factor from $\triangle LMR$ to $\triangle QPR$ is $\frac{PR}{MR} = \frac{17}{9}$.

Areas of similar triangles scale by the square of the scale factor: $\left(\frac{17}{9}\right)^2 = \frac{289}{81}$.

Area of $\triangle PQR = 45 \cdot \frac{289}{81} = \frac{13{,}005}{81} = \frac{1{,}445}{9}$.

Choice B multiplies by $\frac{9}{17}$ instead of squaring $\frac{17}{9}$. Choice A uses $\left(\frac{9}{17}\right)^2$, the ratio flipped. Choice C uses $\frac{17}{9}$ without squaring.


6.

![Triangle|360](tests/images/bank-math-triangles/fig-113.svg)

Note: Figure not drawn to scale.

In triangle $PQR$, the measure of $\angle P$ is $77^\circ$, and the measure of $\angle Q$ is $53^\circ$. What is the measure of $\angle R$?
A. $24^\circ$
B. $50^\circ$
C. $106^\circ$
D. $130^\circ$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. The angles of a triangle add to 180°, so $\angle R = 180^{\circ} - 77^{\circ} - 53^{\circ} = 50^{\circ}$.


7.

If the perimeter of an equilateral triangle with a height of 38 is $a\sqrt{3}$, what is the value of $a$?
Answer: 76
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 76. In an equilateral triangle, height $= \frac{\sqrt{3}}{2}s$, so $s = \frac{2 \cdot 38}{\sqrt{3}} = \frac{76}{\sqrt{3}}$. The perimeter is $3s = \frac{228}{\sqrt{3}} = 76\sqrt{3}$, so $a = 76$.


8.

In triangle $DEF$, the measure of angle $D$ is $46^{\circ}$ and the measure of angle $E$ is $104^{\circ}$. In triangle $RST$, the measure of angle $R$ is $46^{\circ}$ and the measure of angle $S$ is $104^{\circ}$. Which of the following additional pieces of information is needed to determine whether triangle $DEF$ is similar to triangle $RST$?
A. The measure of angle $F$
B. The measure of angle $T$
C. The measure of angle $F$ and the measure of angle $T$
D. No additional information is needed.
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Two angles of triangle $DEF$ ($46^\circ$ and $104^\circ$) equal two angles of triangle $RST$, so the triangles are similar by Angle-Angle. The third angles must both be $180^\circ - 46^\circ - 104^\circ = 30^\circ$, so nothing more is needed.


9.

Triangles $ABC$ and $DEF$ are congruent, where $A$ corresponds to $D$, and $B$ and $E$ are right angles. The measure of angle $A$ is $17^\circ$. What is the measure, in degrees, of angle $F$?
Answer: 73
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 73. Corresponding angles of congruent triangles are equal, so angle $D = 17^\circ$ and angle $E = 90^\circ$. Then angle $F = 180^\circ - 90^\circ - 17^\circ = 73^\circ$.


10.

Triangles $ABC$ and $DEF$ are similar. Each side length of triangle $ABC$ is $3$ times the corresponding side length of triangle $DEF$. The area of triangle $ABC$ is $170$ square inches. What is the area, in square inches, of triangle $DEF$?
Answer: 170/9
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Medium
Explanation: The correct answer is 170/9. When side lengths are multiplied by 3, area is multiplied by $3^2 = 9$. So the area of triangle $DEF$ is $\frac{170}{9}$ square inches.


11.

The perimeter of an isosceles right triangle is $26 + 26\sqrt{2}$ inches. What is the length, in inches, of the hypotenuse of this triangle?
A. $13$
B. $13\sqrt{2}$
C. $26$
D. $26\sqrt{2}$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice C is correct. Let each leg be $s$; then the hypotenuse is $s\sqrt{2}$ and the perimeter is $2s + s\sqrt{2} = s\sqrt{2}(\sqrt{2} + 1)$.

Set this equal to $26 + 26\sqrt{2} = 26(1 + \sqrt{2})$: $s\sqrt{2}(\sqrt{2} + 1) = 26(\sqrt{2} + 1)$, so $s\sqrt{2} = 26$.

The hypotenuse $s\sqrt{2}$ is 26. Choice A is half the hypotenuse; choice B is the length of each leg ($s = 13\sqrt{2}$).


12.

In triangle $ABC$, the measure of angle $A$ is $31^\circ$, the measure of angle $B$ is $90^\circ$, and the measure of angle $C$ is $(\frac{k}{2})^\circ$. What is the value of $k$?
A. $45$
B. $59$
C. $62$
D. $118$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Angle $C = 180^\circ - 31^\circ - 90^\circ = 59^\circ$, so $\frac{k}{2} = 59$ and $k = 118$. Choice B is the angle measure, not $k$.


13.

![Diagram|360](tests/images/bank-math-triangles/fig-285.svg)

Note: Figure not drawn to scale.

In the figure, $RT = TU$, the measure of angle $VST$ is $23^{\circ}$, and the measure of angle $RVS$ is $34^{\circ}$. What is the value of $x$?
Answer: 158
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 158.

In the figure, $T$ lies on $\overline{SU}$ and $V$ lies on $\overline{UR}$, so angle $VSU$ is $23^\circ$. Angle $RVS$ is an exterior angle of triangle $SUV$, so it equals the sum of the two remote interior angles: $34 = 23 + \angle U$, giving $\angle U = 11^\circ$.

Since $RT = TU$, triangle $RTU$ is isosceles, so angle $R$ = angle $U = 11^\circ$.

The angle $x^\circ$ is angle $UTR$: $x = 180 - 11 - 11 = 158$.

A common trap is using $180 - 34 = 146$ (angle $SVU$) as the answer or forgetting that both base angles are $11^\circ$.


14.

![Triangle|260](tests/images/bank-math-triangles/fig-321.svg)

Note: Figure not drawn to scale.

In the right triangle shown, what is the value of $a$?
A. 36
B. 54
C. 90
D. 126
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. The acute angles of a right triangle add to $90^\circ$, so $a = 90 - 36 = 54$.


15.

![Triangle|360](tests/images/bank-math-triangles/fig-338.svg)

Note: Figure not drawn to scale.

In the figure shown, the length of $\overline{AB}$ is $66$. Which statement provides sufficient information to prove that triangle $ABC$ is isosceles?
A. The length of $\overline{BC}$ is $66$.
B. The length of $\overline{AC}$ is $33$.
C. The measure of angle $A$ is $70^{\circ}$.
D. The sum of the measures of angles $A$, $B$, and $C$ is $180^{\circ}$.
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. An isosceles triangle has two sides of equal length. If $BC = 66$, then $BC = AB$, so triangle $ABC$ is isosceles. Choices B and C do not force two equal sides or two equal angles, and choice D is true for every triangle.


16.

In triangle $PQR$, the measure of angle $P$ is $(3x + 5)^{\circ}$, the measure of angle $Q$ is $(2x + 9)^{\circ}$, and the measure of angle $R$ is $(4y + 5)^{\circ}$. If side $QR$ is extended through point $R$ to point $S$, and the measure of angle $PRS$ is $(x + y)^{\circ}$, what is the value of $x + y$?
Answer: 39
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 39.

The exterior angle $PRS$ equals the sum of the two remote interior angles $P$ and $Q$: $x + y = (3x + 5) + (2x + 9) = 5x + 14$, so $y = 4x + 14$.

The angles of the triangle add to 180: $(3x + 5) + (2x + 9) + (4y + 5) = 180$, so $5x + 4y = 161$.

Substitute $y = 4x + 14$: $5x + 16x + 56 = 161$, so $21x = 105$ and $x = 5$. Then $y = 4 \cdot 5 + 14 = 34$.

So $x + y = 39$. (Check: the angles are $20^\circ$, $19^\circ$, $141^\circ$, and $180 - 141 = 39$.)


17.

The triangle inequality theorem states that the sum of any two sides of a triangle must be greater than the length of the third side. If a triangle has side lengths of 8 and 13, which inequality represents the possible lengths, $x$, of the third side of the triangle?
A. $x < 21$
B. $x > 21$
C. $5 < x < 21$
D. $x < 5$ or $x > 21$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. The third side must be greater than $13 - 8 = 5$ and less than $13 + 8 = 21$, so $5 < x < 21$.


18.

|  | Perimeter |
| --- | --- |
| Triangle $TUV$ | 50 |
| Triangle $XYZ$ | 150 |

The table gives the perimeters of similar triangles $TUV$ and $XYZ$, where $\overline{TU}$ corresponds to $\overline{XY}$. The length of $\overline{TU}$ is 6. What is the length of $\overline{XY}$?
A. $2$
B. $6$
C. $18$
D. $56$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. The ratio of perimeters is $\frac{150}{50} = 3$, so every side of $XYZ$ is 3 times the corresponding side of $TUV$: $XY = 3 \cdot 6 = 18$.


19.

![Diagram|360](tests/images/bank-math-triangles/fig-394.svg)

Note: Figure not drawn to scale.

In the figure, $AC=CD$. The measure of angle $EBC$ is $29^{\circ}$, and the measure of angle $ACD$ is $108^{\circ}$. What is the value of $x$?
Answer: 65
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 65.

Since $AC = CD$, triangle $ACD$ is isosceles with base angles at $A$ and $D$: each is $\frac{180 - 108}{2} = 36^\circ$.

In the figure, $C$ lies on $\overline{DB}$, so in triangle $DEB$ the angle at $D$ is $36^\circ$ and the angle at $B$ is angle $EBC = 29^\circ$. The angle at $E$ is $180 - 36 - 29 = 115^\circ$.

Angle $x^\circ$ (angle $BEA$) and angle $DEB$ form a straight line, so $x = 180 - 115 = 65$.

The common trap is stopping at 115, which is angle $DEB$, not the marked angle.


20.

In triangle $FGH$ and triangle $KLM$, the measures of angles $G$ and $L$ are each $30^{\circ}$. The lengths of $\overline{GH}$ and $\overline{LM}$ are each 34 centimeters, and $\frac{GH}{GF}=\frac{LM}{LK}$. Which additional piece of information would be necessary to prove that triangle $FGH$ is congruent to triangle $KLM$?
A. The lengths of $\overline{FG}$ and $\overline{KM}$ are each 17 centimeters.
B. The measures of angles $H$ and $M$ are each $60^{\circ}$.
C. The measures of angles $F$ and $K$ are each $90^{\circ}$.
D. No additional information is necessary.
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. Since $GH = LM = 34$ and $\frac{GH}{GF} = \frac{LM}{LK}$, it follows that $GF = LK$. Angle $G$ = angle $L$ is the angle between these pairs of sides, so the triangles are congruent by Side-Angle-Side with no more information.


21.

In triangle $ABC$, angle $B$ is a right angle. The length of side $AB$ is $10\sqrt{69}$ and the length of side $BC$ is $24\sqrt{69}$. What is the length of side $AC$?
A. $14\sqrt{69}$
B. $26\sqrt{69}$
C. $34\sqrt{69}$
D. $\sqrt{34 \cdot 69}$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. By the Pythagorean theorem, $AC^2 = (10\sqrt{69})^2 + (24\sqrt{69})^2 = 69(100 + 576) = 69 \cdot 676$, so $AC = 26\sqrt{69}$. Choice C adds the legs instead.


22.

![Diagram|360](tests/images/bank-math-triangles/fig-462.svg)

Note: Figure not drawn to scale.

In triangle $PQR$, $QR$ is extended to point $S$. The measure of $\angle PQR$ is $114°$, and the measure of $\angle PRS$ is $158°$. What is the measure of $\angle QPR$?
A. $66°$
B. $44°$
C. $33°$
D. $22°$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. Exterior angle $PRS$ equals the sum of the remote interior angles: $158 = 114 + \angle QPR$, so $\angle QPR = 44^\circ$.


23.

For triangle $PQR$ and triangle $STU$, angles $P$ and $S$ each measure $30^\circ$, $QR = 16$ and $TU = 12$. Which additional piece(s) of information is(are) sufficient to prove that triangle $PQR$ is similar to triangle $STU$?
I. The length of $\overline{PQ}$ is $\frac{4}{3}$ the length of $\overline{ST}$.
II. The length of $\overline{PR}$ is $\frac{4}{3}$ the length of $\overline{SU}$.
A. I is sufficient, but II is not.
B. II is sufficient, but I is not.
C. I is sufficient, and II is sufficient.
D. Neither I nor II is sufficient.
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice D is correct.

In triangle $PQR$, side $QR$ is opposite the $30^\circ$ angle $P$; in triangle $STU$, side $TU$ is opposite angle $S$. So $\frac{QR}{TU} = \frac{16}{12} = \frac{4}{3}$.

Statement I adds $PQ = \frac{4}{3}ST$. That gives two pairs of proportional sides, but the equal angle ($P$ and $S$) is not between them: it is the Side-Side-Angle pattern, which does not prove similarity. A $30^\circ$ angle with a given adjacent side and a given opposite side can form two different triangles (one acute, one obtuse), so the triangles need not be similar.

Statement II ($PR = \frac{4}{3}SU$) has the same problem: the $30^\circ$ angle is again not between $PR$ and $QR$.

So neither statement is sufficient; the Side-Angle-Side test would need $PQ$ and $PR$ both in the ratio $\frac{4}{3}$.


24.

![Diagram|260](tests/images/bank-math-triangles/fig-504.svg)

Note: Figure not drawn to scale.

In the triangle shown, what is the value of $x$?
A. 22
B. $22\sqrt{3}$
C. $66\sqrt{3}$
D. 132
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. Side $x$ is opposite the $30^\circ$ angle and 66 is adjacent to it, so $\tan 30^\circ = \frac{x}{66}$ and $x = \frac{66}{\sqrt{3}} = 22\sqrt{3}$.


25.

Triangles $JKL$ and $PQR$ are congruent, where $J$ corresponds to $P$, and $K$ corresponds to $Q$. The measure of angle $J$ is $45°$, the measure of angle $K$ is $10°$, and the measure of angle $L$ is $125°$. What is the measure, in degrees, of angle $P$? (Disregard the degree symbol when entering your answer.)
Answer: 45
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 45. $P$ corresponds to $J$, and corresponding angles of congruent triangles are equal, so angle $P = 45^\circ$.


26.

In triangle $FGH$ and triangle $KLM$, the measures of angles $G$ and $L$ are each $60°$. The lengths of $\overline{GH}$ and $\overline{LM}$ are each 34 centimeters, and $\frac{GH}{GF} = \frac{LM}{LK}$. Which additional piece of information would be necessary to prove that triangle $FGH$ is congruent to triangle $KLM$?
A. The lengths of $\overline{FG}$ and $\overline{KM}$ are each 17 centimeters.
B. The measures of angles $H$ and $M$ are each $30°$.
C. The measures of angles $F$ and $K$ are each $90°$.
D. No additional information is necessary.
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. Since $GH = LM = 34$ and $\frac{GH}{GF} = \frac{LM}{LK}$, it follows that $GF = LK$. Angle $G$ = angle $L$ is the angle between these pairs of sides, so the triangles are congruent by Side-Angle-Side with no more information.


27.

Triangle $QRS$ is similar to triangle $FGH$ such that $Q$, $R$, and $S$ correspond to $F$, $G$, and $H$, respectively. Each side of triangle $FGH$ has $\frac{1}{4}$ the length of the corresponding side of triangle $QRS$. In triangle $FGH$, the measure of angle $F$ is $35°$, the measure of angle $G$ is $8°$, and $FG = a$. In triangle $QRS$, the measure of angle $Q$ is $b°$ and $QR = 20$. What is the value of $a + b$?
Answer: 40
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 40. $FG$ is $\frac{1}{4}$ of $QR$, so $a = \frac{20}{4} = 5$. Corresponding angles of similar triangles are equal, so angle $Q$ = angle $F = 35^\circ$ and $b = 35$. Then $a + b = 5 + 35 = 40$.


28.

If the perimeter of an equilateral triangle with a height of 46 units is $a\sqrt{3}$ units, what is the value of $a$?
A. 46
B. 92
C. $\frac{2{,}116}{3}$
D. $\frac{4{,}232}{3}$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. In an equilateral triangle, height $= \frac{\sqrt{3}}{2}s$, so $s = \frac{2 \cdot 46}{\sqrt{3}} = \frac{92}{\sqrt{3}}$. The perimeter is $3s = \frac{276}{\sqrt{3}} = 92\sqrt{3}$, so $a = 92$.


29.

Triangles $ABC$ and $DEF$ are similar, where $A$ corresponds to $D$, and $B$ corresponds to $E$. The measure of angle $A$ is $26°$, and $AB = 4$. Which of the following statements must be true?
I. The measure of angle $D$ is $26°$.
II. $DE = 4$
A. I only
B. II only
C. I and II
D. Neither I nor II
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. Corresponding angles of similar triangles are equal, so angle $D = 26^\circ$ (I is true). Similar triangles can have different sizes, so $DE$ need not equal 4 (II need not be true).


30.

In triangle $ABC$, the measure of angle $A$ is $47^{\circ}$, the measure of angle $B$ is $90^{\circ}$, and the measure of angle $C$ is $\left(\frac{k}{2}\right)^{\circ}$. What is the value of $k$?
A. 43
B. 45
C. 86
D. 94
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. Angle $C = 180^\circ - 47^\circ - 90^\circ = 43^\circ$, so $\frac{k}{2} = 43$ and $k = 86$. Choice A is the angle measure, not $k$.


31.

In triangle $DEF$, the measure of angle $D$ is $40^\circ$ and the measure of angle $E$ is $95^\circ$. In triangle $RST$, the measure of angle $R$ is $40^\circ$ and the measure of angle $S$ is $95^\circ$. Which of the following additional pieces of information is needed to determine whether triangle $DEF$ is similar to triangle $RST$?
A. The measure of angle $F$
B. The measure of angle $T$
C. The measure of angle $F$ and the measure of angle $T$
D. No additional information is needed.
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Two angles of triangle $DEF$ ($40^\circ$ and $95^\circ$) equal two angles of triangle $RST$, so the triangles are similar by Angle-Angle. No more information is needed.


32.

![Diagram|360](tests/images/bank-math-triangles/fig-784.svg)

Note: Figure not drawn to scale.

In the figure shown, $AB = \sqrt{61}$ units, $AC = 6$ units, and $CE = 18$ units. What is the area, in square units, of triangle $ADE$?
Answer: 240
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 240.

Triangle $ABC$ is a right triangle: $BC = \sqrt{AB^2 - AC^2} = \sqrt{61 - 36} = 5$.

$AE = AC + CE = 6 + 18 = 24$.

Triangles $ABC$ and $ADE$ share angle $A$ and both have a right angle, so they are similar. $\frac{DE}{BC} = \frac{AE}{AC} = \frac{24}{6} = 4$, so $DE = 4 \cdot 5 = 20$.

Area of $ADE = \frac{1}{2} \cdot 24 \cdot 20 = 240$.

A common trap is using $CE = 18$ instead of $AE = 24$ as the base.


33.

In triangle $ABC$, the measure of angle $A$ is $53°$, the measure of angle $B$ is $90°$, and the measure of angle $C$ is $(\frac{k}{2})°$. What is the value of $k$?
A. 37
B. 45
C. 74
D. 106
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. Angle $C = 180^\circ - 53^\circ - 90^\circ = 37^\circ$, so $\frac{k}{2} = 37$ and $k = 74$. Choice A is the angle measure, not $k$.


34.

In $\triangle JKL$, the measures of both $\angle J$ and $\angle K$ are equal and the measure of $\angle L$ is $136^\circ$. What is the measure of $\angle J$?
A. $22^\circ$
B. $44^\circ$
C. $68^\circ$
D. $90^\circ$
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. Angles $J$ and $K$ share the remaining $180^\circ - 136^\circ = 44^\circ$, so each is $\frac{44}{2} = 22^\circ$.


35.

![Diagram|360](tests/images/bank-math-triangles/fig-863.svg)

Note: Figure not drawn to scale.

In the figure shown, $\overline{WZ}$ and $\overline{XY}$ intersect at point $Q$, $YQ = 36$, $WQ = 90$, $WX = 70$, and $XQ = 150$. What is the length of $\overline{YZ}$?
A. 28
B. 60
C. 150
D. 175
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice A is correct. In the figure, angles $W$ and $Y$ both measure $a^\circ$, and angles $WQX$ and $YQZ$ are vertical angles, so triangle $WQX$ is similar to triangle $YQZ$ with $W$, $Q$, $X$ matching $Y$, $Q$, $Z$.

So $\frac{YZ}{WX} = \frac{YQ}{WQ}$: $YZ = 70 \cdot \frac{36}{90} = 28$.


36.

In $\triangle JKL$, the measures of both $\angle J$ and $\angle K$ are equal and the measure of $\angle L$ is $134°$. What is the measure of $\angle J$?
A. $23°$
B. $46°$
C. $67°$
D. $90°$
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. Angles $J$ and $K$ share the remaining $180^\circ - 134^\circ = 46^\circ$, so each is $\frac{46}{2} = 23^\circ$.


37.

In $\triangle FGH$, the measures of $\angle F$ and $\angle G$ are each $39°$. What is the measure of $\angle H$?
A. $78°$
B. $102°$
C. $129°$
D. $141°$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. $\angle H = 180^\circ - 39^\circ - 39^\circ = 102^\circ$.


38.

![Triangle|360](tests/images/bank-math-triangles/fig-942.svg)

In the right triangle shown, what is the value of $x$?
A. $\sqrt{2}$
B. $\sqrt{37}$
C. $\sqrt{74}$
D. $37\sqrt{2}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. By the Pythagorean theorem, $x^2 = 37^2 + 37^2 = 2 \cdot 37^2$, so $x = 37\sqrt{2}$.


39.

![Triangle|360](tests/images/bank-math-triangles/fig-1074.svg)

Note: Figure not drawn to scale.

For triangle $ABC$, the length of $\overline{AB}$ is $11$ less than the length of $\overline{AC}$. Point D (not shown) lies on $\overline{AC}$ such that $\overline{BD}$ (not shown) is perpendicular to $\overline{AC}$. What is the value of $\frac{BC}{BD}$?
Answer: 32/21
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 32/21.

In the figure, angle $B$ is a right angle and the hypotenuse is $AC = 32$, so $AB = 32 - 11 = 21$.

Compute the area of triangle $ABC$ two ways. Using the legs: $\frac{1}{2} \cdot AB \cdot BC$. Using base $AC$ and height $BD$: $\frac{1}{2} \cdot AC \cdot BD$. So $AB \cdot BC = AC \cdot BD$.

Then $\frac{BC}{BD} = \frac{AC}{AB} = \frac{32}{21}$.

(You never need $BC = \sqrt{32^2 - 21^2} = \sqrt{583}$.)


40.

An equilateral triangle has a height of $47\sqrt{3}$ units. What is the length, in units, of one side of this triangle?
A. $94\sqrt{3}$
B. 94
C. $47\sqrt{3}$
D. 47
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. Height $= \frac{\sqrt{3}}{2}s$, so $\frac{\sqrt{3}}{2}s = 47\sqrt{3}$, giving $s = 94$.


41.

In isosceles triangle $ABC$, sides $AB$ and $AC$ are congruent. Point $D$ divides side $BC$ such that the length of $\overline{BD}$ is $\frac{4}{7}$ of the length of $\overline{BC}$. Point $E$ lies on side $AB$ and point $F$ lies on side $AC$ such that when segments $DE$ and $DF$ are drawn, angle $BED$ is congruent to angle $CFD$. If the length of $\overline{BE}$ is 8, what is the length of $\overline{CF}$?
A. 6
B. 14
C. 32
D. 56
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice A is correct.

Because $AB = AC$, the base angles are equal: angle $B$ = angle $C$.

Triangles $BED$ and $CFD$ have angle $B$ = angle $C$ and angle $BED$ = angle $CFD$, so they are similar by Angle-Angle, with $B$, $E$, $D$ matching $C$, $F$, $D$.

$BD = \frac{4}{7}BC$, so $DC = \frac{3}{7}BC$ and $\frac{BD}{DC} = \frac{4}{3}$.

Corresponding sides: $\frac{BE}{CF} = \frac{BD}{CD} = \frac{4}{3}$, so $CF = 8 \cdot \frac{3}{4} = 6$.

Choice B uses the ratio upside down ($8 \cdot \frac{7}{4}$); choice C is $8 \cdot 4$.


42.

![Diagram|360](tests/images/bank-math-triangles/fig-1116.svg)

Note: Figure not drawn to scale.

In the figure, $\overline{LQ}$ intersects $\overline{MP}$ at point $R$, and $\overline{LM}$ is parallel to $\overline{PQ}$. The lengths of $\overline{MR}$, $\overline{LR}$, and $\overline{RP}$ are 9, 10, and 19, respectively. What is the length of $\overline{LQ}$?
A. $\frac{280}{19}$
B. $\frac{190}{9}$
C. $\frac{271}{9}$
D. $\frac{280}{9}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. Since $\overline{LM} \parallel \overline{PQ}$, triangles $LMR$ and $QPR$ are similar (alternate interior angles and vertical angles at $R$), with $MR$ matching $PR$ and $LR$ matching $QR$.

So $\frac{RQ}{LR} = \frac{RP}{MR}$: $RQ = 10 \cdot \frac{19}{9} = \frac{190}{9}$. Then $LQ = LR + RQ = 10 + \frac{190}{9} = \frac{280}{9}$. Choice B is only $RQ$.


43.

In triangle $ABC$ and triangle $DEF$, $AB$ and $DE$ are each equal to 5 centimeters, and angles $A$ and $D$ each have measure 35°. Which additional piece of information is sufficient to prove that triangle $ABC$ is congruent to triangle $DEF$?
A. The lengths of sides $BC$ and $EF$ are equal.
B. The lengths of sides $AC$ and $DF$ are equal.
C. The measures of angles $B$ and $C$ are equal.
D. No additional information is necessary to prove that the two triangles are congruent.
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. Angle $A$ is between sides $AB$ and $AC$, and angle $D$ is between $DE$ and $DF$. If $AC = DF$, the triangles are congruent by Side-Angle-Side. Choice A gives Side-Side-Angle, which does not prove congruence.


44.

Triangle $PQR$ is similar to triangle $STU$, where $P$, $Q$, and $R$ correspond to $S$, $T$, and $U$, respectively. In triangle $PQR$, the length of $\overline{PQ}$ is 6 and the length of $\overline{QR}$ is 24. In triangle $STU$, the length of $\overline{ST}$ is 8. What is the length of $\overline{TU}$?
A. 8
B. 14
C. 32
D. 48
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. The scale factor is $\frac{ST}{PQ} = \frac{8}{6} = \frac{4}{3}$, so $TU = 24 \cdot \frac{4}{3} = 32$.


45.

In triangle $RST$, the measure of angle $R$ is 29 degrees. Which statement provides sufficient information to prove that triangle $RST$ is isosceles?
A. The measure of angle $S$ is 151 degrees.
B. The measure of angle $S$ is 61 degrees.
C. The measure of angle $S$ is 58 degrees.
D. The measure of angle $S$ is 29 degrees.
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. If angle $S$ is $29^\circ$, then angles $R$ and $S$ are equal, so the sides opposite them are equal and the triangle is isosceles. Choice A is impossible ($29 + 151 = 180$ leaves no room for angle $T$), and choices B and C give three different angles.


46.

![Diagram|360](tests/images/bank-math-triangles/fig-1206.svg)

Note: Figure not drawn to scale.

A property owner wants to find the length $x$, in feet, across a pond as represented in the figure. $\overline{PR}$ intersects $\overline{ST}$ at point $Q$, and $\angle PTQ$ is congruent to $\angle RSQ$. The lengths represented by $PQ$, $TQ$, $QS$, and $RS$ were determined to be 5,600 feet, 9,800 feet, 1,400 feet, and 1,600 feet, respectively. What is the value of $x$?
Answer: 11,200
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 11200. Angle $PTQ$ = angle $RSQ$, and angles $PQT$ and $RQS$ are vertical angles, so triangle $PTQ$ is similar to triangle $RSQ$, with $T$ matching $S$ and $PT$ matching $RS$.

The scale factor is $\frac{TQ}{SQ} = \frac{9{,}800}{1{,}400} = 7$, so $x = PT = 7 \cdot 1{,}600 = 11{,}200$.


47.

![Diagram|360](tests/images/bank-math-triangles/fig-1244.svg)

Note: Figure not drawn to scale.

A property owner wants to find the length $x$, in feet, across a pond as represented in the figure. $\overline{PR}$ intersects $\overline{ST}$ at point $Q$, and $\angle PTQ$ is congruent to $\angle RSQ$. The lengths represented by $PQ$, $TQ$, $QS$, and $RS$ were determined to be $4{,}900$ feet, $9{,}800$ feet, $1{,}400$ feet, and $1{,}400$ feet, respectively. What is the value of $x$?
Answer: 9,800
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 9800. Angle $PTQ$ = angle $RSQ$, and angles $PQT$ and $RQS$ are vertical angles, so triangle $PTQ$ is similar to triangle $RSQ$, with $T$ matching $S$ and $PT$ matching $RS$.

The scale factor is $\frac{TQ}{SQ} = \frac{9{,}800}{1{,}400} = 7$, so $x = PT = 7 \cdot 1{,}400 = 9{,}800$.


48.

![Triangle|260](tests/images/bank-math-triangles/fig-1315.svg)

Note: Figure not drawn to scale.

In the right triangle shown, what is the value of $a$?
A. 24
B. 66
C. 90
D. 114
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. The acute angles of a right triangle add to $90^\circ$, so $a = 90 - 24 = 66$.


49.

![Diagram|360](tests/images/bank-math-triangles/fig-1351.svg)

Note: Figures not drawn to scale.

For the triangles shown, triangle $ABC$ is dilated by a scale factor of 5 to obtain triangle $XYZ$. If $d = 19$, what is the measure, in degrees, of angle $X$?
A. 12
B. 55
C. 60
D. 65
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. A dilation does not change angle measures, so angle $X$ equals the corresponding angle $A$, which is $60^\circ$ in the figure. The scale factor and $d$ affect only lengths.


50.

![Triangle|360](tests/images/bank-math-triangles/fig-1365.svg)

Note: Figure not drawn to scale.

For triangle $ABC$, the length of $\overline{AB}$ is 11 less than the length of $\overline{AC}$. Point $D$ (not shown) lies on $\overline{AC}$ such that $\overline{BD}$ (not shown) is perpendicular to $\overline{AC}$. What is the value of $\frac{BC}{BD}$?
Answer: 28/17
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 28/17.

In the figure, angle $B$ is a right angle and the hypotenuse is $AC = 28$, so $AB = 28 - 11 = 17$.

Compute the area of triangle $ABC$ two ways: $\frac{1}{2} \cdot AB \cdot BC = \frac{1}{2} \cdot AC \cdot BD$, so $AB \cdot BC = AC \cdot BD$.

Then $\frac{BC}{BD} = \frac{AC}{AB} = \frac{28}{17}$.

(You never need $BC = \sqrt{28^2 - 17^2} = \sqrt{495}$.)


51.

In triangle DEF, the measure of angle D is 25° and the measure of angle E is 105°. In triangle RST, the measure of angle R is 25° and the measure of angle S is 105°. Which of the following additional pieces of information is needed to determine whether triangle DEF is similar to triangle RST?
A. The measure of angle F
B. The measure of angle T
C. The measure of angle F and the measure of angle T
D. No additional information is needed.
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Two angles of triangle $DEF$ ($25^\circ$ and $105^\circ$) equal two angles of triangle $RST$, so the triangles are similar by Angle-Angle. No more information is needed.


52.

The perimeter of an obtuse triangle is 27 meters. The lengths of two sides of this triangle are 8 meters and 6 meters. What is the length, in meters, of the third side of this triangle?
A. 13
B. 14
C. 19
D. 21
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. The third side is $27 - 8 - 6 = 13$ meters. (Check: $13^2 = 169 > 8^2 + 6^2 = 100$, so the triangle is obtuse.)


53.

In triangle $RST$, the measure of angle $R$ is $39°$, the measure of angle $S$ is $x°$, and the measure of angle $T$ is $(5x − 3)°$. Point $L$ lies on $RS$, point $K$ lies on $ST$, and $LK$ is parallel to $RT$. What is the measure, in degrees, of angle $SKL$? (Disregard the degree symbol when entering your answer.)
Answer: 117
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 117. The angles add to 180: $39 + x + (5x - 3) = 180$, so $6x = 144$ and $x = 24$. Angle $T = 5 \cdot 24 - 3 = 117^\circ$.

Since $\overline{LK} \parallel \overline{RT}$, angle $SKL$ corresponds to angle $STR$, so it is also $117^\circ$.


54.

In triangle $ABC$, the measure of angle $A$ is $58°$ and $AC = 30$. In triangle $PQR$, the measure of angle $P$ is $58°$ and $PR = 120$. Which additional piece of information is sufficient to prove that triangle $ABC$ is similar to triangle $PQR$?
A. $AB = 35$ and $PQ = 35$.
B. $AB = 35$ and $QR = 140$.
C. The measures of angle $B$ and angle $R$ are $34°$ and $88°$, respectively.
D. The measures of angle $B$ and angle $Q$ are $58°$ and $34°$, respectively.
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice C is correct. With angle $B = 34^\circ$, triangle $ABC$ has angles $58^\circ$, $34^\circ$, and $180 - 58 - 34 = 88^\circ$ (angle $C$). With angle $R = 88^\circ$, triangle $PQR$ has angles $58^\circ$, $88^\circ$, and $34^\circ$ (angle $Q$). All angles match, so the triangles are similar.

Choice A gives side ratios $\frac{35}{35} \ne \frac{30}{120}$; choice B's sides $AB$ and $QR$ do not correspond; choice D gives angles $58^\circ, 58^\circ, 64^\circ$ versus $58^\circ, 34^\circ, 88^\circ$.


55.

In triangle $ABC$, the measure of angle $B$ is $90^\circ$ and $\overline{BD}$ is an altitude of the triangle. The length of $\overline{AB}$ is 24 and the length of $\overline{AC}$ is 13 greater than the length of $\overline{AB}$. What is the value of $\frac{BC}{BD}$?
A. $\frac{13}{24}$
B. $\frac{24}{37}$
C. $\frac{37}{24}$
D. $\frac{24}{13}$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice C is correct.

$AC = 24 + 13 = 37$, and $AC$ is the hypotenuse because angle $B$ is the right angle.

Compute the area of triangle $ABC$ two ways: $\frac{1}{2} \cdot AB \cdot BC = \frac{1}{2} \cdot AC \cdot BD$, so $AB \cdot BC = AC \cdot BD$.

Then $\frac{BC}{BD} = \frac{AC}{AB} = \frac{37}{24}$.

Choice B is the reciprocal; choices A and D use 13 instead of $AC = 37$.


56.

![Triangle|360](tests/images/bank-math-triangles/fig-1545.svg)

Note: Figure not drawn to scale.

Which equation shows the relationship between the side lengths of the given triangle?
A. $8b = 20$
B. $8 + b = 20$
C. $8^2 + b^2 = 20^2$
D. $8^2 − b^2 = 20^2$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. In the figure, 8 and $b$ are the legs and 20 is the hypotenuse, so the Pythagorean theorem gives $8^2 + b^2 = 20^2$.


57.

![Diagram|360](tests/images/bank-math-triangles/fig-1564.svg)

Note: Figure not drawn to scale.

In the figure shown, triangle $CAE$ is similar to triangle $CBD$. The measure of angle $CBD$ is $56°$, and $AE = 24(BD)$. What is the measure of angle $CAE$?
A. $24°$
B. $56°$
C. $(24 + 56)°$
D. $(24 \cdot 56)°$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. In similar triangles $CAE$ and $CBD$, angle $CAE$ corresponds to angle $CBD$, so it is also $56^\circ$. The factor 24 relates side lengths, not angles.


58.

![Diagram|360](tests/images/bank-math-triangles/fig-1583.svg)

Note: Figure not drawn to scale.

In the figure shown, triangle $CAE$ is similar to triangle $CBD$. The measure of angle $CBD$ is $59^\circ$, and $AE = 28(BD)$. What is the measure of angle $CAE$?
A. $(28 \cdot 59)^\circ$
B. $(28 + 59)^\circ$
C. $59^\circ$
D. $28^\circ$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. In similar triangles $CAE$ and $CBD$, angle $CAE$ corresponds to angle $CBD$, so it is also $59^\circ$. The factor 28 relates side lengths, not angles.


59.

![Triangle|360](tests/images/bank-math-triangles/fig-1606.svg)

Note: Figure not drawn to scale.

Which equation shows the relationship between the side lengths of the given triangle?
A. $10b = 18$
B. $10 + b = 18$
C. $10^2 + b^2 = 18^2$
D. $10^2 − b^2 = 18^2$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. In the figure, 10 and $b$ are the legs and 18 is the hypotenuse, so the Pythagorean theorem gives $10^2 + b^2 = 18^2$.


60.

The perimeter of an isosceles triangle is 48 feet. Each of the two congruent sides of the triangle has a length of 13 feet. What is the length, in feet, of the third side?
A. 13
B. 16
C. 22
D. 24
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. The third side is $48 - 13 - 13 = 22$ feet.


61.

In triangle $JKL$, the measures of $\angle K$ and $\angle L$ are each $44°$. What is the measure of $\angle J$, in degrees? (Disregard the degree symbol when entering your answer.)
Answer: 92
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 92. $\angle J = 180 - 44 - 44 = 92$.


62.

In triangle $ABC$, the measure of angle $B$ is $90°$ and $\overline{BD}$ is an altitude of the triangle. The length of $\overline{AB}$ is 16 and the length of $\overline{AC}$ is 13 greater than the length of $\overline{AB}$. What is the value of $\frac{BC}{BD}$?
A. $\frac{16}{29}$
B. $\frac{13}{16}$
C. $\frac{16}{13}$
D. $\frac{29}{16}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice D is correct.

$AC = 16 + 13 = 29$, and $AC$ is the hypotenuse because angle $B$ is the right angle.

Compute the area of triangle $ABC$ two ways: $\frac{1}{2} \cdot AB \cdot BC = \frac{1}{2} \cdot AC \cdot BD$, so $AB \cdot BC = AC \cdot BD$.

Then $\frac{BC}{BD} = \frac{AC}{AB} = \frac{29}{16}$.

Choice A is the reciprocal; choices B and C use 13 instead of $AC = 29$.


63.

In triangle $ABC$, the measure of angle $A$ is $52^{\circ}$ and $AC = 35$. In triangle $PQR$, the measure of angle $P$ is $52^{\circ}$ and $PR = 105$. Which additional piece of information is sufficient to prove that triangle $ABC$ is similar to triangle $PQR$?
A. $AB = 30$ and $PQ = 30$.
B. $AB = 30$ and $QR = 90$.
C. The measures of angle $B$ and angle $R$ are 34° and 94°, respectively.
D. The measures of angle $B$ and angle $Q$ are 52° and 34°, respectively.
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice C is correct. With angle $B = 34^\circ$, triangle $ABC$ has angles $52^\circ$, $34^\circ$, and $180 - 52 - 34 = 94^\circ$ (angle $C$). With angle $R = 94^\circ$, triangle $PQR$ has angles $52^\circ$, $94^\circ$, and $34^\circ$ (angle $Q$). All angles match, so the triangles are similar.

Choice A gives side ratios $\frac{30}{30} \ne \frac{35}{105}$; choice B's sides $AB$ and $QR$ do not correspond; choice D gives angles $52^\circ, 52^\circ, 76^\circ$ versus $52^\circ, 34^\circ, 94^\circ$.


64.

In triangle $ABC$, the measure of angle $B$ is $90°$ and $\overline{BD}$ is an altitude of the triangle. The length of $\overline{AB}$ is $15$ and the length of $\overline{AC}$ is $19$ greater than the length of $\overline{AB}$. What is the value of $\frac{\overline{BC}}{\overline{BD}}$?
A. $\frac{15}{34}$
B. $\frac{15}{19}$
C. $\frac{19}{15}$
D. $\frac{34}{15}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice D is correct.

$AC = 15 + 19 = 34$, and $AC$ is the hypotenuse because angle $B$ is the right angle.

Compute the area of triangle $ABC$ two ways: $\frac{1}{2} \cdot AB \cdot BC = \frac{1}{2} \cdot AC \cdot BD$, so $AB \cdot BC = AC \cdot BD$.

Then $\frac{BC}{BD} = \frac{AC}{AB} = \frac{34}{15}$.

Choice A is the reciprocal; choices B and C use 19 instead of $AC = 34$.


65.

![Diagram|360](tests/images/bank-math-triangles/fig-1757.svg)

Note: Figure not drawn to scale.

In the figure shown, triangle $CAE$ is similar to triangle $CBD$. The measure of angle $CBD$ is $57^\circ$ and $AE = 21(BD)$. What is the measure of angle CAE?
A. $(21 \cdot 57)^\circ$
B. $(21 + 57)^\circ$
C. $57^\circ$
D. $21^\circ$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. In similar triangles $CAE$ and $CBD$, angle $CAE$ corresponds to angle $CBD$, so it is also $57^\circ$. The factor 21 relates side lengths, not angles.


66.

![Triangle|360](tests/images/bank-math-triangles/fig-1768.svg)

Note: Figure not drawn to scale.

In the right triangle shown, what is the value of $x$?
A. $\sqrt{58}$
B. $\sqrt{116}$
C. $\sqrt{720}$
D. $\sqrt{1924}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. By the Pythagorean theorem, $x^2 = 18^2 + 40^2 = 324 + 1{,}600 = 1{,}924$, so $x = \sqrt{1924}$.


67.

In triangle ABC, point D is the midpoint of segment AB and point E is the midpoint of segment BC. If $BD = 8$ and $DE = 14$, what is the length of segment AC?
A. 28
B. 26
C. 22
D. 16
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. $\overline{DE}$ joins the midpoints of two sides, so it is half the third side: $AC = 2 \cdot 14 = 28$. ($BD = 8$ is not needed.)


68.

In $\triangle DEF$, the measure of $\angle D$ is $114^\circ$. Which of the following could be the measure, in degrees, of $\angle E$?
A. 115
B. 90
C. 67
D. 65
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Angles $E$ and $F$ together must be $180^\circ - 114^\circ = 66^\circ$, so angle $E$ must be less than $66^\circ$. Only 65 works.


69.

In triangle $ABC$, the measure of angle $A$ is $34^\circ$ and the measure of angle $B$ is $90^\circ$. What is the measure, in degrees, of angle $C$?
A. 34
B. 56
C. 90
D. 180
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. Angle $C = 180^\circ - 34^\circ - 90^\circ = 56^\circ$.


70.

In triangle $ABC$, the measure of angle $A$ is $46°$ and the measure of angle $B$ is $90°$. What is the measure, in degrees, of angle $C$?
A. 44
B. 46
C. 90
D. 180
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. Angle $C = 180^\circ - 46^\circ - 90^\circ = 44^\circ$.


71.

In triangle FGH, the measure of angle F is $63^\circ$. Which additional piece of information is sufficient to prove that triangle FGH is a right triangle?
A. The length of FH is 63.
B. The length of GH is 126.
C. The measure of angle H is $27^\circ$.
D. The sum of the measures of angles F, G, and H is $180^\circ$.
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. If angle $H = 27^\circ$, then angle $G = 180^\circ - 63^\circ - 27^\circ = 90^\circ$, so the triangle is a right triangle. Side lengths alone (A, B) do not fix an angle, and choice D is true for every triangle.


72.

![Diagram|360](tests/images/bank-math-triangles/fig-1993.svg)

Note: Figure not drawn to scale.

In the figure shown, WZ and XY intersect at point Q. $YQ = 63$, $WQ = 70$, $WX = 60$, and $XQ = 120$. What is the length of YZ?
Answer: 54
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 54. In the figure, angles $W$ and $Y$ both measure $a^\circ$, and angles $WQX$ and $YQZ$ are vertical angles, so triangle $WQX$ is similar to triangle $YQZ$ with $W$, $Q$, $X$ matching $Y$, $Q$, $Z$.

So $\frac{YZ}{WX} = \frac{YQ}{WQ}$: $YZ = 60 \cdot \frac{63}{70} = 54$.


73.

In $△RST$, the measure of $∠R$ is 63°. Which of the following could be the measure, in degrees, of $∠S$?
A. 116
B. 118
C. 126
D. 180
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. Angles $S$ and $T$ together must be $180^\circ - 63^\circ = 117^\circ$, so angle $S$ must be less than $117^\circ$. Only 116 works.


74.

![Triangle|360](tests/images/bank-math-triangles/fig-2067.svg)

Note: Figure not drawn to scale.

Which equation gives the relationship between the side lengths of the triangle shown?
A. $9 + 12 = r$
B. $12 − 9 = r$
C. $9^2 + 12^2 = r^2$
D. $12^2 − 9^2 = r^2$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. In the figure, 9 and 12 are the legs and $r$ is the hypotenuse, so $9^2 + 12^2 = r^2$.


75.

Parallelogram $PQRS$ is similar to parallelogram $TUVW$, such that $P$, $Q$, $R$, and $S$ correspond to $T$, $U$, $V$, and $W$, respectively. If $PQ = 28TU$, then which of the following must be true?
A. $PR = 3QR$
B. $PR = 3VW$
C. $QR = 28TU$
D. $QR = 28UV$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. $PQ$ corresponds to $TU$, so the scale factor from $TUVW$ to $PQRS$ is 28. Side $QR$ corresponds to side $UV$, so $QR = 28UV$. Choice C compares $QR$ with the wrong side.


76.

![Diagram|360](tests/images/bank-math-triangles/fig-2189.svg)

Note: Figure not drawn to scale.

In the figure, triangle $ABF$ is congruent to triangle $EDG$, where $B$ corresponds to $D$. The measure of angle $BCG$ is $56°$. What is the measure, in degrees, of angle $EDG$?
A. 28
B. 34
C. 56
D. 62
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. In the figure, $\overline{BF}$ and $\overline{DG}$ cross at $C$. Angle $BCG$ and angle $GCF$ form a straight line, so angle $GCF = 180 - 56 = 124^\circ$.

Since triangle $ABF$ is congruent to triangle $EDG$ with $A$, $B$, $F$ matching $E$, $D$, $G$, angle $AFB$ = angle $EGD$. These are the base angles of triangle $GCF$, so each is $\frac{180 - 124}{2} = 28^\circ$.

In right triangle $EDG$: angle $EDG = 90 - 28 = 62^\circ$. Choice A is the base angle, not angle $EDG$.


77.

![Diagram|360](tests/images/bank-math-triangles/fig-2211.svg)

Note: Figure not drawn to scale.

In triangle $ABC$, $\overline{DE}$ is parallel to $\overline{AC}$, $BD = AD$, $BE = 5$, and $AC = 9$. What is the length of $\overline{BC}$?
A. 45
B. 18
C. 14
D. 10
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. $BD = AD$ means $D$ is the midpoint of $\overline{AB}$. A line through a midpoint parallel to a side bisects the other side, so $E$ is the midpoint of $\overline{BC}$: $BC = 2 \cdot 5 = 10$.


78.

![Diagram|260](tests/images/bank-math-triangles/fig-2240.svg)

Note: Figure not drawn to scale.

$\triangle QPR$ is similar to $\triangle STR$. The lengths represented by $\overline{ST}$, $\overline{QP}$, $\overline{PR}$, and $\overline{QR}$ in the figure are 10, 16, 30, and 34, respectively. What is the length of $\overline{SR}$?
A. $\frac{340}{16}$
B. $\frac{340}{30}$
C. $\frac{160}{30}$
D. $\frac{160}{34}$
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice A is correct. In triangles $QPR$ and $STR$, $Q$ matches $S$, $P$ matches $T$, and $R$ matches $R$. So $\frac{SR}{QR} = \frac{ST}{QP}$, giving $SR = 34 \cdot \frac{10}{16} = \frac{340}{16}$.


79.

![Diagram|360](tests/images/bank-math-triangles/fig-2272.svg)

Note: Figure not drawn to scale.

In the figure, triangle $AEG$ is congruent to triangle $CFD$, where $E$ corresponds to $F$. The measure of angle $ABF$ is $46°$. What is the measure, in degrees, of angle $DCF$?
A. 23
B. 44
C. 46
D. 67
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. In the figure, $\overline{AE}$ and $\overline{CF}$ cross at $B$. Angle $ABF$ and angle $FBE$ form a straight line, so angle $FBE = 180 - 46 = 134^\circ$.

Since triangle $AEG$ is congruent to triangle $CFD$ with $A$, $E$, $G$ matching $C$, $F$, $D$, angle $AEG$ = angle $CFD$. These are the base angles of triangle $FBE$, so each is $\frac{180 - 134}{2} = 23^\circ$.

In right triangle $CFD$: angle $DCF = 90 - 23 = 67^\circ$. Choice A is the base angle, not angle $DCF$.


80.

![Diagram|360](tests/images/bank-math-triangles/fig-2277.svg)

Note: Figure not drawn to scale.

In the figure, triangle $ABF$ is congruent to triangle $EDG$, where $B$ corresponds to $D$. The measure of angle $DCF$ is $58°$. What is the measure, in degrees, of angle $ABF$?
A. 29
B. 32
C. 58
D. 61
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. In the figure, $\overline{BF}$ and $\overline{DG}$ cross at $C$. Angle $DCF$ and angle $GCF$ form a straight line, so angle $GCF = 180 - 58 = 122^\circ$.

Since triangle $ABF$ is congruent to triangle $EDG$ with $A$, $B$, $F$ matching $E$, $D$, $G$, angle $AFB$ = angle $EGD$. These are the base angles of triangle $GCF$, so each is $\frac{180 - 122}{2} = 29^\circ$.

In right triangle $ABF$: angle $ABF = 90 - 29 = 61^\circ$. Choice A is the base angle, not angle $ABF$.


81.

![Triangle|360](tests/images/bank-math-triangles/fig-2289.svg)

Note: Figure not drawn to scale.

In the figure shown, the length of $\overline{AB}$ is $48$. Which statement provides sufficient information to prove that triangle $ABC$ is isosceles?
A. The length of $\overline{AC}$ is $24$.
B. The length of $\overline{BC}$ is $48$.
C. The measure of angle $A$ is $70°$.
D. The sum of the measures of angles $A$, $B$, and $C$ is $180°$.
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. If $BC = 48$, then $BC = AB$, so triangle $ABC$ has two equal sides and is isosceles. Choices A and C do not force two equal sides or angles, and choice D is true for every triangle.


82.

![Diagram|360](tests/images/bank-math-triangles/fig-2306.svg)

Note: Figure not drawn to scale.

In quadrilateral $KLMN$ shown, $KL = 3$, $LM = 3$, $KN = 27$, and $MN = 27$. Diagonals $KM$ and $LN$ (not shown) intersect at point $G$ (not shown), where $GK = 1$ and $GM = 1$. If the length of diagonal $LN$ is $\sqrt{p} + \sqrt{w}$, where $p$ and $w$ are integers, what is the value of $p + w$?
Answer: 736
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 736.

$L$ is equally far from $K$ and $M$ ($KL = LM = 3$), and so is $N$ ($KN = MN = 27$). So line $LN$ is the perpendicular bisector of $\overline{KM}$: the diagonals are perpendicular at $G$, and $GK = GM = 1$ fits this.

In right triangle $LGK$: $LG = \sqrt{3^2 - 1^2} = \sqrt{8}$.

In right triangle $NGK$: $GN = \sqrt{27^2 - 1^2} = \sqrt{729 - 1} = \sqrt{728}$.

$G$ lies between $L$ and $N$, so $LN = \sqrt{8} + \sqrt{728}$, and $p + w = 8 + 728 = 736$.


83.

![Triangle|360](tests/images/bank-math-triangles/fig-2340.svg)

Note: Figure not drawn to scale.

In triangle XYZ shown, segments XY and YZ each have length 128 millimeters. Which statement is sufficient to prove that all three angles in the triangle have equal measure?
A. Segment XZ has length 64 millimeters.
B. Segment XZ has length 128 millimeters.
C. Segment XZ has length 256 millimeters.
D. Segment XZ has length 384 millimeters.
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. All three angles are equal exactly when the triangle is equilateral. With $XY = YZ = 128$, the triangle is equilateral only if $XZ = 128$ too. Choice D is impossible since $384 > 128 + 128$.


84.

![Triangle|260](tests/images/bank-math-triangles/fig-2345.svg)

Note: Figure not drawn to scale.

In the triangle shown, what is the value of $x$?
A. 21
B. 42
C. 45
D. 69
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice C is correct. The two legs are both 21, so the triangle is an isosceles right triangle and its acute angles are equal: $x = \frac{90}{2} = 45$. Choice A uses the side length as an angle.


85.

Each side of a triangle has a length of 27. What is the perimeter of this triangle?
Answer: 81
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 81. Perimeter $= 3 \cdot 27 = 81$.


86.

![Diagram|360](tests/images/bank-math-triangles/fig-2364.svg)

Note: Figure not drawn to scale.

In the figure, line $m$ is parallel to line $n$, and lines AE and CD intersect at point B. Which additional piece of information is sufficient to prove that triangle ABC is congruent to triangle EBD?
A. $AB = 12$ and $DB = 12$.
B. $AB = 12$ and $EB = 12$.
C. Triangles ABC and EBD are isosceles.
D. No additional information is necessary to determine that the two triangles are congruent.
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. Since $m \parallel n$, alternate interior angles are equal (angle $BAC$ = angle $BED$ and angle $BCA$ = angle $BDE$), and angles $ABC$ and $EBD$ are vertical angles. So the triangles are similar, with $A$ matching $E$ and $C$ matching $D$.

To prove congruence, one pair of corresponding sides must be equal. $AB$ corresponds to $EB$, so $AB = EB = 12$ is enough (Angle-Side-Angle). In choice A, $AB$ and $DB$ do not correspond.


87.

Quadrilateral $MNOP$ is similar to quadrilateral $QRST$ such that $M$, $N$, $O$, and $P$ correspond to $Q$, $R$, $S$, and $T$, respectively. The length of each side of quadrilateral $MNOP$ is 2 times the length of its corresponding side in quadrilateral $QRST$. The measure of angle $P$ is $50°$ and $ST = 8$. Which of the following must be true?
A. $OP = 8$
B. The measure of angle $T$ is $50°$.
C. The measure of angle $R$ is $100°$.
D. $OP = 32$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. Corresponding angles of similar figures are equal, and angle $P$ corresponds to angle $T$, so angle $T = 50^\circ$. $OP$ corresponds to $ST$, so $OP = 2 \cdot 8 = 16$, which rules out A and D; nothing gives angle $R$.


88.

In triangle $RST$, angle $T$ is a right angle, point $L$ lies on $\overline{RS}$, point $K$ lies on $\overline{ST}$, and $\overline{LK}$ is parallel to $\overline{RT}$. If the length of $\overline{RT}$ is 63 units, the length of $\overline{LK}$ is 21 units, and the area of triangle $RST$ is 630 square units, what is the length of $\overline{KT}$, in units?
Answer: 40/3
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 40/3.

Angle $T$ is a right angle, so $\overline{RT}$ and $\overline{ST}$ are the legs: $\frac{1}{2} \cdot 63 \cdot ST = 630$, so $ST = \frac{1{,}260}{63} = 20$.

Since $\overline{LK} \parallel \overline{RT}$, triangle $SKL$ is similar to triangle $STR$, with $LK$ matching $RT$ and $SK$ matching $ST$. The scale factor is $\frac{21}{63} = \frac{1}{3}$, so $SK = \frac{20}{3}$.

$KT = ST - SK = 20 - \frac{20}{3} = \frac{40}{3}$.

A common trap is stopping at $SK = \frac{20}{3}$.


89.

Triangles $ABC$ and $DEF$ are congruent, where $A$ corresponds to $D$, and $B$ and $E$ are right angles. The measure of angle $A$ is $21°$. What is the measure, in degrees, of angle $F$?
Answer: 69
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 69. Corresponding angles of congruent triangles are equal, so angle $D = 21^\circ$ and angle $E = 90^\circ$. Then angle $F = 180^\circ - 90^\circ - 21^\circ = 69^\circ$.


90.

In triangle $EFG$, the sum of the measures of angles $E$ and $F$ is $14°$. What is the measure of angle $G$?
A. $14°$
B. $76°$
C. $152°$
D. $166°$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Angle $G = 180^\circ - 14^\circ = 166^\circ$.


91.

![Diagram|360](tests/images/bank-math-triangles/fig-2451.svg)

Note: Figures not drawn to scale.

Triangles $ABC$ and $A′B′C′$ are shown. Triangle $ABC$ is dilated by a scale factor of 4 to form triangle $A′B′C′$. If the length of $AB$ is 48, what is the length of $A′B′$?
A. 4
B. 12
C. 52
D. 192
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. A dilation by scale factor 4 multiplies every length by 4: $A'B' = 4 \cdot 48 = 192$.


92.

![Triangle|360](tests/images/bank-math-triangles/fig-2475.svg)

Note: Figure not drawn to scale.

Which equation shows the relationship between the side lengths of the given triangle?
A. $11b = 18$
B. $11 + b = 18$
C. $11^2 + b^2 = 18^2$
D. $11^2 − b^2 = 18^2$
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. In the figure, 11 and $b$ are the legs and 18 is the hypotenuse, so the Pythagorean theorem gives $11^2 + b^2 = 18^2$.


93.

The length of a rectangle’s diagonal is $\sqrt{145}$, and the length of one of the rectangle’s sides is 8. What is the perimeter of the rectangle?
A. 145
B. 72
C. 34
D. 17
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. The diagonal splits the rectangle into right triangles, so the other side is $\sqrt{145 - 8^2} = \sqrt{81} = 9$. Perimeter $= 2(8 + 9) = 34$.


94.

In triangle EFG, the sum of the measures of angles E and F is $36^{\circ}$. What is the measure of angle G?
A. 36°
B. 54°
C. 108°
D. 144°
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. The angles of a triangle add to $180^\circ$, so $G = 180^\circ - 36^\circ = 144^\circ$.


95.

In triangle $ABC$, the measure of angle $A$ is $52^\circ$ and $AC = 40$. In triangle $PQR$, the measure of angle $P$ is $52^\circ$ and $PR = 120$. Which additional piece of information is sufficient to prove that triangle $ABC$ is similar to triangle $PQR$?
A. $AB = 45$ and $PQ = 45$.
B. $AB = 45$ and $QR = 135$.
C. The measures of angle $B$ and angle $R$ are $40^\circ$ and $88^\circ$, respectively.
D. The measures of angle $B$ and angle $Q$ are $52^\circ$ and $40^\circ$, respectively.
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice C is correct. In triangle $ABC$, $C = 180^\circ - 52^\circ - 40^\circ = 88^\circ$. In triangle $PQR$, $Q = 180^\circ - 52^\circ - 88^\circ = 40^\circ$. So $A = P$, $B = Q$ and $C = R$, and the triangles are similar by angle-angle. Choice A gives sides in different ratios ($\frac{45}{45} = 1$ but $\frac{40}{120} = \frac{1}{3}$); choice B uses $QR$, which is not next to angle $P$; choice D gives angles $52^\circ, 52^\circ, 76^\circ$ versus $52^\circ, 40^\circ, 88^\circ$.


96.

In triangle $RST$, angle $T$ is a right angle, point $L$ lies on $RS$, point $K$ lies on $ST$, and $LK$ is parallel to $RT$. If the length of $RT$ is 63 units, the length of $LK$ is 21 units, and the area of triangle $RST$ is 252 square units, what is the length of $KT$, in units?
Answer: 16/3
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Since angle $T$ is a right angle, $\frac{1}{2}(63)(ST) = 252$, so $ST = 8$. Because $LK$ is parallel to $RT$, triangle $SKL$ is similar to triangle $STR$, so $\frac{SK}{ST} = \frac{LK}{RT} = \frac{21}{63} = \frac{1}{3}$ and $SK = \frac{8}{3}$. Therefore, $KT = 8 - \frac{8}{3} = \frac{16}{3}$.


97.

In triangle $PQR$, the measure of $\angle P$ is $56°$, and the measure of $\angle Q$ is $74°$. What is the measure of $\angle R$?
A. $18°$
B. $50°$
C. $112°$
D. $130°$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. $\angle R = 180^\circ - 56^\circ - 74^\circ = 50^\circ$.


98.

In triangle $ABC$, the sum of the measure of angle $A$ and the measure of angle $B$ is 118 degrees. What is the measure, in degrees, of angle $C$?
A. 28
B. 62
C. 180
D. 298
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. The three angles add to 180 degrees, so $C = 180 - 118 = 62$.


99.

![Triangle|260](tests/images/bank-math-triangles/fig-2901.svg)

Note: Figure not drawn to scale.

In right triangle $ABC$ shown, what is the measure of $\angle C$?
A. $124^\circ$
B. $146^\circ$
C. $56^\circ$
D. $34^\circ$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. In the figure, the right angle is at $B$ and $\angle A = 56^\circ$. The two acute angles of a right triangle add to $90^\circ$, so $\angle C = 90^\circ - 56^\circ = 34^\circ$.


100.

In a right triangle, the measure of one of the acute angles is $14^\circ$. What is the measure of the other acute angle, in degrees? (Disregard the degree symbol when entering your answer.)
Answer: 76
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 76. The two acute angles of a right triangle add to $90^\circ$: $90 - 14 = 76$.


101.

![Triangle|360](tests/images/bank-math-triangles/fig-2941.svg)

Note: Figure not drawn to scale.

Which equation gives the relationship between the side lengths of the triangle shown?
A. $12^2 + 14^2 = a^2$
B. $a^2 + 12^2 = 14^2$
C. $a + 12 = 14$
D. $12 + 14 = a$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. In the figure, the right angle is between the legs $a$ and 12, so 14 is the hypotenuse. By the Pythagorean theorem, $a^2 + 12^2 = 14^2$.


102.

![Triangle|260](tests/images/bank-math-triangles/fig-2967.svg)

Note: Figure not drawn to scale.

In triangle $XYZ$, the measure of angle $Y$ is $90$ degrees. Triangle $RST$ (not shown) is similar to triangle $XYZ$ such that $R$, $S$, and $T$ correspond to $X$, $Y$, and $Z$, respectively. Each side of triangle $RST$ is $19$ times the length of the corresponding side of triangle $XYZ$. What is the measure, in degrees, of one of the angles in triangle $RST$?
Answer: 90; 35; 55
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 90 (or 35 or 55). Similar triangles have equal corresponding angles, so $\angle S = \angle Y = 90^\circ$. (Scaling the sides by 19 does not change any angle; from the figure, the other angles of $RST$ are $35^\circ$ and $55^\circ$.)


103.

![Diagram|360](tests/images/bank-math-triangles/fig-3023.svg)

Note: Figures not drawn to scale.

Triangles $ABC$ and $A′B′C′$ are shown. Triangle $ABC$ is dilated by a scale factor of 6 to form triangle $A′B′C′$. If the length of $\overline{AB}$ is 18, what is the length of $\overline{A′B′}$?
A. 3
B. 6
C. 24
D. 108
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. A dilation by scale factor 6 multiplies every length by 6: $A'B' = 6 \cdot 18 = 108$.


104.

![Triangle|360](tests/images/bank-math-triangles/fig-3102.svg)

Note: Figure not drawn to scale.

For the right triangle shown, which expression represents the value of $b$?
A. $\sqrt{800^2 − 500^2}$
B. $\sqrt{800 + 500}$
C. $\sqrt{(800)(500)}$
D. $800 − 500$
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. In the figure, 800 is the hypotenuse and 500 and $b$ are the legs. So $b^2 + 500^2 = 800^2$, which gives $b = \sqrt{800^2 - 500^2}$.


105.

![Triangle|260](tests/images/bank-math-triangles/fig-3115.svg)

Note: Figure not drawn to scale.

In the right triangle shown, what is the value of $a$?
A. 42
B. 48
C. 90
D. 132
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. The two acute angles of a right triangle add to $90^\circ$: $a = 90 - 42 = 48$.


106.

![Triangle|260](tests/images/bank-math-triangles/fig-3139.svg)

Note: Figure not drawn to scale.

Triangle $TUV$ is dilated by a scale factor of $\frac{1}{2}$ to obtain triangle $T′U′V′$ (not shown), where $T$ corresponds to $T′$ and $U$ corresponds to $U′$. What is the measure, in degrees, of angle $V′$?
A. 22
B. 36
C. 44
D. 72
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. A dilation keeps every angle the same. In the figure, $\angle V = 22^\circ$, so $\angle V' = 22^\circ$. (72 is a side length, not an angle.)


107.

![Triangle|360](tests/images/bank-math-triangles/fig-3154.svg)

Note: Figure not drawn to scale.

Which equation gives the relationship between the side lengths of the triangle shown?
A. $s + t = 34$
B. $s^2 + t^2 = 34^2$
C. $t − s = 34$
D. $t^2 − s^2 = 34^2$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. In the figure, 34 is the hypotenuse and $s$ and $t$ are the legs. By the Pythagorean theorem, $s^2 + t^2 = 34^2$.


108.

![Triangle|260](tests/images/bank-math-triangles/fig-3174.svg)

Note: Figure not drawn to scale.

Triangle $TUV$ is dilated by a scale factor of $\frac{1}{2}$ to obtain triangle $T′U′V′$ (not shown), where $T$ corresponds to $T′$ and $U$ corresponds to $U′$. What is the measure, in degrees, of angle $V′$?
A. 72
B. 50
C. 25
D. 36
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. A dilation keeps every angle the same. In the figure, $\angle V = 25^\circ$, so $\angle V' = 25^\circ$. (72 is a side length, not an angle.)


109.

Parallelogram $ABCD$ is similar to parallelogram $WXYZ$, such that $A$, $B$, $C$, and $D$ correspond to $W$, $X$, $Y$, and $Z$, respectively. The measure of angle $A$ is $45^{\circ}$ and $WX = 3AB$. What is the measure of angle $W$?
A. 45°
B. 135°
C. 48°
D. 15°
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. Corresponding angles of similar figures are equal, so $\angle W = \angle A = 45^\circ$. The side ratio $WX = 3AB$ does not change angles.


110.

In triangle $ABC$ and triangle $XYZ$, the measures of angles $A$ and $X$ are each $20°$, and the lengths of $\overline{AB}$ and $\overline{XY}$ are each 16 centimeters. Which of the following additional pieces of information is(are) sufficient to prove that triangle $ABC$ is congruent to triangle $XYZ$?
I. The measures of angles $C$ and $Z$ are each $25°$.
II. $\frac{AB}{AC} = \frac{XY}{XZ}$
A. I is sufficient, and II is sufficient.
B. II is sufficient, but I is not.
C. Neither I nor II is sufficient.
D. I is sufficient, but II is not.
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice A is correct. Statement I gives two pairs of equal angles ($A = X$, $C = Z$) and the equal sides $AB = XY$, so the triangles are congruent by angle-angle-side. Statement II with $AB = XY$ gives $AC = XZ$; together with $\angle A = \angle X$ between these sides, the triangles are congruent by side-angle-side.


111.

![Triangle|360](tests/images/bank-math-triangles/fig-3227.svg)

Note: Figure not drawn to scale.

Which equation gives the relationship between the side lengths of the triangle shown?
A. $t − s = 17$
B. $s^2 + t^2 = 17^2$
C. $s + t = 17$
D. $t^2 − s^2 = 17^2$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. In the figure, 17 is the hypotenuse and $s$ and $t$ are the legs. By the Pythagorean theorem, $s^2 + t^2 = 17^2$.


112.

An isosceles right triangle has a perimeter of $98 + 98\sqrt{2}$ inches. What is the length, in inches, of one leg of this triangle?
A. 49
B. $49\sqrt{2}$
C. 98
D. $98\sqrt{2}$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. Let each leg be $x$; the hypotenuse is $x\sqrt{2}$. The perimeter is $2x + x\sqrt{2} = 98 + 98\sqrt{2}$. Try $x = 49\sqrt{2}$: $2x = 98\sqrt{2}$ and $x\sqrt{2} = 49 \cdot 2 = 98$, so the perimeter is $98 + 98\sqrt{2}$. Choice C is the hypotenuse, not a leg.


113.

Triangle $ABC$ is similar to triangle $XYZ$, where $A$, $B$, and $C$ correspond to $X$, $Y$, and $Z$, respectively. In triangle $ABC$, the length of $\overline{AB}$ is 130 and the length of $\overline{BC}$ is 650. In triangle $XYZ$, the length of $\overline{YZ}$ is 70. What is the length of $\overline{XY}$?
A. $14$
B. $70$
C. $144$
D. $182$
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. Corresponding sides are proportional: $\frac{XY}{YZ} = \frac{AB}{BC} = \frac{130}{650} = \frac{1}{5}$. So $XY = \frac{70}{5} = 14$.


114.

Triangle $ABC$ is similar to triangle $XYZ$, where $A$ and $B$ correspond to $X$ and $Y$, respectively. The length of each side of triangle $XYZ$ is $k$ times the length of its corresponding side in triangle $ABC$, where $k$ is an integer greater than 1. The measure, in degrees, of angle $Z$ can be represented by the expression $9x + 29$, where $x$ is an integer. Which of the following expressions represents the measure, in degrees, of angle $C$ for all possible values of $x$?
A. $9x + 29$
B. $k(9x + 29)$
C. $90 − (9x + 29)$
D. $180 − k(9x + 29)$
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Angle $C$ corresponds to angle $Z$, and corresponding angles of similar triangles are congruent; the scale factor $k$ affects only the side lengths. So the measure of angle $C$ is $9x + 29$ degrees.


115.

In triangle ABC, the measure of angle A is 30° and the measure of angle B is 90°. If the length of side BC is 38 centimeters, what is the length, in centimeters, of side AB?
A. $38\sqrt{3}$
B. $38\sqrt{2}$
C. 38
D. 76
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. This is a 30-60-90 triangle with the right angle at $B$. Side $BC$ is opposite the $30^\circ$ angle, so it is the short leg, 38. Side $AB$ is opposite the $60^\circ$ angle, so $AB = 38\sqrt{3}$.


116.

![Triangle|260](tests/images/bank-math-triangles/fig-3480.svg)

Note: Figure not drawn to scale.

Triangle $TUV$ is dilated by a scale factor of $\frac{1}{2}$ to obtain triangle $T′U′V′$ (not shown), where $T$ corresponds to $T′$ and $U$ corresponds to $U′$. What is the measure, in degrees, of angle $V′$?
A. 68
B. 24
C. 34
D. 48
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. A dilation keeps every angle the same. In the figure, $\angle V = 24^\circ$, so $\angle V' = 24^\circ$. (68 is a side length, not an angle.)


117.

Triangles $XYZ$ and $RST$ are congruent, where $XY = 654$ and $YZ = 654$. If $RS = ST$, what is the length of segment $RS$?
A. 327
B. 654
C. 1,308
D. 1,962
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. In congruent triangles $XYZ$ and $RST$, side $RS$ corresponds to side $XY$, so $RS = 654$. (This matches $RS = ST$, since $XY = YZ$.)


118.

In $\triangle ABC$, the sum of the measures of $\angle A$ and $\angle B$ is $159.5^\circ$. What is the measure of $\angle C$?
A. $20.5^\circ$
B. $90^\circ$
C. $110.5^\circ$
D. $180^\circ$
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. $\angle C = 180^\circ - 159.5^\circ = 20.5^\circ$.


119.

![Diagram|360](tests/images/bank-math-triangles/fig-3596.svg)

Note: Figure not drawn to scale.

In the figure shown, $d$, $e$, and $f$ are constants and the value of $k$ is 3. If the measure of angles $D$, $E$, and $F$ are $30°$, $x°$, and $(2x + 6)°$, respectively, what is the measure, in degrees, of angle $S$?
Answer: 102
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 102. In the figure, the sides of $QRS$ are $k$ times the matching sides of $DEF$ ($QR = kf$ matches $DE = f$, $RS = kd$ matches $EF = d$, $QS = ke$ matches $DF = e$). So the triangles are similar with $D$, $E$, $F$ matching $Q$, $R$, $S$, and $\angle S = \angle F$.

The angles of $DEF$ add to 180: $30 + x + (2x + 6) = 180$, so $3x = 144$ and $x = 48$.

Then $\angle F = 2(48) + 6 = 102$, so $\angle S = 102^\circ$.


120.

Triangle $ABC$ is similar to triangle $XYZ$, such that $A$, $B$, and $C$ correspond to $X$, $Y$, and $Z$, respectively. The length of each side of triangle $XYZ$ is 2 times the length of its corresponding side in triangle $ABC$. The measure of angle $B$ is $17°$. What is the measure of angle $Y$, in degrees?
A. 15
B. 17
C. 19
D. 34
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. Similar triangles have equal corresponding angles, so $\angle Y = \angle B = 17^\circ$. Doubling the sides does not change the angles.


121.

In triangle $RST$, the length of $\overline{RS}$ is 21, and the length of $\overline{ST}$ is 9. Triangle $RST$ is dilated by a scale factor of $\frac{1}{3}$ to obtain triangle $R′S′T′$. What is the length of $\overline{S′T′}$?
A. 3
B. 7
C. 27
D. 63
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. A dilation by $\frac{1}{3}$ multiplies each length by $\frac{1}{3}$: $S'T' = \frac{1}{3} \cdot 9 = 3$.


122.

Each angle of $\triangle ABC$ is congruent to one of the angles of $\triangle QRS$. If $AB = 56$, $BC = 84$, $AC = 112$, and $RS = 336$, what is one possible value for the perimeter of $\triangle QRS$?
Answer: 756; 1008; 1512
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 756 (or 1008 or 1512). Since all angles match, the triangles are similar. The perimeter of $\triangle ABC$ is $56 + 84 + 112 = 252$.

If $RS = 336$ matches $AC = 112$, the scale factor is $\frac{336}{112} = 3$, so the perimeter of $\triangle QRS$ is $3 \cdot 252 = 756$.

(If $RS$ matched $BC$ or $AB$ instead, the scale factor would be 4 or 6, giving 1,008 or 1,512.)


123.

![Diagram|360](tests/images/bank-math-triangles/fig-3791.svg)

Note: Figure not drawn to scale.

In triangle $XYZ$, $a/c = k$ and $b/d = k$. What is the value of $k$?
A. 6/7
B. 7/6
C. 7/13
D. 13/7
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. In the figure, $\overline{VW}$ is parallel to $\overline{XZ}$, so triangle $YVW$ is similar to triangle $YXZ$ with ratio $\frac{VW}{XZ} = \frac{35}{65} = \frac{7}{13}$. So $YV = 7n$ and $YX = 13n$ for some $n$, which gives $a = 7n$ and $c = 13n - 7n = 6n$. Then $k = \frac{a}{c} = \frac{7}{6}$ (and the same for $\frac{b}{d}$). Choice C is $\frac{a}{a + c}$, not $\frac{a}{c}$.


124.

![Diagram|360](tests/images/bank-math-triangles/fig-3793.svg)

Note: Figure not drawn to scale.

In rectangle $PQRS$, the length of line segment $QS$ is $\sqrt{3560}$ and the length of side $PS$ is 8 more than the length of side $RS$. What is the length of side $QR$?
Answer: 46
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 46. Let $RS = w$, so $PS = w + 8$. Triangle $PQS$ is a right triangle with legs $PQ = RS = w$ and $PS = w + 8$, and hypotenuse $QS$:

$w^2 + (w + 8)^2 = 3560$, so $2w^2 + 16w - 3496 = 0$, or $w^2 + 8w - 1748 = 0$.

Factor: $(w - 38)(w + 46) = 0$, so $w = 38$.

Opposite sides of a rectangle are equal, so $QR = PS = 38 + 8 = 46$.


125.

Three line segments have different lengths: 28, 52, and $p$. Which statement provides sufficient information to prove that a triangle can be formed with these three segments as its sides?
A. $p > 24$
B. $24 < p < 80$
C. $p < 80$
D. No additional information is necessary to determine that a triangle can be formed with these three segments as its sides.
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. By the triangle inequality, $p$ must be greater than $52 - 28 = 24$ and less than $52 + 28 = 80$. Choices A and C each give only one of these two conditions.


126.

In $\triangle XYZ$, the measure of $\angle X$ is $55°$ and the measure of $\angle Y$ is $81°$. What is the measure of $\angle Z$?
A. $26°$
B. $44°$
C. $136°$
D. $226°$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. $\angle Z = 180^\circ - 55^\circ - 81^\circ = 44^\circ$.


127.

Triangle $QRS$ is similar to triangle $FGH$ such that $Q$, $R$, and $S$ correspond to $F$, $G$ and $H$, respectively. Each side of triangle $FGH$ has $\frac{1}{4}$ the length of its corresponding side in triangle $QRS$. In triangle $FGH$, the measure of angle $F$ is $10^\circ$, the measure of angle $G$ is $8^\circ$, and $FG = a$. In triangle $QRS$, the measure of angle $Q$ is $b^\circ$ and $QR = 40$. What is the value of $a + b$?
Answer: 20
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 20. $FG$ corresponds to $QR$, so $a = \frac{1}{4} \cdot 40 = 10$. Angle $Q$ corresponds to angle $F$, so $b = 10$. Then $a + b = 10 + 10 = 20$.


128.

In triangle $XYZ$, the measure of angle $X$ is $x°$, the measure of angle $Y$ is $y°$, and the measure of angle $Z$ is $17°$. If $x > y > 17$, which of the following additional pieces of information is NOT sufficient to determine the values of $x$ and $y$?
A. The value of $17 − x − 3y$
B. The value of $17 + 3x + y$
C. The value of $17 − 3x + 3y$
D. The value of $17 − 3x − 3y$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice D is correct. The angles add to 180, so $x + y = 180 - 17 = 163$. A choice is sufficient if, together with $x + y = 163$, it pins down $x$ and $y$.

Choice D: $17 - 3x - 3y = 17 - 3(x + y) = 17 - 3(163) = -472$ for every possible $x$ and $y$. Knowing it adds nothing, so it is NOT sufficient.

The others do work. Choice A: $17 - x - 3y = 17 - 163 - 2y$, which gives $y$. Choice B: $17 + 3x + y = 17 + 163 + 2x$, which gives $x$. Choice C: $17 - 3x + 3y = 17 + 3(y - x)$, which gives $y - x$, and with $x + y = 163$ that gives both values.


129.

![Diagram|360](tests/images/bank-math-triangles/fig-4026.svg)

Note: Figure not drawn to scale.

The area of triangle $ABC$ is 20 square centimeters. What is the height $h$, in centimeters, of this triangle?
A. 2
B. 4
C. 8
D. 10
Answer: B
Domain: Geometry and Trigonometry
Skill: Areas & Volumes
Difficulty: Easy
Explanation: Choice B is correct. In the figure, the base is $AC = 10$ cm. Area $= \frac{1}{2} \cdot 10 \cdot h = 20$, so $5h = 20$ and $h = 4$.


130.

A right isosceles triangle has an area of 48 square units. What is the length, in units, of the hypotenuse?
A. $\sqrt{24}$
B. $\sqrt{48}$
C. $\sqrt{96}$
D. $\sqrt{192}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Let each leg be $a$. The area is $\frac{1}{2}a^2 = 48$, so $a^2 = 96$. The hypotenuse squared is $a^2 + a^2 = 192$, so the hypotenuse is $\sqrt{192}$.


131.

The measures of the interior angles of triangle $ABC$ are $34°$, $58°$, and $x°$. What is the value of $x$?
A. 92
B. 180
C. 88
D. 34
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. $x = 180 - 34 - 58 = 88$.


132.

Each side of equilateral triangle $R$ is multiplied by a scale factor of $k$ to create equilateral triangle $U$. The length of each side of triangle $U$ is greater than the length of each side of triangle $R$. Which of the following could be the value of $k$?
A. $\frac{31}{32}$
B. 1
C. $\frac{32}{31}$
D. 0
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. The sides get longer only if $k > 1$. Of the choices, only $\frac{32}{31}$ is greater than 1. ($k = 1$ keeps the same size, and $\frac{31}{32}$ shrinks the triangle.)


133.

In right triangle $ABC$, angle $C$ is the right angle and $BC = 17$. Point $D$ lies on side $AB$ and point $E$ lies on side $AC$ such that $DE$ is parallel to $BC$ and $CE = 2AE$. What is the length of $DE$?
Answer: 17/3
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 17/3. Since $\overline{DE}$ is parallel to $\overline{BC}$, triangle $ADE$ is similar to triangle $ABC$. Because $CE = 2AE$, $AC = AE + 2AE = 3AE$, so the scale factor is $\frac{AE}{AC} = \frac{1}{3}$. Then $DE = \frac{1}{3} \cdot 17 = \frac{17}{3}$.


134.

![Diagram|260](tests/images/bank-math-triangles/fig-4233.svg)

Note: Figure not drawn to scale.

In the triangle shown, $z = 32°$. Which of the following represents $y$ in terms of $x$?
A. $y = 32 + x$
B. $y = 58 + x$
C. $y = 212 − x$
D. $y = 148 − x$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. The angles add to 180: $x + y + 32 = 180$, so $y = 148 - x$.


135.

Triangles $FGH$ and $JKL$ are congruent. In triangle $FGH$, $FG = 2GH$, $FG = 28$, and $FH = 29$. In triangle $JKL$, $JK = 2KL$. What is the length of segment $JL$?
Answer: 29
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 29. In triangle $FGH$, $FG = 2GH$; in triangle $JKL$, $JK = 2KL$. This matches $F$, $G$, $H$ with $J$, $K$, $L$, so $JL$ corresponds to $FH$ and $JL = 29$.


136.

The height of an equilateral triangle is $52\sqrt{3}$ feet. What is the perimeter, in feet, of the equilateral triangle?
Answer: 312
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 312. The height of an equilateral triangle with side $s$ is $\frac{s\sqrt{3}}{2}$. So $\frac{s\sqrt{3}}{2} = 52\sqrt{3}$, giving $s = 104$. The perimeter is $3 \cdot 104 = 312$.


137.

In isosceles triangle $ABC$, sides $AB$ and $AC$ are congruent. Point $D$ divides side $BC$ such that the length of segment $BD$ is $\frac{3}{4}$ of the length of segment $BC$. Point $E$ lies on side $AB$ and point $F$ lies on side $AC$ such that when segments $DE$ and $DF$ are drawn, angle $BED$ is congruent to angle $CFD$. If the length of segment $BE$ is 12, what is the length of segment $CF$?
A. 4
B. 16
C. 72
D. 96
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice A is correct. Since $AB = AC$, the base angles are equal: $\angle B = \angle C$.

Triangles $BED$ and $CFD$ also have $\angle BED = \angle CFD$, so they are similar by angle-angle, with $B$, $E$, $D$ matching $C$, $F$, $D$.

$BD = \frac{3}{4}BC$, so $CD = \frac{1}{4}BC$ and $\frac{BD}{CD} = 3$.

Corresponding sides are in the same ratio: $\frac{BE}{CF} = \frac{BD}{CD} = 3$, so $CF = \frac{12}{3} = 4$.

Choice B multiplies by $\frac{4}{3}$ instead of using the ratio $BD : CD = 3 : 1$; choice D multiplies 12 by 8.


138.

In triangle $ABC$, the measure of angle $B$ is 42° and the measure of angle $C$ is 24°. What is the measure of angle $A$?
A. 18°
B. 24°
C. 66°
D. 114°
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. $\angle A = 180^\circ - 42^\circ - 24^\circ = 114^\circ$.


139.

![Diagram|360](tests/images/bank-math-triangles/fig-4378.svg)

Note: Figure not drawn to scale.

For the right triangle shown (one leg 400, hypotenuse 900), which expression represents the value of $b$?
A. $\sqrt{900^2 − 400^2}$
B. $\sqrt{900 + 400}$
C. $\sqrt{(900)(400)}$
D. $900 − 400$
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice A is correct. 900 is the hypotenuse and 400 and $b$ are the legs. So $b^2 + 400^2 = 900^2$, which gives $b = \sqrt{900^2 - 400^2}$.


140.

![Diagram|360](tests/images/bank-math-triangles/fig-4428.svg)

Note: Figure not drawn to scale.

In triangle $ABC$, point $D$ lies on $\overline{AB}$ and point $E$ lies on $\overline{BC}$ such that $\overline{DE}$ is parallel to $\overline{AC}$. If $\frac{x}{y} = \frac{3}{2}$ and $DE = 57$, what is the length of $\overline{AC}$?
A. 114
B. 95
C. 90
D. 38
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. In the figure, $x = BD$ and $y = DA$, so $BD : DA = 3 : 2$. Because $\overline{DE}$ is parallel to $\overline{AC}$, triangle $DBE$ is similar to triangle $ABC$ with ratio $\frac{BD}{BA} = \frac{3}{3 + 2} = \frac{3}{5}$. So $\frac{57}{AC} = \frac{3}{5}$ and $AC = \frac{57 \cdot 5}{3} = 95$. Choice D is $57 \cdot \frac{2}{3}$; choice A doubles 57.


141.

Triangle $ABC$ is similar to triangle $DEF$ such that $A$, $B$, and $C$ correspond to $D$, $E$, and $F$, respectively. The measure of angle $B$ is $33°$ and $\frac{AB}{4} = DE$. What is the measure, in degrees, of angle $E$?
Answer: 33
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 33. Corresponding angles of similar triangles are equal, so $\angle E = \angle B = 33^\circ$. The side ratio does not change the angles.


142.

Triangle $ABC$ is similar to triangle $XYZ$, where $A$, $B$, and $C$ correspond to $X$, $Y$, and $Z$, respectively. In triangle $ABC$, the length of $AB$ is 150 and the length of $BC$ is 750. In triangle $XYZ$, the length of $YZ$ is 60. What is the length of $XY$?
A. 180
B. 162
C. 60
D. 12
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Corresponding sides are proportional: $\frac{XY}{YZ} = \frac{AB}{BC} = \frac{150}{750} = \frac{1}{5}$. So $XY = \frac{60}{5} = 12$.


143.

In triangle $ABC$, the measure of angle $B$ is $24^\circ$ and the measure of angle $C$ is $16^\circ$. What is the measure of angle $A$?
A. $8^\circ$
B. $40^\circ$
C. $50^\circ$
D. $140^\circ$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. $\angle A = 180^\circ - 24^\circ - 16^\circ = 140^\circ$.


## Math
1.

![Triangle|360](tests/images/bank-math-triangles/fig-4703.svg)

Note: Figure not drawn to scale.

For triangle $ABC$, segment $CD$ (not shown) is drawn such that point $D$ lies on segment $AB$ and segment $CD$ is perpendicular to segment $AB$ at point $D$. If the ratio of $AD$ to $DB$ is 59 to 28, what is the length of segment $CD$?
A. $\sqrt{4{,}265}$
B. $\sqrt{1{,}652}$
C. $\sqrt{87}$
D. $28\sqrt{59}$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice B is correct. In the figure, the right angle is at $C$ and the hypotenuse is $AB = 87$.

$AD : DB = 59 : 28$ and $59 + 28 = 87$, so $AD = 59$ and $DB = 28$.

The altitude $CD$ to the hypotenuse splits triangle $ABC$ into two triangles similar to it, $ADC$ and $CDB$. So $\frac{AD}{CD} = \frac{CD}{DB}$, which gives $CD^2 = AD \cdot DB = 59 \cdot 28 = 1{,}652$.

So $CD = \sqrt{1{,}652}$.

Choice C is $\sqrt{AD + DB}$, and choice D is $DB\sqrt{AD}$; neither follows from the similar triangles.


2.

![Diagram|360](tests/images/bank-math-triangles/fig-4712.svg)

Note: Figure not drawn to scale.

In the figure, the length of $\overline{RT}$ is 63 units, the length of $\overline{LK}$ is 21 units, and the area of triangle $RST$ is 252 square units. What is the length, in units, of $\overline{KT}$?
A. $\frac{8}{3}$
B. $\frac{16}{3}$
C. $8$
D. $16$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice B is correct. In the figure, the right angle is at $T$, so $RT$ and $TS$ are the legs. Area: $\frac{1}{2} \cdot 63 \cdot TS = 252$, so $TS = \frac{504}{63} = 8$.

$\overline{LK}$ is perpendicular to $\overline{TS}$, so it is parallel to $\overline{RT}$, and triangle $LKS$ is similar to triangle $RTS$.

The ratio is $\frac{LK}{RT} = \frac{21}{63} = \frac{1}{3}$, so $KS = \frac{1}{3} \cdot 8 = \frac{8}{3}$.

Then $KT = TS - KS = 8 - \frac{8}{3} = \frac{16}{3}$.

Choice A is $KS$, not $KT$; choice C is the whole side $TS$.


3.

In a right triangle, the measure of one of the acute angles is $56°$. What is the measure, in degrees, of the other acute angle?
A. 11
B. 34
C. 44
D. 56
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. The two acute angles of a right triangle add to $90^\circ$: $90 - 56 = 34$.


4.

Triangle $PQR$ is similar to triangle $XYZ$ such that $P$, $Q$, and $R$ correspond to $X$, $Y$, and $Z$, respectively. The length of side $PQ$ is 20, and the length of side $QR$ is 16. The length of each side of triangle $XYZ$ is 2 times the length of its corresponding side in triangle $PQR$. What is the length of side $YZ$?
A. 8
B. 10
C. 32
D. 40
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. Side $YZ$ corresponds to side $QR$, so $YZ = 2(16) = 32$.


5.

In triangle $ABC$, the measures of angles $A$ and $B$ are each $x^{\circ}$. If the measure of angle $C$ is $22^{\circ}$, what is the value of $x$?
Answer: 79
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 79. The angles of a triangle sum to $180^{\circ}$: $x + x + 22 = 180$, so $2x = 158$ and $x = 79$.


6.

Triangle $TUV$ is similar to triangle $XYZ$ such that $T$ and $U$ correspond to $X$ and $Y$, respectively. Each side of triangle $TUV$ is $\frac{1}{4}$ the length of the corresponding side of triangle $XYZ$. The measure of angle $V$ is $60^{\circ}$. What is the measure, in degrees, of angle $Z$?
Answer: 60
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 60. Corresponding angles of similar triangles are congruent. Angle $Z$ corresponds to angle $V$, so it measures $60^{\circ}$.


7.

Quadrilaterals $PQRS$ and $WXYZ$ are similar, where $P$, $Q$, and $R$ correspond to $W$, $X$, and $Y$, respectively. The measure of $\angle S$ is $110^{\circ}$, $PS = 35$, and $WZ = 7$. What is the measure of $\angle Z$?
A. $5^{\circ}$
B. $22^{\circ}$
C. $70^{\circ}$
D. $110^{\circ}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice D is correct. Corresponding angles of similar figures are congruent. $\angle Z$ corresponds to $\angle S$, so its measure is $110^{\circ}$. (The side lengths don't affect the angles.)


8.

![Figure|286](tests/images/bank-math-triangles/dec26-m107-0.svg)

Note: Figure not drawn to scale.

In the triangle shown, the measure of angle $B$ is $90^{\circ}$. What is the value of $x$?
A. 13
B. 26
C. 77
D. 180
Answer: C
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice C is correct. The angles of the triangle sum to $180^{\circ}$: $x + 90 + 13 = 180$, so $x = 77$.


9.

In $\triangle RST$, the measure of $\angle R$ is $63^{\circ}$. Which of the following could be the measure, in degrees, of $\angle S$?
A. 116
B. 118
C. 126
D. 180
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice A is correct. $\angle S + \angle T = 180 − 63 = 117$, and $\angle T > 0$, so $\angle S < 117$. Only 116 is possible.


10.

![Figure|280](tests/images/bank-math-triangles/dec26-m202-0.svg)

Note: Figure not drawn to scale.

In the figure shown, $\overline{WZ}$ and $\overline{XY}$ intersect at point $Q$. $YQ = 63$, $WQ = 70$, $WX = 60$, and $XQ = 120$. What is the length of $YZ$?
Answer: 54
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: The correct answer is 54. Angles $W$ and $Y$ are both $a^{\circ}$, and the vertical angles at $Q$ are equal, so $\triangle WQX \sim \triangle YQZ$ with $W \leftrightarrow Y$ and $X \leftrightarrow Z$. The scale factor is $\frac{YQ}{WQ} = \frac{63}{70} = 0.9$, so $YZ = 0.9(WX) = 0.9(60) = 54$.


11.

An equilateral triangular sign has an altitude of $15\sqrt{3}$ inches. What is the perimeter of the sign, in inches?
Answer: 90
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: The correct answer is 90. In an equilateral triangle with side $s$, the altitude is $\frac{\sqrt{3}}{2}s$. So $\frac{\sqrt{3}}{2}s = 15\sqrt{3}$ gives $s = 30$, and the perimeter is $3(30) = 90$.


12.

![Figure|290](tests/images/bank-math-triangles/dec26-m209-0.svg)

Note: Figure not drawn to scale.

In triangle $JKL$, segment $MN$ is parallel to side $KL$. Angle $JNM$ is $64^{\circ}$, and angle $J$ is $38^{\circ}$. What is the measure of angle $JKL$?
A. $116^{\circ}$
B. $78^{\circ}$
C. $38^{\circ}$
D. $64^{\circ}$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. Since $\overline{MN} \parallel \overline{KL}$, $\angle JKL = \angle JMN$. In triangle $JMN$, $\angle JMN = 180^{\circ} − 64^{\circ} − 38^{\circ} = 78^{\circ}$.


13.

A right triangle has legs of 10 centimeters and 14 centimeters. Which expression gives the hypotenuse in centimeters?
A. $4\sqrt{6}$
B. $2\sqrt{6}$
C. 24
D. $2\sqrt{74}$
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. $\sqrt{10^2 + 14^2} = \sqrt{296} = \sqrt{4 \cdot 74} = 2\sqrt{74}$.


14.

![Figure|317](tests/images/bank-math-triangles/dec26-m232-0.svg)

Note: Figure not drawn to scale.

Triangle $WUV$ has $WU = WV$. Point $D$ on base $UV$ satisfies $UD$ : $DV = 3$ : 5. From $D$, perpendiculars meet $UW$ at $E$ and $VW$ at $F$. If $UE = 9$, what is $VF$?
A. 15
B. 24
C. $\frac{27}{5}$
D. 12
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice A is correct. Since $WU = WV$, $\angle U = \angle V$. Right triangles $DEU$ and $DFV$ are similar (each has a right angle and equal base angles), so $\frac{UE}{VF} = \frac{UD}{VD} = \frac{3}{5}$. Then $VF = \frac{5}{3}(9) = 15$.


15.

![Figure|298](tests/images/bank-math-triangles/dec26-m234-0.svg)

Note: Figure not drawn to scale.

An isosceles triangle has base 30 and height 20. A square rests on the base, with its two upper vertices on the sloping sides of the triangle. What is the side length of the square?
A. 12
B. $\frac{50}{3}$
C. 15
D. 10
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Hard
Explanation: Choice A is correct. Let the side of the square be $s$. At height $s$ the triangle's width shrinks proportionally: $30\left(1 − \frac{s}{20}\right)$. This width equals $s$: $30 − 1.5s = s$, so $s = 12$.


16.

An exterior angle of a triangle measures $131^{\circ}$. One interior angle not adjacent to this exterior angle measures $48^{\circ}$. What is the measure of the other interior angle not adjacent to it?
A. $79^{\circ}$
B. $83^{\circ}$
C. $49^{\circ}$
D. $97^{\circ}$
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: Choice B is correct. An exterior angle equals the sum of the two remote interior angles: $131 − 48 = 83$.


17.

In triangle $RST$, the measure of angle $R$ is $23^{\circ}$. Which statement provides sufficient information to prove that triangle $RST$ is isosceles?
A. The measure of angle $S$ is $23^{\circ}$.
B. The measure of angle $S$ is $46^{\circ}$.
C. The measure of angle $S$ is $67^{\circ}$.
D. The measure of angle $S$ is $157^{\circ}$.
Answer: A
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice A is correct. If $\angle S = 23^{\circ} = \angle R$, the triangle has two congruent angles, so it is isosceles. The other choices give three different angle measures (or an impossible triangle).


18.

Triangles $JKL$ and $PQR$ are congruent, where $J$ corresponds to $P$, and $K$ corresponds to $Q$. The measure of angle $J$ is $65^{\circ}$, the measure of angle $K$ is $20^{\circ}$, and the measure of angle $L$ is $95^{\circ}$. What is the measure, in degrees, of angle $P$?
Answer: 65
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Easy
Explanation: The correct answer is 65. Angle $P$ corresponds to angle $J$, so it measures $65^{\circ}$.


19.

An equilateral triangle has a height of $29\sqrt{3}$ units. What is the length, in units, of one side of this triangle?
A. $58\sqrt{3}$
B. 58
C. $29\sqrt{3}$
D. 29
Answer: B
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice B is correct. The height of an equilateral triangle with side $s$ is $\frac{\sqrt{3}}{2}s$. So $\frac{\sqrt{3}}{2}s = 29\sqrt{3}$ and $s = 58$.


20.

Triangles $ABC$ and $XYZ$ are similar, where $A$ corresponds to $X$, and $B$ corresponds to $Y$. Each side of triangle $ABC$ has $\frac{1}{2}$ the length of its corresponding side in triangle $XYZ$. The measure of angle $X$ is $22^{\circ}$ and $AB = 8$. Which of the following statements must be true?

I. $XY = 4$

II. The measure of angle $A$ is $11^{\circ}$.
A. I only
B. II only
C. I and II
D. Neither I nor II
Answer: D
Domain: Geometry and Trigonometry
Skill: Triangles
Difficulty: Medium
Explanation: Choice D is correct. $XY$ corresponds to $AB$ and is twice as long: $XY = 16$, so I is false. Corresponding angles are equal, so $\angle A = \angle X = 22^{\circ}$; II is false.
`});
