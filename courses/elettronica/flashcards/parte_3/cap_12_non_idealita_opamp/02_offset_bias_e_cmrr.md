#flashcards/elettronica/parte_3/cap_12_non_idealita_opamp/offset_bias_e_cmrr

Qual è l'origine fisica della tensione di offset d'ingresso $V_{OS}$ in un Op-Amp reale?
?
Le tolleranze costruttive (*mismatch*) tra i due transistori dello stadio differenziale d'ingresso.

---

Come si modella circuitalmente la tensione di offset $V_{OS}$ (di segno incognito)?
?
Con un generatore di tensione continua $\pm V_{OS}$ collegato in serie a uno dei due morsetti d'ingresso (tipicamente sul morsetto $+$).

---

Come si propaga in uscita la tensione di offset $V_{OS}$ sia nello stadio invertente sia in quello non invertente?
?
Viene amplificata dal guadagno di rumore $1/\beta = 1 + R_2/R_1$: $$V_{o,OS} = \pm\left(1 + \frac{R_2}{R_1}\right) V_{OS}$$

---

Perché la tensione di offset $V_{OS}$ non può essere misurata ad anello aperto corto-circuitando gli ingressi a massa?
?
Perché l'enorme guadagno ad anello aperto $A_0$ porterebbe immediatamente l'uscita in saturazione a $\pm V_{\text{sat}}$.

---

Come si misura in laboratorio una piccola tensione di offset $V_{OS}$?
?
Chiudendo l'Op-Amp in configurazione non invertente con ingresso a massa e guadagno noto $1 + R_2/R_1$ (oppure in buffer unitario), dividendo poi $V_O$ per il guadagno.

---

Come si definiscono le componenti differenziale ($v_{id}$) e di modo comune ($v_{icm}$) di due tensioni d'ingresso $v_1$ (su $-$) e $v_2$ (su $+$)?
?
$$v_{id} = v_2 - v_1, \qquad v_{icm} = \frac{v_1 + v_2}{2}$$

---

Come si definisce il rapporto di reiezione di modo comune ($\text{CMRR}$) e come entra nella tensione d'uscita dell'Op-Amp reale?
?
$\text{CMRR} = \left|\frac{A_0}{A_{cm}}\right|$ (in dB: $20\log_{10}\left|\frac{A_0}{A_{cm}}\right|$); l'uscita vale $v_o = A_0\left(v_{id} + \frac{v_{icm}}{\text{CMRR}}\right)$.

---

Perché un $\text{CMRR}$ finito non introduce errore nello stadio invertente, mentre influisce sullo stadio non invertente e sul buffer?
?
Nell'invertente i due ingressi restano a massa virtuale ($v_{icm} = 0$); nel non invertente e nel buffer entrambi gli ingressi oscillano con il segnale ($v_{icm} \approx v_{in}$).
