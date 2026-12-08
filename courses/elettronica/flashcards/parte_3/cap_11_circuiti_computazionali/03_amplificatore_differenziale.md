#flashcards/elettronica/parte_3/cap_11_circuiti_computazionali/amplificatore_differenziale

Qual è il problema fisico che risolve l'amplificatore differenziale su un segnale trasmesso lungo due fili paralleli?
?
Le ==interferenze esterne== (es. rete a $50\,\text{Hz}$) si accoppiano in modo ==identico su entrambi i fili== (==modo comune==); l'amplificatore le ==cancella== estraendo e amplificando solo la ==differenza tra i due potenziali== (==modo differenziale==, $v_2 - v_1$).

---

Quale metodo si usa per analizzare l'amplificatore differenziale a 4 resistori e qual è la condizione che annulla il modo comune ($A_{cm} = 0$)?
?
Si usa la ==sovrapposizione degli effetti== (==stadio invertente== su $v_1$ + ==partitore e stadio non invertente== su $v_2$). Il modo comune si annulla quando vale la ==condizione di bilanciamento a ponte== $\frac{R_2}{R_1} = \frac{R_4}{R_3}$, ottenendo $v_o = \frac{R_2}{R_1}(v_2 - v_1)$.

---

Quali sono i due limiti pratici dell'amplificatore differenziale a 4 resistori e come si risolve il problema dell'impedenza d'ingresso?
?
1) Le ==tolleranze dei resistori== rompono $\frac{R_2}{R_1} = \frac{R_4}{R_3}$ ==degradando il CMRR==; 2) le ==impedenze d'ingresso sono asimmetriche== e basse, problema risolto anteponendo due ==buffer di tensione== sui morsetti d'ingresso.
