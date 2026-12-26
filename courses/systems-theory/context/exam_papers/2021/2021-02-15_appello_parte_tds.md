# Compito di Automatica — Ingegneria Informatica A-L e M-Z (15/02/2021)

- **Data:** 2021-02-15
- **Tipo:** `Appello (Prova completa)`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2021-02-15 Appello - parte TdS.pdf](../../archive/raw_sources/02_banca_prove/03%20Appelli%202020-2023/2021-02-15%20Appello%20-%20parte%20TdS.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale.

---

**Compito di Automatica - Ingegneria Informatica - A-L e M-Z - 15/02/2021**

- **Regola parametri matricola (intestazione):**
  Il valore delle costanti $a, b$ è il seguente:
  - $a = 1 + \text{resto intero della divisione tra il penultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$ *(es. $a = 1 + 6/4 = 1 + 2 = 3$)*
  - $b = 1 + \text{resto intero della divisione tra l'ultimo numero di matricola diviso } 4 = \text{\_\_\_\_}$

Il compito ha la durata di 3 ore.
Alla fine del compito gli studenti effettuano una scansione del loro elaborato (o delle foto a bassa risoluzione), le inseriscono in una cartella zippata, nominata con cognome seguito da numero di matricola (es: CarusoO46001027) e la caricano su Teams. In caso di problemi, possono inviare il compito per e-mail a paolo.arena@unict.it, per il canale A-L e a giuseppe.nunnari@dieei.unict.it per il canale M-Z. E' possibile utilizzare tool software (es. Matlab, programCC etc) ma tutti i passaggi devono essere motivati.
Tempo assegnato: 3 ore per gli studenti che svolgono gli esercizi di entrambi i moduli, 1.5 ore per coloro che svolgono solo gli esercizi di Controlli Automatici. Gli studenti del corso si Ingegneria dell'Automazione (9 CFU) sono esentati dallo svolgimento degli esercizi: 3-TS e 3-CA.

---

## Esercizi di Teoria dei Sistemi

### Esercizio 1-TS

Si consideri il sistema dinamico descritto dalle equazioni

$$
\begin{cases}
\dot{x}_1(t) = a x_1^2(t) + b x_2^2 + a u(t) \\
\dot{x}_2(t) = -a x_1 + b x_2(t) \\
y(t) = x_1(t) + b x_2(t)
\end{cases}
$$

Analizzare la stabilità degli stati di equilbrio.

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
x_1(t+1) = -\frac{b}{5} x_2(t) + a u(t) \\
x_2(t+1) = \frac{a}{5} x_1(t) - \frac{a}{10} x_1(t) \\
y(t) = x_1(t) + x_2(t)
\end{cases}
$$

Analizzare la stabilità, la raggiungibilità e l'osservabilità del sistema.
