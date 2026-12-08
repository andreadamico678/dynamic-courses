#flashcards/elettronica/parte_3/cap_11_circuiti_computazionali/sommatore_invertente_pesato

Perché una rete sommatrice puramente passiva a resistori soffre di diafonia?
?
Variare la tensione su un ingresso ==modifica il potenziale del nodo comune==, ==alterando la corrente== erogata da tutti gli altri ingressi collegati allo stesso nodo.

---

Come elimina la diafonia il sommatore invertente ad Op-Amp?
?
La ==massa virtuale== ($v^- = 0\,\text{V}$) fissa il nodo comune a un ==potenziale di riferimento costante==: ogni ingresso vede verso massa ==solo il proprio resistore== ($R_{in,k} = R_k$) e genera una ==corrente indipendente== $i_k = v_k/R_k$.

---

Come si ricava e quanto vale la tensione d'uscita $v_o$ del sommatore invertente pesato?
?
Con ==massa virtuale== ($v^- = 0\,\text{V}$) e ==corrente d'ingresso nulla== ($i^- = 0$), per la ==KCL== tutte le correnti $i_k = v_k/R_k$ confluiscono in $R_f$, dando: $$v_o = -\sum_{k=1}^{n} \frac{R_f}{R_k} v_k$$
