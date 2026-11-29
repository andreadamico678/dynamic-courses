# 07 CMOS logic


---
## Slide 1: Electronics

        CMOS Logic
prof. ing. Gianluca Giustolisi
  Academic Year 2026/2027
      (ver. September 30, 2026)

---
## Slide 2: Outline

   1 CMOS inverter
   2 CMOS logic
   3 Design of complex CMOS gates
   4 Propagation delay estimation of a CMOS gate
   5 Cascade buffers

---
## Slide 3: CMOS inverter


---
## Slide 4: CMOS inverter

CMOS technology: history
         Complementary MOS, or CMOS logic was first described by Wanlass and Sah in
         1963
         CMOS circuitry requires both NMOS and PMOS transistors to be built into the
         same substrate and this increase in process complexity leads to higher-cost circuits
         In addition, standard CMOS gates require more transistors than the corresponding
         NMOS or PMOS logic gates
         At the beginning, CMOS was utilized in applications that required extremely low
         power and where the increased cost could be justified
         NMOS microprocessors reached crisis levels by the mid 1980s, with power
         dissipations as high as 50 W per chip
         To solve the static power dissipation problem, the microprocessor industry rapidly
         moved to CMOS
         Today, CMOS is the dominant integrated circuit technology

---
## Slide 5: CMOS inverter

                        VDD                VDD               VDD
                          MP                                     Ron
               X               Y                 Y                 Y
                          MN                  Ron
                       VSS=0              X=1                X=0
                                        (VX=VDD)           (VX=VSS)
      X = 1: when VX is high (VX = VDD ), PMOS transistor is off and NMOS
      transistor is on and puts the output to VSS
      X = 0: when VX is low (VX = VSS ), NMOS transistor is off and PMOS transistor
      is on and puts the output to VDD

---
## Slide 6: CMOS inverter

Fabrication
          A lightly doped n-well is formed in the p-type substrate where and PMOS
          transistors are fabricated
          The pn diode between the n-well and p-type substrate must be kept reverse-biased
          by the proper connection of VDD and VSS
          The PMOS source is connected to VDD , the NMOS source is connected to VSS ,
          and drain terminals are connected
          The substrates are connected to their respective sources, so body effect is
          eliminated in both devices
                                                                                    VDD
                                                                                        MP
                                                                            X                Y
                                                                                        MN

---
## Slide 7: CMOS inverter

Static characteristics
                            VDD                   VDD                    VDD
                              MP                                            Ron
                  X                Y                      Y                    Y
                              MN                      Ron
                          VSS=0                  X=1                     X=0
                                               (VX=VDD)                (VX=VSS)
           In both logic states there is no path between VDD and VSS
           In a CMOS inverter the static power dissipation is zero
           Of course, dynamic power dissipation still occurs

---
## Slide 8: CMOS inverter

CMOS Voltage Transfer Characteristic (symmetric inverter)
                 Region               Input               Output     NMOS         PMOS
                   1                vI < VTN             VH = VDD     Cutoff       Triode
                   2         VTN < vI ≤ vo − |VTP |        High     Saturation     Triode
                   3               vI ≈ VDD /2            VDD /2    Saturation   Saturation
                   4      vo + VTN < vI ≤ VDD − |VTP |      Low       Triode     Saturation
                   5            vi ≥ VDD − |VTP |         VL = 0      Triode       Cutoff

---
## Slide 9: CMOS logic


---
## Slide 10: CMOS logic

     CMOS transistors can be considered as switches driven by the input voltages
                                               G=0          G=1
                                    S
                     pMOS    G               ON         OFF
                                   D
                                   D
                     nMOS    G              OFF          ON
                                    S

---
## Slide 11: CMOS logic

Inverter
                                 VDD
             A   Y           A         Y
                                 GND
                     A   Y
                     0
                     1

---
## Slide 12: CMOS logic

