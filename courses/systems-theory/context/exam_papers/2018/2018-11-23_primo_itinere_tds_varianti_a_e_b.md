# Prima Prova in Itinere TdS — Varianti A e B (23/11/2018)

- **Data:** 2018-11-23
- **Tipo:** `Prova in itinere`
- **Corso:** Automatica — Teoria dei Sistemi (TdS)
- **Fonte originale:** [2018-11-23 Primo itinere TdS - varianti A e B.pdf](../../archive/raw_sources/02_banca_prove/01%20Altre%20prove%20in%20itinere/2018-11-23%20Primo%20itinere%20TdS%20-%20varianti%20A%20e%20B.pdf)
- **Verifica visiva:** Verificato visivamente su pagina/e ad alta risoluzione dell'originale (2 pagine).

---

## Variante A — AUTOMATICA - Modulo Teoria dei Sistemi - I prova in Itinere - A (23 Novembre 2018)

**1) (Punti 3)** Dato il sistema con funzione di trasferimento:

$$
G(s) = \frac{3s^2 + 8s + 6}{(s + 1)(s + 2)^2}
$$

determinare la risposta all'impulso di Dirac con ritardo finito $\delta(t - 1)$ nel dominio del tempo.

**2) (Punti 6)** Tracciare i diagrammi di Bode per il seguente sistema:

$$
G(s) = \frac{(s^2 + 100)}{s^2(s + 1)}
$$

**3) (Punti 3)** Ridurre in forma minima il seguente schema a blocchi:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 205" width="540" height="205" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-it-a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input R to summing junction 1 -->
  <text x="20" y="45" font-family="serif" font-size="18" fill="#111827">R</text>
  <line x1="40" y1="40" x2="88" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <text x="72" y="30" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <!-- Summing junction 1 -->
  <circle cx="100" cy="40" r="10" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <line x1="110" y1="40" x2="148" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <!-- Block G1 -->
  <rect x="150" y="22" width="56" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="178" y="46" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">G₁</text>
  <!-- G1 to G2 -->
  <line x1="206" y1="40" x2="298" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <circle cx="248" cy="40" r="3" fill="#111827"/>
  <!-- Block G2 -->
  <rect x="300" y="22" width="56" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="328" y="46" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">G₂</text>
  <!-- Output Y -->
  <line x1="356" y1="40" x2="478" y2="40" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <circle cx="430" cy="40" r="3" fill="#111827"/>
  <text x="492" y="46" font-family="serif" font-size="18" fill="#111827">Y</text>
  <!-- Branch down through G3 to summing junction 2 -->
  <line x1="248" y1="40" x2="248" y2="76" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <rect x="223" y="78" width="50" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="248" y="100" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">G₃</text>
  <line x1="248" y1="112" x2="248" y2="148" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <text x="260" y="140" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <!-- Summing junction 2 -->
  <circle cx="248" cy="160" r="10" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <!-- Feedback from output through H2 -->
  <polyline points="430,40 430,160 398,160" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <rect x="342" y="143" width="54" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="369" y="166" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">H₂</text>
  <line x1="342" y1="160" x2="260" y2="160" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <text x="264" y="182" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <!-- From summing junction 2 through H1 to summing junction 1 -->
  <line x1="238" y1="160" x2="208" y2="160" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <rect x="152" y="143" width="54" height="34" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="179" y="166" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">H₁</text>
  <polyline points="152,160 100,160 100,52" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-a)"/>
  <text x="80" y="75" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
</svg>

