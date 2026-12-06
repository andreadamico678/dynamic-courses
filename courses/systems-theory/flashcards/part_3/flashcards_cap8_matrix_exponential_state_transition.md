#flashcards/automatica/03_01_matrix_exponential

How is the matrix exponential $e^{\mathbf{A}t}$ defined via convergent infinite power series?
?
$$e^{\mathbf{A}t} \triangleq \sum_{k=0}^\infty \frac{(\mathbf{A}t)^k}{k!} = \mathbf{I} + \mathbf{A}t + \frac{\mathbf{A}^2 t^2}{2!} + \dots$$

---

How does the state transition matrix $e^{\mathbf{A}t}$ relate to the state resolvent matrix $(s\mathbf{I} - \mathbf{A})^{-1}$?
?
$$e^{\mathbf{A}t} = \mathcal{L}^{-1}\left\{(s\mathbf{I} - \mathbf{A})^{-1}\right\} \cdot 1(t)$$

---

What is the time derivative of $e^{\mathbf{A}t}$?
?
$$\frac{d}{dt}e^{\mathbf{A}t} = \mathbf{A}e^{\mathbf{A}t} = e^{\mathbf{A}t}\mathbf{A}$$

---

What initial-value check must any computed matrix exponential $e^{\mathbf{A}t}$ satisfy at $t = 0$?
?
$$e^{\mathbf{A}\cdot 0} = \mathbf{I}$$

---

What initial-derivative check must any computed matrix exponential $e^{\mathbf{A}t}$ satisfy at $t = 0$?
?
$$\left.\frac{d}{dt}e^{\mathbf{A}t}\right|_{t=0} = \mathbf{A}$$

---

What is the matrix inverse of the state transition matrix $e^{\mathbf{A}t}$?
?
$$(e^{\mathbf{A}t})^{-1} = e^{-\mathbf{A}t}$$

---

Can the state transition matrix $e^{\mathbf{A}t}$ ever become singular for a finite time $t \in \mathbb{R}$?
?
No; $e^{\mathbf{A}t}$ is invertible for every finite $t \in \mathbb{R}$ (its inverse is $e^{-\mathbf{A}t}$).

---

Under what algebraic condition does the matrix factorization $e^{(\mathbf{A}+\mathbf{B})t} = e^{\mathbf{A}t}e^{\mathbf{B}t}$ hold?
?
If and only if the two matrices commute ($\mathbf{A}\mathbf{B} = \mathbf{B}\mathbf{A}$).

---

Why is exponentiating each scalar entry $[e^{a_{ij}t}]$ invalid in general for computing $e^{\mathbf{A}t}$?
?
Entry-wise exponentiation holds only when $\mathbf{A}$ is strictly diagonal; off-diagonal couplings create mixed powers $\mathbf{A}^k$.

---

How does spectral decomposition compute $e^{\mathbf{A}t}$ when $\mathbf{A}$ has $n$ linearly independent eigenvectors?
?
With modal matrix $\mathbf{T} = [\mathbf{v}_1 \; \dots \; \mathbf{v}_n]$ and $\mathbf{\Lambda} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$, compute $e^{\mathbf{A}t} = \mathbf{T}e^{\mathbf{\Lambda}t}\mathbf{T}^{-1}$.

---

In the Cayley-Hamilton method, what finite polynomial expansion represents $e^{\mathbf{A}t}$ for an $n \times n$ matrix $\mathbf{A}$?
?
$$e^{\mathbf{A}t} = \sum_{k=0}^{n-1} \alpha_k(t)\mathbf{A}^k$$

---

In the Cayley-Hamilton method, how are the scalar coefficients $\alpha_k(t)$ determined for distinct eigenvalues $\lambda_i$?
?
Solve the linear system $e^{\lambda_i t} = \sum_{k=0}^{n-1} \alpha_k(t)\lambda_i^k$ for each eigenvalue $\lambda_i$.

---

In the Cayley-Hamilton method, what extra equations are needed when an eigenvalue $\lambda_i$ has algebraic multiplicity $m_a > 1$?
?
Differentiate $e^{\lambda t} = \sum_{k=0}^{n-1} \alpha_k(t)\lambda^k$ with respect to $\lambda$ up to order $m_a - 1$ and evaluate at $\lambda = \lambda_i$.

---

Under zero-order hold (ZOH) sampling at period $T_s$, what is the discrete state transition matrix $\mathbf{A}_d$ of $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u}$?
?
$$\mathbf{A}_d = e^{\mathbf{A} T_s}$$