Inverter
                               VDD
                                ON
             A   Y       A=0         Y=1
                                OFF
                               GND
                     A   Y
                     0   1
                     1

---
## Slide 13: CMOS logic

Inverter
                               VDD
                                OFF
             A   Y       A=1         Y=0
                                ON
                               GND
                     A   Y
                     0   1
                     1   0

---
## Slide 14: CMOS logic

NAND
                                 VDD   VDD
                                             Y
             A           A
                 Y
             B           B
                                       GND
                     A   B   Y
                     0   0
                     0   1
                     1   0
                     1   1

---
## Slide 15: CMOS logic

NAND
                                   VDD   VDD
                                   ON    ON
                                               Y=1
             A           A=0             OFF
                 Y
             B           B=0             OFF
                                         GND
                     A    B    Y
                     0    0    1
                     0    1
                     1    0
                     1    1

---
## Slide 16: CMOS logic

NAND
                                   VDD   VDD
                                   OFF   ON
                                               Y=1
             A           A=0             OFF
                 Y
             B           B=1             ON
                                         GND
                     A    B    Y
                     0    0    1
                     0    1    1
                     1    0
                     1    1

---
## Slide 17: CMOS logic

NAND
                                   VDD   VDD
                                   ON    OFF
                                               Y=1
             A           A=1             ON
                 Y
             B           B=0             OFF
                                         GND
                     A    B    Y
                     0    0    1
                     0    1    1
                     1    0    1
                     1    1

---
## Slide 18: CMOS logic

NAND
                                   VDD   VDD
                                   OFF   OFF
                                               Y=0
             A           A=1             ON
                 Y
             B           B=1             ON
                                         GND
                     A    B    Y
                     0    0    1
                     0    1    1
                     1    0    1
                     1    1    0

---
## Slide 19: CMOS logic

NOR
                                       VDD
                         A
                         B
             A                               Y
                 Y
             B
                                 GND   GND
                     A   B   Y
                     0   0   1
                     0   1   0
                     1   0   0
                     1   1   0

---
## Slide 20: CMOS logic

General structure
      CMOS logic is a generalization of a CMOS                 VDD
      inverter
      It consists of two networks:
                                                     A
            The pull-down network (PDN) made of           Pull-up network
            NMOS devices                             B
                                                               (PUN)
            The pull-up network (PUN) made of PMOS   C
            devices
      The two networks are operated by the input                             Y
      variables in a complementary fashion
            Y=0: the PDN is on and the PUN is OFF    A
                                                         Pull-down network
            Y=1: the PDN is OFF and the PUN is ON    B
                                                               (PDN)
                                                     C
                                                               GND

---
## Slide 21: CMOS logic

PDN and PUN
       Since the PDN comprises NMOS transistors, and since an NMOS transistor
       conducts when the signal at its gate is high, the PDN is activated (i.e., conducts)
       when the inputs are high
       In a dual manner, the PUN comprises PMOS transistors, and a PMOS transistor
       conducts when the input signal at its gate is low; thus the PUN is activated when
       the inputs are low
       The PDN and PUN use devices in parallel to form an OR function and devices in
       series to form an AND function (in terms of current flow or conduction)

---
## Slide 22: CMOS logic

Remember DeMorgan’s theorem
         The DeMorgan’s theorem is useful for the complementary of PDN and PUN
           x +y =x ·y                      x                 x
                                           y                 y
           x ·y =x +y                      x                 x
                                           y                 y

---
## Slide 23: CMOS logic

Complementary PDN and PUN: NOR function
    Devices in parallel means OR          Devices in series means AND
    PDN inverts the output                PUN inverts the inputs
    Sum the signals and, then, invert     Invert the signals and, then, multiply
                                                             VDD
                             Y
                                                       A       MA
           A       MA B          MB                    B       MB
                                                                   Y
                GND          GND
                 Y =A+B                                 Y =A·B

---
## Slide 24: CMOS logic

