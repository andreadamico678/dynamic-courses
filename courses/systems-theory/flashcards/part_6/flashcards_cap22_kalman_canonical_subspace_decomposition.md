#flashcards/automatica/06_03_kalman_decomposition

Into which four structural subspaces does the Kalman Canonical Decomposition partition $\mathbb{R}^n$?
?
$$\mathbb{R}^n = \mathcal{X}_{co} \oplus \mathcal{X}_{c\bar{o}} \oplus \mathcal{X}_{\bar{c}o} \oplus \mathcal{X}_{\bar{c}\bar{o}}$$

---

How is the controllable-unobservable subspace $\mathcal{X}_{c\bar{o}}$ defined from $\mathcal{X}_c = \operatorname{Im}(\mathcal{R})$ and $\mathcal{X}_{no} = \ker(\mathcal{O})$?
?
$$\mathcal{X}_{c\bar{o}} = \mathcal{X}_c \cap \mathcal{X}_{no}$$

---

Which of the four Kalman canonical subsystems determines the transfer function matrix $\mathbf{W}(s)$?
?
Exclusively the controllable and observable core $(\mathbf{A}_{co}, \mathbf{B}_{co}, \mathbf{C}_{co}, \mathbf{D})$.

---

In Kalman Canonical Form, what happens to eigenvalues in $\mathcal{X}_{c\bar{o}}$, $\mathcal{X}_{\bar{c}o}$, and $\mathcal{X}_{\bar{c}\bar{o}}$ when forming $\mathbf{W}(s)$?
?
They cancel identically between $\operatorname{adj}(s\mathbf{I} - \mathbf{A})$ and $\det(s\mathbf{I} - \mathbf{A})$.

---

When is a state-space realization $(\mathbf{A}, \mathbf{B}, \mathbf{C}, \mathbf{D})$ minimal (equal to its McMillan degree)?
?
If and only if $(\mathbf{A}, \mathbf{B})$ is controllable and $(\mathbf{A}, \mathbf{C})$ is observable ($n = n_{co}$).

---

In the two-block controllability decomposition $\mathbf{T} = \begin{bmatrix} \mathbf{T}_c & \mathbf{T}_{\bar{c}} \end{bmatrix}$, how are the columns of $\mathbf{T}_c$ chosen?
?
Take $r_c$ linearly independent columns of $\mathcal{R}$ spanning $\operatorname{Im}(\mathcal{R})$ (placed on the **left**), then complete $\mathbf{T}_{\bar{c}}$ so $\det(\mathbf{T}) \neq 0$.

---

What block structure does $\hat{\mathbf{A}} = \mathbf{T}^{-1}\mathbf{A}\mathbf{T}$ take in two-block controllability decomposition?
?
$$\hat{\mathbf{A}} = \begin{bmatrix} \mathbf{A}_c & \mathbf{A}_{12} \\ \mathbf{0} & \mathbf{A}_{\bar{c}} \end{bmatrix}$$

---

What block structure does $\hat{\mathbf{B}} = \mathbf{T}^{-1}\mathbf{B}$ take in two-block controllability decomposition?
?
$$\hat{\mathbf{B}} = \begin{bmatrix} \mathbf{B}_c \\ \mathbf{0} \end{bmatrix}$$

---

In the two-block observability decomposition $\mathbf{T} = \begin{bmatrix} \mathbf{T}_o & \mathbf{T}_{\bar{o}} \end{bmatrix}$, how are the columns of $\mathbf{T}_{\bar{o}}$ chosen?
?
Take $n - r_o$ basis vectors spanning $\ker(\mathcal{O})$ (placed on the **right**), then complete $\mathbf{T}_o$ on the left so $\det(\mathbf{T}) \neq 0$.

---

What block structure does $\hat{\mathbf{A}} = \mathbf{T}^{-1}\mathbf{A}\mathbf{T}$ take in two-block observability decomposition?
?
$$\hat{\mathbf{A}} = \begin{bmatrix} \mathbf{A}_o & \mathbf{0} \\ \mathbf{A}_{21} & \mathbf{A}_{\bar{o}} \end{bmatrix}$$

---

What block structure does $\hat{\mathbf{C}} = \mathbf{C}\mathbf{T}$ take in two-block observability decomposition?
?
$$\hat{\mathbf{C}} = \begin{bmatrix} \mathbf{C}_o & \mathbf{0} \end{bmatrix}$$
