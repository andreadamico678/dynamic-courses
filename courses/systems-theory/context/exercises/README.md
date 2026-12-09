# Eserciziario di Teoria dei Sistemi (Modulo di Automatica)

Raccolta modulare completa di tutti gli esercizi svolti estratti dal materiale didattico, dalle slide e dai compiti d'esame del corso di **Automatica - Teoria dei Sistemi** (Prof. P. Arena, Ing. A. Li Noce, Prof. R. Caponetto, Prof. M. Frasca - Università degli Studi di Catania).

---

## Legenda di Utilità per le Prove d'Esame

| Tag | Significato e Rilevanza | Strategia di Studio |
| :--- | :--- | :--- |
| `[TIER 1 - ESAME 100%]` | **Quesito Diretto del Compito Scritto.** Compare sistematicamente nei Problemi 1, 2, 3 o 4 (30/30 punti). | **Priorità Assoluta:** padroneggiare ogni passaggio di calcolo. |
| `[TIER 2 - STRUMENTO]` | **Strumento di Calcolo Indispensabile.** Non è un problema a sé stante, ma è un sotto-passaggio obbligatorio per risolvere il Problema 1 o domande dell'orale. | Da conoscere perfettamente per evitare blocchi nei calcoli d'esame. |
| `[NOT NEEDED - TIER 3]` | **Non Richiesto per la Prova Scritta.** Argomento teorico d'approfondimento o modellazione fisica non presente nei compiti scritti. | Da consultare solo in sede di preparazione dell'esame orale. |

---

## 1. Trasformate e Antitrasformate di Laplace (`01_trasformate_laplace/`)

| File | Titolo / Argomento | Rilevanza d'Esame |
| :--- | :--- | :--- |
| [01_segnali_canonici_e_integrali.md](01_trasformate_laplace/01_segnali_canonici_e_integrali.md) | Trasformate notevoli polinomiali, sinusoidali, esponenziali e integrali nel tempo | `[TIER 2 - STRUMENTO]` |
| [02_NOT_NEEDED_onde_triangolari_e_rampe_tratti.md](01_trasformate_laplace/02_NOT_NEEDED_onde_triangolari_e_rampe_tratti.md) | Segnali geometrici a tratti, onde triangolari e rampe finite con ritardi | `[NOT NEEDED - TIER 3]` |
| [03_traslazioni_temporali_e_derivazione_complessa.md](01_trasformate_laplace/03_traslazioni_temporali_e_derivazione_complessa.md) | Moltiplicazione per $t^n$ nel tempo (derivata in $s$) e sfasamento temporale $u(t-t_0)$ | `[TIER 2 - STRUMENTO]` |
| [04_risposta_forzata_nel_tempo_sistemi_lti.md](01_trasformate_laplace/04_risposta_forzata_nel_tempo_sistemi_lti.md) | Risposta temporale forzata $y(t) = \mathcal{L}^{-1}\{W(s)U(s)\}$ a ingressi armonici ed esponenziali | `[TIER 2 - STRUMENTO]` |
| [05_scomposizione_fratti_semplici_e_ruffini.md](01_trasformate_laplace/05_scomposizione_fratti_semplici_e_ruffini.md) | Decomposizione in fratti semplici con regola di Ruffini e residui di Heaviside | `[TIER 2 - STRUMENTO]` |
| [06_funzione_di_trasferimento_da_risposta_impulsiva.md](01_trasformate_laplace/06_funzione_di_trasferimento_da_risposta_impulsiva.md) | Calcolo di $W(s) = \mathcal{L}\{h(t)\}$ a partire dalla risposta impulsiva | `[TIER 2 - STRUMENTO]` |
| [07_antitrasformate_frazioni_improprie_e_modi_complessi.md](01_trasformate_laplace/07_antitrasformate_frazioni_improprie_e_modi_complessi.md) | Frazioni improprie (comparsa di impulsi $\delta(t)$) e completamento del quadrato | `[TIER 2 - STRUMENTO]` |

---

