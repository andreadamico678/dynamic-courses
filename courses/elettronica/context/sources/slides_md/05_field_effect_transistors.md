# 05 Field-effect transistors


---
## Slide 1: Electronics

   Field-effect transistors
prof. ing. Gianluca Giustolisi
  Academic Year 2026/2027
      (ver. September 30, 2026)

---
## Slide 2: Outline

   1 Characteristic of the MOS capacitor
   2 The NMOS transistor
   3 The PMOS transistor
   4 MOSFET circuits symbols
   5 CMOS technology
   6 Capacitances in MOS transistors
   7 MOSFET SPICE model
   8 MOSFET limitations and second-order effects
   9 MOS transistor layout
   10 Biasing the MOS transistor

---
## Slide 3: Characteristic of the MOS capacitor


---
## Slide 4: Characteristic of the MOS capacitor

      MOSFET stands for for Metal-Oxide-Semiconductor Field-Effect Transistor
      At the heart of the MOSFET is the MOS capacitor structure
      The top electrode (gate) is formed of a low-resistivity material (i.e., aluminum or
      polycrystalline silicon)
      The substrate (body) is the semiconductor region (p- or n-type) that acts as the
      second electrode of the capacitor
      A thin insulating layer, typically silicon dioxide (SiO2 or, simply, oxide), isolates
      the gate from the substrate
      The region just below the silicon-oxide interface is also known as the MOS surface

---
## Slide 5: Characteristic of the MOS capacitor

Accumulation region
         For a large negative bias on the gate with respect to the substrate the MOS
         capacitor is in accumulation region
         The large negative charge on the metallic gate is balanced by positively charged
         holes attracted to the surface (Si-SiO2 interface) thus forming a charge sheet
         The hole density at the surface exceeds that which is present in the original p-type
         substrate, and the surface is said to be operating in accumulation
         The bottom plate of the capacitor is placed at the MOS surface

---
## Slide 6: Characteristic of the MOS capacitor

Depletion region
          When the gate voltage is increased slowly and becomes slightly positive, holes are
          repelled from the surface
          The silicon region beneath the oxide is depleted of free carriers
          The positive charge on the gate electrode is balanced by the negative charge of
          the ionized acceptor atoms in the depletion layer of width, Wd
          This condition is called depletion and the device is in depletion region
          The bottom plate of the capacitor is placed at a distance Wd below the MOS
          surface

---
## Slide 7: Characteristic of the MOS capacitor

Inversion region
           As VG increases further, electrons are attracted to the surface
           At VG > VTN , the electron density at the surface exceeds the hole density and the
           surface inverts from p-type to an n-type shallow inversion layer, or inversion region
           The positive charge in the gate is balanced by the negative charge in both the
           inversion layer (free electrons) and in the depletion layer (ionized acceptor charge)
           The voltage VTN is called threshold voltage
           The bottom plate of the capacitor is due to the inversion layer and is placed at
           the MOS surface

---
## Slide 8: Characteristic of the MOS capacitor

Low-frequency capacitance-voltage (C-V) characteristics for a MOS capacitor
          At VG ≪ VTN , the surface is in accumulation, the capacitance is high and
          determined by the oxide thickness
          As VG increases, the depletion layer increases the separation between the
          capacitor plates and C decreases
          When VG > VTN , the inversion layer forms and the capacitance rapidly increases
          back to the value determined by the oxide layer thickness
          The total capacitance can be modeled as the series of the fixed oxide capacitance,
            ′′ , and the voltage dependent depletion-layer capacitance, C
          Cox                                                             d

---
## Slide 9: The NMOS transistor


---
## Slide 10: The NMOS transistor

From the MOS capacitor to the NMOS transistor
         An NMOSFET is formed by adding two heavily doped n-type (n+ ) diffusions
         The n+ diffusions provide a supply of electrons that can readily move under the
         gate to form the inversion layer
         The inversion layer is the transistor channel and is controlled by VG
         The device dimensions are the width (W ) and the length (L)

---
## Slide 11: The NMOS transistor

      The central region is the MOS capacitor whose top electrode is the gate (G)
      The two n+ regions, namely source (S) and drain (D), are formed in the p-type
      substrate and aligned with the gate edge
      The fourth terminal is the substrate terminal, or body (B)
      With respect to the source, the drain is the terminal with the higher potential
      The S and D form two parasitic pn junctions with the bulk
      The bulk must be biased at the lower voltage to reverse bias the two pn junctions
                                                                            D
                                                                                iD
                                                                    G                B
                                                                            S

---
## Slide 12: The NMOS transistor

Qualitative i-v behavior
           It is apparent that, due to the presence of the oxide, iG = 0 and that, if the two
           parasitic pn junctions are reverse biased, also iB = 0
           If a current exists, it must flow from the drain (higher potential) to the source
           (lower potential)
           For VGS ≪ VTN , back-to-back pn junctions exist between the source and drain,
           and only a small leakage current can flow between these two terminals

---
## Slide 13: The NMOS transistor

Qualitative i-v behavior
           For VGS near but still below threshold, a depletion region forms beneath the gate
           and merges with the depletion regions of the source and drain
           The depletion region is devoid of free carriers, so a current still does not appear
           between the source and drain

---
## Slide 14: The NMOS transistor

Qualitative i-v behavior
           When VGS > VTN an inversion layer of electrons connects the n+ source region to
           the n+ drain
           A resistive connection, the channel, exists between the source and drain terminals
           If a positive voltage is now applied between the drain and source terminals,
           electrons in the channel will drift in the electric field, creating a current between
           the two terminals

---
## Slide 15: The NMOS transistor

Qualitative i-v behavior
           In the NMOS transistor, the current enters the drain terminal, travels down the
           channel, and exits the source terminal
                                                iD = iS
           A channel must be induced by the applied gate voltage for conduction to occur
           Since the gate voltage “enhances” the channel conductivity this type of MOS
           transistor is an enhancement-mode device

---
## Slide 16: The NMOS transistor