**4) (Punti 3)** Ricavare il modello in forma di stato del seguente sistema:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 185" width="520" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-m-a" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <!-- Fixed outer frame (left wall, floor, right wall) -->
  <polyline points="40,25 40,160 480,160 480,25" fill="none" stroke="#111827" stroke-width="2.5"/>
  <!-- Spring K1 -->
  <polyline points="40,108 55,108 62,98 70,118 78,98 86,118 93,108 108,108" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="74" y="88" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">K₁</text>
  <!-- Mass M1 with wheels -->
  <rect x="108" y="82" width="84" height="52" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="114" text-anchor="middle" font-family="serif" font-size="18" fill="#111827">M₁</text>
  <circle cx="130" cy="147" r="12" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="170" cy="147" r="12" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <!-- Force F1 -->
  <line x1="192" y1="82" x2="192" y2="38" stroke="#111827" stroke-width="2"/>
  <line x1="192" y1="44" x2="225" y2="44" stroke="#111827" stroke-width="2" marker-end="url(#arr-m-a)"/>
  <text x="232" y="42" font-family="serif" font-size="16" fill="#111827">F₁</text>
  <!-- Damper B (top between M1 and M2) -->
  <line x1="192" y1="95" x2="236" y2="95" stroke="#111827" stroke-width="1.8"/>
  <line x1="236" y1="85" x2="236" y2="105" stroke="#111827" stroke-width="2"/>
  <polyline points="228,82 246,82 246,108 228,108" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="246" y1="95" x2="296" y2="95" stroke="#111827" stroke-width="1.8"/>
  <text x="244" y="74" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">B</text>
  <!-- Spring K2 (bottom between M1 and M2) -->
  <polyline points="192,122 214,122 221,113 229,131 237,113 245,131 253,113 260,122 296,122" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="255" y="148" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">K₂</text>
  <!-- Mass M2 with wheels -->
  <rect x="296" y="82" width="84" height="52" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="338" y="114" text-anchor="middle" font-family="serif" font-size="18" fill="#111827">M₂</text>
  <circle cx="318" cy="147" r="12" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="358" cy="147" r="12" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <!-- Force F2 -->
  <line x1="380" y1="82" x2="380" y2="38" stroke="#111827" stroke-width="2"/>
  <line x1="380" y1="44" x2="413" y2="44" stroke="#111827" stroke-width="2" marker-end="url(#arr-m-a)"/>
  <text x="420" y="42" font-family="serif" font-size="16" fill="#111827">F₂</text>
  <!-- Spring K3 -->
  <polyline points="380,108 398,108 405,98 413,118 421,98 429,118 437,98 444,108 480,108" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="430" y="88" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">K₃</text>
</svg>

**NOTA**
**1) IL TESTO VA CONSEGNATO ASSIEME ALL'ELABORATO**

| Campi anagrafici | |
| :--- | :--- |
| Nome | `____________________` |
| Cognome | `____________________` |
| Matricola | `____________________` |

---

## Variante B — AUTOMATICA - Modulo Teoria dei Sistemi - I prova in Itinere - B (23 Novembre 2018)

**1) (Punti 3)** Dato il sistema con funzione di trasferimento:

$$
G(s) = \frac{2 - s^2}{s^2 + 2s + 1}
$$

determinare la risposta all'esponenziale con ritardo finito $e^{-2(t-1)}u(t - 1)$ nel dominio del tempo.

**2) (Punti 6)** Tracciare i diagrammi di Bode per il seguente sistema:

$$
G(s) = \frac{100(1 - s^2)}{s(s + 10)}
$$

**3) (Punti 3)** Ridurre in forma minima il seguente schema a blocchi:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 225" width="560" height="225" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-it-b" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <!-- Input R to summing junction 1 -->
  <text x="18" y="96" font-family="serif" font-size="18" fill="#111827">R</text>
  <line x1="38" y1="90" x2="80" y2="90" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <text x="64" y="80" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <!-- Summing junction 1 -->
  <circle cx="92" cy="90" r="10" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <line x1="102" y1="90" x2="136" y2="90" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <!-- Block G1 -->
  <rect x="138" y="72" width="56" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="166" y="96" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">G₁</text>
  <!-- G1 to summing junction 2 -->
  <line x1="194" y1="90" x2="246" y2="90" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <circle cx="220" cy="90" r="3" fill="#111827"/>
  <text x="232" y="108" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <!-- Summing junction 2 -->
  <circle cx="258" cy="90" r="10" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <line x1="268" y1="90" x2="300" y2="90" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <!-- Block G2 -->
  <rect x="302" y="72" width="56" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="330" y="96" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">G₂</text>
  <!-- G2 to summing junction 3 -->
  <line x1="358" y1="90" x2="416" y2="90" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <circle cx="386" cy="90" r="3" fill="#111827"/>
  <text x="404" y="80" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <!-- Summing junction 3 -->
  <circle cx="428" cy="90" r="10" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <!-- Output Y -->
  <line x1="438" y1="90" x2="495" y2="90" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <text x="510" y="96" font-family="serif" font-size="18" fill="#111827">Y</text>
  <!-- Upper feedforward branch through H0 -->
  <polyline points="220,90 220,34 268,34" fill="none" stroke="#111827" stroke-width="2"/>
  <rect x="268" y="16" width="56" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="296" y="40" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">H₀</text>
  <polyline points="324,34 428,34 428,78" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <text x="440" y="72" font-family="sans-serif" font-size="15" font-weight="700" fill="#111827">+</text>
  <!-- Feedback path from after G2 through H1 and H2 -->
  <polyline points="386,90 386,184 360,184" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <rect x="304" y="166" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="331" y="190" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">H₁</text>
  <!-- From H1 to H2 and inner feedback up to summing junction 2 -->
  <line x1="304" y1="184" x2="226" y2="184" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <circle cx="258" cy="184" r="3" fill="#111827"/>
  <line x1="258" y1="184" x2="258" y2="102" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <text x="270" y="124" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
  <!-- Block H2 to summing junction 1 -->
  <rect x="170" y="166" width="54" height="36" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="197" y="190" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">H₂</text>
  <polyline points="170,184 92,184 92,102" fill="none" stroke="#111827" stroke-width="2" marker-end="url(#arr-it-b)"/>
  <text x="72" y="122" font-family="sans-serif" font-size="18" font-weight="700" fill="#111827">−</text>
