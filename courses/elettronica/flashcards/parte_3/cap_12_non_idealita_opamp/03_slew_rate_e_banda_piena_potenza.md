#flashcards/elettronica/parte_3/cap_12_non_idealita_opamp/slew_rate_e_banda_piena_potenza

Qual è l'origine fisica dello Slew-Rate ($SR$) in un Op-Amp reale?
?
La limitazione della corrente massima disponibile nello stadio d'ingresso per caricare il condensatore di compensazione interno ($SR = \max \left|\frac{dv_o}{dt}\right|$).

---

Qual è la frequenza massima di piena potenza $f_M$ prima che insorga distorsione triangolare da Slew-Rate ($SR$) per un segnale sinusoidale di ampiezza $V_p$?
?
$$f_M = \frac{SR}{2\pi V_p}$$

---

Che differenza c'è tra banda lineare ($f_{-3\,\text{dB}}$) e banda a piena potenza ($f_M$)?
?
$f_{-3\,\text{dB}}$ è un limite di **piccolo segnale** dovuto al prodotto $\text{GBW}$ (indipendente dall'ampiezza), mentre $f_M$ è un limite di **grande segnale** dovuto allo Slew-Rate (cala all'aumentare di $V_p$).