Current in the triode region
      The drain current, iD , can be determined
      by considering the transport of charge in
      the channel
      The channel extends from the source
      (x = 0) to the drain (x = L)
      The voltage in the channel, v (x), goes
      from v (0) = 0 to v (L) = vDS
      We define vox (x) as the voltage difference
      between the gate and a generic point x in
      the channel
                    vox (x) = vGS − v (x)
      Observe that vox (0) = vGS and
      vox (L) = vGS − vDS = vGD

---
## Slide 17: The NMOS transistor

Current in the triode region
      The electron charge per unit
      length (C/cm) at any point in the channel
      is given by
             Q ′ (x) = −WCox
                          ′′
                             [vox (x) − VTN ]
      for vox (x) ≥ VTN
        ′′ is the oxide capacitance per unit area
      Cox
      (F/cm2 ), defined by
                         ′′
                        Cox = ϵox /Tox
      where ϵox is the oxide permittivity (F/cm)
      and Tox is the oxide thickness (cm)
      For SiO2 , ϵox = 3.9 ϵ0 , where
      ϵ0 = 8.854 · 10−14 F/cm.

---
## Slide 18: The NMOS transistor

Current in the triode region
      In the portion of channel between x and
      x + dx, the current is
                            dQ(x)   Q ′ (x)dx
                   i(x) =         =
                             dt         dt
                         = Q ′ (x)ux (x)
      being ux the velocity of electrons in the
      channel1
      Velocity ux is determined by the electron
      mobility and the transverse electric field in
      the channel
                        ux (x) = −µn Ex (x)
        1
            Since v is used for voltage, we use u for the carrier velocity.

---
## Slide 19: The NMOS transistor

Current in the triode region
          Substituting Q ′ (x) and ux (x) into i(x), we obtain
                               i(x) = Q ′ (x)ux (x) = WCox
                                                        ′′
                                                           [vox (x) − VTN ] µn Ex (x)
          Considering that
                                               vox (x) = vGS − v (x)
                                                               dv (x)
                                                  Ex (x) = −
                                                                dx
          we have
                                              ′′                    dv (x)
                                  i(x) = −µn Cox W [vGS − v (x) − VTN ]
                                                                      dx
          Integrating both members between x = 0 and x = L, leads to
                       Z L             Z vDS
                                                 ′′
                           i(x) dx = −       µn Cox W [vGS − v (x) − VTN ] dv (x)
                           0                  0

---
## Slide 20: The NMOS transistor

Current in the triode region
            Because there is no mechanism to lose current as it goes down the channel, the
            current must be equal to the same value at every point x in the channel, that is2
                                                     i(x) = −iD
                                                                         RL
            The integral in the left-hand side of the equation becomes 0 i(x) dx = −iD L and
            the drain current results
                                             Z vDS
                                        ′′ W
                              iD = µn Cox           [vGS − v (x) − VTN ] dv (x)
                                           L 0
            Solving the integral leads to the i-v relationship in the triode region3
                                            ′′ W                   vDS 
                                                  
                                  iD = µn Cox       vGS − VTN −          vDS
                                               L                    2
        2
         Note that i(x) and iD have opposite directions.
        3
         The triode region is also referred to as the “linear region”. This can originate confusion with the
     concept of linear amplification.

---
## Slide 21: The NMOS transistor

Current in the triode region
          The value of µn Cox′′ is fixed for a given technology and cannot be changed by the
          circuit designer (it is a process parameter)
          For circuit analysis and design purposes, we use
                                           W              vDS 
                                iD = Kn′       vGS − VTN −       vDS
                                           L                2
          or just                                    vDS 
                                  iD = Kn vGS − VTN −       vDS
                                                       2
          where Kn′ = µn Cox
                          ′′ and K = µ C ′′ W
                                  n   n ox L
          Both Kn′ and Kn are called transconductance parameter (A/V2 )

---
## Slide 22: The NMOS transistor

Current in the triode region
          The triode region is a region of operation in which a resistive channel directly
          connects the source and drain
          This resistive connection will exist as long as the voltage across the oxide exceeds
          the threshold voltage at every point in the channel
                                 vox (x) = vGS − v (x) ≥ VTN    for 0 ≤ x ≤ L
          The voltage in the channel is maximum at the drain end where v (L) = vDS and,
          consequently, the triode region is maintained as long as
                                         vDS ≤ vGS − VTN = vDSAT
          More precisely, in the triode region, we have
                                W              vDS 
                     iD = Kn′       vGS − VTN −       vDS      for 0 ≤ vDS ≤ vGS − VTN
                                L                2

---
## Slide 23: Exercises

       Calculate Kn′ for a transistor with µn = 500 cm2 /Vs and Tox = 25 nm.
       [Answer: 69.1 µA/V2 ]
       An NMOS transistor has Kn′ = 50 µA/V2 . What is the value of Kn if W = 20 µm,
       L = 1 µm? If W = 60 µm, L = 3 µm? If W = 10 µm, L = 0.25 µm?
       [Answers: 1000 µA/V2 ; 1000 µA/V2 ; 2000 µA/V2 ]
       Calculate the drain current in an NMOS transistor for VGS = 0, 1 V, 2 V, and 3 V,
       with VDS = 0.1 V, if W = 10 µm, L = 1 µm, VTN = 1.5 V, and Kn′ = 25 µA/V2 .
       What is the value of Kn ?
       [Answers: 0; 0; 11.3 µA; 36.3 µA; 250 µA/V2 ]

---
## Slide 24: The NMOS transistor

On resistance
      The output characteristics for the MOS
      transistor are graphs of drain current, iD ,
      as a function of drain-source voltage, vDS ,
      in the common-source configuration
      A family of curves is generated
      corresponding to a different value of
      gate-source voltage vGS (parameter)
                           iD
                                vDS
                vGS

---
## Slide 25: The NMOS transistor

On resistance
      Close to vDS ≈ 0, the output
      characteristics appear to be a family of
      nearly straight lines
      For small drain-source voltages such that
      vDS /2 ≪ vGS − VTN , we have
                     ′′     W
            iD ≈ µn Cox       (vGS − VTN ) vDS
                            L
      The drain-source output port behaves like
      a resistor whose value can be controlled by
      the gate-source voltage
                "                 #−1
                     ∂iD                           1
      Ron =                             =
                    ∂vDS vDS =0             Kn (VGS − VTN )

