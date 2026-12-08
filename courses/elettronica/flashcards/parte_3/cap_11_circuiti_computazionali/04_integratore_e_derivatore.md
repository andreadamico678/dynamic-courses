#flashcards/elettronica/parte_3/cap_11_circuiti_computazionali/integratore_e_derivatore

Come si ottengono un integratore e un derivatore a partire dallo stadio invertente, e qual è il principio fisico comune?
?
Sostituendo uno dei due resistori con un ==condensatore== $C$ ($i_C = C\,\frac{dv_C}{dt}$): con $C$ in ==retroazione== si ottiene l'==integratore== ($H(s) = -\frac{1}{sRC}$, $-20\,\text{dB/dec}$); con $C$ in ==ingresso== si ottiene il ==derivatore== ($H(s) = -sRC$, $+20\,\text{dB/dec}$).

---

Perché l'integratore di Miller ideale è inutilizzabile in pratica e come lo si rende stabile (integratore smorzato)?
?
In ==continua== ($f = 0$) il condensatore è un ==circuito aperto==, quindi l'Op-Amp resta ==ad anello aperto in DC== e integra la propria ==tensione di offset== $V_{OS}$ fino a ==saturare==. Si aggiunge un resistore $R_f$ in ==parallelo== a $C$ che ==limita il guadagno DC== a $-R_f/R$ (integra per $f \gg f_0 = \frac{1}{2\pi R_f C}$).

---

Qual è il limite pratico del derivatore ideale e come si attenua?
?
Il guadagno $|H(j\omega)| = \omega RC$ ==cresce con la frequenza== ($+20\,\text{dB/dec}$), ==amplificando il rumore ad alta frequenza== e causando ==instabilità==; si limita inserendo un ==piccolo resistore in serie== al condensatore d'ingresso.