## 2. Modelli nello Spazio di Stato ed Evoluzione Libera (`02_modelli_stato_e_risposta_libera/`)

| File | Titolo / Argomento | Rilevanza d'Esame |
| :--- | :--- | :--- |
| [01_inversione_matriciale_risolvente.md](02_modelli_stato_e_risposta_libera/01_inversione_matriciale_risolvente.md) | Inversione matriciale $3\times 3$ (cofattori/aggiunta) e formula chiusa $2\times 2$ per $(sI-A)^{-1}$ | `[TIER 1 - ESAME 100%]` *(Prob. 1)* |
| [02_evoluzione_libera_matrice_transizione_stato.md](02_modelli_stato_e_risposta_libera/02_evoluzione_libera_matrice_transizione_stato.md) | Calcolo di $e^{At}x(0)$ con matrice risolvente $\mathcal{L}^{-1}\{(sI-A)^{-1}\}$ e diagonalizzazione spettrale | `[TIER 1 - ESAME 100%]` *(Prob. 1)* |
| [03_NOT_NEEDED_modellazione_fisica_sistemi_meccanici.md](02_modelli_stato_e_risposta_libera/03_NOT_NEEDED_modellazione_fisica_sistemi_meccanici.md) | Modellazione da primi principi: sistema traslazionale a 2 masse, molla e smorzatore | `[NOT NEEDED - TIER 3]` |
| [04_NOT_NEEDED_modellazione_fisica_circuiti_rlc.md](02_modelli_stato_e_risposta_libera/04_NOT_NEEDED_modellazione_fisica_circuiti_rlc.md) | Modellazione circuitale: rete RLC del $4^\circ$ ordine a due maglie con LKT e LKC | `[NOT NEEDED - TIER 3]` |
| [05_NOT_NEEDED_punti_equilibrio_linearizzazione_non_lineare.md](02_modelli_stato_e_risposta_libera/05_NOT_NEEDED_punti_equilibrio_linearizzazione_non_lineare.md) | Punti di equilibrio di sistemi non lineari, matrice Jacobiana e I metodo di Lyapunov | `[NOT NEEDED - TIER 3]` |

---

## 3. Algebra degli Schemi a Blocchi (`03_algebra_degli_schemi_a_blocchi/`)

| File | Titolo / Argomento | Rilevanza d'Esame |
| :--- | :--- | :--- |
| [01_regole_fondamentali_e_anelli_base.md](03_algebra_degli_schemi_a_blocchi/01_regole_fondamentali_e_anelli_base.md) | Connessioni in serie, parallelo sottrattivo, retroazione positiva e parallelo interno | `[TIER 1 - ESAME 100%]` |
| [02_schema_esame_complesso_5_6_blocchi.md](03_algebra_degli_schemi_a_blocchi/02_schema_esame_complesso_5_6_blocchi.md) | Riduzione in forma minima di schemi complessi a 5/6 blocchi con anelli innestati e nodi incrociati | `[TIER 1 - ESAME 100%]` *(Prob. 4)* |

---

## 4. Criterio di Stabilità di Routh (`04_criterio_di_routh/`)

| File | Titolo / Argomento | Rilevanza d'Esame |
| :--- | :--- | :--- |
| [01_casi_regolari_e_primo_elemento_nullo_epsilon.md](04_criterio_di_routh/01_casi_regolari_e_primo_elemento_nullo_epsilon.md) | Tabella triangolare per polinomi regolari e caso singolare del primo elemento nullo ($\varepsilon \to 0^+$) | `[TIER 2 - STRUMENTO]` |
| [02_riga_identicamente_nulla_polinomio_ausiliario.md](04_criterio_di_routh/02_riga_identicamente_nulla_polinomio_ausiliario.md) | Caso singolare della riga nulla, polinomio ausiliario $Q(s)$ e radici simmetriche/immaginarie | `[TIER 2 - STRUMENTO]` |
| [03_stabilita_parametrica_k.md](04_criterio_di_routh/03_stabilita_parametrica_k.md) | Analisi di stabilità al variare del guadagno $k$ e studio del limite di stabilità | `[TIER 2 - STRUMENTO]` |