---
## Slide 26: Exercise

       Calculate the on-resistance of an NMOS transistor for VGS = 2 V and VGS = 5 V
       if VTN = 1 V and Kn = 250 µA/V2 . What value of VGS is required for an
       on-resistance of 2 kΩ?
       [Answers: 4 kΩ; 1 kΩ; 3 V]

---
## Slide 27: The NMOS transistor

Saturation of the i-v characteristic
        The triode region is maintained as
        long as the channel directly connects
        the source to the drain, that is for
        vDS ≤ vGS − VTN
        As the drain voltage increases above
        the triode region limit
        (vDS > vGS − VTN ), the current does
        not continue to increase, but instead
        saturates at a constant value
        For vDS > vGS − VTN , the transistor
        enters the saturation region

---
## Slide 28: The NMOS transistor

Saturation of the i-v characteristic
        The first figure depicts the MOS
        transistor in the triode region, where
        the channel connects the source to the
        drain
        In the second figure, the value of vDS
        has increased to vDS = vGS − VTN , for
        which the channel just disappears at
        the drain
        In this second situation we are at the
        edge between the triode and the
        saturation region

---
## Slide 29: The NMOS transistor

Saturation of the i-v characteristic
           Increasing further vDS causes the channel region to be pinched-off before reaching
           the drain end of the channel
           The voltage at the pinch-off point in the channel is
                                vGS − v (xpo ) = VTN   or   v (xpo ) = vGS − VTN
           This voltage drop across the channel forces the drain current, even if the drain is
           no more connected to the channel

---
## Slide 30: The NMOS transistor

Mathematical model in the saturation region
          At the edge between the triode and the saturation region, we have that
          vDS = vGS − VTN and the i-v equation in the triode region continues to hold
          Substituting this value of vDS into the i-v relationship in the triode regione, yields
                                            Kn′ W
                                          iD =    (vGS − VTN )2
                                            2 L
          Since any increment in vDS does non change the drain current, we can assume
          that this expression is valid for
                                         vDS ≥ vGS − VTN = vDSAT

---
## Slide 31: The NMOS transistor

Mathematical model in the saturation region
          The figure shows the behavior of the individual triode and saturation region
          equations
          The triode region expression defines an inverted parabola but it does not represent
          a valid model for VDS > VGS − VTN
                 In the triode region
                 W              vDS 
      iD = Kn′       vGS − VTN −       vDS
                 L                2
             In the saturation region
                   Kn′ W
            iD =         (vGS − VTN )2
                   2 L

---
## Slide 32: The NMOS transistor

Channel-length modulation
          In the saturation region, iD increases slightly as vDS increases
          The channel pinches off before it makes contact with the drain and the actual
          channel length is L = LM − ∆L
          L decreases at the increasing of vDS , leading to the following
                            Kn′ W                K′ W
                     iD =         (vGS − VTN )2 = n    (vGS − VTN )2 (1 + λvDS )
                            2 L                   2 LM
          where λ is the channel-length modulation parameter
                                                          1
                                                     λ∝       ;   0 V−1 ≤ λ ≤ 0.2 V−1
                                                          L

---
## Slide 33: The NMOS transistor

Body effect
          With vSB = 0, the MOS behaves as a three-terminal device
          When the bulk and source are connected to different voltages (so that vSB ̸= 0)
          the threshold voltage, VTN , is affected
          This effect is called body effect and is modeled by
                                                 p            p     
                                VTN = VT 0 + γ      vSB + 2ϕF − 2ϕF
                                             VT 0   zero-substrate-bias value
                                                    for VTN (V)
                                             γ      body-effect parameter (V1/2 )
                                             2ϕF    surface potential parameter (V)

---
## Slide 34: The NMOS transistor

MOS large-signal model in the saturation region
          A commonly used graphical format is the transfer characteristic that plots iD
          versus vGS for a fixed vDS
                             Kn′ W
                      iD =         (vGS − VTN )2   for vGS ≥ VTN and vDS ≥ vDSAT
                             2 L
           Enhancement-mode devices have
           VTN > 0
           Depletion-mode devices have
           VTN < 0

---
## Slide 35: The NMOS transistor

MOS large-signal model in the saturation region
          The model for a MOS transistor in the saturation region is represented by a
          voltage-controlled current generator connected between drain and source
          The controlling variable is the gate-source voltage
                             Kn′ W
                      iD =         (vGS − VTN )2      for vGS ≥ VTN and vDS ≥ vDSAT
                             2 L
                                                  D       G               D
                                    iD
                             G
                                              vDS             vGS     iD vDS
                         vGS
                                    S                            S

---
## Slide 36: The NMOS transistor

MOS small-signal model in the saturation region
          The small signal-model stems from the Taylor expansion of iD (vGS , vDS , vSB )
          around the Q-point, given that
                                       Kn′ W
                                    iD =      (vGS − VTN )2 (1 + λvDS )
                                        2 L                            
                                                 p               p
                                 VTN = VT 0 + γ    vSB + 2ϕF − 2ϕF
          The Taylor expansion leads to the following small-signal expression in compact
          form
                                ∂iD              ∂iD             ∂iD
                         id =          · vgs +         · vds +          · vsb
                              ∂vGS Q            ∂vDS Q          ∂vSB Q
          The small-signal drain current is the sum of three voltage-controlled current
          sources

---
## Slide 37: The NMOS transistor

MOS small-signal model in the saturation region
                                  ∂iD            ∂iD            ∂iD
                          id =          · vgs +        · vds +        · vsb
                                 ∂vGS Q         ∂vDS Q         ∂vSB Q
                        G                                           id    D
                             vgs                                         vds
                         S
                             vsb
                         B
          Note that the current generator driven by vds is connected between drain and
          source, so this is a resistor

---
## Slide 38: The NMOS transistor

