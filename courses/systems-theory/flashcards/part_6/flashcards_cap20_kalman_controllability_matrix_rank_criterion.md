#flashcards/automatica/06_01_kalman_controllability

In continuous-time LTI systems, what distinguishes *reachability* from *controllability*, and how are they related?
?
Reachability steers from $\mathbf{x}(0) = \mathbf{0}$ to a target $\mathbf{x}^*$, whereas controllability steers from $\mathbf{x}(0) = \mathbf{x}_0$ back to $\mathbf{0}$. In continuous time, they are **strictly equivalent**.

---

How is the Kalman controllability matrix $\mathcal{R}$ (also denoted $\mathbf{P}$ or $\mathcal{M}_c$) defined for an $n$-state pair $(\mathbf{A}, \mathbf{B})$?
?
$$\mathcal{R} = \begin{bmatrix} \mathbf{B} & \mathbf{A}\mathbf{B} & \mathbf{A}^2\mathbf{B} & \dots & \mathbf{A}^{n-1}\mathbf{B} \end{bmatrix} \in \mathbb{R}^{n \times (nm)}$$
*(Always stop at power $\mathbf{A}^{n-1}\mathbf{B}$ by Cayley-Hamilton.)*

---

What is Kalman's rank criterion for complete controllability of a SISO pair ($m = 1$) vs. a MIMO pair ($m > 1$)?
?
$\operatorname{rank}(\mathcal{R}) = n$: for $m = 1$, $\mathcal{R}$ is $n \times n$ so check $\det(\mathcal{R}) \neq 0$; for $m > 1$, $\mathcal{R}$ is rectangular so use row reduction (or an $n \times n$ minor).

---

What subspace is spanned by the columns of $\mathcal{R}$ when $\operatorname{rank}(\mathcal{R}) = r_c < n$, and what does it mean physically?
?
The reachable subspace $\mathcal{X}_r = \operatorname{Im}(\mathcal{R})$ (dimension $r_c$), which is $\mathbf{A}$-invariant and contains $\operatorname{Im}(\mathbf{B})$—so trajectories starting in $\mathcal{X}_r$ can **never escape** it.

---

What is the PBH rank criterion for complete controllability of $(\mathbf{A}, \mathbf{B})$?
?
$$\operatorname{rank}\begin{bmatrix} \lambda\mathbf{I} - \mathbf{A} & \mathbf{B} \end{bmatrix} = n \qquad \forall \lambda \in \sigma(\mathbf{A})$$
*(Only open-loop eigenvalues $\lambda \in \sigma(\mathbf{A})$ need checking; if rank $< n$ at $\lambda_i$, that eigenvalue is uncontrollable and cannot be moved by state feedback.)*

---

In the PBH eigenvector test, which eigenvectors diagnose an uncontrollable eigenvalue $\lambda \in \sigma(\mathbf{A})$?
?
There exists a non-zero **left eigenvector** $\mathbf{v}^T \neq \mathbf{0}^T$ satisfying $\mathbf{v}^T\mathbf{A} = \lambda\mathbf{v}^T$ and $\mathbf{v}^T\mathbf{B} = \mathbf{0}^T$.
