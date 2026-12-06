#flashcards/automatica/06_04_stabilizability

When is an LTI pair $(\mathbf{A}, \mathbf{B})$ defined to be stabilizable?
?
When there exists a static gain $\mathbf{K}$ such that $\mathbf{A} - \mathbf{B}\mathbf{K}$ is Hurwitz ($\operatorname{Re}(\lambda) < 0$ for all eigenvalues).

---

What is the necessary and sufficient condition on the uncontrollable block $\mathbf{A}_{\bar{c}}$ for $(\mathbf{A}, \mathbf{B})$ to be stabilizable?
?
Every eigenvalue of $\mathbf{A}_{\bar{c}}$ satisfies $\operatorname{Re}(\lambda) < 0$ strictly.

---

What is the PBH Stabilizability Criterion for $(\mathbf{A}, \mathbf{B})$?
?
$$\operatorname{rank}\begin{bmatrix} \lambda\mathbf{I} - \mathbf{A} & \mathbf{B} \end{bmatrix} = n \qquad \forall \lambda \in \sigma(\mathbf{A}) \text{ with } \operatorname{Re}(\lambda) \ge 0$$

---

Why can eigenvalues with $\operatorname{Re}(\lambda) < 0$ be skipped when testing stabilizability?
?
Even if uncontrollable, strictly left-half-plane modes decay to zero naturally.

---

Is a system with an uncontrollable eigenvalue at $\lambda = 0$ or $\lambda = \pm j\omega$ stabilizable?
?
No; asymptotic stability requires $\operatorname{Re}(\lambda) < 0$ strictly, and $\operatorname{Re}(\lambda) = 0$ cannot be moved left by feedback.

---

When is a pair $(\mathbf{A}, \mathbf{C})$ defined to be detectable?
?
When there exists an observer gain $\mathbf{L}$ such that $\mathbf{A} - \mathbf{L}\mathbf{C}$ is Hurwitz (every unobservable mode has $\operatorname{Re}(\lambda) < 0$).

---

What is the PBH Detectability Criterion for $(\mathbf{A}, \mathbf{C})$?
?
$$\operatorname{rank}\begin{bmatrix} \lambda\mathbf{I} - \mathbf{A} \\ \mathbf{C} \end{bmatrix} = n \qquad \forall \lambda \in \sigma(\mathbf{A}) \text{ with } \operatorname{Re}(\lambda) \ge 0$$

---

How does detectability relate by duality to stabilizability?
?
$(\mathbf{A}, \mathbf{C})$ is detectable if and only if the dual pair $(\mathbf{A}^T, \mathbf{C}^T)$ is stabilizable.