MOS small-signal model in the saturation region
                         ∂iD
                  gm =                       MOSFET transconductance
                        ∂vGS Q
                            ∂iD
                  gmb = −                    MOSFET body-effect transconductance
                           ∂vSB Q
                        "        #−1
                           ∂iD
                  ro =                       MOSFET intrinsic resistance
                          ∂vDS Q
                           G                                      id       D
                                vgs          gmvgs     gmbvsb    ro        vds
                                       S

---
## Slide 39: The NMOS transistor

MOSFET transconductance gm
         The transconductance, gm , of a MOS device relates the change in drain current to
         a change in gate-source voltage
         Neglecting λvDS ≪ 1, for a Q-point in the saturation region we have
                                ∂iD       ∂ Kn′ W
                         gm =         =            (vGS − VTN )2 =
                               ∂vGS Q   ∂vGS 2 L                Q
                                  W                  2ID
                             = Kn′ (VGS − VTN ) =
                                  L               VGS − VTN
         An alternative and commonly used form for gm can be found considering that
                                                   s
                                                       ID
                                    VGS − VTN = K ′
                                                           n W
                                                          2 L
         so that                               r
                                                        W
                                        gm =     2Kn′     ID
                                                        L

---
## Slide 40: The NMOS transistor

MOSFET body-effect transconductance gmb
         The transconductance, gmb , of a MOS device relates the change in drain current
         to a change in source-bulk voltage
         Neglecting λvDS ≪ 1, for a Q-point in the saturation region we have
                                                                 
                                     ∂iD           ∂iD        ∂VTN
                          gmb = −           = −            ·
                                    ∂vSB Q        ∂VTN         ∂vSB Q
                                      ∂iD
         It is easy to verify that − ∂V TN
                                                 = gm
                                             Q
         The second derivative is
                     ∂VTN          ∂            p            p    
                               =       VT 0 + γ    vSB + 2ϕF − 2ϕF     =
                     ∂vSB Q       ∂vSB                               Q
                                      γ/2
                               =√
                                   VSB + 2ϕF
         Finally
                                           γ/2
                                  gmb = √          gm      (∼ 0.2 · gm )
                                         VSB + 2ϕF

---
## Slide 41: The NMOS transistor

MOSFET intrinsic resistance ro
          The intrinsic resistance, ro , of a MOS device relates the change in drain current to
          a change in drain-sourcevoltage
          For a Q-point in the saturation region we have
                                   1       ∂iD
                             go =      =          =
                                   ro     ∂vDS Q
                                      ∂ Kn′ W
                                 =              (vGS − VTN )2 (1 + λvDS ) =
                                   ∂vDS 2 L                              Q
                                     Kn′ W              2       λID
                                 =λ         (VGS − VTN ) =             ≈ λID
                                      2 L                   1 + λVDS
          where the approximation holds for λVDS ≪ 1
          Finally we have
                                                        1
                                                ro =
                                                       λID

---
## Slide 42: The NMOS transistor

MOS small-signal model in the saturation region
                                                   r
                                                            W
                                           gm =      2Kn′     ID
                                                            L
                                                       γ/2
                                           gmb = √             gm
                                                     VSB + 2ϕF
                                                    1
                                            ro =
                                                   λID
                           G                                          id   D
                                vgs          gmvgs          gmbvsb   ro    vds
                                       S

---
## Slide 43: The PMOS transistor


---
## Slide 44: The PMOS transistor

      First ICs used PMOS devices for fabrication reasons
      The PMOS device is built by forming p-type source and drain regions in an n-type
      substrate
      Its behavior is essentially the same as that of an NMOS except that the voltage
      and current polarities are reversed
                                                                    S
                                                              vSG   iD
                                                                         B
                                                          G                  vSD
                                                                    D
                                                          vSG ≥ 0       vSD ≥ 0

---
## Slide 45: The PMOS transistor

Summary
           For all regions
                             Kp = Kp′ W
                                      L       Kp′ = µp Cox
                                                        ′′
                                                               iG = 0      iB = 0
           Cutoff region
                                          iD = 0     for VSG ≤ −VTP
           Triode region
                                         vSD 
                      iD = Kp vSG + VTP −       vSD             for vSD ≤ vSG + VTP
                                           2
           Saturation region
                             Kp
                      iD =      (vSG + VTP )2 (1 + λvSD )        for vSD ≥ vSG + VTP
                             2
           Threshold voltage4
                                                   p              p      
                                VTP = VT 0 − γ       vBS + 2|ϕF | − 2|ϕF |
      4
          Enhancement-mode PMOS transistors have VTP < 0, while depletion-mode ones have VTP > 0.

---
## Slide 46: MOSFET circuits symbols


---
## Slide 47: MOSFET circuits symbols

      The four terminals of the MOSFET are identified as source (S), drain (D),gate
      (G), and bulk (B)
      The arrow on the bulk terminal indicates the polarity of pn junction diodes i.e. the
      arrow points inward for an NMOS device and outward for the PMOS transistor

---
## Slide 48: CMOS technology


---
## Slide 49: CMOS technology

     Complementary MOS technology (CMOS) employs MOS transistors of both
     polarities
     The NMOS transistor is fabricated directly in the lightly doped p-type substrate
     The PMOS transistor is fabricated in a specially created lightly doped n-type
     region, known as n-well
     The connections made to the p-substrate and to the n-well serve as the body
     terminals for the two transistors
                          NMOS
                                          CMOS             PMOS
                                 G                     G
                 B         S         D           D           S      B
                p+        n+         n+          p+          p+    n+
                                              n-well
                  p-substrate

---
## Slide 50: CMOS technology

     The two CMOS devices can be also isolated from each other by a thick region of
     oxide that functions as an insulator

---
## Slide 51: CMOS technology

Below 20nm - FinFET

---
## Slide 52: Capacitances in MOS transistors


---
## Slide 53: Capacitances in MOS transistors

      Every electronic device has internal capacitances that limit the high-frequency
      performance
      In logic applications, these capacitances limit the switching speed of the circuits
      In amplifiers, the capacitances limit the frequency at which useful amplification
      can be obtained
      The capacitances of a MOS transistor depend from the region of operation (i.e.,
      triode or saturation) and are non-linear functions of the voltages on the device
      terminals

---
## Slide 54: Capacitances in MOS transistors

