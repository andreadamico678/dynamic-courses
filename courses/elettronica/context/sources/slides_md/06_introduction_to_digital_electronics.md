# 06 Introduction to digital electronics


---
## Slide 1: Electronics

Introduction to Digital Electronics
  prof. ing. Gianluca Giustolisi
     Academic Year 2026/2027
         (ver. September 30, 2026)

---
## Slide 2: Outline

   1 Basic concepts
   2 Logic functions
   3 Boolean algebra
   4 Inverter
   5 Power dissipation
   6 Power-delay product

---
## Slide 3: Basic concepts


---
## Slide 4: nuary 15, 2010

  Basic         21:25
            concepts
nuary 15, 2010     21:25
                  In digital systems, information is represented by logic variables that can have only
                  two values: 1 (HIGH,TRUE, ON) or 0 (LOW,FALSE, OFF)
                  The amplitude of an analog signal can vary in a continuous range of values  1.2 Classification
apter 1 Introduction to Electronics
                  The amplitude of a digital signal can assume only two values
           v(t) or i(t)                                                    v(t) or i(t) Amplitude
                                                                                    High
                                                                                                                          1
                                                                                    level
                                                                                    Low
                                                                                                                          0
                                                                                    level                                     t
                                                                    t                                                 t
           (a)                                                             (b)
                                                                             Figure 1.6 A time-varying binary digital signal.
                              Figure 1.7 (a) A continuous analog signal; (b) sampled data version of signal in (a).

---
## Slide 5: Basic concepts

        Combinational circuits provide outputs that depend only on the current input
        values
        Sequential circuits provide output that depend not only on current input values,
        but also on previous values of the inputs (i.e., memory effect)
                                                  inputs                          outputs
                                                    X        combinational       Z = F(X,Y)
                                                                circuit
   inputs       combinational          outputs
     X                                  F(X)      states
                   circuit                          Y
                                                               memory
                                                               elements

---
## Slide 6: Logic functions


---
## Slide 7: Logic functions

NOT
       NOT is a logic function with one input, which implements the negation, also
       called the logical complement, of the input
       Circuits that implement the NOT function are called inverter
       The truth table summarizes all possible input combinations and corresponding
       outputs
             NOT truth table                                Inverter symbol
                  A   Ā
                  0   1                                     A             A
                  1   0

---
## Slide 8: Logic functions

AND
       AND is a logic function with two or more inputs, which gives the output 1 only if
       all the inputs are 1
       It is also referred to as logic product
              AND truth table                                 Symbol of a
                                                          two-input AND gate
             A    B    C = AB
             0    0       0                              A
             0    1       0                                              C = AB
             1    0       0                              B
             1    1       1

---
## Slide 9: Logic functions

OR
       OR is a logic function with two or more inputs, which gives the output 1 if at
       least one of the inputs is 1
       It is also referred to as logic sum
                OR truth table                                  Symbol of a
                                                             two-input OR gate
            A    B   C =A+B
            0    0      0                                A
            0    1      1                                                C = A+B
            1    0      1                                B
            1    1      1

---
## Slide 10: Logic functions

NAND
       NAND is the negation of the AND function
       It is a logic function with two or more inputs, which gives the output 0 only if all
       the inputs are 1
            NAND truth table                                     Symbol of a
                                                            two-input NAND gate
             A    B   C = AB
             0    0      1                                 A
             0    1      1                                                  C = AB
                                                           B
             1    0      1
             1    1      0

---
## Slide 11: Logic functions

NOR
       NOR is the negation of the OR function
       It is a logic function with two or more inputs, which gives the output 0 if at least
       one of the inputs is 1
                NOR truth table                                   Symbol of a
                                                              two-input NOR gate
            A     B   C =A+B
            0     0      1                                A
            0     1      0                                                 C = A+B
                                                          B
            1     0      0
            1     1      0

---
## Slide 12: Logic functions

