# Esercizio: Determinazione della Funzione di Trasferimento da Risposta Impulsiva

**Classificazione d'Esame:** `[TIER 2 - STRUMENTO DI CALCOLO]`  
*(Rappresenta la relazione duale fondamentale tra $W(s)$ e la risposta all'impulso $h(t)$, richiesta in ogni Prova d'Esame).*

**Fonti:** `07.md` (p. 11), `slides/2025_12_19_Esercizi_proposti.pdf`

---

## Esercizio 1.9: Determinazione di $W(s)$ da $h(t)$

### Testo
Si consideri un sistema lineare tempo-invariante (LTI) a riposo caratterizzato dalla seguente risposta all'impulso unitario $\delta(t)$:
$$h(t) = (1 - \sin t)\,u(t)$$

Determinare l'espressione analitica esatta della funzione di trasferimento $W(s)$.

---

### Risoluzione

Per definizione, la funzione di trasferimento $W(s)$ di un sistema LTI inizialmente a riposo è la trasformata di Laplace della sua risposta impulsiva $h(t)$:
$$W(s) = \mathcal{L}\{h(t)\} = \frac{Y(s)}{U(s)} \quad \text{con } U(s) = \mathcal{L}\{\delta(t)\} = 1$$

Applicando la trasformata di Laplace termine a termine:
$$\mathcal{L}\{u(t)\} = \frac{1}{s}$$
$$\mathcal{L}\{\sin(t)u(t)\} = \frac{1}{s^2 + 1}$$

Risulta immediatamente:
$$W(s) = \frac{1}{s} - \frac{1}{s^2 + 1} = \frac{(s^2 + 1) - s}{s(s^2 + 1)} = \frac{s^2 - s + 1}{s(s^2 + 1)}$$