Capacitive contributions
          The total gate-channel capacitance, CGC , is the product of the oxide capacitance
          and the area of the gate
                                                     ′′
                                           CGC = Cox    WL
          Overlap capacitances arise from the gate not perfectly aligned to the edges of the
          source and drain diffusion
          If Lov is the portion of gate that overlaps the S and D n+ regions, we have
                                                  ′′
                                           Cov = Cox WLov

---
## Slide 55: Capacitances in MOS transistors

Capacitive contributions
          Junction capacitances exist between the source and drain diffusions and the
          substrate of the MOSFET
                                           Cjo A           C P
                                 Cj =            mj +  jswomjsw
                                         1 + vϕRj        1 + vϕRj
          A and P are the area and the perimeter of the junction
          Cjo [F/cm2 ] and Cjswo [F/cm] are the zero bias capacitance for unity area and
          unity perimeter, respectively, vR is the reverse bias of the junction, ϕj is the
          built-in potential, mj and mjsw are the grading coefficients

---
## Slide 56: Capacitances in MOS transistors

Triode region
          In the triode region, the gate-channel capacitance, CGC , is equally divided
          between the source and the drain
          Defining for the overlap capacitance the process parameters
          CGSO = CGDO = Cox   ′′ L
                                  ov [F/cm], we have
                             1 ′′       ′′
                                                 1 ′′
                        CGS = Cox WL + Cox Lov W = Cox WL + CGSO W
                             2                    2
                             1 ′′       ′′
                                                 1 ′′
                        CGD = Cox WL + Cox Lov W = Cox WL + CGDO W
                             2                    2

---
## Slide 57: Capacitances in MOS transistors

Saturation region
          The drain is not connected to the source and then the gate-channel capacitance,
          CGC = Cox′′ WL, is only on the source side
          Since the channel is not uniform, a correction factor 23 is used
          Overlap capacitances, CGSO and CGDO , are still present at source and drain,
          respectively
                                 2 ′′          ′′
                                                          2 ′′
                        CGS = Cox     WL + Cox    Lov W = Cox    WL + CGSO W
                                 3                         3
                                   ′′
                                        
                        CGD = Cox Lov W = CGDO W

---
## Slide 58: Capacitances in MOS transistors

Cutoff region
          There is no channel and the values of CGS and CGD now contain only the overlap
          capacitances
                                             ′′
                                                   
                                   CGS = Cox    Lov W = CGSO W
                                             ′′
                                                   
                                   CGD = Cox    Lov W = CGDO W
          In the cutoff region, a small and negligible capacitance CGB = CGBO L also
          appears between the gate and bulk

---
## Slide 59: Capacitances in MOS transistors

All regions
              Capacitances CSB and CDB are the junction capacitances, Cj , of reversed-biased
              source-bulk and drain-bulk diodes
                                              Cjo ASB          C PSB
                                   CSB =              mj +  jswo    mjsw
                                             1 + vϕSBj        1 + vϕSBj
                                              Cjo ADB          C P
                                   CDB =              mj +  jswo DB  mjsw
                                             1 + vϕDBj        1 + vϕDBj

---
## Slide 60: MOSFET SPICE model


---
## Slide 61: MOSFET SPICE model

  Syntax for MOSFET
  M<name> ND NG NS NB <model name> [W=<val.>] [L=<val.>] [AD=<val.>] [AS=<val.>]
  + [PD=<val.>] [PS=<val.>] [M=<val.>]
  MOSFET
  M1 1 2 3 0 MYNMOS W=20u L=2u AD=120p AS=120p PD=32u PS=32u M=1
  M2 4 5 6 7 MYPMOS W=20u L=2u AD=120p AS=120p PD=32u PS=32u M=3
  ...
  .MODEL MYNMOS NMOS LEVEL=1 VTO=0.8 KP=45E-6 LAMBDA=0.02 GAMMA=0.3 PHI=0.8
  + TOX=40E-9 CGSO=80E-12 CGDO=80E-12 CJ=50E-6
  .MODEL MYPMOS PMOS LEVEL=1 VTO=-0.8 KP=15E-6 LAMBDA=0.02 GAMMA=0.3 PHI=0.8
  + TOX=40E-9 CGSO=80E-12 CGDO=80E-12 CJ=50E-6
  ...

---
## Slide 62: MOSFET SPICE model

                                                 D
                                            RD
                                                          CDB
                                         CGD
                                                            DDB
                             D       G               iD           B
                                         CGS
                                                            DSB
                      G          B
                             S
                                            RS            CSB
                                         CGB     S
                           W              vDS 
        triode:    iD = KP     vGS − VT −        vDS (1 + LAMBDA · vDS )
                            L               2
                         KP W
        saturation: iD =      (vGS − VT)2 (1 + LAMBDA · vDS )
                          2 L         √               √    
        threshold: VT = VTO + GAMMA ·    vSB + PHI − PHI

---
## Slide 63: MOSFET SPICE model

dc parameters
                  Parameter                   Text SPICE            Def.
                  Transconductance factor       ′
                                              Kn,p      KP        20 µA/V2
                  Zero-bias threshold voltage VTO      VTO           1V
                  Surface potential           2ϕF      PHI          0.6 V
                                                                        1
                  Body effect                   γ     GAMMA         0 V2
                  Channel length modulation     λ    LAMBDA         0 V−1
                  — Other parameters related to process —
                  Oxide thickness             Tox      TOX         100 nm
                  Surface mobility            µn,p      UO       600 cm2 /Vs
                  Substrate doping             —      NSUB         0 cm−3
          The dc behavior is set by KP, VTO, PHI, GAMMA and LAMBDA
          These parameters are computed by SPICE if process parameters (NSUB, TOX, . . . )
          are given, but users specified values always override

---
## Slide 64: MOSFET SPICE model

