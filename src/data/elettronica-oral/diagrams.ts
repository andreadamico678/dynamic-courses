export interface OralDiagram {
  src: string;
  label: string;
}

const BASE = '/dynamic-courses/diagrams/elettronica/';

const d = (file: string, label: string): OralDiagram => ({
  src: `${BASE}${file}`,
  label,
});

export const DIAGRAMS_BY_NODE: Record<string, OralDiagram[]> = {
  // 1. Fisica dei Dispositivi
  'fisica-deriva-resistivita': [
    d('fig-velocity-saturation.svg', 'Velocità di deriva e saturazione'),
  ],
  'fisica-bande': [
    d('fig-energy-bands.svg', 'Modello a bande di energia'),
  ],

  // 2. Diodi
  'diodi-giunzione-iv': [
    d('fig-pn-junction-physics.svg', 'Giunzione p-n e barriera di potenziale'),
  ],
  'diodi-modelli-piccolo-segnale': [
    d('fig-load-line.svg', 'Analisi con retta di carico'),
    d('fig-modelli-diodo-cvd-ac.svg', 'Modello CVD e piccolo segnale'),
  ],
  'diodi-raddrizzatori': [
    d('fig-half-wave-rectifier.svg', 'Raddrizzatore a singola semionda'),
    d('fig-bridge-rectifier.svg', 'Raddrizzatore a ponte di Graetz'),
  ],
  'diodi-zener': [
    d('fig-zener-regulator.svg', 'Regolatore di tensione Zener'),
  ],

  // 3. Transistori MOS
  'mos-condensatore': [
    d('fig-nmos-cross-section.svg', 'Sezione fisica NMOS / struttura MOS'),
  ],
  'mos-triodo-saturazione': [
    d('fig-mosfet-circuit-symbols.svg', 'Simboli circuitali MOSFET'),
    d('fig-mosfet-curves.svg', 'Curve caratteristiche I_D - V_DS'),
  ],
  'mos-capacita': [
    d('fig-mos-parasitic-caps.svg', 'Capacità parassite del MOSFET'),
    d('fig-ft-test-circuit.svg', 'Circuito di prova per f_T'),
  ],
  'mos-polarizzazione': [
    d('fig-bias-three-resistors.svg', 'Polarizzazione a 3 resistori'),
    d('fig-bias-four-resistors.svg', 'Polarizzazione a 4 resistori'),
  ],
  'mos-piccolo-segnale': [
    d('fig-separazione-dc-ac.svg', 'Separazione DC e AC'),
    d('fig-mos-small-signal.svg', 'Modello a π ibrido del MOSFET'),
  ],

  // 4. Amplificatori operazionali
  'opamp-ideale-base': [
    d('fig-opamp-model.svg', 'Modello Op-Amp'),
    d('fig-opamp-virtual-short.svg', 'Corto circuito virtuale'),
    d('fig-inverting-opamp.svg', 'Stadio invertente'),
    d('fig-noninverting-opamp.svg', 'Stadio non invertente'),
  ],
  'opamp-sommatore-sottrattore-dac': [
    d('fig-summing-opamp.svg', 'Sommatore invertente'),
    d('fig-difference-opamp.svg', 'Sottrattore differenziale'),
    d('fig-weighted-dac.svg', 'DAC a pesi binari'),
    d('fig-r2r-dac.svg', 'DAC a scala R-2R'),
  ],
  'opamp-integratore': [
    d('fig-miller-integrator.svg', 'Integratore di Miller e smorzato'),
    d('fig-integrator-bode.svg', 'Diagramma di Bode integratore'),
  ],
  'opamp-non-idealita': [
    d('fig-opamp-finite-gain-inv.svg', 'Invertente con guadagno A_0 finito'),
    d('fig-opamp-feedback-beta.svg', 'Partitore di retroazione β'),
    d('fig-opamp-bode.svg', 'Banda passante e prodotto GBW'),
  ],

  // 5. Elettronica Digitale
  'dig-metriche': [
    d('fig-digital-vtc.svg', 'Curva VTC digitale'),
    d('fig-noise-margins.svg', 'Margini di rumore'),
    d('fig-timing-metrics.svg', 'Tempi di salita, discesa e ritardo'),
    d('fig-cmos-rc-switch-model.svg', 'Modello RC equivalente CMOS'),
  ],
  'dig-inverter': [
    d('fig-cmos-inverter-schematic.svg', 'Schema Inverter CMOS'),
    d('fig-cmos-vtc-regions.svg', 'Cinque regioni VTC dell’Inverter'),
  ],
  'dig-porte-buffer': [
    d('fig-nand-nor-schematics.svg', 'Porte NAND e NOR CMOS'),
    d('fig-complex-gate-cmos.svg', 'Porta logica CMOS complessa'),
    d('fig-tapered-buffer.svg', 'Catena di buffer scalati'),
  ],
  'dig-sequenziali': [
    d('fig-sr-latch.svg', 'Latch SR'),
    d('fig-gated-sr-jk-ff.svg', 'Flip-Flop SR / JK sincronizzati'),
    d('fig-ms-et-jk-ff.svg', 'Architettura Master-Slave / Edge-Triggered'),
    d('fig-shift-register-counter.svg', 'Shift Register e Contatore asincrono'),
  ],
  'dig-memorie': [
    d('fig-memory-matrix-arch.svg', 'Architettura matrice di memoria'),
    d('fig-sram-6t-schematic.svg', 'Cella SRAM 6T'),
    d('fig-dram-1t1c-schematic.svg', 'Cella DRAM 1T-1C'),
    d('fig-rom-nmos-matrix.svg', 'Matrice Mask ROM'),
    d('fig-flash-floating-gate.svg', 'Cella Flash a floating gate'),
  ],

  // 6. Amplificatori a singolo stadio
  'stadi-cs': [
    d('fig-cs-amplifier.svg', 'Amplificatore Common Source'),
    d('fig-cs-small-signal.svg', 'Piccolo segnale Common Source'),
    d('fig-cs-rin-rout.svg', 'R_in e R_out del Common Source'),
  ],
  'stadi-cd': [
    d('fig-cd-amplifier.svg', 'Amplificatore Common Drain'),
    d('fig-cd-small-signal.svg', 'Piccolo segnale Common Drain'),
    d('fig-cd-rout.svg', 'R_out del Common Drain'),
  ],
  'stadi-cg': [
    d('fig-cg-amplifier.svg', 'Amplificatore Common Gate'),
    d('fig-cg-small-signal.svg', 'Piccolo segnale Common Gate'),
    d('fig-cg-norton.svg', 'Pilotaggio Norton (Common Gate)'),
  ],
  'stadi-risposta-frequenza': [
    d('fig-cs-sctc.svg', 'Metodo SCTC (f_L)'),
    d('fig-cs-octc-schematic.svg', 'Metodo OCTC (f_H)'),
    d('fig-miller-theorem.svg', 'Teorema di Miller'),
    d('fig-bode-response.svg', 'Risposta in frequenza completa'),
  ],
};
