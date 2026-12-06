#flashcards/automatica/04_02_spectral_stability

What is the $\varepsilon$-$\delta$ definition of simple (Lyapunov) stability for $\mathbf{x}_e = \mathbf{0}$?
?
For every $\varepsilon > 0$ there exists $\delta(\varepsilon) > 0$ such that $\|\mathbf{x}(0)\| < \delta \implies \|\mathbf{x}(t)\| < \varepsilon$ for all $t \ge 0$.

---

What extra property distinguishes asymptotic stability from simple Lyapunov stability?
?
Attractivity: in addition to Lyapunov boundedness, trajectories converge back to equilibrium, $\lim_{t \to \infty} \|\mathbf{x}(t)\| = \mathbf{0}$.

---

What exact eigenvalue condition makes an LTI matrix $\mathbf{A}$ asymptotically stable (Hurwitz)?
?
Every eigenvalue of $\mathbf{A}$ lies strictly in the open left half-plane: $\operatorname{Re}(\lambda_i) < 0$ for all $i = 1, \dots, n$.

---

Do defective (non-diagonalizable) eigenvalues strictly inside the open left half-plane ($\operatorname{Re}(\lambda) < 0$) break asymptotic stability?
?
No; exponential decay $e^{-|\sigma|t}$ dominates any polynomial factor $t^k$, so $\lim_{t \to \infty} t^k e^{-|\sigma|t} = 0$.

---

Where must the eigenvalues of $\mathbf{A}$ lie for marginal (simple, non-asymptotic) stability?
?
All eigenvalues satisfy $\operatorname{Re}(\lambda_i) \le 0$, with at least one eigenvalue on the imaginary axis ($\operatorname{Re}(\lambda_k) = 0$).

---

What multiplicity condition must every imaginary-axis eigenvalue $\lambda_k$ ($\operatorname{Re}(\lambda_k) = 0$) satisfy for simple stability?
?
It must be non-defective: geometric multiplicity equals algebraic multiplicity ($m_g(\lambda_k) = m_a(\lambda_k)$).

---

How is the geometric multiplicity $m_g(\lambda_k)$ of an eigenvalue $\lambda_k$ computed using matrix rank?
?
$$m_g(\lambda_k) = \dim(\ker(\lambda_k\mathbf{I} - \mathbf{A})) = n - \operatorname{rank}(\lambda_k\mathbf{I} - \mathbf{A})$$

---

When does an LTI system with $\max \operatorname{Re}(\lambda_i) = 0$ become unstable?
?
Whenever at least one imaginary-axis eigenvalue (including $\lambda = 0$) is defective ($m_g(\lambda_k) < m_a(\lambda_k)$), generating unbounded $t^k e^{j\omega_k t}$ growth.

---

How is the asymptotic stability margin (degree of stability) $\alpha$ computed for a Hurwitz matrix $\mathbf{A}$?
?
$$\alpha = \min_{i=1,\dots,n} |\operatorname{Re}(\lambda_i)| > 0$$