ac parameters and capacitive model
                     Parameter                           Text     SPICE    Def.
                     — Gate-Channel capacitance —
                     Oxide thickness                     Tox       TOX    100 nm
                     — Overlap capacitances —
                     G-D capacitance per unit width     CGDO      CGDO    0 F/m
                     G-S capacitance per unit width     CGSO      CGSO    0 F/m
                     G-B capacitance per unit length     —        CGBO    0 F/m
                     — Junction capacitance —
                     Zero-bias B-D junction cap.        Cjo ADB    CBD     0F
                     Zero-bias B-S junction cap.        Cjo ADB    CBS     0F
                         or
                     Junction cap. per unit area          Cjo      CJ     0 F/m2
                     Grading coefficient                  mj       MJ       0.5
                     Sidewall cap. per unit length       Cjswo    CJSW    0 F/m2
                     Sidewall grading coefficient        mjsw     MJSW      0.5
                     Bulk built-in potential of BS/BD     ϕj       PB      0.8 V

---
## Slide 65: MOSFET SPICE model

ac parameters and capacitive model
    Charge storage is modeled by three contributions
      1 Gate-channel capacitance: evaluated from TOX
                                              ′′      ϵox
                                    CGC = Cox    WL =     WL
                                                      TOX
       2 Overlap capacitances: evaluated multiplying CGSO and CGDO by W
       3 Junction capacitances: if CBD and CBS are defined, they are
                                             CBS                CBD
                               CSB =                  CDB =
                                              SB MJ
                                                                        MJ
                                         1 + vPB              1 + vPB
                                                 
                                                                   DB
           or, if CJ and CJSW are defined, they are
                                            CJ · AS     CJSW · PS
                                     CSB =         +
                                               vSB MJ       SB MJSW
                                                       1 + vPB
                                                               
                                           1 + PB
                                            CJ · AD     CJSW · PD
                                     CDB =          +
                                               vDB MJ        DB MJSW
                                                       1 + vPB
                                                               
                                           1 + PB

---
## Slide 66: MOSFET SPICE model

Other parameters
                   Parameter                          Text    SPICE     Def.
                   Bulk junction saturation current    IS       IS      10 fA
                       or
                   Bulk junction saturation current     JS       JS     10 fA
                   Ohmic drain resistance               —        RD      0Ω
                   Ohmic source resistance              —        RS      0Ω
         There is some overlap among the parameters describing the junctions, e.g. the
         reverse current can be input either as IS (in A) or as JS (in A/m2 ). Whereas the
         first is an absolute value the second is multiplied by AD and AS to give the reverse
         current of the drain and source junctions respectively

---
## Slide 67: MOSFET limitations and second-order effects


---
## Slide 68: Cutoff frequency

      The cutoff frequency, fT , is the highest useful frequency of operation of the
      transistor
      It represents the highest frequency at which the transistor can provide
      amplification
                                     ′′ W (V
                      1 gm     1 µn Cox L     GS − VTN )    1 µn
              fT =          =              ′′ WL
                                                         =       (VGS − VTN )
                     2π CGC   2π         Cox               2π L2
      Here we see clearly the advantage of scaling the channel length of MOSFET
      The cutoff frequency improves with the square of the reduction in channel length

---
## Slide 69: High-field limitations

       Since E ∝ V /x, decreasing dimensions drastically increases the electric field
       High fields directly affect MOS transistor mobility in two ways
       The first effect is due to the high vertical electric field that reduces the mobility of
       the MOS transistor due to increasing carrier scattering at the Si-SiO2 interface
       The second effect occurs when for lateral fields exceeding approximately
       105 V/cm, the carriers reach the saturation velocity, uSAT ∼ 107 cm/s
       Both effects tend to linearize the drain current expressions
                                 ′′ W
                                Cox                               vDS
                 iD = Qn un =         (VGS − VTN ) un and un = µn     → uSAT
                                  2                                L
       hence, in the saturation region, we have
                                          ′′ W
                                         Cox
                                  iD =         (VGS − VTN ) uSAT
                                           2

---
## Slide 70: Subthreshold conduction

      We have assumed that the transistor turns off as vGS < VTN
      Actually, a subthreshold current exists for vGS < VTN
                                              v −V
                              W           v
                                        − VDS     GS  TN    W vGS −VTN
                     iD = ID0      1 − e T e nVT ≈ ID0 e nVT
                              L                              L
                                                  where the approximation holds for
                                                  vDS > 4VT and
                                                         ID0 = µn Cd VT2
                                                                Cd
                                                           n =1+ ′′
                                                                Cox
                                                                γCox′′
                                                         Cd = √
                                                             2 vSB + 2ϕF

---
## Slide 71: MOS transistor layout


---
## Slide 72: MOS transistor layout

                        The first mask (a) defines the active area, or thin oxide
                        region of the transistor
                        The second mask (b) defines the polysilicon gate of the
                        transistor
         (a)
                        The channel region of the transistor is actually produced
                        by the intersection of these first two mask layers
                        The source and/or drain regions are formed wherever
                        the active layer (mask 1) is not covered by the gate
                        layer (mask 2)
         (b)

---
## Slide 73: MOS transistor layout

                           The third (c) and fourth (d) masks delineate the
                           contact openings and the metal pattern
                           The alignment sequence must be specified to properly
                           account for alignment tolerances in the ground rules
         (c)
                        Active area        Mask 1
                        Polysilicon-gate   Mask 2 — align to mask 1
                        Contact window     Mask 3 — align to mask 2
                        Metal              Mask 4 — align to mask 3
         (d)

---
## Slide 74: Biasing the MOS transistor


---
## Slide 75: Why do we need bias?

      The MOSFET has three regions of operation: cutoff, triode, and saturation
      For circuit applications, we want to establish a well-defined quiescent operating
      point, or Q-point
      The Q-point is represented by the dc values (ID , VDS , VGS )
      (ID , VDS ) are sufficient to locate the operating point on the MOSFET output
      characteristics
      For binary logic circuits the transistor acts as an “on-off” switch, and the Q-point
      is set to be in either the cutoff region (“off”) or the triode region (“on”)
      For amplifier applications, the Q-point is located in the saturation region