XOR
       XOR is a logic function with two inputs, which gives the output 1 when the inputs
       are different and 0 when they are equal
       It is called exclusive-OR or sum module 2
               XOR truth table                                  Symbol of a
                                                            two-input XOR gate
           A     B   C =A⊕B
           0     0      0                               A
           0     1      1                                               C =A B
           1     0      1                               B
           1     1      0

---
## Slide 13: Boolean algebra


---
## Slide 14: Boolean algebra

      To effectively deal with the analysis and design of logic systems, we need a
      mathematical representation for networks of logic gates
      In 1849, G. Boole presented a powerful mathematical formulation for dealing with
      logical thought and reasoning, and the formal algebra we use today to manipulate
      binary logic expressions is known as Boolean algebra
      Boolean algebra can be very useful in finding simplified logic expressions

---
## Slide 15: Boolean algebra

Associative law
                      (x + y ) + z = x + (y + z)
                  x                    x
                  y                    y
                  z                    z
                        (x · y ) · z = x · (y · z)
                  x                    x
                  y                    y
                  z                    z

---
## Slide 16: Boolean algebra

Distributive law
                       x · (y + z) = (x · y ) + (x · z)
                                        y
                   x
                   y                    x
                   z
                                        z
                       x + (y · z) = (x + y ) · (x + z)
                                        y
                   x
                   y                    x
                   z
                                        z

---
## Slide 17: Boolean algebra

Identity operations and Null elements
          Identity operations
                   x                    1
                                   x
                                                     x
                   0                    x
                                            x ·1=x
                       x +0=x
          Null elements
                   1                    x
                                                     0
                                   1
                   x                    0
                       x +1=1
                                            x ·0=0

---
## Slide 18: Boolean algebra

DeMorgan’s theorems
                          x + y = x̄ · ȳ
                      x             x
                      y             y
                          x · y = x̄ + ȳ
                      x             x
                      y             y

---
## Slide 19: Summary

    Useful Boolean Identities
    Identity operation            A+0=A                                A·1=A
    Commutative law            A+B =B +A                             A·B =B ·A
    Associative law      A + (B + C ) = (A + B) + C            A · (B · C ) = (A · B) · C
    Distributive law   A + (B · C ) = (A + B) · (A + C )   A · (B + C ) = (A · B) + (A · C )
    Complements                    A + Ā = 1                          A · Ā = 0
    Idempotency                   A+A=A                                A·A=A
    Null elements                  A+1=1                                A·0=0
    DeMorgan’s theorem          A · B = Ā + B̄                     A + B = Ā · B̄

---
## Slide 20: Boolean algebra

   NAND and NOR are universal gates since they are able to implement any logic function
     A                    (AA) = A                 A                     (AA) = A
         NOT gate                                      NOT gate
     A              (A+B)                          A              (AB)
                                     A+B                                            AB
     B                                             B
         OR gate                                       AND gate
     A                A                            A                A
                                     (A+B) = AB                                     (AB) = A+B
     B                B                            B                B
         AND gate                                      OR gate

---
## Slide 21: Inverter


---
## Slide 22: Inverter

Voltage transfer characteristic (VTC)
          The Voltage transfer characteristic (VTC) of an inverter is the relationship that
          links the output voltage, vo , to the input voltage, vi
          V+ and V− are the voltage supply levels
          VH and VL are high and low outputs
          VREF is the logic threshold (referred to as VLT )
                                                                            V+
                                                                   vi              vo
                                                                            V–

---
## Slide 23: Inverter

Examples of inverters
          An inverter can be implemented by means of a switch and a resistive load
          The switch can be a mechanical device or a transistor (MOS or bipolar)
          Resistor–transistor logic (RTL) is the oldest class of digital circuits built using
          resistors and bipolar junction transistors (BJTs) as switching devices
                                                    V+                   V+
                                                     R                    R
                               V+                        vo                    vo
                                                                          iD
                        vi            vo
                                            vi                   vi      MS

---
## Slide 24: Inverter

Static and dynamic parameters
    The static parameters of an inverter are:
          Logic threshold
          Logic levels
          Noise margin
          Fan-in and Fan-out
    The dynamic parameters of an inverter are:
          Rise time
          Fall time
          Propagation delay

