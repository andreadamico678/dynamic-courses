# I PROVA IN ITINERE AUTOMATICA - Ing. Inf. A-L - M-Z - 16/01/2026

**Cognome e Nome a stampatello:** `[                                                  ]`  
**Numero di Matricola:** `[                      ]`

---

Il valore delle costanti $a, b$ è il seguente:
* $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \underline{\hspace{1cm}}$  
  *(es. $a = 1 + 6/4 \rightarrow 1 + 2 = 3$)*
* $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \underline{\hspace{1cm}}$

---

### SI RICORDA CHE:
1. **È VIETATO CONSULTARE LIBRI O APPUNTI.**
2. **LE UNICHE FONTI CONSULTABILI SONO LE TABELLE ED I DOCUMENTI RELATIVI ALLE TRASFORMATE DI LAPLACE ED ALLE CORREZIONI IN FREQUENZA.**
3. **I TELEFONI CELLULARI VANNO TENUTI RIGOROSAMENTE SPENTI.**
4. **IL TESTO VA CONSEGNATO CON IL COMPITO**

---

### Esercizio 1: Punti 6

Si risolva uno dei seguenti schemi a blocchi, per $a$ pari o dispari:

#### **Figura 1: $a$ pari**

* **Ingresso:** $R(s)$
* **Uscita:** $C(s)$
* **Descrizione anelli e nodi:**
  * Nodo sommatore iniziale: $R(s) - H_1 \cdot C(s)$ (con retroazione unitaria/ponderata da valle di $G_4$)
  * Blocco diretto $G_1$
  * Secondo sommatore: uscita di $G_1$ sommata/sottratta con l'anello locale di $H_2$ prelevato dopo $G_3$
  * Blocco diretto $G_2$
  * Terzo sommatore: uscita di $G_2$ con retroazione negativa da $H_3$ (prelevato a monte di $G_4$ / a valle di $G_3$)
  * Blocco diretto $G_3$
  * Blocco diretto $G_4 \to C(s)$

---

#### **Figura 2: $a$ dispari**

* **Ingresso:** $R(s)$
* **Uscita:** $C(s)$
* **Descrizione anelli e nodi:**
  * Nodo sommatore principale con retroazione sottrattiva
  * Blocco diretto $G_1$
  * Secondo nodo sommatore con anello di retroazione da $H_3$ prelevato dopo $G_3$
  * Catena diretta in cascata: $G_2 \to G_3 \to G_4 \to C(s)$
  * Anelli di retroazione multipli con sommatori intermedi contenenti i blocchi $H_1, H_2, H_3$