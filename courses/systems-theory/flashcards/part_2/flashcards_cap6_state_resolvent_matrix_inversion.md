#flashcards/automatica/02_03_resolvent_inversion

How is the state resolvent matrix $\mathbf{\Phi}(s)$ defined algebraically from $\mathbf{A}$?
?
$\mathbf{\Phi}(s) = (s\mathbf{I} - \mathbf{A})^{-1}$.

---

What is the time-domain inverse Laplace transform of the state resolvent $\mathbf{\Phi}(s) = (s\mathbf{I} - \mathbf{A})^{-1}$?
?
The state transition matrix $e^{\mathbf{A}t}$ for $t \ge 0$ ($\mathcal{L}\{e^{\mathbf{A}t}\} = (s\mathbf{I} - \mathbf{A})^{-1}$).

---

Taking the Laplace transform of $\dot{\mathbf{x}}(t) = \mathbf{A}\mathbf{x}(t) + \mathbf{B}\mathbf{u}(t)$ with initial state $\mathbf{x}(0^-)$, what is $\mathbf{X}(s)$?
?
$$\mathbf{X}(s) = (s\mathbf{I} - \mathbf{A})^{-1}\mathbf{x}(0^-) + (s\mathbf{I} - \mathbf{A})^{-1}\mathbf{B}\mathbf{U}(s)$$

---

How is the state resolvent $(s\mathbf{I} - \mathbf{A})^{-1}$ expressed via the cofactor matrix and characteristic polynomial $p(s) = \det(s\mathbf{I} - \mathbf{A})$?
?
$$(s\mathbf{I} - \mathbf{A})^{-1} = \frac{\operatorname{adj}(s\mathbf{I} - \mathbf{A})}{p(s)} = \frac{\mathbf{C}_{\text{cof}}^T(s\mathbf{I} - \mathbf{A})}{p(s)}$$

---

Which cofactor sits in row $i$, column $j$ of $\operatorname{adj}(s\mathbf{I} - \mathbf{A})$?
?
The transposed cofactor $C_{ji}(s) = (-1)^{i+j} M_{ji}(s)$ obtained by deleting row $j$ and column $i$ of $(s\mathbf{I} - \mathbf{A})$.

---

What does the high-frequency limit $\lim_{s \to \infty} s(s\mathbf{I} - \mathbf{A})^{-1}$ equal?
?
The identity matrix $\mathbf{I}$.

---

What initial-value property of $e^{\mathbf{A}t}$ follows from applying the Initial Value Theorem to $\mathbf{\Phi}(s) = (s\mathbf{I} - \mathbf{A})^{-1}$?
?
$\left.e^{\mathbf{A}t}\right|_{t=0^+} = \mathbf{I}$.

---

For a $2 \times 2$ matrix $\mathbf{A}$, what is the characteristic polynomial $p(s) = \det(s\mathbf{I}_2 - \mathbf{A})$ in terms of trace and determinant?
?
$$p(s) = s^2 - \operatorname{Tr}(\mathbf{A}) s + \det(\mathbf{A})$$

---

What is the closed-form $2 \times 2$ state resolvent formula for $\mathbf{A} = \begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}$?
?
$$(s\mathbf{I}_2 - \mathbf{A})^{-1} = \frac{1}{s^2 - \operatorname{Tr}(\mathbf{A})s + \det(\mathbf{A})}\begin{bmatrix} s - a_{22} & a_{12} \\ a_{21} & s - a_{11} \end{bmatrix}$$

---

In a hand-computed adjugate check, what should the dot product of row $i$ of $(s\mathbf{I} - \mathbf{A})$ with column $i$ of $\operatorname{adj}(s\mathbf{I} - \mathbf{A})$ equal?
?
The characteristic polynomial $p(s) = \det(s\mathbf{I} - \mathbf{A})$.

---

In a hand-computed adjugate check, what should the dot product of row $i$ of $(s\mathbf{I} - \mathbf{A})$ with column $j \neq i$ of $\operatorname{adj}(s\mathbf{I} - \mathbf{A})$ equal?
?
$0$ (failing this indicates a transposition or cofactor sign error).
