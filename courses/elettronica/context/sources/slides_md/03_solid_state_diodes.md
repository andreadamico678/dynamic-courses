# 03 Solid-state diodes


---
## Slide 1: Electronics

Solid-state diodes and diode circuits
   prof. ing. Gianluca Giustolisi
      Academic Year 2026/2027
          (ver. September 30, 2026)

---
## Slide 2: Outline

   1 The pn junction diode
   2 The i-v characteristics of the diode
   3 Diode Temperature coefficient
   4 Diodes under reverse bias
   5 pn junction capacitance
   6 Schottky barrier diode
   7 Diode SPICE model
   8 Diode layout

---
## Slide 3: The pn junction diode


---
## Slide 4: p-type region of the diode and the right-hand side corresponding to the n -type region. We will see

The
shortlypn
        thatjunction
             the “arrow” diode
                         points in the direction of positive current in the diode.
3.1.1 pn JUNCTION
       The pn       ELECTROSTATICS
              junction diode is formed by fabrication of a p-type region in intimate
Consider a pn  junction
          contact       diode
                  with an     similar to
                            n-type       Fig. 3.1 having N A = 1017 /cm3 on the p-type side and
                                    region
          16   3
N D = 10 /cm on the n -type side. The hole and electron concentrations on the two sides of the
          Thebepoint at which the material changes from p-type to n-type is called the