Complementary PDN and PUN: NAND function
    Devices in series means AND              Devices in parallel means OR
    PDN inverts the output                   PUN inverts the inputs
    Multiply the signals and, then, invert   Invert the signals and, then, sum
                                                          VDD          VDD
                             Y
                 A       MA                         A       MA B          MB
                 B       MB
                                                                      Y
                  Y =A·B                                  Y =A+B

---
## Slide 25: CMOS logic

PDN and PUN: series-parallel connections
    Devices in series means AND               Devices in series means AND
    Devices in parallel means OR              Devices in parallel means OR
    Elaborate the signals and, then, invert   Invert the signals and, then, elaborate
                                                           VDD          VDD
                                Y
                                                                  B         MB
                           B        MB               A       MA
            A         MA                                          C         MC
                           C        MC
                                                                       Y
                   GND           GND
                Y = A + (B · C )                         Y = A + (B · C )

---
## Slide 26: Design of complex CMOS gates


---
## Slide 27: Design of complex CMOS gates

Example
          Consider the more complex logic function: Y = A · (B + C · D)
          Synthesize the PDN by expressing the
          complemented output as a function of
          the inputs                                                           Y
                                                                 A            MA
                   Y = A · (B + C · D)
          Use parallel and series connections to                          C         MC
          implement OR and AND functions,                  B         MB
          respectively                                                    D         MD
                                                                 GND               GND

---
## Slide 28: Design of complex CMOS gates

Example
     The PUN can be designed in two ways
 1   Use the duality property to design the PUN
     starting from the PDN (i.e., exchange parallels       VDD           VDD
     with series connections)
 2   Synthesize the PUN by expressing the output       A    MA   B          MB
     as a function of the complemented inputs using
     the De Morgan’s theorem
                                                             C       MC D        MD
                 Y = A · (B + C · D) =
                   =A+B +C ·D =                                      Y
                   =A+B ·C ·D =
                   = A + B · (C + D)

---
## Slide 29: Design of complex CMOS gates

Example
              VDD                  VDD
          A    MA          B          MB
                  C            MC D        MD
                               Y                Y = A · (B + C · D)
              A            MA
                       C           MC
          B       MB
                       D           MD
              GND               GND

---
## Slide 30: Design of complex CMOS gates

Summary
          The PDN can be most directly synthesized by expressing Y as a function of the
          uncomplemented variables. If complemented variables appear in this
          expression,additional inverters will be required to generate them
                                        Y = f (A, B, C , ..)
          The PUN can be most directly synthesized by expressing Y as a function of the
          complemented variables and then applying the uncomplemented variables to the
          gates of the PMOS transistors. If uncomplemented variables appear in the
          expression, additional inverters will be needed
                                        Y = g (A, B, C , ..)
          The PDN can be obtained from the PUN (and vice versa) using the duality
          property

---
## Slide 31: Propagation delay estimation of a CMOS gate


---
## Slide 32: Propagation delay estimation of a CMOS gate

      Propagation delay is estimated by applying an ideal step input to the inverter
      For t < 0, vO = VH = VDD , and for t ≥ 0, CL discharges through the NMOS
      equivalent resistor, RN , so that
                                            τ
                                        − RPHL           VDD
                     vO (τPHL ) = VDD e     C
                                            N L      =       ⇒ τPHL = 0.69RN CL
                                                          2
      where
                                                       1
                                      RN =
                                                 Kn (VH − VTN )
                                VDD
              vI                                                          vO
                   VDD            MP                                              VDD
                                                                     V
                         vI                      vO                vO DD
                                      iDN                             2
                     t            MN            CL    RN          CL     τ              t
                                                                           PHL

