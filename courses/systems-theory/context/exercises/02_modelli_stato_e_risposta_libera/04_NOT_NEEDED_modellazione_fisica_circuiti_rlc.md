# [NOT NEEDED] Esercizio: Modellazione Fisica nello Spazio di Stato - Circuito Elettrico RLC a Due Maglie

> **[NOT NEEDED FOR WRITTEN EXAM]**  
> **Classificazione:** `[TIER 3 - NON RICHIESTO NELLO SCRITTO]`  
> **Motivazione:** Nei compiti scritti d'esame non viene assegnato uno schema circuitale da cui ricavare le equazioni di maglia e di nodo (LKT/LKC). Le matrici $A, B, C$ sono sempre assegnate esplicitamente. L'esercizio è utile per l'orale e per comprendere la scelta delle variabili di stato energetiche nei componenti reattivi ($v_C$ e $i_L$).

**Fonti:** `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 7–8)

---

## Esercizio 2.3: Modellazione Circuitale RLC del $4^\circ$ Ordine

### Testo
Si consideri la rete elettrica lineare e tempo-invariante illustrata in figura:

```
         L2             C1
   +----UUUU----+------+--||--+
   |            |      |      |
 + |          + |    + |    + |
i(t) C2       v2|   v1|   vL1| L1
 - |          - |    - |    - |
   |            |      |      |
   +------------+------+------+
```

- Un generatore ideale di corrente $i(t)$ è posto in parallelo al condensatore $C_2$.
- Il condensatore $C_2$ è collegato all'induttore $L_2$.
- Segue il condensatore $C_1$ in parallelo all'induttore $L_1$.
- La grandezza di uscita è la tensione sul condensatore $C_1$: $y(t) = v_1(t)$.

Determinare un modello in forma di stato per il circuito.

---

### Risoluzione

#### 1. Scelta delle Variabili di Stato Energetiche
La dimensione dello spazio di stato coincide con il numero di elementi reattivi indipendenti ($n = 4$): due capacità e due induttanze.  
Scegliamo le tensioni sui condensatori e le correnti negli induttori:
- $x_1(t) = v_1(t)$ (tensione su $C_1$)
- $x_2(t) = v_2(t)$ (tensione su $C_2$)
- $x_3(t) = i_1(t)$ (corrente nell'induttore $L_1$)
- $x_4(t) = i_2(t)$ (corrente nell'induttore $L_2$)

Relazioni costitutive dei componenti:
$$i_{C_1} = C_1 \dot{x}_1, \quad i_{C_2} = C_2 \dot{x}_2, \quad v_{L_1} = L_1 \dot{x}_3, \quad v_{L_2} = L_2 \dot{x}_4$$

---

#### 2. Equazioni Topologiche (Leggi di Kirchhoff)

- **Legge di Kirchhoff delle Tensioni (LKT) - Maglia 1:**
  $$v_2 - v_{L_2} - v_1 = 0 \implies x_2 - L_2 \dot{x}_4 - x_1 = 0 \implies \dot{x}_4 = -\frac{1}{L_2} x_1 + \frac{1}{L_2} x_2$$

- **Legge di Kirchhoff delle Tensioni (LKT) - Maglia 2:**
  $$v_1 - v_{L_1} = 0 \implies x_1 - L_1 \dot{x}_3 = 0 \implies \dot{x}_3 = \frac{1}{L_1} x_1$$

- **Legge di Kirchhoff delle Correnti (LKC) - Nodo A (superiore tra generatore, $C_2$ e $L_2$):**
  $$i(t) - i_{C_2} - i_2 = 0 \implies i(t) - C_2 \dot{x}_2 - x_4 = 0 \implies \dot{x}_2 = -\frac{1}{C_2} x_4 + \frac{1}{C_2} i(t)$$

- **Legge di Kirchhoff delle Correnti (LKC) - Nodo B (superiore tra $L_2$, $C_1$ e $L_1$):**
  $$i_2 - i_1 - i_{C_1} = 0 \implies x_4 - x_3 - C_1 \dot{x}_1 = 0 \implies \dot{x}_1 = -\frac{1}{C_1} x_3 + \frac{1}{C_1} x_4$$

---

#### 3. Matrici nello Spazio di Stato
$$\begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \\ \dot{x}_3 \\ \dot{x}_4 \end{bmatrix} = \begin{bmatrix}
0 & 0 & -\dfrac{1}{C_1} & \dfrac{1}{C_1} \\
0 & 0 & 0 & -\dfrac{1}{C_2} \\
\dfrac{1}{L_1} & 0 & 0 & 0 \\
-\dfrac{1}{L_2} & \dfrac{1}{L_2} & 0 & 0
\end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} + \begin{bmatrix} 0 \\ \dfrac{1}{C_2} \\ 0 \\ 0 \end{bmatrix} i(t)$$

Equazione di uscita:
$$y(t) = \begin{bmatrix} 1 & 0 & 0 & 0 \end{bmatrix} x(t), \quad D = 0$$