---
## Slide 76: A simple logic inverter

                     iD
            RD
         8.3kΩ
              D       VDD
           G
                 vDS
          M1
               S        5V
         vGS
       The circuit can operate as a logic inverter switching between “off” and “on”
       states
        If vGS ≈ 0 < VTN ⇒        M1 is “off” vDS = 5 V (logic “1”)
        If vGS ≈ 5 V = VDD ⇒ M1 is “on” vDS ≈ 0 V (logic “0”)

---
## Slide 77: A simple amplifier

           vGS
                                        iD
     VGS             RD        8.3kΩ
                                        vDS
                 t    D                           VDD
                 G
                              vDS VDS
           vgs   M1
                          S                   t   5V
       VGS
       For amplifier applications, the Q-point is located in the region of high slope (high
       gain) near the center of the voltage transfer characteristic
       To establish this Q-point, a dc bias VGS is applied to the gate
       A small ac signal vgs is added to vary the gate voltage around the bias value

---
## Slide 78: Bias analysis

   Menu for bias analysis
    1 Assume a region of operation (i.e., the saturation region)
    2 Use circuit analysis to find VGS
    3 Use VGS to calculate ID , and ID to determine VDS
    4 Check the validity of the operating region assumptions
    5 Change assumptions and analyze again if necessary
   Design notes
       For hand analysis and design of Q-points, channel-length modulation is usually
       ignored by assuming λ = 0
       An NMOS enhancement-mode device that is operating with VDS = VGS will
       always be in the pinch-off region, since
                                      VDS ≥ VGS − VTN
       is always satisfied. The same holds for a PMOS enhancement-mode device.

---
## Slide 79: Constant Gate-Source voltage biasing

                              ID                VGG with R1 and R2 bias the
          700kΩ    R2              RD   100kΩ   gate-source voltage
   VGG    10V            VDS                    VDD provides the drain current, ID
          300kΩ    R1         VDD        10V    The Thévenin equivalent of the
                                                gate-bias network simplifies the
                                                analysis and leads to
 VTN = 1 V; Kn = 25 µA/V2 ; λ = 0.02 V−1                        R1
                                                      VEQ =           VGG = 3 V
                                                              R1 + R2
             REQ                        RD
                                                      REQ = R1 ∥ R2 = 210 kΩ
                        VDS             100kΩ
    VEQ     210kΩ             ID
             IG VGS                     VDD
     3V
                                        10V

---
## Slide 80: Constant Gate-Source voltage biasing

      We apply Kirchhoff’s voltage law (KVL) to the input loop and, since IG = 0, we
      have
                        VEQ = REQ IG + VGS ⇒ VGS = VEQ = 3 V
      Assuming the saturation region, we find ID with λ = 0
                         Kn                  25 · 10−6
                   ID =     (VGS − VTN )2 =            (3 − 1)2 = 50 µA
                         2                        2
      Considering that VDD = RD ID + VDS , we have
                  VDS = VDD − RD ID = 10 − 100 · 103 × 50 · 10−6 = 5 V
                REQ                  RD                   Check the correctness of the
                          VDS        100kΩ                assumption
        VEQ    210kΩ            ID
                IG VGS               VDD
         3V                                                     VDS ≥ VGS − VTN
                                     10V
                                                          or 5 V ≥ 2 V

---
## Slide 81: Constant Gate-Source voltage biasing

      Including λ = 0.02 V−1 , complicates the analysis and changes the Q-point by
      approximately 10% from (50 µA, 5 V) to (54.5 µA, 4.55 V).
      From a practical point of view, the tolerances on circuit element and transistor
      parameter values will completely swamp out these small differences
      Therefore we gain little from the additional complexity of including λ in our hand
      calculations
      Note that including λ in calculations for other bias circuits is considerably more
      difficult
      This circuit is not very useful in practical applications because the Q-point is very
      sensitive to variations in the values of the transistor parameters (ID varies in direct
      proportion to Kn and depends on the square of changes in VTN )

---
## Slide 82: Four-Resistor biasing

       Four-resistor bias provides a well-stabilized Q-point
       The addition of the fourth resistor RS helps stabilize the MOSFET Q-point in the
       face of many types of circuit parameter variations
       A single voltage source VDD is used to supply both the gate-bias voltage and the
       drain current
      1.5MΩ    R2    75kΩ    RD                                 VTN = 1 V
                                                                  Kn = 25 µA/V2
                                   VDD     10V
                                                                   λ = 0.02 V−1
        1MΩ    R1    39kΩ    RS

---
## Slide 83: Four-Resistor biasing

       The first step is to transform the input loop with its Thévenin equivalent
                             R1              106
                    VEQ =         VDD = 6               × 10 = 4 V
                          R1 + R2        10 + 1.5 · 106
                                     R1 R2    106 × 1.5 · 106
                    REQ = R1 ∥ R2 =         = 6               = 600 kΩ
                                    R1 + R2   10 + 1.5 · 106
                                 1.5MΩ    R2 75kΩ    RD
                                         I2
                          10V    VDD                    VDD    10V
                                   1MΩ    R1 39kΩ    RS

---
## Slide 84: Four-Resistor biasing

       Applying the KVL to the input loop, we obtain
                               VEQ = IG REQ + VGS + (ID + IG ) RS
       Since IG = 0, we have
                                      VEQ = VGS + ID RS
                                                        RD
                                     REQ            75kΩ
                                                   VDS
                                    600kΩ V                   VDD
                                              GS
                         VEQ         IG                  ID   10V
                          4V                 RS
                                                   VS
                                           39kΩ

---
## Slide 85: Four-Resistor biasing

       Assuming the transistor in the saturation region, ID is
                                        Kn
                                     ID =   (VGS − VTN )2
                                         2
       Substituting ID into VEQ = VGS + ID RS , leads to the quadratic equation
                                                Kn RS
                                 VEQ = VGS +          (VGS − VTN )2
                                                  2
                                                         RD
                                      REQ            75kΩ
                                                    VDS
                                     600kΩ V                     VDD
                                               GS
                           VEQ        IG                  ID     10V
                            4V                RS
                                                    VS
                                            39kΩ

