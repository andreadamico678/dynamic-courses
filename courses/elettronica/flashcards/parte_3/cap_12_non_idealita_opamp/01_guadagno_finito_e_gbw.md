#flashcards/elettronica/parte_3/cap_12_non_idealita_opamp/guadagno_finito_e_gbw

Come si esprime il guadagno reale ad anello chiuso $A_{vf}$ in funzione del guadagno finito ad anello aperto $A_0$ e del fattore di retroazione $\beta$?
?
$$A_{vf} = \frac{A_{vf,\text{ideale}}}{1 + \frac{1}{A_0 \beta}}$$

---

Cos'è il guadagno d'anello $T = A_0 \beta$ e quale condizione garantisce un errore statico trascurabile?
?
È il prodotto tra il guadagno ad anello aperto $A_0$ e il fattore di retroazione $\beta$; l'errore statico è trascurabile quando $A_0 \beta \gg 1$.

---

In un Op-Amp a polo dominante con guadagno-banda costante $\text{GBW}$, come si calcola la banda a $-3\,\text{dB}$ ad anello chiuso?
?
$f_{-3\,\text{dB}} = \frac{\text{GBW}}{1 + R_2/R_1}$ (si divide per il guadagno di rumore $1/\beta$, anche nello stadio invertente).
