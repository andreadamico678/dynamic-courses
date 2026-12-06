#flashcards/automatica/06_02_kalman_observability

Which system matrices determine observability?
?
Strictly $(\mathbf{A}, \mathbf{C})$—never $\mathbf{B}$, $\mathbf{D}$, or $\mathbf{u}(t)$.

---

What is the free-output condition for complete observability of $(\mathbf{A}, \mathbf{C})$?
?
$\mathbf{C}e^{\mathbf{A}t}\mathbf{x}(0) = \mathbf{0}$ for all $t \in [0, t_f] \iff \mathbf{x}(0) = \mathbf{0}$.

---

How is the Kalman observability matrix $\mathcal{O}$ (also denoted $\mathbf{Q}$ or $\mathcal{M}_o$) constructed for $(\mathbf{A}, \mathbf{C})$?
?
$$\mathcal{O} = \begin{bmatrix} \mathbf{C} \\ \mathbf{C}\mathbf{A} \\ \vdots \\ \mathbf{C}\mathbf{A}^{n-1} \end{bmatrix} \in \mathbb{R}^{(np) \times n}$$

---

What is Kalman's rank criterion for complete observability?
?
$$\operatorname{rank}(\mathcal{O}) = n$$

---

For a single-output system ($p = 1$), how do you test $\operatorname{rank}(\mathcal{O}) = n$?
?
$\mathcal{O}$ is $n \times n$ square, so test $\det(\mathcal{O}) \neq 0$.

---

For a multi-output system ($p > 1$), how do you test $\operatorname{rank}(\mathcal{O}) = n$?
?
$\mathcal{O}$ is $(np) \times n$ rectangular, so use Gaussian row reduction to verify $n$ pivots (or a non-zero $n \times n$ minor).

---

What subspace defines the unobservable states $\mathcal{X}_{no}$ in terms of $\mathcal{O}$?
?
$$\mathcal{X}_{no} = \ker(\mathcal{O})$$

---

What is the dimension of $\mathcal{X}_{no}$ when $\operatorname{rank}(\mathcal{O}) = r_o$?
?
$$\dim(\mathcal{X}_{no}) = n - r_o$$

---

What happens physically to any free trajectory starting inside $\mathcal{X}_{no}$?
?
Since $\mathcal{X}_{no}$ is $\mathbf{A}$-invariant and inside $\ker(\mathbf{C})$, it produces $\mathbf{y}_{\text{free}}(t) \equiv \mathbf{0}$ forever.

---

By Kalman Duality, $(\mathbf{A}, \mathbf{C})$ is observable if and only if which dual pair is controllable?
?
$(\mathbf{A}^T, \mathbf{C}^T)$, because $\mathcal{R}(\mathbf{A}^T, \mathbf{C}^T) = \mathcal{O}(\mathbf{A}, \mathbf{C})^T$.

---

By Kalman Duality, $(\mathbf{A}, \mathbf{B})$ is controllable if and only if which dual pair is observable?
?
$(\mathbf{A}^T, \mathbf{B}^T)$.

---

What is the PBH rank criterion for complete observability of $(\mathbf{A}, \mathbf{C})$?
?
$$\operatorname{rank}\begin{bmatrix} \lambda\mathbf{I} - \mathbf{A} \\ \mathbf{C} \end{bmatrix} = n \qquad \forall \lambda \in \sigma(\mathbf{A})$$

---

In the PBH eigenvector test, which eigenvectors diagnose an unobservable eigenvalue $\lambda \in \sigma(\mathbf{A})$?
?
A non-zero **right eigenvector** $\mathbf{v} \neq \mathbf{0}$ ($\mathbf{A}\mathbf{v} = \lambda\mathbf{v}$) satisfying $\mathbf{C}\mathbf{v} = \mathbf{0}$.