junction will
          metallurgical junction
                  p-type side:     p p = 1017 holes/cm3     n p = 103 electrons/cm3
                                                                 3)
          The p-type region is the anode
                                    4    (doped
                                            3   with NA atoms/cm
                                                         16         3
                                                                                               (3.1)
                  n -type side:    pn = 10 holes/cm         n n = 10 electrons/cm
          The n-type region is the cathode (doped with ND              atoms/cm3 )
                       Metallurgical junction
                          p            n
         Anode         pp = NA      n n = ND    Cathode                         p          n
                             n 2         n 2                                anoden        cathode
                       n p = NAi    pn = NAi                            p
                             NA          ND
                                                                   Anode             Cathode

---
## Slide 5: pn junction electrostatics

       Consider the diode doped with NA = 1017 cm−3 on the p-type side and
       ND  = 1016 cm−3
        Jaeger-1820037 bookon January 15, 2010 side
                              the n-type          21:33
       Hole and electron concentrations are
                 p-side:     pp = NA = 1017 cm−3                 np = ni2 /NA = 103 cm−3
                 n-side:     pn = ni2 /ND = 104 cm−3                nn = ND = 1016 cm−3
                76           Chapter 3 Solid-State Diodes and Diode Circuits
       A concentration gradient occur at both sides of the metallurgical junction
                                                       p, n (log scale)
                                               p            n
                                 1017/cm3 pp                      n n 1016/cm3
                                 103/cm3 n p                      pn      104/cm3
                                                                           x
                           (a)
                                                   –xp xn

---
## Slide 6: pn junction electrostatics

       Concentration gradients cause a diffusion current (due to both holes and
       electrons) from the p-type to the n-type region
       Electrons move from the n-type region to the p-type one
       They leave behind ionized donor atoms (fixed positive charges)
       In the p-type region they recombine with holes and create ionized acceptor atoms
       (fixed negative charges)
       The same holds for holes that moves from the p-type to the n-type region

---
## Slide 7: pn junction electrostatics

       The process creates a number of fixed positive charges in the n-type region and
       the same number of fixed negative charges in the p-type one
       A space charge region or depletion region is created
       This space charge region induces an electric field and a drift current from the
       n-type region to the p-type one
       The equilibrium is reached when the diffusion current equals the drift current so
       that the total current is zero

---
## Slide 8: pn junction electrostatics

       A space charge region exists in the interval [−xp , xn ]
       The charge neutrality imposes that
                                          qNA xp = qND xn
       From the charge density, ρc (x) we determine the electric field, E, and the
       potential, ϕ
                                             Z                              Z
                    ρc (x)                1
           ∇·E =           ⇒ E(x) =            ρc (x) dx ⇒ ϕ(x) = − E(x) dx
                      ϵs                  ϵs

---
## Slide 9: pn junction electrostatics

       A junction potential exists in [−xp , xn ]
                                                                
                                                         NA ND
                                        ϕj = VT ln
                                                          ni2
       The width of the depletion region results
                                             s                        
                                                    2ϵs        1   1
                             wdo = xp + xn =                     +         ϕj
                                                     q        NA ND

---
## Slide 10: Internal diode current in equilibrium

       Let us consider the electrons but a similar discussion can be made for the holes
       Due to a concentration gradient a diffusion current exists
                                                         ∂n
                                          jndiff = qDn
                                                         ∂x
       Since no current is measured at the output, the total current is zero
                                                          ∂n
                                    jnT = qµn nE + qDn       =0
                                                          ∂x
       so that electron diffusion is exactly balanced by electron drift
       A drift current requires an electric field which is generated by the space charge
       region and produces a potential barrier, ϕj
       When a voltage is applied to the diode, the potential barrier is modified, and the
       delicate balances that makes j T = 0 is disturbed, resulting in a current in the
       diode terminals

---
## Slide 11: The i-v characteristics of the diode


---
## Slide 12: The i-v characteristics of the diode

       Voltage, vD , is applied from the anode to the cathode
       All the voltage, vD , drops across the space charge region
       The potential barrier is modulated so that ϕj becomes ϕj − vD
       If vD > 0 the potential barrier is reduced and a large diffusion current crosses the
       junction
       If vD < 0 the potential barrier is increased and a negligible drift current prevails

---
## Slide 13: The i-v characteristics of the diode

     The current in a diode is a non-linear
     function of the voltage applied
                                  
                           vD
           iD = IS exp           −1
                          nVT
     IS is the reverse saturation current (A)
     VT = kT /q is the thermal voltage (V)
     n is the nonideality factor

---
## Slide 14: The i-v characteristics of the diode

       The diode saturation current is typically in the range
                                     10−18 A ≤ IS ≤ 10−9 A
       IS is proportional to ni2 and is strongly dependent on temperature
       For most silicon diodes, n is in the range 1.0 to 1.1 (n ∼ 2 in diodes operating at
       high current densities)
       In our applications we assume n = 1 and the diode equation will be written as
                                                          
                                                     vD
                                     iD = IS exp          −1
                                                     VT
                                                 vD
                                           iD
                                            vD

---
## Slide 15: The i-v characteristics of the diode

     The diode characteristic is definitely
     not linear
     For vD < 0 the diode is essentially
     nonconducting, with iD ∼ 0
     For vD > 0 the current remains nearly
     zero until the voltage vD ∼ 0.5–0.7 V
     (turn-on voltage)
     At this point, the diode current
     increases rapidly, and the voltage
     across the diode becomes almost
     independent of current

---
## Slide 16: The i-v characteristics of the diode

       A plot of the diode current in a semilogarithmic plot shows a clear straight line
       behavior
       Increasing IS makes the turn-on voltage decrease (ISA = 10ISB = 100ISC )

---
## Slide 17: Diode equation approximations

      If vD < 0 the diode is in reverse bias and the current equation can be
      approximated by
                                           
                                     vD
                     iD = IS exp           − 1 ≈ −IS       for vD < −4VT
                                    VT
      If vD > 0 the diode is in forward bias and the current equation can be
      approximated by
                                                     
                                 vD                   vD
                 iD = IS exp          − 1 ≈ IS exp              for vD > 4VT
                                 VT                   VT
      Obviously, if vD = 0 then iD = 0

---
## Slide 18: Diode Temperature coefficient


---
## Slide 19: Diode Temperature coefficient

      Solving iD = IS [exp (vD /VT ) − 1] with respect to vD we have
                                                                   
                                 iD          kT       iD        kT     iD
                  vD = VT ln        +1 =         ln      +1 ≈      ln
                                 IS           q       IS         q     IS
      Considering that IS ∝ ni2 , it can be demonstrated that the derivative of vD with
      respect to temperature yields
                                   dvD   vD − VGO − 3VT
                                       =
                                   dT          T
      being VGO = EGO /q = 1.12 V the bandgap voltage at T = 0 K
      Assuming a typical vD = 0.65 V and VT = 0.025 V at T = 300 K, we have
                       dvD   0.65 − 1.12 − 3 × 0.025
                           =                         = −1.82 mV/K
                       dT              300

---
## Slide 20: Example: The PTAT voltage and electronic thermometry

     The
     Proportional-To-Absolute-Temperature                              VCC
     (PTAT) voltage circuit forms the heart of
     most of today’s highly accurate electronic              I1                         I2
     thermometers
                                                                      VPTAT
     Maintaining I1 = mI2 the output is
     independent of IS
                                                                    VD1    VD2
                             kT
         VPTAT = VD1 − VD2 =    ln (m)
                              q
                PTAT                                     n     Digital
                                                                              Display
                                               A/D
               voltage         A                               scaling
                                             Converter
              generator                                       and offset
                          Amplification

---
## Slide 21: Diodes under reverse bias


---
## Slide 22: Diodes under reverse bias

Space charge region width
          A reverse voltage vR (positive at the cathode) applied to the diode adds directly
          to the built-in potential of the junction
                                            ϕj → ϕj + vR
          The reverse voltage increases the width of the space charge region wd = xp + xn
                               s                
                                 2ϵs    1      1                           vR
                                                                   r
                        wd =               +       (ϕj + vR ) = wdo 1 +
                                  q    NA ND                               ϕj

---
## Slide 23: Diodes under reverse bias

Saturation current
          The reverse saturation current actually results from the thermal generation of
          hole-electron pairs in the depletion region
          It is therefore proportional to the volume of the depletion region, or
                                                           vR
                                                    r
                                            IS = IS0 1 +
                                                           ϕj
          Under forward bias, wd changes very little, and IS = IS0 for forward bias

---
## Slide 24: Diodes under reverse bias

Reverse breakdown
       As vR increases, the electric field in
       the depletion region grows, and the
       diode eventually enters the breakdown
       region
       The current increases rapidly for any
       further increase in the applied voltage
       The voltage at which breakdown
       occurs is called the breakdown voltage
       VZ (2 V ≤ VZ ≤ 2000 V)
       Two breakdown mechanisms exist:
       avalanche breakdown and Zener
                                                                        1
       breakdown                                                  VZ ∝
                                                                        N
                                                 N = doping level on the lightly doped side
                                                 of the junction

---
## Slide 25: Diodes under reverse bias

Avalanche breakdown
         In avalanche breakdown VZ > 5.6 V
         As the width of the depletion layer increases under reverse bias, the electric field
         increases as well
         At some point, the electric field becomes large enough that some carriers gain
         energy sufficient to break covalent bonds upon impact, thereby creating
         electron-hole pairs
         The new carriers created can also accelerate and create additional electron-hole
         pairs through this impact-ionization process

---
## Slide 26: Diodes under reverse bias

Zener breakdown
         True Zener breakdown occurs only in heavily doped diodes
         VZ < 5.6 V
         The high doping results in a very narrow depletion-region width, and application
         of a reverse bias causes carriers to tunnel directly between the conduction and
         valence bands
         Avalanche and Zener breakdown have different temperature behavior
              In avalanche breakdown VZ increases with temperature
              In Zener breakdown VZ decreases with temperature

---
## Slide 27: Diodes under reverse bias

Diode model for the breakdown region
       In breakdown, the diode can be modeled by a voltage
       source of value VZ in series with resistor RZ
       The value of RZ is normally small (RZ ≤ 100 Ω)             RZ
       The reverse current flowing in the diode must be limited
       by the external circuit or the diode will be destroyed
       Some diodes are actually designed to be operated in        VZ
       reverse breakdown and are called “Zener diodes”
       independently of the real breakdown mechanism

---
## Slide 28: pn junction capacitance


---
## Slide 29: pn junction capacitance

Reverse bias: junction capacitance
          Forward- and reverse-biased diodes have a capacitance associated with the pn
          junction
          These capacitive effects prevents the voltage across the diode from changing
          instantaneously
          In the reverse bias the capacitive effect is due to the charge accumulated in the
          depletion region, Qn = |Qp |
          Increasing vR also the depletion charge increases
                                            Qn = qND xn A
          Substituting ND xn = NA xp ⇒ xp = (ND /NA )xn into wd = xp + xn leads to
                                                   NA
                                          xn =            wd
                                                 ND + N A
          The depletion charge becomes
                                                  ND NA
                                        Qn = q            wd A
                                                 ND + N A

---
## Slide 30: pn junction capacitance

Reverse bias: junction capacitance
                                                   q
                              1 + vR /ϕj with wdo = 2ϵqs NNDD+N
                             p
          Since wd = wdo                                     NA ϕj , we have
                                                               A
                                             ND NA             vR
                                                           r
                                     Qn = q          wdo    1+    A
                                            ND + N A           ϕj
          The junction capacitance is
                                                 dQn   Cjo A
                                          Cj =       =q
                                                 dvR   1 + vR ϕj
          Cjo = wϵdo
                  s
                     represents the zero-bias junction capacitance per unit area of the diode

---
## Slide 31: pn junction capacitance

Reverse bias: junction capacitance
          Diodes can be designed with impurity profiles (called hyper-abrupt profiles)
          specifically optimized for operation as voltage-controlled capacitors
          Remember that this diode is designed to be operated under reverse bias, but it
          conducts in the forward direction
          Circuit symbol for the variable capacitance diode (Varactor)

---
## Slide 32: pn junction capacitance

Forward bias: diffusion capacitance
          When the diode is operating under forward bias, additional charge is stored in the
          neutral regions near the edges of the space charge region.
          The amount of charge QD stored in the diode is proportional to the diode current:
          QD = iD τT
          The proportionality constant τT is called the diode transit time and ranges from
          1 fs to 1 µs
          The diffusion capacitance CD associated with the forward region of operation is
                                             dQD   (iD + IS )τT   iD τT
                                      CD =       =              ≈
                                             dvD       VT          VT
          The diffusion capacitance is proportional to current and therefore can become
          quite large at high currents

---
## Slide 33: Schottky barrier diode


---
## Slide 34: Schottky barrier diode

       In the Schottky diode, one of the semiconductor regions is replaced by a
       non-ohmic rectifying metal contact
       It is easiest to form a Schottky contact to n-type silicon, and for this case the
       metal region becomes the diode anode
       An n+ region is added to ensure that the cathode contact is ohmic

---
## Slide 35: Diode SPICE model


---
## Slide 36: Diode SPICE model

              anode                                         
                                                       vD
                                        iD = IS exp         −1
              i’D                                     NVT
  anode             RS                             iD
                                        CD = TT            for vD ≥ 0
                                                  NVT
  i’D
                                                  CJO
        vD
         ’   iD     vD   C = Cj + C D   Cj =              M RAREA
                                               1 − vVJD
 cathode     cathode

---
## Slide 37: Diode SPICE model

            Parameter                         Text     SPICE   Typ.
            Saturation current                 IS        IS    10 fA
            Series resistance                  RS        RS     0Ω
            Emission coefficient                n         N      1
            Transit time                       τT        TT     0s
            Zero-bias junction capacitance   Cjo · A    CJO     0F
              for a unit area RAREA = 1
            Built-in potential                ϕj         VJ     1V
            Junction grading coefficient      —           M     0.5
            Relative junction area            —        RAREA     1
            Breakdown voltage                 VZ         BV     ∞
            Current at V = BV                 —         IBV    10 nA
            Breakdown emission coefficient    —         NBV      1

---
## Slide 38: Diode SPICE model

      D1N4002
      Average Rectified Forward Current: 1 A, Non-Repetitive Peak Surge Current:
      30 A, Peak Repetitive Reverse Voltage: 100 V
      .MODEL D1N4002 D(IS=14.11N N=1.984 RS=33.89M IKF=94.81 XTI=3 EG=1.11 CJO=51.17P
      + M=.2762 VJ=.3905 FC=.5 ISR=100P NR=2 BV=100.1 IBV=10 TT=4.761U)
      D1N4148
      Max continuous forward current: 200 mA, Max repetitive continuous reverse
      voltage: 100 V
      .MODEL D1N4148 D(IS=2.682N N=1.836 RS=.5664 IKF=44.17M XTI=3 EG=1.11 CJO=4P
      + M=.3333 VJ=.5 FC=.5 ISR=1.565N NR=2 BV=100 IBV=100U TT=11.54N BV=5V)
      ZENER D1N750
      Zener Breakdown Voltage: 4.7 V, Maximum power dissipation: 500 mW
      .MODEL D1N750 D(IS=880.5E-18 RS=.25 IKF=0 N=1 XTI=3 EG=1.11 CJO=175P M=.5516 VJ=.75 FC=.5
      + ISR=1.859N NR=2 BV=4.7 IBV=20.245M NBV=1.6989 IBVL=1.9556M NBVL=14.976 TBV1=-21.277U)

---
## Slide 39: Diode layout


---
## Slide 40: Diode layout

      Typically, diodes have a long rectangular p-type diffusion to increase IS , which is
      proportional to the junction area
      Multiple contacts are formed to the p-type anode, and the p-region is surrounded
      by a collar of contacts to the n-type region to minimize the value of the extrinsic
      series resistance of the diode
