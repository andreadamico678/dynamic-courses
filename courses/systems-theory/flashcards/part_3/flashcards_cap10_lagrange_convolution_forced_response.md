#flashcards/automatica/03_03_lagrange_convolution

What is Lagrange's complete state trajectory formula for $\dot{\mathbf{x}}(t) = \mathbf{A}\mathbf{x}(t) + \mathbf{B}\mathbf{u}(t)$ starting from $\mathbf{x}(0) = \mathbf{x}_0$?
?
$$\mathbf{x}(t) = e^{\mathbf{A}t}\mathbf{x}_0 + \int_0^t e^{\mathbf{A}(t-\tau)}\mathbf{B}\mathbf{u}(\tau)\,d\tau$$

---

How does superposition decompose the total LTI output $\mathbf{y}(t)$ into free and forced components?
?
$$\mathbf{y}(t) = \mathbf{y}_l(t) + \mathbf{y}_f(t)$$

---

Under what initial-state and input conditions is the forced response $\mathbf{y}_f(t)$ defined?
?
Zero initial state ($\mathbf{x}_0 = \mathbf{0}$) driven solely by the input $\mathbf{u}(t)$.

---

What constitutes the total transient response $\mathbf{y}_{\text{trans}}(t)$ of an asymptotically stable LTI system?
?
All decaying natural modes excited by the initial state or input (combined from *both* $\mathbf{y}_l(t)$ and $\mathbf{y}_f(t)$).

---

Does the forced response $\mathbf{y}_f(t)$ contain natural modes of $\mathbf{A}$?
?
Yes; $\mathbf{y}_f(t)$ excites natural modes of $\mathbf{A}$ alongside forced steady-state terms, so $\mathbf{y}_{\text{trans}}(t)$ includes decaying modes from $\mathbf{y}_f(t)$ as well as $\mathbf{y}_l(t)$.

---

What is the continuous-time impulse response matrix $\mathbf{W}(t)$ (for $t \ge 0$) of $(\mathbf{A}, \mathbf{B}, \mathbf{C}, \mathbf{D})$?
?
$$\mathbf{W}(t) = \mathbf{C}e^{\mathbf{A}t}\mathbf{B}\cdot 1(t) + \mathbf{D}\delta(t)$$

---

How is the forced output $\mathbf{y}_f(t)$ expressed as a time-domain convolution with the impulse response matrix $\mathbf{W}(t)$?
?
$$\mathbf{y}_f(t) = (\mathbf{W} * \mathbf{u})(t) = \int_0^t \mathbf{W}(t - \tau)\mathbf{u}(\tau)\,d\tau$$

---

How is the forced output $\mathbf{Y}_f(s)$ expressed in the Laplace domain in terms of transfer matrix $\mathbf{W}(s)$ and input $\mathbf{U}(s)$?
?
$$\mathbf{Y}_f(s) = \mathbf{W}(s)\mathbf{U}(s)$$

---

Under what condition does the forced output to a constant step $\mathbf{u}(t) = \mathbf{u}_0 \cdot 1(t)$ converge to $\mathbf{y}_{\text{ss}} = (-\mathbf{C}\mathbf{A}^{-1}\mathbf{B} + \mathbf{D})\mathbf{u}_0$?
?
Only when $\mathbf{A}$ is Hurwitz (all eigenvalues satisfy $\operatorname{Re}(\lambda_i) < 0$); otherwise the response either oscillates or diverges.

---

When solving $\mathbf{x}_f(t)$ or $\mathbf{y}_f(t)$ by hand under time pressure, why is Laplace inversion usually preferable to evaluating Lagrange's convolution integral directly?
?
$\mathcal{L}^{-1}\{(s\mathbf{I}-\mathbf{A})^{-1}\mathbf{B}\mathbf{U}(s)\}$ converts matrix convolution into partial fraction expansion without integrating exponentials.