---
## Slide 25: Inverter

Logic threshold
          In an actual inverter, the transcharacteristic is more gradual
          The logic threshold, VLT , is the auto-biasing voltage of the gate
          Forcing the input at the output voltage, the gate remains biased in the stable
          point, VLT , that is the solution of vo = vi
                  vo
                  VH
                                                                         V+
                                                                                VLT
                  VL
                                            vi
                            VLT

---
## Slide 26: Inverter

Logic levels
           When the input vI is below the input low-logic-level VIL , the output is defined to
           be in the high-output or ‘1’ state
           As vI exceeds the voltage of the input high-logic-level VIH , the output voltage
           reaches the low-output or ‘0’ state
               VIL and VIH are defined by the points
               at which the slope of the
               trascharacteristic equals −1
               Voltages below VIL are reliably
               recognized as logic ‘0’s at the input of
               a logic gate, and voltages above VIH
               are recognized reliably as logic ‘1’s at
               the input

---
## Slide 27: Inverter

Logic levels
           Input voltages between VIL and VIH do not represent valid logic input levels (i.e.,
           undefined logic state region)
           VOL and VOH are the output voltages at the −1 slope points and correspond to
           input levels of VIH and VIL , respectively
               VL is the nominal voltage
               corresponding to a low-logic state at
               the output of a logic gate for vI = VH
               VH is the nominal voltage
               corresponding to a high-logic state at
               the output of a logic gate for vI = VL
               In general, VL ≥ V− and VH ≤ V+

---
## Slide 28: Inverter

Noise margin
         In the digital world, noise represents undesired variations of the logic value of a
         node due to magnetically couplings with external signals (both analog and digital
         ones)

---
## Slide 29: Inverter

Noise margins
          The noise margins in the high state, NMH and in the low state NML are “safety
          margins” that prevent from producing erroneous logic decisions due to noise
                      NMH = VOH − VIH        (noise margin in the high state)
                      NML = VIL − VOL        (noise margin in the low state)

---
## Slide 30: Inverter

Fan-in and Fan-out
                                        fan-in         fan-out
       The number of inputs that
                                        Ii1            Io1
       can be driven by the output
       of a logic gate is called
                                                 INV
       fan-out
                                        Ii2            Io2
       The number of outputs that
       can be applied to the input of
       a logic gate is called fan-in
       They are limited by the logic
                                        Iim            Ion
       gate capacitances

---
## Slide 31: Inverter

Logic gate design goals
          The ideal logic gate is a highly nonlinear device that attempts to quantize the
          input signal into two discrete output levels
          The width of the undefined input range should be minimized and the noise
          margins should generally be as large as possible
          Logic gates should be unidirectional in nature. The input should control the
          output to produce a well-defined logic function (voltage changes at the output of
          a gate should not affect the input side of the circuit)
          The logic levels must be regenerated as the signal passes through the gate. In
          other words, the voltage levels at the output of one gate must be compatible with
          the input voltage levels of the same or similar logic gates
          The gate should be have a sufficiently high fan-in and fan-out
          The gate should consume as little power and area as needed to meet the speed
          requirements of the design

---
## Slide 32: Inverter

Rise time and fall time
          Input and output signals are switches between VL and VH
          Due to parasitic capacitances, the waveforms exhibit nonzero rise and fall times
          We define the 10% point and the 90%
          point as
                   V10% = VL + 0.1(VH − VL )
                   V90% = VL + 0.9(VH − VL )
          The rise time tr is the time required to
          make the transition from the 10% point
          to the 90% point
          The fall time tf is the time required to
          make the transition between the 90%
          point and the 10% point

---
## Slide 33: Inverter

Propagation delay
       Due to parasitic capacitances, propagation
       delays occur between the switching times of
       the input and output waveforms
       We define the 50% point as
                              VH + VL
                     V50% =
                                 2
       Propagation delay is measured as the difference
       in time between the input and output signals
       reaching the 50% points in their respective
       transitions

