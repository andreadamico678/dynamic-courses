# Esercizio: Diagramma di Bode con Zero Doppio Reale e Polo nell'Origine

**Classificazione d'Esame:** `[TIER 1 - ESAME 100%]`  
*(Rappresenta una variante classica del Problema 2 con zero multiplo e andamento asintotico piatto ad alta frequenza).*

**Fonti:** `slides/Risoluzione_esercizi_diagrammi_di_Bode.pdf`, `slides/2025_12_19_Esercizi_proposti_soluzioni.pdf` (pp. 12–13)

---

## Esercizio 5.2: Sistema con Zero Doppio e Polo Reale Negativo

### Testo
Si consideri la funzione di trasferimento:
$$G(s) = 100 \frac{(s + 1)^2}{s(s + 3)}$$

Tracciare il diagramma asintotico di ampiezza e fase di Bode.

---

### Risoluzione

#### 1. Messa in Forma di Bode
Raccogliamo la costante $3$ al denominatore:
$$s + 3 = 3\left(1 + \frac{s}{3}\right)$$
$$G(s) = 100 \frac{(1 + s)^2}{3s\left(1 + \frac{s}{3}\right)} = \frac{100}{3} \frac{(1 + s)^2}{s\left(1 + \frac{s}{3}\right)} \approx 33.33 \frac{(1 + s)^2}{s\left(1 + \frac{s}{3}\right)}$$

#### 2. Parametri e Singolarità
- **Guadagno di Bode $K_B = \frac{100}{3} \approx 33.33$:**
  $$|K|_{dB} = 20 \log_{10}(33.33) \approx 30.46\text{ dB}, \quad \arg(K) = 0^\circ$$
- **Polo nell'origine ($\nu = 1$):**
  Pendenza $-20\text{ dB/decade}$, passa per $0\text{ dB}$ a $\omega = 1\text{ rad/s}$ (sommato al guadagno vale $+30.46\text{ dB}$ a $\omega = 1$); sfasamento costante $-90^\circ$.
- **Zero doppio reale negativo in $\omega_{z} = 1\text{ rad/s}$ ($m = 2$):**
  Pendenza $+40\text{ dB/decade}$; sfasamento totale $+180^\circ$ ($+90^\circ$ in $\omega = 1$).
- **Polo reale negativo in $\omega_{p} = 3\text{ rad/s}$:**
  Pendenza $-20\text{ dB/decade}$; sfasamento $-90^\circ$ ($-45^\circ$ in $\omega = 3$).

#### 3. Pendenze Risultanti del Modulo
- $\omega < 1$: pendenza $-20\text{ dB/dec}$.
- $1 < \omega < 3$: $-20 + 40 = +20\text{ dB/dec}$.
- $\omega > 3$: $+20 - 20 = 0\text{ dB/dec}$ (asintoto orizzontale ad alta frequenza).

Valore asintotico ad alta frequenza:
$$|G(j\infty)| = \lim_{s\to\infty} 100 \frac{s^2}{s^2} = 100 \implies 20\log_{10}(100) = 40\text{ dB}$$
