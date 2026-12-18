# Compito Teoria dei Sistemi — Circuito RLC (03/07/2024)

*(Trascritto dal PDF originale in `raw/2024-07-03_compito_circuito_teoria_dei_sistemi.pdf`.)*

---

## ESERCIZI DI TEORIA DEI SISTEMI

### Esercizio 1-TS
Si consideri il sistema costituito da un generatore ideale di tensione $u(t)$ che alimenta una rete elettrica costituita da un induttore $L$, da un condensatore $C$ e da due resistenze $R_1$ ed $R_2$ collegati come mostrato in figura. Scrivere il modello in forma di stato considerando come uscita $y(t)$ la tensione sulla capacità $C$.

- **Topologia circuito:** generatore ideale di tensione $u(t)$ (polo positivo in alto, negativo a massa) collegato in serie all'induttore $L$; al nodo intermedio dopo $L$ si collegano in parallelo:
  - il resistore $R_1$ verso massa, e
  - il ramo serie formato dal resistore $R_2$ e dal condensatore $C$ verso massa.
- **Uscita:** $y(t) = v_C(t)$ (tensione ai capi di $C$).

---

### Esercizio 2-TS
Dato il sistema dinamico tempo-continuo rappresentato dalle seguenti matrici:

$$
A = \begin{bmatrix}
-a & 1 & 1 \\
0 & -b & 1 \\
0 & 0 & -(a+b)
\end{bmatrix}; \qquad
B = \begin{bmatrix} b & a & 1 \end{bmatrix}^T; \qquad
C = \begin{bmatrix} a & 1 & b \end{bmatrix}
$$

- Analizzare stabilità, raggiungibilità e osservabilità;
- Calcolare la funzione di trasferimento.

---

### Esercizio 3-TS
Dato il sistema dinamico di cui al punto 2-TS:

- Calcolare la matrice dei guadagni al fine di posizionare i poli dominanti del sistema a ciclo chiuso in $-a \pm ib$. Nel caso in cui il sistema non risultasse completamente raggiungibile modificare il valore del parametro $a$ o $b$ in modo tale che il sistema soddisfi la condizione di completa raggiungibilità;
- determinare la risposta all'impulso (nel dominio del tempo) del sistema stesso.
