#flashcards/automatica/05_02_bode_phase

Why do Bode plots examine open-loop $L(s) = C(s)G(s)$ to assess stability of a unity negative-feedback loop $W_{\text{CL}}(s) = \frac{L(s)}{1 + L(s)}$?
?
Closed-loop poles solve $1 + L(s) = 0 \iff L(s) = -1$, so proximity of $L(j\omega)$ to $(-1 + j0) = (0\text{ dB}, -180^\circ)$ measures closed-loop stability margins.

---

What is the exact low-frequency phase limit $\varphi(0^+)$ of a minimum-phase transfer function with Bode gain $K_B$ and type $g$?
?
$$\varphi(0^+) = \arg(K_B) - g \cdot 90^\circ$$

---

What baseline phase shift $\arg(K_B)$ does a positive Bode gain $K_B > 0$ contribute?
?
$0^\circ$.

---

What baseline phase shift $\arg(K_B)$ does a negative Bode gain $K_B < 0$ contribute across all frequencies?
?
$-180^\circ$.

---

What is the exact high-frequency phase limit $\varphi(\infty)$ of a minimum-phase rational function with $n$ total poles and $m$ finite zeros?
?
$$\varphi(\infty) = \arg(K_B) - (n - m)\cdot 90^\circ$$

---

Over what frequency band does the 3-segment asymptotic phase ramp of a simple real pole $(1 + s/\omega_c)^{-1}$ run?
?
From $0.1\omega_c$ to $10\omega_c$.

---

What is the slope of the asymptotic phase ramp between $0.1\omega_c$ and $10\omega_c$ for a simple real pole $(1 + s/\omega_c)^{-1}$?
?
$-45^\circ/\text{decade}$.

---

What is the exact phase of a simple real pole $(1 + s/\omega_c)^{-1}$ at $\omega = \omega_c$?
?
$-45^\circ$.

---

What is the maximum error between the 3-segment asymptotic phase ramp and $-\arctan(\omega/\omega_c)$?
?
$\arctan(0.1) \approx 5.71^\circ$.

---

At which frequencies does the maximum error of the 3-segment asymptotic phase ramp occur?
?
At the two ramp endpoints $\omega = 0.1\omega_c$ and $\omega = 10\omega_c$.

---

What is the exact phase of a second-order complex pole pair at $\omega = \omega_n$?
?
$-90^\circ$ (regardless of $\zeta$).

---

What is the normalized phase slope $d\varphi_{p2}/d(\omega/\omega_n)$ at $\omega = \omega_n$ for a second-order complex pole pair?
?
$-1/\zeta\text{ rad}$.

---

How is the gain crossover frequency $\omega_{gc}$ defined on open-loop $L(j\omega)$?
?
$\omega_{gc}$ solves $|L(j\omega_{gc})| = 1$ ($0\text{ dB}$).

---

How is the phase margin $\varphi_m$ defined from the open-loop phase at $\omega_{gc}$?
?
$$\varphi_m = 180^\circ + \arg L(j\omega_{gc})$$

---

How is the phase crossover frequency $\omega_\pi$ defined on open-loop $L(j\omega)$?
?
$\omega_\pi$ solves $\arg L(j\omega_\pi) = -180^\circ$.

---

How is the gain margin $K_{m,\text{dB}}$ defined from the open-loop magnitude at $\omega_\pi$?
?
$$K_{m,\text{dB}} = -|L(j\omega_\pi)|_{\text{dB}} = 20\log_{10}\!\left(\frac{1}{|L(j\omega_\pi)|}\right)$$

---

What trigonometric identity solves $\arctan(\omega_\pi/\omega_1) + \arctan(\omega_\pi/\omega_2) = 90^\circ$ ($\omega_1, \omega_2 > 0$) algebraically for $\omega_\pi$?
?
$\arctan(a) + \arctan(b) = 90^\circ \iff a \cdot b = 1$, yielding $\omega_\pi = \sqrt{\omega_1 \omega_2}$.