---
## Slide 86: Four-Resistor biasing

       Solving VEQ = VGS + Kn2RS (VGS − VTN )2 for VGS yields
                                     1 p                                  
                    VGS = VTN +              1 + 2Kn RS (VEQ − VTN ) − 1
                                   Kn RS
       Substitution of VGS back into ID gives us the drain current
                               1 p                                     2
                        ID =             1 + 2K n RS (V EQ − V TN ) − 1
                             2Kn RS2
                                                       RD
                                    REQ            75kΩ
                                                  VDS
                                   600kΩ V                   VDD
                                             GS
                          VEQ        IG                 ID   10V
                           4V               RS
                                                  VS
                                          39kΩ

---
## Slide 87: Four-Resistor biasing

       The second part of the Q-point can be determined writing the KVL at the output
       loop
                             VDD = ID RD + VDS + (ID + IG ) RS
       Considering that IG = 0, we obtain
                                 VDS = VDD − ID (RD + RS )
                                                      RD
                                   REQ            75kΩ
                                                 VDS
                                  600kΩ V                   VDD
                                            GS
                          VEQ       IG                 ID   10V
                           4V              RS
                                                 VS
                                         39kΩ

---
## Slide 88: Four-Resistor biasing

       In our example, the Q-point is set by
                      p                                             2
                          1 + 2 × 25 · 10−6 × 39 · 103 × (4 − 1) − 1
                 ID =                                                   = 34.4 µA
                                 2 × 25 · 10−6 × (39 · 103 )2
               VDS = 10 − 34.4 · 10−6 × (75 · 103 + 39 · 103 ) = 6.08 V
       VDS ≥ VGS − VTN confirms the saturation region assumption
                                                       RD
                                    REQ            75kΩ
                                                  VDS
                                   600kΩ V                   VDD
                                             GS
                          VEQ       IG                  ID   10V
                           4V               RS
                                                  VS
                                          39kΩ

---
## Slide 89: Four-Resistor biasing

       The four-resistor bias circuit is one of the best for biasing transistors in discrete
       circuits
       The bias point is well stabilized with respect to device parameter variations and
       temperature changes
       The four-resistor bias circuit is most often used to place the transistor in the
       saturation region of operation for use as an amplifier for analog signals
       Note that in this circuit it is assumed that the bulk terminal is tied to the source.
       If the bulk terminal is instead grounded, the analysis becomes more complex
       because the threshold voltage is then a function of VS
       Resistors R1 and R2 set the value of VEQ but their current, I2 , does not contribute
       directly to operation of the transistor
       The resistance (R1 + R2 ) is chosen to limit the current I2 to no more than a few
       percent of the value of the drain current

---
## Slide 90: Four-Resistor biasing for the PMOS transistor

      In this case, the source of the PMOS transistor is drawn at the top of the device
      since it is normally connected to a potential that is higher than the drain
      The first step is to identify the input loop and reduce it through the Thévenin
      equivalent
           R1            RS                                                 RS
                                                           1MΩ    R1
         1MΩ             39kΩ                                               39kΩ
                           VDD                            VDD                VDD
                           10V                            10V                10V
           R2            RD                                                 RD
                                                          1.5MΩ   R2
       1.5MΩ             75kΩ                                               75kΩ

---
## Slide 91: Four-Resistor biasing for the PMOS transistor

      The Thévenin equivalent leads to
                            R2             1.5 · 106
                   VEQ =         VDD = 6               × 10 = 6 V
                         R1 + R2        10 + 1.5 · 106
                                    R1 R2     106 × 1.5 · 106
                   REQ = R1 ∥ R2 =         = 6                = 600 kΩ
                                   R1 + R2    10 + 1.5 · 106
                                                 RS IS=ID
                                                 39kΩ
                                          VSG
                               IG=0 REQ                     VDD
                                                 VSD
                                  600kΩ                     10V
                         VEQ                RD
                          6V              75kΩ

---
## Slide 92: Four-Resistor biasing for the PMOS transistor

      PMOS transistors can be analyzed by inverting all the polarities of voltages and
      currents
      Assuming the saturation region for the transistor, we have
                               Kp                 Kp
                        ID =      (VSG + VTP )2 =    (VSG − |VTP |)2
                               2                  2
                                                  RS IS=ID
                                                  39kΩ
                                           VSG
                                IG=0 REQ                     VDD
                                                  VSD
                                   600kΩ                     10V
                         VEQ                 RD
                          6V               75kΩ

---
## Slide 93: Four-Resistor biasing for the PMOS transistor

      Since IG = 0 and IS = ID , we have
             VDD = ID RS + VSG + IG REQ + VEQ ⇒ VDD − VEQ = ID RS + VSG
      Substituting ID leads to the quadratic equation
                                                  Kp RS
                        VDD − VEQ = VSG +               (VSG − |VTP |)2
                                                    2
                                                  RS IS=ID
                                                  39kΩ
                                           VSG
                               IG=0 REQ                       VDD
                                                  VSD
                                  600kΩ                       10V
                         VEQ                 RD
                          6V               75kΩ

---
## Slide 94: Four-Resistor biasing for the PMOS transistor

      Solving the quadratic equation for VSG yields
                                    q                                       
                                1
              VSG = |VTP | +             1 + 2Kp RS (VDD − VEQ − |VTP |) − 1
                              Kp RS
      Substitution of VSG back into ID gives us the drain current
                                q                                     2
                          1
                  ID =             1 + 2Kp RS (VDD − VEQ − |VTP |) − 1
                        2Kp RS2
                                                 RS IS=ID
                                                 39kΩ
                                          VSG
                               IG=0 REQ                     VDD
                                                 VSD
                                  600kΩ                     10V
                         VEQ                RD
                          6V              75kΩ

---
## Slide 95: Four-Resistor biasing for the PMOS transistor

      The second part of the Q-point can be determined writing the KVL at the output
      loop
                VDD = ID RD + VSD + ID RS ⇒ VSD = VDD − ID (RD + RS )
      Finally, we verify the correctness of the saturation region assumption by checking
                                     VSD ≥ VSG − |VTP |
                                                  RS IS=ID
                                                  39kΩ
                                           VSG
                               IG=0 REQ                      VDD
                                                  VSD
                                   600kΩ                     10V
                         VEQ                 RD
                          6V               75kΩ
