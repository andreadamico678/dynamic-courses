#flashcards/elettronica/parte_3/cap_12_non_idealita_opamp/guadagno_finito_e_gbw

Come si definisce il fattore di retroazione $\beta$ per uno stadio ad Op-Amp con resistori $R_1$ e $R_2$?
?
$$\beta = \frac{R_1}{R_1 + R_2} \in (0, 1)$$

---

Perché il fattore di retroazione $\beta$ è identico sia nello stadio invertente sia in quello non invertente?
?
Perché spegnendo il generatore d'ingresso ($v_{in} = 0$), in entrambe le topologie l'uscita vede verso $v^-$ lo stesso partitore $R_1\text{--}R_2$ verso massa.

---

Cos'è il guadagno d'anello $T$ e quale condizione garantisce un errore di guadagno trascurabile?
?
È il prodotto $T = \beta A_0$; l'errore statico è trascurabile quando $T \gg 1$.

---

Qual è la formula generale del guadagno reale ad anello chiuso $A_v$ al variare di $T$?
?
$$A_v = A_v^{\text{ideale}}\left(\frac{T}{1 + T}\right)$$

---

Come si esprime il guadagno reale $A_v$ dello stadio non invertente rispetto allo stadio invertente con $A_0$ finito?
?
Non invertente: $A_v = \left(1 + \frac{R_2}{R_1}\right)\frac{T}{1 + T} = \frac{A_0}{1 + \beta A_0}$; invertente: $A_v = -\frac{R_2}{R_1}\frac{T}{1 + T}$.

---

Come si definisce l'errore frazionario di guadagno ($\text{FGE}$) ad anello chiuso?
?
$$\text{FGE} = \frac{|A_v^{\text{ideale}} - A_v|}{|A_v^{\text{ideale}}|} = \frac{1}{1 + T} \approx \frac{1}{T}$$

---

Come trasforma la retroazione negativa la resistenza d'uscita interna $R_o$ dell'Op-Amp?
?
La divide per $(1 + T)$ in entrambe le configurazioni: $R_{out} = \frac{R_o}{1 + T} \parallel (R_1 + R_2) \approx \frac{R_o}{1 + T}$.

---

Quanto vale la resistenza d'ingresso ad anello chiuso $R_{in}$ nello stadio non invertente rispetto allo stadio invertente?
?
Non invertente: $R_{in} \approx R_{id}(1 + T)$; invertente: $R_{in} \approx R_1$.

---

Qual è la funzione di trasferimento ad anello aperto $A(s)$ di un Op-Amp reale a polo dominante e quanto vale il prodotto guadagno-banda ($\text{GBW}$)?
?
$A(s) = \frac{A_0}{1 + s/\omega_B}$, con $\text{GBW} = A_0 f_b = f_T$.

---

Come si calcola la banda a $-3\,\text{dB}$ ad anello chiuso ($f_{3\text{dB}}$) in funzione di $\text{GBW}$?
?
$$f_{3\text{dB}} = \text{GBW} \cdot \beta = \frac{\text{GBW}}{1 + R_2/R_1}$$

---

Perché nello stadio invertente con guadagno $-1$ ($R_1 = R_2$) la banda a $-3\,\text{dB}$ vale $\text{GBW}/2$ e non $\text{GBW}$?
?
Perché la banda è fissata dal guadagno di rumore $1/\beta = 1 + R_2/R_1 = 2$, non dal modulo del guadagno di segnale $|R_2/R_1| = 1$.
