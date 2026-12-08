#flashcards/elettronica/parte_3/cap_11_circuiti_computazionali/dac_pesi_binari_e_r2r

Come funziona un DAC a pesi binari e perché non è praticabile su silicio per $N$ elevati (es. 12 bit)?
?
È un ==sommatore invertente== con resistori in ==progressione geometrica== ($R, 2R, \dots, 2^{N-1}R$): il rapporto tra il resistore più grande e il più piccolo cresce come $2^{N-1}$ (2048 a 12 bit), rendendo impossibile integrarli su silicio con ==tolleranze uniformi== e ==stessa deriva termica==.

---

In che modo la scala $R\text{-}2R$ risolve il limite del DAC a pesi binari?
?
Usa esclusivamente ==due valori resistivi== ($R$ e $2R$), facilmente ==accoppiabili su silicio== con elevata ==precisione di rapporto== e uguale comportamento termico, indipendentemente dal numero di bit $N$.

---

Qual è il meccanismo circuitale (invarianza di impedenza) che nella scala $R\text{-}2R$ dimezza il peso di ogni bit?
?
Guardando a sinistra di ogni nodo, la ==resistenza equivalente verso massa è sempre== $2R$ ($2R \parallel 2R + R = 2R$): trovando sempre ==due rami uguali== da $2R$, la corrente/tensione si ==divide esattamente a metà== a ogni stadio.
