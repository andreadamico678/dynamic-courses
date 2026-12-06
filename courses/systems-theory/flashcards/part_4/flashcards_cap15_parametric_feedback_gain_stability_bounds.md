#flashcards/automatica/04_05_parametric_stability

For a unity negative-feedback loop with plant $G(s) = N(s)/D(s)$ and proportional gain $K$, what is the parameterized closed-loop characteristic polynomial $p(s, K)$?
?
$$p(s, K) = D(s) + K N(s) = 0$$

---

Why must you verify $N(s)$ and $D(s)$ share no unstable common factors before relying on $p(s, K) = D(s) + K N(s) = 0$?
?
An unstable pole-zero cancellation hides an RHP mode inside the loop even when the reduced roots look stable.

---

How do you compute the stabilizing gain interval $(K_{\min}, K_{\max})$ from a symbolic Routh array?
?
Intersect Stodola's bounds $a_i(K) > 0$ with $c_{k,1}(K) > 0$ for every Column 1 entry simultaneously.

---

When a symbolic Column 1 entry has the rational form $f(K)/g(K)$, why does solving $f(K) > 0$ suffice to enforce positivity?
?
The denominator $g(K)$ is a prior Column 1 pivot already forced strictly positive ($g(K) > 0$) by earlier inequalities.

---

Which characteristic-polynomial condition signals a real closed-loop pole crossing the imaginary axis at $s = 0$ as $K$ varies?
?
The constant term vanishes: $a_0(K) = 0$.

---

Which Routh table condition signals a complex conjugate pole pair crossing the imaginary axis at $\pm j\omega_{\text{osc}}$ as $K$ varies?
?
Row $s^1$ vanishes completely ($c_{1,1}(K_{\text{crit}}) = 0$).

---

When row $s^1$ vanishes at $K = K_{\text{crit}}$ for any polynomial degree $n \ge 3$, which Routh row gives the auxiliary equation $A(s) = \alpha_1 s^2 + \alpha_2 = 0$?
?
Row $s^2$ (entries $[\alpha_1, \alpha_2]$) immediately above the vanishing $s^1$ row—never row $s^{n-2}$ when $n \ge 4$.

---

What is the sustained oscillation frequency $\omega_{\text{osc}}$ at $K = K_{\text{crit}}$ from row $s^2 = [\alpha_1, \alpha_2]$?
?
$$\omega_{\text{osc}} = \sqrt{\frac{\alpha_2(K_{\text{crit}})}{\alpha_1(K_{\text{crit}})}}$$
