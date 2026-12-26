# Archivio Fonti Ridondanti, Originali e Materiali Non-TdS (`context/archive/`)

Questa cartella conserva le fonti originali, le vecchie trascrizioni superate e i materiali non appartenenti alle tracce ufficiali di **Teoria dei Sistemi (TdS)** dopo il consolidamento in `../material/` e la riorganizzazione per anno in [`../exam_papers/`](../exam_papers/README.md), così da mantenere una sola base attiva coerente senza perdere alcun file originale.

## Struttura dell'Archivio

- **`raw_sources/dispense_arena/`** — Tutte le 31 dispense PDF originali del Prof. Paolo Arena (189 pagine di testo ricostruito consolidate in `../material/` + 240 pagine di scansioni originali preservate qui).
- **`raw_sources/02_banca_prove/`** — Tutti gli originali della banca prove (PDF, JPG, `.m`). Le prove TdS sono trascritte per anno in `../exam_papers/<YYYY>/`.
- **`raw_sources/other_raw/`** — File sorgente precedenti (`Libro Giua e Seatzu - Analisi dei sistemi dinamici.pdf` e PDF/PNG singoli ricostruiti): `2024-07-03_appello_1_automatica.pdf`, `2024-07-03_compito_circuito_teoria_dei_sistemi.pdf`, `2026-04-27_itinere_teoria_dei_sistemi.pdf`, `2026-04-27_itinere_teoria_dei_sistemi_foto.png`, `2026-09-15_appello_4_teoria_dei_sistemi.pdf`, `Libro Giua e Seatzu - Analisi dei sistemi dinamici.pdf`.
- **`exam_papers_old_combined_md/`** — Vecchie trascrizioni Markdown parziali, non verificate o con moduli TdS+CA combinati (sostituite dalle trascrizioni TdS per anno in `../exam_papers/`): `2024-07-03_appello_1_automatica.md`, `2024-07-03_compito_circuito_teoria_dei_sistemi.md`, `2024-07-24_appello_2_automatica.md`, `2024-09-11_appello_3_automatica.md` *(unica fonte per il 2024-09-11 TdS, privo di scansione originale)*, `2025-01-20_itinere_teoria_dei_sistemi.md`, `2026-01-16_itinere_1_automatica.md`, `2026-04-27_itinere_teoria_dei_sistemi.md`, `2026-09-15_appello_4_teoria_dei_sistemi.md`.
- **`past_year_material_famoso_mz/`** — Materiale di priorità inferiore del Canale M-Z / Prof. Carlo Famoso (A.A. 2025–2026), sostituito dalle dispense ufficiali del Prof. Paolo Arena in `../material/`: `2026_2027_content_report.md`, `README.md`, `full_content_slides_2025_2026_systems_theory.md`.
- **`svolgimenti/`** — Svolgimenti studenteschi e script MATLAB di riferimento (7 file, spostati da `exam_papers/06_svolgimenti/`):
  - [`2023_01_20_itinere_svolgimento_studentesco.md`](./svolgimenti/2023_01_20_itinere_svolgimento_studentesco.md)
  - [`2023_01_20_esempio_matlab_regolatore_e_osservatore.md`](./svolgimenti/2023_01_20_esempio_matlab_regolatore_e_osservatore.md)
  - [`2022_09_26_appello_svolgimento_studentesco.md`](./svolgimenti/2022_09_26_appello_svolgimento_studentesco.md)
  - [`2021_12_17_itinere_svolgimento_studentesco.md`](./svolgimenti/2021_12_17_itinere_svolgimento_studentesco.md)
  - [`2021-06-21_appello_svolgimento_studentesco.md`](./svolgimenti/2021-06-21_appello_svolgimento_studentesco.md)
  - [`2021_02_21_appello_svolgimento_studentesco.md`](./svolgimenti/2021_02_21_appello_svolgimento_studentesco.md) *(corrisponde all'appello del `21/02/2022`: [`2022-02-21_appello_parte_tds.md`](../exam_papers/2022/2022-02-21_appello_parte_tds.md))*
  - [`2018_11_23_itinere_svolgimento_studentesco.md`](./svolgimenti/2018_11_23_itinere_svolgimento_studentesco.md)
- **`controlli_automatici/`** — Moduli di Controlli Automatici (CA) estratti dalle prove miste/combinate (7 file, spostati da `exam_papers/07_controlli_automatici/`, ciascuno collegato al rispettivo modulo gemello TdS in `../exam_papers/<YYYY>/`):
  - [`2024-09-11_appello_3_ca.md`](./controlli_automatici/2024-09-11_appello_3_ca.md)
  - [`2024-07-24_appello_2_ca.md`](./controlli_automatici/2024-07-24_appello_2_ca.md)
  - [`2024-07-03_appello_1_ca.md`](./controlli_automatici/2024-07-03_appello_1_ca.md)
  - [`2017_07_10_appello_ca.md`](./controlli_automatici/2017_07_10_appello_ca.md)
  - [`2017_06_29_appello_ca.md`](./controlli_automatici/2017_06_29_appello_ca.md)
  - [`2017_06_19_appello_ca.md`](./controlli_automatici/2017_06_19_appello_ca.md)
  - [`2016_12_04_test_ca.md`](./controlli_automatici/2016_12_04_test_ca.md)
- **`predictions/`** — Tracce simulate non ufficiali (3 file, spostati da `exam_papers/predictions/`):
  - [`2027-01-28_predizione_alpha.md`](./predictions/2027-01-28_predizione_alpha.md)
  - [`2027-01-28_predizione_beta.md`](./predictions/2027-01-28_predizione_beta.md)
  - [`2027-01-28_predizione_gamma.md`](./predictions/2027-01-28_predizione_gamma.md)

## File Duplicati Eliminati Definitivamente

- `I PROVA IN ITINERE AUTOMATICA- Ing. Inf. A-L - M-Z -.pdf` (SHA-256 prefix `7399f82f202b`) — duplicato esatto byte-per-byte di [`raw_sources/02_banca_prove/00 Prove di riferimento/2026-01-16 Itinere TdS.pdf`](./raw_sources/02_banca_prove/00%20Prove%20di%20riferimento/2026-01-16%20Itinere%20TdS.pdf).
