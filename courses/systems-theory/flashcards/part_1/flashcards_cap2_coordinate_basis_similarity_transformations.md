#flashcards/automatica/01_02_similarity_transformations

Under the similarity transformation $\mathbf{x}(t) = \mathbf{T}\mathbf{z}(t)$ with $\det(\mathbf{T}) \neq 0$, what is the transformed dynamic matrix $\tilde{\mathbf{A}}$?
?
$\tilde{\mathbf{A}} = \mathbf{T}^{-1}\mathbf{A}\mathbf{T}$.

---

Under the similarity transformation $\mathbf{x}(t) = \mathbf{T}\mathbf{z}(t)$ with $\det(\mathbf{T}) \neq 0$, what is the transformed input matrix $\tilde{\mathbf{B}}$?
?
$\tilde{\mathbf{B}} = \mathbf{T}^{-1}\mathbf{B}$.

---

Under the similarity transformation $\mathbf{x}(t) = \mathbf{T}\mathbf{z}(t)$ with $\det(\mathbf{T}) \neq 0$, what is the transformed output matrix $\tilde{\mathbf{C}}$?
?
$\tilde{\mathbf{C}} = \mathbf{C}\mathbf{T}$.

---

Under the similarity transformation $\mathbf{x}(t) = \mathbf{T}\mathbf{z}(t)$ with $\det(\mathbf{T}) \neq 0$, what is the transformed direct feedthrough matrix $\tilde{\mathbf{D}}$?
?
$\tilde{\mathbf{D}} = \mathbf{D}$ (unchanged).

---

What algebraic condition must a constant matrix $\mathbf{T} \in \mathbb{R}^{n \times n}$ satisfy to define a valid similarity transformation $\mathbf{x} = \mathbf{T}\mathbf{z}$?
?
It must be non-singular ($\det(\mathbf{T}) \neq 0$) so $\mathbf{z} = \mathbf{T}^{-1}\mathbf{x}$ is uniquely defined.

---

Geometrically, what does the $j$-th column of $\mathbf{T}$ represent in $\mathbf{x} = \mathbf{T}\mathbf{z}$?
?
The $j$-th new coordinate basis vector expressed in the original $\mathbf{x}$-coordinates.

---

Which state-space matrices generally change numerical entries under a similarity transformation $\mathbf{x} = \mathbf{T}\mathbf{z}$?
?
$\mathbf{A}$, $\mathbf{B}$, and $\mathbf{C}$.

---

Does the characteristic polynomial $p(\lambda) = \det(\lambda\mathbf{I} - \mathbf{A})$ change under a similarity transformation $\mathbf{x} = \mathbf{T}\mathbf{z}$?
?
No; $p(\lambda)$ is strictly invariant (so the eigenvalue spectrum $\sigma(\mathbf{A})$ is unchanged).

---

Does the transfer function matrix $\mathbf{W}(s)$ change under a similarity transformation $\mathbf{x} = \mathbf{T}\mathbf{z}$?
?
No; $\mathbf{W}(s)$ is strictly invariant.

---

Is the trace $\operatorname{Tr}(\mathbf{A})$ preserved under a similarity transformation $\tilde{\mathbf{A}} = \mathbf{T}^{-1}\mathbf{A}\mathbf{T}$?
?
Yes; $\operatorname{Tr}(\tilde{\mathbf{A}}) = \operatorname{Tr}(\mathbf{A})$.

---

Is the determinant $\det(\mathbf{A})$ preserved under a similarity transformation $\tilde{\mathbf{A}} = \mathbf{T}^{-1}\mathbf{A}\mathbf{T}$?
?
Yes; $\det(\tilde{\mathbf{A}}) = \det(\mathbf{A})$.

---

How is the modal matrix $\mathbf{M}$ constructed to diagonalize $\mathbf{A}$?
?
By stacking $n$ linearly independent right eigenvectors of $\mathbf{A}$ as columns: $\mathbf{M} = \begin{bmatrix} \mathbf{v}_1 & \dots & \mathbf{v}_n \end{bmatrix}$.

---

What does $\tilde{\mathbf{A}} = \mathbf{M}^{-1}\mathbf{A}\mathbf{M}$ equal when $\mathbf{M}$ consists of $n$ linearly independent eigenvectors of $\mathbf{A}$?
?
The diagonal eigenvalue matrix $\mathbf{\Lambda} = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$.

---

What form do the transformed state equations take when $\tilde{\mathbf{A}} = \mathbf{\Lambda}$ is diagonal (for a SISO system)?
?
Decoupled scalar equations $\dot{z}_i = \lambda_i z_i + \tilde{b}_i u$ for $i = 1, \dots, n$.

---

When can a square matrix $\mathbf{A}$ fail to be diagonalizable by any similarity transformation?
?
When it is defective: some repeated eigenvalue has strictly fewer independent eigenvectors than its algebraic multiplicity ($m_g < m_a$).
