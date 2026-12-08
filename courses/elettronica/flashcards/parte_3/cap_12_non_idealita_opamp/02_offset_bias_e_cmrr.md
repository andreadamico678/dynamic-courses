#flashcards/elettronica/parte_3/cap_12_non_idealita_opamp/offset_bias_e_cmrr

Come si propaga in uscita la tensione di offset d'ingresso $V_{OS}$ in uno stadio invertente o non invertente?
?
Viene amplificata dal guadagno di rumore ($1/\beta = 1 + R_2/R_1$): $|v_{o,OS}| = \left(1 + \frac{R_2}{R_1}\right) V_{OS}$.

---

Qual è il valore ottimale del resistore di compensazione $R_3$ sul morsetto non invertente per annullare l'errore dovuto a $I_B$ (quando $I_{B+} = I_{B-}$)?
?
$$R_3 = R_1 \parallel R_2$$

---

In un amplificatore differenziale (sottrattore), come si definisce il rapporto di reiezione di modo comune ($\text{CMRR}$)?
?
$$\text{CMRR}_{\text{dB}} = 20 \log_{10}\left|\frac{A_d}{A_{cm}}\right|$$
