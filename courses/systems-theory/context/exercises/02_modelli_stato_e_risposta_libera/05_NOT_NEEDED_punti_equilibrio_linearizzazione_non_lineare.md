# [NOT NEEDED] Esercizio: Punti di Equilibrio e Linearizzazione Jacobiana di Sistemi Non Lineari

> **[NOT NEEDED FOR WRITTEN EXAM]**  
> **Classificazione:** `[TIER 3 - NON RICHIESTO NELLO SCRITTO]`  
> **Motivazione:** Nei compiti scritti d'esame (Prove in Itinere 2023, 2024, 2025) i sistemi proposti sono sempre e solo lineari tempo-invarianti (LTI) già formulati in matrici numeriche $A, B, C$. La ricerca dei punti di equilibrio $\dot{x} = f(x,u) = 0$ e la matrice Jacobiana con il I metodo di Lyapunov appartengono alle dispense teoriche del Prof. Caponetto: possono essere oggetto di domanda all'esame **orale**, ma non compaiono nello scritto.

**Fonti:** `esercizi_svolti_Linearizz_regolatore.pdf` (pp. 1–2)

---

## Esercizio 2.4: Punti di Equilibrio e Linearizzazione Jacobiana

### Testo
Si consideri il sistema dinamico non lineare del secondo ordine a tempo continuo:
$$\begin{cases}
\dot{x}_1(t) = x_1(t) x_2(t) \\
\dot{x}_2(t) = -2x_1^2(t) - x_2(t) + u(t)
\end{cases}$$

1. Calcolare tutti i punti di equilibrio del sistema in corrispondenza del valore costante di ingresso $u = 1$.
2. Calcolare i punti di equilibrio in corrispondenza del valore costante di ingresso $u = 0$.
3. Ricavare la matrice Jacobiana del sistema linearizzato attorno a un generico punto di funzionamento.
4. Studiare la stabilità locale di ciascun punto di equilibrio calcolato mediante il **primo metodo di Lyapunov** (analisi spettrale della matrice di sensitività/Jacobiana).

---

### Risoluzione

#### 1. Determinazione dei Punti di Equilibrio
I punti di equilibrio $\bar{x} = (\bar{x}_1, \bar{x}_2)^T$ sono le configurazioni stazionarie dello spazio di stato in cui le derivate temporali si annullano identicamente, ovvero $\dot{x}_1 = 0$ e $\dot{x}_2 = 0$:
$$\begin{cases}
f_1(x_1, x_2) = x_1 x_2 = 0 \\
f_2(x_1, x_2, u) = -2x_1^2 - x_2 + u = 0
\end{cases}$$

Dalla prima equazione discendono due rami indipendenti per la legge di annullamento del prodotto:
$$\text{(Condizione I): } x_1 = 0 \quad \lor \quad \text{(Condizione II): } x_2 = 0$$

##### a) Caso con ingresso $u = 1$:
- Sostituendo la **Condizione I** ($x_1 = 0$) nella seconda equazione:
  $$-2(0)^2 - x_2 + 1 = 0 \implies -x_2 + 1 = 0 \implies x_2 = 1$$
  Otteniamo il punto di equilibrio:
  $$\bar{x}_a = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

- Sostituendo la **Condizione II** ($x_2 = 0$) nella seconda equazione:
  $$-2x_1^2 - 0 + 1 = 0 \implies 2x_1^2 = 1 \implies x_1^2 = \frac{1}{2} \implies x_1 = \pm\frac{1}{\sqrt{2}}$$
  Otteniamo due ulteriori punti di equilibrio simmetrici:
  $$\bar{x}_b = \begin{bmatrix} \dfrac{1}{\sqrt{2}} \\ 0 \end{bmatrix}, \qquad \bar{x}_c = \begin{bmatrix} -\dfrac{1}{\sqrt{2}} \\ 0 \end{bmatrix}$$

In corrispondenza di $u = 1$ esistono dunque **tre distinti punti di equilibrio**: $\bar{x}_a$, $\bar{x}_b$ e $\bar{x}_c$.

##### b) Caso con ingresso nullo $u = 0$:
- Sotto la **Condizione I** ($x_1 = 0$):
  $$-2(0)^2 - x_2 + 0 = 0 \implies x_2 = 0 \implies \bar{x}_d = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$
- Sotto la **Condizione II** ($x_2 = 0$):
  $$-2x_1^2 + 0 = 0 \implies x_1 = 0 \implies \bar{x}_d = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

In corrispondenza di $u = 0$ esiste **un solo punto di equilibrio coincidente con l'origine**: $\bar{x}_d = (0, 0)^T$.

---

#### 2. Matrice Jacobiana del Sistema Linearizzato
Definendo le perturbazioni rispetto al punto di equilibrio $(\bar{x}, \bar{u})$ come $\delta x(t) = x(t) - \bar{x}$ e $\delta u(t) = u(t) - \bar{u}$, l'approssimazione al primo ordine dello sviluppo in serie di Taylor è retta dall'equazione differenziale lineare:
$$\delta \dot{x}(t) \approx A \delta x(t) + B \delta u(t)$$
dove la matrice dinamica $A$ coincide con lo Jacobiano del campo vettoriale calcolato in $\bar{x}$:
$$A = \left.\begin{bmatrix} 
\dfrac{\partial f_1}{\partial x_1} & \dfrac{\partial f_1}{\partial x_2} \\[8pt]
\dfrac{\partial f_2}{\partial x_1} & \dfrac{\partial f_2}{\partial x_2}
\end{bmatrix}\right|_{x=\bar{x}} = \begin{bmatrix} x_2 & x_1 \\ -4x_1 & -1 \end{bmatrix}$$

