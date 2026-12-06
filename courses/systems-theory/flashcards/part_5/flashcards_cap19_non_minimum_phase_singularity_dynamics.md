#flashcards/automatica/05_03_non_minimum_phase

When is a causal open-loop transfer function $L(s)$ classified as non-minimum phase (NMP)?
?
When it contains at least one RHP zero ($\operatorname{Re}(z_i) > 0$), RHP pole, or pure transport delay $e^{-sT_d}$ ($T_d > 0$).

---

How does the all-pass factorization $L_{\text{NMP}}(s) = L_{\text{MP}}(s) \cdot A(s)$ extract an RHP zero $(1 - s/\omega_z)$?
?
$$L_{\text{NMP}}(s) = \left[L_{\text{NMP}}(s)\frac{1 + s/\omega_z}{1 - s/\omega_z}\right] \cdot \left(\frac{1 - s/\omega_z}{1 + s/\omega_z}\right)$$

---

What is the Bode magnitude $|A(j\omega)|$ of the all-pass factor $A(s) = \frac{1 - s/\omega_z}{1 + s/\omega_z}$?
?
$|A(j\omega)| = 1$ ($0\text{ dB}$) at all frequencies.

---

What is the Bode phase $\arg A(j\omega)$ of the all-pass factor $A(s) = \frac{1 - s/\omega_z}{1 + s/\omega_z}$ ($\omega_z > 0$)?
?
$$\arg A(j\omega) = -2\arctan(\omega/\omega_z)$$

---

How does a single RHP zero factor $(1 - s/\omega_z)$ ($\omega_z > 0$) affect the asymptotic Bode magnitude slope above $\omega_z$?
?
The slope increases by $+20\text{ dB/decade}$ (identical to an LHP zero).

---

How does a single RHP zero factor $(1 - s/\omega_z)$ ($\omega_z > 0$) affect the Bode phase?
?
Phase drops by $-90^\circ$ via $-\arctan(\omega/\omega_z)$ (the same $-45^\circ/\text{dec}$ phase lag as an LHP pole).

---

For $W(s) = \frac{1 - s/z_0}{(1 + s/p_1)(1 + s/p_2)}$ with $z_0, p_1, p_2 > 0$, what is the initial unit-step slope $\dot{y}(0^+)$ by IVT?
?
$$\dot{y}(0^+) = \lim_{s \to \infty} s W(s) = -\frac{p_1 p_2}{z_0} < 0$$

---

What qualitative step-response signature is caused by a single RHP zero when the DC gain is positive?
?
Negative initial undershoot ($\dot{y}(0^+) < 0$) before moving toward the positive steady-state value.

---

Why is cancelling a plant RHP zero $(1 - s/z_0)$ with a controller pole $1/(1 - s/z_0)$ strictly forbidden?
?
The RHP pole cancels out of $W_{\text{CL}}(s)$ externally, leaving a hidden unstable internal mode $e^{+z_0 t}$ that diverges under disturbances.

---

What practical closed-loop bandwidth ceiling does an uncancellable RHP zero at $s = +z_0$ impose on $\omega_{gc}$?
?
$\omega_{gc} \lesssim z_0 / 2$, because near $\omega \approx z_0$ the RHP zero consumes phase margin without reducing loop gain.

---

What is the exact Bode magnitude (in dB) of a pure transport delay $e^{-sT_d}$ ($T_d > 0$)?
?
$|e^{-j\omega T_d}|_{\text{dB}} = 0\text{ dB}$ at all frequencies.

---

What is the exact Bode phase (in degrees) of a pure transport delay $e^{-sT_d}$ ($T_d > 0$)?
?
$$\arg(e^{-j\omega T_d}) = -\omega T_d \cdot \frac{180^\circ}{\pi}$$

---

What is the first-order Padé approximation of a pure transport delay $e^{-sT_d}$?
?
$$e^{-sT_d} \approx \frac{1 - s(T_d/2)}{1 + s(T_d/2)}$$

---

Where does the first-order Padé approximation of $e^{-sT_d}$ place its RHP zero?
?
At $s = +2/T_d$.

---

What practical closed-loop bandwidth ceiling does a pure time delay $T_d$ impose on $\omega_{gc}$?
?
$\omega_{gc} \lesssim 1/T_d$, because at $\omega = 1/T_d$ delay alone consumes $1\text{ rad} \approx 57.3^\circ$ of phase margin.
