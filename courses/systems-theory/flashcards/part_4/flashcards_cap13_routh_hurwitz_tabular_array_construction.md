#flashcards/automatica/04_03_routh_tabular_array

What normalization must be applied to $p(s) = a_n s^n + \dots + a_0$ before testing Stodola's condition and building a Routh array?
?
Ensure a strictly positive leading coefficient $a_n > 0$ (multiplying $p(s)$ by $-1$ if $a_n < 0$).

---

What is Stodola's necessary condition for a polynomial $p(s) = a_n s^n + \dots + a_0$ ($a_n > 0$) to be strictly Hurwitz?
?
All coefficients must be strictly present and strictly positive: $a_i > 0$ for every $i = 0, 1, \dots, n$.

---

For which polynomial degrees is Stodola's condition ($a_i > 0$ for all $i$) both necessary and sufficient for strict Hurwitz stability?
?
Only degrees $n = 1$ and $n = 2$; for $n \ge 3$ it is necessary only.

---

In the regular Routh table (rows $s^n = [a_n, a_{n-2}, \dots]$ and $s^{n-1} = [a_{n-1}, a_{n-3}, \dots]$), what is the formula for entry $b_j$ in row $s^{n-2}$?
?
$$b_j = \frac{a_{n-1} a_{n-2j} - a_n a_{n-2j-1}}{a_{n-1}}$$

---

In a regular Routh table ($a_n > 0$), what is the necessary and sufficient condition for $p(s)$ to be strictly Hurwitz?
?
All $n + 1$ entries in Column 1 are strictly positive.

---

In a regular Routh table with nonzero Column 1 entries, how do you read the number of open right-half-plane roots $n_{\text{RHP}}$?
?
$n_{\text{RHP}}$ equals the number of sign changes down Column 1.

---

Can you multiply an entire row of a Routh table by a positive scalar $k > 0$ during table construction?
?
Yes; scaling an entire row by $k > 0$ preserves all Column 1 signs and root-count ratios.

---

Why is multiplying a Routh table row by a negative scalar $k < 0$ invalid?
?
Scaling a row by $k < 0$ flips that row's Column 1 sign and corrupts the Column 1 sign-change count.

---

What is the closed-form Routh-Hurwitz sufficient condition for a normalized cubic $s^3 + a_2 s^2 + a_1 s + a_0$ ($a_2, a_1, a_0 > 0$)?
?
$$a_2 a_1 > a_0$$

---

For a normalized quartic $s^4 + a_3 s^3 + a_2 s^2 + a_1 s + a_0$ ($a_i > 0$), what positivity inequality comes from row $s^2$ of the Routh table?
?
$$a_3 a_2 > a_1$$

---

For a normalized quartic $s^4 + a_3 s^3 + a_2 s^2 + a_1 s + a_0$ ($a_i > 0$), what positivity inequality comes from row $s^1$ of the Routh table?
?
$$a_3 a_2 a_1 > a_1^2 + a_3^2 a_0$$

---

Can the Routh-Hurwitz criterion distinguish defective ($m_g < m_a$) from non-defective repeated eigenvalues on the $j\omega$-axis?
?
No; Routh-Hurwitz counts polynomial root locations only and requires a state-matrix rank check for geometric multiplicity.
