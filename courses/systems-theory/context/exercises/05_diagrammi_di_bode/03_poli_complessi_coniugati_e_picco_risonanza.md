# Esercizio: Diagramma di Bode di Sistema del Secondo Ordine Sottosmorzato con Risonanza

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Costituisce la variante d'esame più insidiosa del Problema 2, presente ad esempio nel compito del 31 Gennaio 2024 con termini del tipo $s^2 + \omega_n^2$).*

**Fonti:** `slides/Risoluzione_esercizi_diagrammi_di_Bode.pdf`, `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 14–15)

---

## Esercizio 5.3: Sistema del Secondo Ordine Sottosmorzato con Risonanza

### Testo
Data la funzione di trasferimento:
$$G(s) = \frac{10}{s(s^2 + 0.4s + 1)}$$

Calcolare la pulsazione naturale $\omega_n$, il fattore di smorzamento $\zeta$, il picco di risonanza $M_r$ e la relativa pulsazione di risonanza $\omega_r$, e tracciarne i diagrammi di ampiezza e fase di Bode.

---

### Risoluzione

#### 1. Parametri della Coppia di Poli Complessi e Coniugati
Confrontando il polinomio $s^2 + 0.4s + 1$ con la forma standard $s^2 + 2\zeta \omega_n s + \omega_n^2$:
$$\omega_n^2 = 1 \implies \omega_n = 1\text{ rad/s}$$
$$2\zeta \omega_n = 0.4 \implies \zeta = \frac{0.4}{2 \cdot 1} = 0.2$$

Poiché lo smorzamento è subcritico ($\zeta = 0.2 < \frac{1}{\sqrt{2}} \approx 0.707$), la risposta presenta un **picco di risonanza**.

#### 2. Calcolo del Picco e della Pulsazione di Risonanza
- **Pulsazione di risonanza $\omega_r$:**
  $$\omega_r = \omega_n \sqrt{1 - 2\zeta^2} = 1 \cdot \sqrt{1 - 2(0.2)^2} = \sqrt{1 - 0.08} = \sqrt{0.92} \approx 0.96\text{ rad/s}$$

- **Modulo al picco di risonanza $M_r$ (fattore di amplificazione):**
  $$M_r = \frac{1}{2\zeta \sqrt{1 - \zeta^2}} = \frac{1}{2(0.2)\sqrt{1 - 0.04}} = \frac{1}{0.4 \cdot \sqrt{0.96}} \approx \frac{1}{0.4 \cdot 0.98} \approx 2.55$$
  In decibel:
  $$M_{r,dB} = 20 \log_{10}(2.55) \approx 8.13\text{ dB}$$

#### 3. Tracciamento Asintotico e Reale
- **Polo nell'origine:**
  Pendenza $-20\text{ dB/decade}$, fase $-90^\circ$. A $\omega = 1\text{ rad/s}$ il contributo del numeratore $10$ e del polo dà $20\log_{10}(10) = 20\text{ dB}$.
- **Coppia complessa in $\omega_n = 1\text{ rad/s}$:**
  - Aggiunge una pendenza asintotica di $-40\text{ dB/decade}$ (pendenza complessiva per $\omega > 1$: $-20 - 40 = -60\text{ dB/decade}$).
  - Aggiunge una transizione di fase rapida da $0^\circ$ a $-180^\circ$ centrata su $\omega_n = 1$ (fase globale a $\omega \gg 1$: $-90^\circ - 180^\circ = -270^\circ$).
  - In corrispondenza di $\omega_r \approx 0.96\text{ rad/s}$, il tracciato reale si distacca dall'asintoto elevandosi di $+8.13\text{ dB}$.
