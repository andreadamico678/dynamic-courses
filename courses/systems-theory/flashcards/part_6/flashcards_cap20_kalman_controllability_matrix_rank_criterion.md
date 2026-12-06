#flashcards/automatica/06_01_kalman_controllability

What is _reachability_ in LTI systems?
?
Steering the state from rest $\mathbf{x}(0) = \mathbf{0}$ to any target state $\mathbf{x}^*$ in finite time.

---

What is _controllability_ in LTI systems?
?
Steering the state from any initial state $\mathbf{x}(0) = \mathbf{x}_0$ back to the origin $\mathbf{0}$ in finite time.

---

How do reachability and controllability relate in continuous-time LTI systems?
?
They are strictly equivalent.

---

How is the Kalman controllability matrix $\mathcal{R}$ (also denoted $\mathbf{P}$ or $\mathcal{M}_c$) defined for $(\mathbf{A}, \mathbf{B})$?
?
$$\mathcal{R} = \begin{bmatrix} \mathbf{B} & \mathbf{A}\mathbf{B} & \mathbf{A}^2\mathbf{B} & \dots & \mathbf{A}^{n-1}\mathbf{B} \end{bmatrix} \in \mathbb{R}^{n \times (nm)}$$

---

Up to which power of $\mathbf{A}$ must be included in $\mathcal{R}$ for an $n$-state system?
?
Up to $\mathbf{A}^{n-1}\mathbf{B}$ (by Cayley-Hamilton).

---

What is Kalman's rank criterion for complete controllability?
?
$$\operatorname{rank}(\mathcal{R}) = n$$

---

What subspace of $\mathbb{R}^n$ is spanned by the columns of $\mathcal{R}$?
?
The reachable subspace $\mathcal{X}_r = \operatorname{Im}(\mathcal{R})$, of dimension $r_c = \operatorname{rank}(\mathcal{R})$.

---

What happens physically to any trajectory starting inside $\mathcal{X}_r$?
?
Since $\mathcal{X}_r$ is $\mathbf{A}$-invariant and contains $\operatorname{Im}(\mathbf{B})$, the trajectory can never escape $\mathcal{X}_r$.

---

What is the PBH rank criterion for complete controllability of $(\mathbf{A}, \mathbf{B})$?
?
$$\operatorname{rank}\begin{bmatrix} \lambda\mathbf{I} - \mathbf{A} & \mathbf{B} \end{bmatrix} = n \qquad \forall \lambda \in \sigma(\mathbf{A})$$

---

Which values of $\lambda$ must be tested in the PBH controllability test?
?
Only the open-loop eigenvalues $\lambda \in \sigma(\mathbf{A})$.

---

What does it mean for state feedback if $\operatorname{rank}[\lambda_i\mathbf{I} - \mathbf{A} \;\; \mathbf{B}] < n$ at $\lambda_i \in \sigma(\mathbf{A})$?
?
The eigenvalue $\lambda_i$ is uncontrollable and cannot be moved by any state-feedback law $\mathbf{u} = -\mathbf{K}\mathbf{x}$.

---

In the PBH eigenvector test, which eigenvectors diagnose an uncontrollable eigenvalue $\lambda \in \sigma(\mathbf{A})$?
?
A non-zero **left eigenvector** $\mathbf{v}^T \neq \mathbf{0}^T$ ($\mathbf{v}^T\mathbf{A} = \lambda\mathbf{v}^T$) satisfying $\mathbf{v}^T\mathbf{B} = \mathbf{0}^T$.