</svg>

**4) (Punti 3)** Ricavare il modello in forma di stato del seguente sistema:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 185" width="520" height="185" style="max-width:100%;height:auto">
  <rect width="100%" height="100%" fill="#ffffff" rx="6"/>
  <defs>
    <marker id="arr-m-b" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#111827"/>
    </marker>
  </defs>
  <!-- Fixed outer frame -->
  <polyline points="40,25 40,160 480,160 480,25" fill="none" stroke="#111827" stroke-width="2.5"/>
  <!-- Spring K1 -->
  <polyline points="40,108 55,108 62,98 70,118 78,98 86,118 93,108 108,108" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="74" y="88" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">K₁</text>
  <!-- Mass M1 with wheels -->
  <rect x="108" y="82" width="84" height="52" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="150" y="114" text-anchor="middle" font-family="serif" font-size="18" fill="#111827">M₁</text>
  <circle cx="130" cy="147" r="12" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="170" cy="147" r="12" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <!-- Force F1 -->
  <line x1="192" y1="82" x2="192" y2="38" stroke="#111827" stroke-width="2"/>
  <line x1="192" y1="44" x2="225" y2="44" stroke="#111827" stroke-width="2" marker-end="url(#arr-m-b)"/>
  <text x="232" y="42" font-family="serif" font-size="16" fill="#111827">F₁</text>
  <!-- Spring K2 between M1 and M2 -->
  <polyline points="192,108 214,108 221,98 229,118 237,98 245,118 253,98 260,108 296,108" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="244" y="88" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">K₂</text>
  <!-- Mass M2 with wheels -->
  <rect x="296" y="82" width="84" height="52" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <text x="338" y="114" text-anchor="middle" font-family="serif" font-size="18" fill="#111827">M₂</text>
  <circle cx="318" cy="147" r="12" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <circle cx="358" cy="147" r="12" fill="#ffffff" stroke="#111827" stroke-width="2"/>
  <!-- Force F2 -->
  <line x1="380" y1="82" x2="380" y2="38" stroke="#111827" stroke-width="2"/>
  <line x1="380" y1="44" x2="413" y2="44" stroke="#111827" stroke-width="2" marker-end="url(#arr-m-b)"/>
  <text x="420" y="42" font-family="serif" font-size="16" fill="#111827">F₂</text>
  <!-- Spring K3 (top between M2 and right wall) -->
  <polyline points="380,96 398,96 405,86 413,106 421,86 429,106 437,86 444,96 480,96" fill="none" stroke="#111827" stroke-width="1.8"/>
  <text x="430" y="78" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">K₃</text>
  <!-- Damper B (bottom between M2 and right wall) -->
  <line x1="380" y1="126" x2="424" y2="126" stroke="#111827" stroke-width="1.8"/>
  <line x1="424" y1="116" x2="424" y2="136" stroke="#111827" stroke-width="2"/>
  <polyline points="416,113 434,113 434,139 416,139" fill="none" stroke="#111827" stroke-width="1.8"/>
  <line x1="434" y1="126" x2="480" y2="126" stroke="#111827" stroke-width="1.8"/>
  <text x="426" y="154" text-anchor="middle" font-family="serif" font-size="16" fill="#111827">B</text>
</svg>

**NOTA**
**1) IL TESTO VA CONSEGNATO ASSIEME ALL'ELABORATO**

| Campi anagrafici | |
| :--- | :--- |
| Nome | `____________________` |
| Cognome | `____________________` |
| Matricola | `____________________` |
