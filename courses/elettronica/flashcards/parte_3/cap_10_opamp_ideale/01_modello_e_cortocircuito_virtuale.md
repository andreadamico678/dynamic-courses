#flashcards/elettronica/parte_3/cap_10_opamp_ideale/modello_e_cortocircuito_virtuale

Quali sono le quattro ipotesi del modello di Op-Amp ideale?
?
$A_0 \to \infty$ (guadagno e banda infiniti), $R_{in} \to \infty$ ($i^+ = i^- = 0$), $R_{out} = 0$ e simmetria perfetta ($V_{OS} = 0$, $I_B = 0$, $\text{CMRR} \to \infty$).

---

Quali condizioni garantiscono la validità del principio di cortocircuito virtuale ($v^+ = v^-$) in un Op-Amp?
?
Guadagno differenziale ad anello aperto molto elevato ($A_0 \to \infty$), retroazione **negativa** verso il morsetto invertente e funzionamento in zona lineare (assenza di saturazione).

---

Cosa succede a un Op-Amp se la retroazione viene chiusa sul morsetto non invertente ($v^+$) invece che su $v^-$?
?
Si instaura una retroazione **positiva** che porta immediatamente l'uscita in saturazione a $+V_{CC}$ o $-V_{EE}$ (il corto circuito virtuale cade).

---

Perché in presenza di retroazione negativa il corto circuito tra $v^+$ e $v^-$ è detto "virtuale"?
?
I due morsetti si trovano allo stesso potenziale ($v^+ = v^-$), ma non sono attraversati da corrente ($i^+ = i^- = 0$).

---

Su quali nodi va scritta la KCL nell'analisi di un circuito ad Op-Amp e su quale nodo non va mai scritta?
?
Va scritta sui nodi d'ingresso ($v^-$ e $v^+$), mai sul nodo d'uscita $v_o$ (dove l'Op-Amp eroga una corrente incognita prelevata dalle alimentazioni).
