# Archivio Fonti Ridondanti e Originali (`context/archive/`)

Questa cartella conserva le copie originali/superate dopo il consolidamento in `../material/` e `../exam_papers/`, così da mantenere una sola fonte attiva coerente senza perdere alcun file originale.

## Struttura dell'Archivio

- **`raw_sources/dispense_arena/`** — Tutte le 31 dispense PDF originali del Prof. Paolo Arena (189 pagine di testo ricostruito consolidate in `../material/` + 240 pagine di scansioni originali preservate qui).
- **`raw_sources/02_banca_prove/`** — Tutti gli originali della banca prove (PDF, JPG, `.m`). Consolidati in `../exam_papers/`.
- **`raw_sources/other_raw/`** — File sorgente precedenti (`Libro Giua e Seatzu - Analisi dei sistemi dinamici.pdf` e PDF/PNG singoli ricostruiti): `2024-07-03_appello_1_automatica.pdf`, `2024-07-03_compito_circuito_teoria_dei_sistemi.pdf`, `2026-04-27_itinere_teoria_dei_sistemi.pdf`, `2026-04-27_itinere_teoria_dei_sistemi_foto.png`, `2026-09-15_appello_4_teoria_dei_sistemi.pdf`, `Libro Giua e Seatzu - Analisi dei sistemi dinamici.pdf`
- **`exam_papers_old_combined_md/`** — Vecchie trascrizioni Markdown parziali, non verificate o con moduli TdS+CA combinati (sostituite dalle versioni verificate e separate in `../exam_papers/`): `2024-07-03_appello_1_automatica.md`, `2024-07-03_compito_circuito_teoria_dei_sistemi.md`, `2024-07-24_appello_2_automatica.md`, `2024-09-11_appello_3_automatica.md`, `2025-01-20_itinere_teoria_dei_sistemi.md`, `2026-01-16_itinere_1_automatica.md`, `2026-04-27_itinere_teoria_dei_sistemi.md`, `2026-09-15_appello_4_teoria_dei_sistemi.md`
- **`past_year_material_famoso_mz/`** — Materiale di priorità inferiore del Canale M-Z / Prof. Carlo Famoso (A.A. 2025–2026), sostituito dalle dispense ufficiali del Prof. Paolo Arena in `../material/`: `2026_2027_content_report.md`, `README.md`, `full_content_slides_2025_2026_systems_theory.md`

## File Duplicati Eliminati Definitivamente

- `exam_papers/raw/I PROVA IN ITINERE AUTOMATICA- Ing. Inf. A-L - M-Z -.pdf` (SHA-256 prefix `7399f82f202b`) — duplicato esatto byte-per-byte di `raw_sources/02_banca_prove/00 Prove di riferimento/2026-01-16 Itinere TdS.pdf`.
