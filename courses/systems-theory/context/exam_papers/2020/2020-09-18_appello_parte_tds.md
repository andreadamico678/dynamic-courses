# Compito di Automatica — Ingegneria Informatica A-L e M-Z (18/09/2020)

- **Data:** 2020-09-18
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2020-09-18 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2020-09-18%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Compito di Automatica - Ingegneria Informatica - A-L e M-Z - 18/09/2020**

- **Regola parametri matricola (intestazione):**
  Il valore delle costanti $a, b$ è il seguente:
  - $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
  - $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$

Avvertenza. La parte del compito che si riferisce alla Teoria dei Sistemi deve essere affrontata solo dagli studenti che **non** hanno superato le relative prove in itinere.
La parte di Controlli Automatici deve essere svolta da tutti i partecipanti all'appello. Alla fine del compito gli studenti effettuano delle foto del loro elaborato, numerandole in modo ordinato, le inseriscono in una cartella zippata, nominata con cognome seguito da numero di matricola (es: CarusoO46001027) e la caricano su Teams. In caso di problemi, possono inviare il compito per e-mail a paolo.arena@unict.it, per il canale A-L e a giuseppe.nunnari@dieei.unict.it per il canale M-Z. E' possibile utilizzare tool software (es. Matlab, programcc etc) ma tutti i passaggi devono essere motivati.
Tempo assegnato: 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli, 1.5 ore per coloro che svolgono solo gli esercizi di Controlli Automatici. Gli studenti del corso di Ingegneria dell'Automazione (9 CFU) sono esentati dallo svolgimento degli esercizi: 3-TS e 3-CA.

---

## Esercizi di Teoria dei Sistemi

### Esercizio 1-TS

Si consideri il sistema dinamico descritto dalle equazioni

$$
\begin{cases}
\dot{x}_1(t) = -a \sin(x_2(t)) + b u(t) \\
\dot{x}_2(t) = b x_1(t) - a x_2(t) \\
y(t) = x_2(t) + u(t)
\end{cases}
$$

Determinare per quali valori dell'ingresso $u(t)$ il sistema ammette stati di equilibrio. Scelto poi, se esiste, uno stato di equilibrio stabile e determinare la rappresentazione linearizzata del sistema.

### Esercizio 2-TS

Si consideri il sistema dinamico descritto dalle equazioni

$$
\begin{cases}
\dot{x}_1(t) = x_2(t) + a u(t) \\
\dot{x}_2(t) = (ab)x_1(t) + (a+b)x_2(t)) \\
y(t) = a x_1(t) + b x_2(t)
\end{cases}
$$

Progettare un osservatore asintotico dello stato.

### Esercizio 3-TS

Si consideri il sistema dinamico descritto dalle equazioni

$$
\begin{cases}
\dot{x}_1(t) = -a x_1 x_2(t)) + b x_2 + a u(t) \\
\dot{x}_2(t) = -a x_1 + b x_2(t) \\
y(t) = x_1(t) + b x_2(t)
\end{cases}
$$

Determinare se il sistema è controllabile ed in caso affermativo determinare i campioni dell'ingresso in grado di trasferire lo stato dall'origine allo stato $x = [a, b]^T$.
