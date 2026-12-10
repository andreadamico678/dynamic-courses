#flashcards/elettronica/parte_3/cap_12_non_idealita_opamp/slew_rate_e_banda_piena_potenza

Qual è la definizione matematica e l'origine fisica dello *Slew-Rate* ($SR$) in un Op-Amp reale?
?
$SR = \left.\frac{dv_o}{dt}\right|_{\max}$: è la massima velocità di variazione della tensione d'uscita, fissata dalla corrente massima disponibile per caricare le capacità interne.

---

Come risponde un buffer ideale dotato di *Slew-Rate* finito $SR$ a un gradino ampio d'ingresso?
?
L'uscita non segue una curva esponenziale ma sale lungo una rampa rettilinea a pendenza costante pari a $SR$.

---

Come si calcola la banda a piena potenza $f_M$ per un'uscita sinusoidale di picco $V_p$?
?
$$f_M = \frac{SR}{2\pi V_p}$$

---

Cosa accade a un'uscita sinusoidale di ampiezza $V_p$ se la frequenza supera la banda a piena potenza $f_M$?
?
L'onda subisce una distorsione non lineare trasformandosi in una rampa triangolare di pendenza $\pm SR$.

---

Che differenza passa tra il superamento della banda lineare $f_{3\text{dB}}$ e il superamento della banda a piena potenza $f_M$?
?
Oltre $f_{3\text{dB}}$ (piccolo segnale) la sinusoide si attenua di $-20\,\text{dB/dec}$ mantenendo la forma; oltre $f_M$ (grande segnale) si distorce in onda triangolare.

---

Da cosa è limitata l'escursione massima di tensione in uscita di un Op-Amp reale?
?
Dalle tensioni di alimentazione ($-V_{EE}$ e $+V_{CC}$), indipendentemente dalla frequenza del segnale.