---

#### 3. Analisi della Stabilità Locale dei Punti di Equilibrio

In virtù del **Teorema di Linearizzazione (Primo Metodo di Lyapunov)**:
- Se tutti gli autovalori di $A$ hanno parte reale strettamente negativa ($\text{Re}(\lambda_i) < 0$), il punto di equilibrio è **asintoticamente stabile** per il sistema non lineare originale nell'intorno di $\bar{x}$.
- Se almeno un autovalore ha parte reale strettamente positiva ($\text{Re}(\lambda_i) > 0$), il punto è **instabile**.
- Se nessun autovalore ha parte reale positiva, ma almeno un autovalore ha parte reale nulla ($\text{Re}(\lambda) = 0$), il criterio del linearizzato è **inconcludente (caso critico)**: la stabilità dipende dai termini non lineari di ordine superiore.

##### a) Valutazione in $\bar{x}_a = (0, 1)^T$ (con $u = 1$):
Sostituendo le coordinate nella matrice Jacobiana:
$$A(\bar{x}_a) = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$$
Essendo una matrice diagonale, gli autovalori si leggono direttamente:
$$\lambda_1 = +1, \quad \lambda_2 = -1$$
Poiché $\lambda_1 = +1 > 0$, il sistema linearizzato presenta un autovalore instabile (punto a sella nello spazio di stato).  
**Conclusione:** Il punto di equilibrio $\bar{x}_a = (0, 1)^T$ è **instabile**.

##### b) Valutazione in $\bar{x}_b = \left(\frac{1}{\sqrt{2}}, 0\right)^T$ (con $u = 1$):
Sostituendo le coordinate:
$$A(\bar{x}_b) = \begin{bmatrix} 0 & \dfrac{1}{\sqrt{2}} \\[6pt] -\dfrac{4}{\sqrt{2}} & -1 \end{bmatrix}$$

Calcoliamo il polinomio caratteristico:
$$\det(\lambda I - A) = \det \begin{bmatrix} \lambda & -\dfrac{1}{\sqrt{2}} \\[6pt] \dfrac{4}{\sqrt{2}} & \lambda + 1 \end{bmatrix} = \lambda(\lambda + 1) - \left(-\frac{4}{2}\right) = \lambda^2 + \lambda + 2 = 0$$

Le radici dell'equazione caratteristica valgono:
$$\lambda_{1,2} = \frac{-1 \pm \sqrt{1^2 - 4(1)(2)}}{2} = -\frac{1}{2} \pm j\frac{\sqrt{7}}{2}$$
Gli autovalori sono complessi e coniugati con parte reale strettamente negativa:
$$\text{Re}(\lambda_{1,2}) = -\frac{1}{2} < 0$$
**Conclusione:** Il punto di equilibrio $\bar{x}_b = \left(\frac{1}{\sqrt{2}}, 0\right)^T$ è **localmente asintoticamente stabile** (fuoco stabile).

##### c) Valutazione in $\bar{x}_c = \left(-\frac{1}{\sqrt{2}}, 0\right)^T$ (con $u = 1$):
Sostituendo le coordinate:
$$A(\bar{x}_c) = \begin{bmatrix} 0 & -\dfrac{1}{\sqrt{2}} \\[6pt] \dfrac{4}{\sqrt{2}} & -1 \end{bmatrix}$$

Il polinomio caratteristico risulta identico:
$$\det(\lambda I - A) = \lambda(\lambda + 1) - \left(-\frac{4}{2}\right) = \lambda^2 + \lambda + 2 = 0 \implies \lambda_{1,2} = -\frac{1}{2} \pm j\frac{\sqrt{7}}{2}$$
Poiché $\text{Re}(\lambda_{1,2}) = -\frac{1}{2} < 0$:  
**Conclusione:** Il punto di equilibrio $\bar{x}_c = \left(-\frac{1}{\sqrt{2}}, 0\right)^T$ è **localmente asintoticamente stabile** (fuoco stabile).

##### d) Valutazione in $\bar{x}_d = (0, 0)^T$ (con $u = 0$):
Sostituendo l'origine nella matrice Jacobiana:
$$A(\bar{x}_d) = \begin{bmatrix} 0 & 0 \\ 0 & -1 \end{bmatrix}$$
Gli autovalori sono:
$$\lambda_1 = 0, \quad \lambda_2 = -1$$
Poiché è presente un autovalore nullo ($\lambda_1 = 0$) e nessun autovalore a parte reale positiva:
- Il sistema linearizzato è **marginalmente stabile**.
- Il primo metodo di Lyapunov **non consente di trarre conclusioni definitive** sulla stabilità locale del punto di equilibrio per il sistema non lineare (caso critico a zero dominante). Per determinare se l'origine sia stabile o instabile occorre applicare il secondo metodo di Lyapunov (ricerca di una funzione di Lyapunov $V(x)$ definita positiva con $\dot{V}(x) \le 0$) oppure il teorema della varietà centrale.