---

## 5. Diagrammi di Bode (`05_diagrammi_di_bode/`)

| File | Titolo / Argomento | Rilevanza d'Esame |
| :--- | :--- | :--- |
| [01_polo_doppio_origine_e_polo_instabile.md](05_diagrammi_di_bode/01_polo_doppio_origine_e_polo_instabile.md) | Diagrammi asintotici e reali con polo doppio in 0 e singolarità a fase non minima | `[TIER 1 - ESAME 100%]` *(Prob. 2)* |
| [02_zero_doppio_e_polo_reale.md](05_diagrammi_di_bode/02_zero_doppio_e_polo_reale.md) | Diagramma con zero doppio reale negativo e asintoto orizzontale ad alta frequenza | `[TIER 1 - ESAME 100%]` *(Prob. 2)* |
| [03_poli_complessi_coniugati_e_picco_risonanza.md](05_diagrammi_di_bode/03_poli_complessi_coniugati_e_picco_risonanza.md) | Sistemi del secondo ordine sottosmorzati ($\zeta < 1/\sqrt{2}$), pulsazione $\omega_r$ e picco $M_r$ | `[TIER 1 - ESAME 100%]` *(Prob. 2)* |

---

## 6. Controllabilità, Osservabilità e Sintesi del Controllo (`06_controllabilita_osservabilita_e_controllo/`)

| File | Titolo / Argomento | Rilevanza d'Esame |
| :--- | :--- | :--- |
| [01_forma_canonica_kalman_e_sottospazi_osservabilita.md](06_controllabilita_osservabilita_e_controllo/01_forma_canonica_kalman_e_sottospazi_osservabilita.md) | Matrici $\mathcal{M}_c$ e $\mathcal{M}_o$, sottospazi $\mathcal{X}_c, \mathcal{X}_{nc}, \mathcal{X}_o, \mathcal{X}_{no}$, matrice di passaggio $T$ e FcK | `[TIER 1 - ESAME 100%]` *(Prob. 3)* |
| [02_regolatore_lineare_stato_fcc_e_ackermann_2x2.md](06_controllabilita_osservabilita_e_controllo/02_regolatore_lineare_stato_fcc_e_ackermann_2x2.md) | Sintesi del guadagno $K = [k_1 \; k_2]$ per poli coincidenti tramite FCC e Ackermann | `[TIER 1 - ESAME 100%]` *(Prob. 3)* |
| [03_compensatore_dinamico_e_osservatore_luenberger.md](06_controllabilita_osservabilita_e_controllo/03_compensatore_dinamico_e_osservatore_luenberger.md) | Osservatore asintotico di Luenberger, errore di stima, formula di Ackermann duale e principio di separazione | `[TIER 1 - ESAME 100%]` *(Prob. 3)* |
| [04_regolatore_3x3_ackermann_e_poli_dominanti.md](06_controllabilita_osservabilita_e_controllo/04_regolatore_3x3_ackermann_e_poli_dominanti.md) | Regolatore di ordine 3 con polo triplo e con coppia dominante sottosmorzata ($\zeta=0.5, \omega_n=1$) | `[TIER 1 - ESAME 100%]` *(Prob. 3)* |
| [05_regolatore_passaggio_esplicito_fcc.md](06_controllabilita_osservabilita_e_controllo/05_regolatore_passaggio_esplicito_fcc.md) | Sintesi mediante matrice di trasformazione modale $T = \mathcal{M}_c \mathcal{M}_{c,fcc}^{-1}$ | `[TIER 1 - ESAME 100%]` *(Prob. 3)* |
| [06_sistemi_forma_kalman_e_stabilizzabilita.md](06_controllabilita_osservabilita_e_controllo/06_sistemi_forma_kalman_e_stabilizzabilita.md) | Stabilizzabilità di sistemi non completamente controllabili e controllo sul sottosistema ridotto | `[TIER 1 - ESAME 100%]` *(Prob. 3)* |
