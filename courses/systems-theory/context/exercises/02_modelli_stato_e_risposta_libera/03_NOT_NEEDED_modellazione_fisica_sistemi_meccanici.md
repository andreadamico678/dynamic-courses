# [NOT NEEDED] Esercizio: Modellazione Fisica nello Spazio di Stato - Sistema Meccanico a Due Masse

> **[NOT NEEDED FOR WRITTEN EXAM]**  
> **Classificazione:** `[TIER 3 - NON RICHIESTO NELLO SCRITTO]`  
> **Motivazione:** Nei compiti scritti d'esame (Problemi 1, 2, 3, 4) le matrici numeriche $A, B, C$ del sistema sono già fornite nel testo (parametrizzate con le costanti di matricola $a, b$). Non viene richiesto di ricavare le equazioni dinamiche da un diagramma fisico a corpo libero. L'esercizio è utile per l'orale e per la comprensione ingegneristica della derivazione dei modelli di stato da principi primi.

**Fonti:** `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 5–6)

---

## Esercizio 2.2: Sistema Meccanico Masse-Molle-Smorzatori

### Testo
Si consideri il sistema meccanico traslazionale rappresentato schematicamente in figura:

```
          k1             b
 |---/\/\/\/\/\/\----+--[===]--+
 |                   |         |
 |       +----+      |  +----+ |
 |       | M1 |      +->| M2 |-+----> u(t)
 |       +----+         +----+
 |          |              |
 |          v y1           v y2
+----------------------------------->
```

Due masse $M_1$ e $M_2$ sono vincolate a muoversi lungo una guida rettilinea orizzontale priva di attrito con la guida. La massa $M_1$ è collegata a una parete fissa mediante una molla di costante elastica $k_1$. Le masse $M_1$ e $M_2$ sono tra loro collegate tramite uno smorzatore viscoso con coefficiente di attrito $b$. Sulla massa $M_2$ agisce una forza esterna $u(t)$.  
Le uscite di interesse sono le posizioni $y_1(t)$ e $y_2(t)$ delle due masse misurate a partire dalle rispettive posizioni di riposo.

Ricavare la rappresentazione in forma di stato del sistema:
$$\begin{cases}
\dot{x}(t) = Ax(t) + Bu(t) \\
y(t) = Cx(t) + Du(t)
\end{cases}$$

---

### Risoluzione

#### 1. Equazioni Differenziali del Moto (Legge di Newton)
Applichiamo la seconda legge della dinamica $\sum F = M \ddot{y}$ a ciascuna delle due masse:

- **Massa 1 ($M_1$):**
  Sulla massa 1 agiscono:
  - la forza di richiamo elastico della molla: $F_{k1} = -k_1 y_1(t)$;
  - la forza di attrito viscoso esercitata dallo smorzatore, proporzionale alla velocità relativa tra le due masse: $F_b = b(\dot{y}_2(t) - \dot{y}_1(t))$.
  
  Equazione di equilibrio dinamico:
  $$M_1 \ddot{y}_1(t) = -k_1 y_1(t) + b(\dot{y}_2(t) - \dot{y}_1(t))$$
  Riorganizzando:
  $$\ddot{y}_1(t) = -\frac{k_1}{M_1} y_1(t) - \frac{b}{M_1} \dot{y}_1(t) + \frac{b}{M_1} \dot{y}_2(t)$$

- **Massa 2 ($M_2$):**
  Sulla massa 2 agiscono:
  - la reazione viscosa dello smorzatore: $F_{b2} = -b(\dot{y}_2(t) - \dot{y}_1(t))$;
  - la forza esterna applicata: $u(t)$.
  
  Equazione di equilibrio dinamico:
  $$M_2 \ddot{y}_2(t) = -b(\dot{y}_2(t) - \dot{y}_1(t)) + u(t)$$
  Riorganizzando:
  $$\ddot{y}_2(t) = \frac{b}{M_2} \dot{y}_1(t) - \frac{b}{M_2} \dot{y}_2(t) + \frac{1}{M_2} u(t)$$

---

#### 2. Definizione delle Variabili di Stato
Il sistema è del $4^\circ$ ordine (due elementi inerziali del secondo ordine). Scegliamo come variabili di stato le posizioni e le velocità delle due masse:
$$x_1(t) = y_1(t), \quad x_2(t) = \dot{y}_1(t), \quad x_3(t) = y_2(t), \quad x_4(t) = \dot{y}_2(t)$$

Le equazioni cinematiche e dinamiche del primo ordine diventano:
$$\begin{cases}
\dot{x}_1 = x_2 \\
\dot{x}_2 = -\dfrac{k_1}{M_1} x_1 - \dfrac{b}{M_1} x_2 + \dfrac{b}{M_1} x_4 \\
\dot{x}_3 = x_4 \\
\dot{x}_4 = \dfrac{b}{M_2} x_2 - \dfrac{b}{M_2} x_4 + \dfrac{1}{M_2} u(t)
\end{cases}$$

---

#### 3. Rappresentazione Matriciale
Scrivendo in forma vettoriale:
$$\begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \\ \dot{x}_3 \\ \dot{x}_4 \end{bmatrix} = \begin{bmatrix}
0 & 1 & 0 & 0 \\
-\dfrac{k_1}{M_1} & -\dfrac{b}{M_1} & 0 & \dfrac{b}{M_1} \\
0 & 0 & 0 & 1 \\
0 & \dfrac{b}{M_2} & 0 & -\dfrac{b}{M_2}
\end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} + \begin{bmatrix} 0 \\ 0 \\ 0 \\ \dfrac{1}{M_2} \end{bmatrix} u(t)$$

Definendo il vettore delle uscite $y(t) = \begin{bmatrix} y_1(t) \\ y_2(t) \end{bmatrix} = \begin{bmatrix} x_1(t) \\ x_3(t) \end{bmatrix}$:
$$y(t) = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} + \begin{bmatrix} 0 \\ 0 \end{bmatrix} u(t)$$
