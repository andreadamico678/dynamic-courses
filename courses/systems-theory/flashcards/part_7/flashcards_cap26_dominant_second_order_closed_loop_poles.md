#flashcards/automatica/07_03_dominant_poles

What is the standard second-order prototype closed-loop transfer function $W_2(s)$ parameterized by $\zeta$ and $\omega_n$?
?
$$W_2(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$$

---

For an underdamped second-order pair ($0 < \zeta < 1$) with poles $\mu_{1,2} = -\sigma \pm j\omega_d$, how does $\sigma$ relate to $\zeta$ and $\omega_n$?
?
$$\sigma = \zeta\omega_n$$

---

For an underdamped second-order pair ($0 < \zeta < 1$), what is the damped natural frequency $\omega_d$ in terms of $\zeta$ and $\omega_n$?
?
$$\omega_d = \omega_n\sqrt{1 - \zeta^2}$$

---

How does the undamped natural frequency $\omega_n$ relate to the complex pole coordinates $\mu_{1,2} = -\sigma \pm j\omega_d$?
?
$$\omega_n = \sqrt{\sigma^2 + \omega_d^2}$$

---

What formula maps a fractional percent overshoot bound $\hat{s}$ (in decimal, e.g. $0.05$ for $5\%$) to the minimum damping ratio $\zeta$?
?
$$\zeta = \frac{|\ln(\hat{s})|}{\sqrt{\pi^2 + \ln^2(\hat{s})}}$$

---

How does the $5\%$ settling-time approximation $T_{s,5\%}$ bound the dominant decay rate $\sigma = \zeta\omega_n$?
?
$$\sigma \ge \frac{3}{T_{s,5\%}}$$

---

How does the $2\%$ settling-time approximation $T_{s,2\%}$ bound the dominant decay rate $\sigma = \zeta\omega_n$?
?
$$\sigma \ge \frac{4}{T_{s,2\%}}$$

---

What is the peak time $T_p$ of the underdamped second-order step response?
?
$$T_p = \frac{\pi}{\omega_d}$$

---

How does the Rule of Five choose auxiliary real poles $\mu_k$ ($k \ge 3$) relative to the dominant real part $-\sigma$?
?
Place them inside $3\sigma \le |\operatorname{Re}(\mu_k)| \le 6\sigma$ (standard exam choice: $\mu_k = -5\sigma$).

---

Why does placing an auxiliary pole at $\mu_3 = -5\sigma$ make its transient negligible by one dominant time constant $t = 1/\sigma$?
?
At $t = 1/\sigma$, its exponential mode decays to $e^{-5} \approx 0.0067$ (below $0.7\%$).

---

Why should auxiliary closed-loop poles avoid being pushed extremely far left (e.g., $\mu_k = -50\sigma$)?
?
Large $|\mu_k|$ inflates $\alpha_0 = \prod |\mu_i|$ and feedback gains $\mathbf{K}$, risking actuator saturation and noise amplification.
