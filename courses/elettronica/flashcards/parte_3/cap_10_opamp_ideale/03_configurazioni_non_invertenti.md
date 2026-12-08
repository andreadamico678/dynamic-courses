#flashcards/elettronica/parte_3/cap_10_opamp_ideale/configurazioni_non_invertenti

Quanto valgono il guadagno di tensione $A_v$ e la resistenza d'ingresso $R_{in}$ dell'amplificatore non invertente ideale?
?
$$A_v = 1 + \frac{R_2}{R_1}, \qquad R_{in} \to \infty$$

---

Qual è il guadagno minimo ottenibile da un amplificatore non invertente ideale?
?
$A_v \ge 1$ (non può attenuare il segnale).

---

Qual è la funzione principale di un buffer (inseguitore di tensione, $v_o = v_{in}$) in un front-end analogico?
?
Realizzare l'adattamento d'impedenza: prelevare la tensione da una sorgente ad alta resistenza interna senza assorbire corrente ($R_{in} \to \infty$) e pilotare un carico a bassa impedenza ($R_{out} = 0$).