---
## Slide 33: Propagation delay estimation of a CMOS gate

      For t < 0, vO = VL = 0 V, and, for t ≥ 0, CL is charged through the PMOS
      equivalent resistor, RP , so that
                                           τ    V
                                         − PLH
                                    
                                                    DD
                 vO (τPLH ) = VDD 1 − e RP CL =         ⇒ τPLH = 0.69RP CL
                                                    2
      where
                                                 1
                                     RP =
                                          Kp (VH − |VTP |)
      In actual circuits τPHL ≈ RN CL and τPLH ≈ RP CL
                             VDD                  VDD
            vI                                                  vO
                 VDD            MP               RP                     VDD
                                     iDP                   V
                       vI                   vO           vO DD
                                                            2
                   t            MN         CL           CL     τ              t
                                                                  PLH

---
## Slide 34: Cascade buffers


---
## Slide 35: Cascade buffers

      The input capacitance of a logic gate spans from 10 to 100 fF, with a propagation
      delay that can be well below 1 ns
      In many cases a capacitive load of 10–50 pF can be encountered (i.e., in memory
      wordlines, data buses, etc.)
      The propagation delay, τ = RCL can be very high for a minimum inverter
      Increasing by m times the area of the minimum inverter reduces the equivalent
      resistor by the same quantity
                                                                  R/m
                         1
           τ = CL (R/m) = CL R                                m
                         m
                                                        mC              CL
      The gate delay is reduced but the gate input capacitance is increased by m,
      slowing down the propagation delay of the previous stage

---
## Slide 36: Cascade buffers

      A minimum overall delay can be achieved by using an optimized cascade of
      several inverter stages
      The W /L ratios of the transistors are increased by taper factor β in each
      successive stage
      The load capacitance is expressed as
                                             CL = β N C
      in which C is the input capacitance of the normal reference inverter stage and N
      is the number of stages in the cascade buffer
                        R            R/β            R/β2            R/βN-1 τ =βCR
                                                                          N
                  1              β            β2             βN-1
              C             βC         β2C           βN-1C              CL=βNC
                      τ1=βCR         τ2=βCR        τN-1=βCR

---
## Slide 37: Cascade buffers

      The delay of each inverter stage is βτo where τo = CR is the delay of the normal
      reference inverter stage
      The total propagation delay of the N-stage buffer is
                                                τB = N × βτo
                                         1
                                     CL    N
      Since CL = β N C ⇒ β =         C         , we have
                                                                  1
                                                              CL     N
                                            τB = N                       τo
                                                              C
      which, for a given capacitance ratio, can be minimized by a proper Nopt
                        R                 R/β                 R/β2              R/βN-1 τ =βCR
                                                                                      N
                  1              β                   β2                  βN-1
              C             βC                 β2C             βN-1C                CL=βNC
                      τ1=βCR              τ2=βCR          τN-1=βCR

---
## Slide 38: Cascade buffers

      We find Nopt by differentiating τB with respect to N and setting the derivative
      equal to zero
      The optimization can be simplified by taking logarithms before taking the
      derivative                                  
                                             1      CL
                             ln τB = ln N + ln           + ln τo
                                             N      C
      The optimization leads to
                                                               
                               d ln τB   1   1             CL
                                       =   − 2 ln                   =0
                                 dN      N  N              C
      and                                                 
                                                      CL
                                      Nopt = ln
                                                      C

---
## Slide 39: Cascade buffers

                                      1
                                  CL    N
      Considering that β =        C         , we find the corresponding optimum taper factor,
      βopt
                                                       1                   C1 
                                                  CL    Nopt           CL     ln
                                                                                   C
                                                                                    L
                                  βopt =                       =
                                                  C                    C
      that, taking the logarithm of both sides, easily leads to
                                                  βopt = e ≈ 2.72
      In practical cases, 2.5 ≤ β ≤ 4 allows to minimize the total propagation delay
                         R                  R/β                R/β2                R/βN-1 τ =βCR
                                                                                         N
                   1               β                   β2               βN-1
              C              βC               β2C               βN-1C                   CL=βNC
                       τ1=βCR               τ2=βCR           τN-1=βCR