---
## Slide 34: Inverter

Propagation delay
       The propagation delay on the high-to-low
       output transition is τPHL
       The propagation delay on the low-to-high
       output transition is τPLH
       In general, these two delays will not be equal
       and propagation delay τP is defined as the
       average between τPHL and τPLH
                            τPHL + τPLH
                     τP =
                                 2

---
## Slide 35: Inverter

Propagation delay and switching frequency
        The minimum period for each cycle is
                   Tmin = τPHL + τPLH = 2τP
        The maximum switching frequency results
                                  1          1
                       fmax =          =
                                Tmin        2τP
        This is a theoretical upper bound and practical
        circuits are operated at frequencies 10 to 20
        times lower

---
## Slide 36: Power dissipation


---
## Slide 37: Power dissipation

Static power dissipation
          This power dissipation occurs even if the inverter is not switching and is thus
          known as static power dissipation
                                                     IoL + IoH
                                         PST = VDD
                                                         2
                                                                 VDD
                           vo
                           VH                                     IoH
                                                                        VH
                                                                 VDD
                                                                  IoL
                                                                        VL
                           VL
                                                       vi

---
## Slide 38: Power dissipation

Dynamic power dissipation
          As an inverter is switched from one state to another, current must flow to charge
          (and discharge) the load capacitance, CL
          These currents leads to the dynamic power dissipation
          During a low-to-high transition, the energy from VDD is
                         Z ∞                      Z ∞                     Z VH
                                                          dvo
                EVDD =        VDD ic (t) dt = VDD      CL     dt = CL VDD       dvo =
                           0                       0      dt               VL
                                                 2
                       = CL VDD (VH − VL ) = CL VDD
          where we assumed VH = VDD and VL = 0
                            VDD                       VDD
                              ic
                                     vo    VH                    vo
                                                                      VL
                                     CL                     ic   CL

---
## Slide 39: Power dissipation

Dynamic power dissipation
          After the low-to-high transition, the energy stored in the load capacitor is
                                                   1      2
                                             EC = CL VDD
                                                   2
          which is exactly half of the energy delivered from VDD
          This means that half of the energy delivered from the power supply has been
          dissipated in the inverter gate during the low-to-high transition
          After a subsequent high-to-low transition, the energy stored in the capacitor
          becomes zero, thus indicating that the previously stored energy, EC , has been
          dissipated in the inverter gate
                            VDD                        VDD
                              ic
                                      vo    VH                     vo
                                                                        VL
                                      CL                     ic    CL

---
## Slide 40: Power dissipation

Dynamic power dissipation
          During a complete switching cycle, the energy dissipated by the inverted gate is
                                                     2
                                            Ed = CL VDD
          In a clock cycle, T = 1/f , the average dynamic power dissipation is Pd = Ed /T ,
          or
                                                          2
                                           Pd = CL · f · VDD
          It is apparent the dramatic impact of VDD on the dynamic power dissipation
                            VDD                       VDD
                              ic
                                     vo    VH                    vo
                                                                       VL
                                      CL                    ic   CL

---
## Slide 41: Power-delay product


---
## Slide 42: Power-delay product

      High-speed operation (low τP ) and low power dissipation are often in conflict
      A figure of merit for comparing logic-circuit technologies is the power-delay
      product (PDP) of the basic inverter of the given technology, defined as
                              PDP = P × τP = (PST + Pd ) × τP
      where P is the total power dissipation of the inverter
      The lower the PDP, the more effective the inverter and the logic circuits based on
      the inverter are
      PDP is the energy consumed by the inverter for each basic logic operation

---
## Slide 43: Power-delay product

Logic gate delay versus power dissipation
        At low-power levels, gate delay is
        dominated by inter gate wiring
        capacitance, and the delay decreases as
        power increases
        As device size and power increase, delay is
        limited by the electronic device inherent
        speed and is independent of power
        At even higher power levels, the device
        properties may degrade
        In the low power region, the propagation
        delay decreases in direct proportion to the
        increase in power, corresponding to a
        constant-PDP region
