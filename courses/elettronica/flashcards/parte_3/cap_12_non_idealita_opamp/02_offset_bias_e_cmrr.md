#flashcards/elettronica/parte_3/cap_12_non_idealita_opamp/offset_bias_e_cmrr

Come si propaga in uscita la tensione di offset d'ingresso $V_{OS}$ in uno stadio invertente o non invertente?
?
Viene amplificata dal guadagno di rumore ($1/\beta = 1 + R_2/R_1$): $|v_{o,OS}| = \left(1 + \frac{R_2}{R_1}\right) V_{OS}$.

---

Come modifica la retroazione negativa ($T = A\beta$) la resistenza d'ingresso e la resistenza d'uscita di uno stadio non invertente?
?
Moltiplica la resistenza d'ingresso per $(1 + T)$ ($R_{in,f} = R_{in}(1 + T)$) e abbatte la resistenza d'uscita dello stesso fattore ($R_{out,f} = \frac{R_{out}}{1 + T}$).

---

In un amplificatore differenziale (sottrattore), come si definisce il rapporto di reiezione di modo comune ($\text{CMRR}$)?
?
$$\text{CMRR}_{\text{dB}} = 20 \log_{10}\left|\frac{A_d}{A_{cm}}\right|$$
