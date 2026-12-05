#flashcards/automatica/06_02_kalman_observability

Which system matrices determine observability, and what is the free-output condition for complete observability?
?
Observability depends strictly on $(\mathbf{A}, \mathbf{C})$ (never on $\mathbf{B}$, $\mathbf{D}$, or $\mathbf{u}(t)$): $\mathbf{C}e^{\mathbf{A}t}\mathbf{x}(0) = \mathbf{0}$ for all $t \in [0, t_f] \iff \mathbf{x}(0) = \mathbf{0}$.

---

How is the Kalman observability matrix $\mathcal{O}$ (also denoted $\mathbf{Q}$ or $\mathcal{M}_o$) constructed for $(\mathbf{A}, \mathbf{C})$?
?
$$\mathcal{O} = \begin{bmatrix} \mathbf{C} \\ \mathbf{C}\mathbf{A} \\ \vdots \\ \mathbf{C}\mathbf{A}^{n-1} \end{bmatrix} \in \mathbb{R}^{(np) \times n}$$

---

What is Kalman's rank criterion for complete observability of $(\mathbf{A}, \mathbf{C})$ in SISO ($p = 1$) vs. MIMO ($p > 1$)?
?
$\operatorname{rank}(\mathcal{O}) = n$, tested by $\det(\mathcal{O}) \neq 0$ when $p = 1$ or row reduction when $p > 1$.

---

When $\operatorname{rank}(\mathcal{O}) = r_o < n$, what subspace defines the unobservable states $\mathcal{X}_{no}$, what is its dimension, and what does it mean physically?
?
$\mathcal{X}_{no} = \ker(\mathcal{O})$, of dimension $n - r_o$. It is $\mathbf{A}$-invariant and inside $\ker(\mathbf{C})$, so any state starting in $\mathcal{X}_{no}$ stays invisible to $\mathbf{y}_{\text{free}}(t)$ forever.

---

What does the Principle of Kalman Duality assert for $(\mathbf{A}, \mathbf{C})$ and $(\mathbf{A}, \mathbf{B})$?
?
$(\mathbf{A}, \mathbf{C})$ is observable iff $(\mathbf{A}^T, \mathbf{C}^T)$ is controllable ($\mathcal{R}_{\text{dual}} = \mathcal{O}^T$), and $(\mathbf{A}, \mathbf{B})$ is controllable iff $(\mathbf{A}^T, \mathbf{B}^T)$ is observable.

---

What is the PBH rank criterion for complete observability of $(\mathbf{A}, \mathbf{C})$?
?
$$\operatorname{rank}\begin{bmatrix} \lambda\mathbf{I} - \mathbf{A} \\ \mathbf{C} \end{bmatrix} = n \qquad \forall \lambda \in \sigma(\mathbf{A})$$

---

In the PBH eigenvector test, which eigenvectors diagnose an unobservable eigenvalue $\lambda \in \sigma(\mathbf{A})$?
?
There exists a non-zero **right eigenvector** $\mathbf{v} \neq \mathbf{0}$ satisfying $\mathbf{A}\mathbf{v} = \lambda\mathbf{v}$ and $\mathbf{C}\mathbf{v} = \mathbf{0}$.
