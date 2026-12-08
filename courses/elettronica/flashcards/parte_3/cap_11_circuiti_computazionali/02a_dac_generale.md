#flashcards/elettronica/parte_3/cap_11_circuiti_computazionali/dac_generale

Qual è il principio di funzionamento di un convertitore digitale-analogico (DAC) binario a $N$ bit?
?
Ogni bit $b_k \in \{0,1\}$ comanda un ==interruttore== ($1 \to V_{ref}$, $0 \to$ massa) e contribuisce all'uscita analogica con un ==peso proporzionale alle potenze decrescenti di 2== ($2^{-1}$ per l'==MSB== fino a $2^{-N}$ per l'==LSB==).

---

Cos'è il passo di quantizzazione ($\Delta V_{LSB}$) e perché impone un limite fisico ai DAC ad alta risoluzione?
?
È la ==variazione minima d'uscita== al cambio dell'==LSB== ($\Delta V_{LSB} = \frac{V_{ref}}{2^N}$): all'aumentare di $N$ diventa piccolissimo, rendendo il DAC sensibile a ==tolleranze dei resistori==, ==rumore== e ==tensione di offset== $V_{OS}$.
