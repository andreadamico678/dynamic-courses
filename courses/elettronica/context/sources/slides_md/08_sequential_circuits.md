# 08 Sequential circuits


---
## Slide 1: Electronics

     Sequential circuits
prof. ing. Gianluca Giustolisi
  Academic Year 2026/2027
      (ver. September 30, 2026)

---
## Slide 2: Outline

   1 Basic concepts
   2 Basic memory elements: latches and flip-flops
   3 Shift registers
   4 Counters

---
## Slide 3: Basic concepts


---
## Slide 4: Basic concepts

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
## Slide 5: Basic concepts

      Negative feedback: The feedback loop is inverting and produces an oscillator
      circuit
      Positive feedback: The feedback loop is non-inverting and produces a memory
      element

---
## Slide 6: Basic concepts

      In combinational circuits, the outputs depend only on the inputs at each instant
      of time
      In sequential circuits, the outputs also depend on the sequence of the previous
      inputs and thus memory elements able to store information are required
      There are two approaches to implement a memory element:
          using a bistable device that is able to stably remain into one of two different states
          (i.e., latch and flip/flop)
          using the electrical charge on a capacitor as a storage element: the charged
          capacitor will be considered a “logic one”, while a discharged capacitor will be
          considered a “logic zero”

---
## Slide 7: Basic memory elements: latches and flip-flops


---
## Slide 8: Basic memory elements: latches and flip-flops

Bistable circuit theory
           A bistable device relies on the application of positive feedback that provides a
           circuit with two stable states
           It can then be used to store one bit of information: one stable state would
           correspond to a stored ‘0’, and the other to a stored ‘1’
           A bistable circuit can remain in either state indefinitely, and thus it belongs to the
           category of static sequential circuits

---
## Slide 9: Basic memory elements: latches and flip-flops

Bistable circuit theory
           It consists of two cross-coupled logic inverters, G1 and G2 in positive-feedback loop
           To investigate the operation, we break the feedback loop at the input of G1 and
           apply an input signal, vW
           We consider the voltage-transfer characteristic (VTC) of two cascaded inverters
           by plotting vZ versus vW
           Then, we draw the unity slope line, vW = vZ , (i.e., we reconnect Z to W to close
           the feedback loop)
                                                                  vZ
                 W        G1    X               G1        vX                     C
                                                                VOH
                                    vW
                                                                           B     vW=vZ
                                                                       A
                          G2                    G2              VOL            vZ vs vW
                  Y             Z        vY               vZ
                                                                   0                 vW

---
## Slide 10: Basic memory elements: latches and flip-flops

Bistable circuit theory
           The line intersects the VTC at three points, A, B, and C
           Operating points A and C are stable in the sense that the circuit can remain at
           either one indefinitely
           Operating point B is an unstable since the latch cannot operate at B for any
           significant period of time
                                                               vZ
                 W        G1    X             G1        vX                     C
                                                              VOH
                                    vW
                                                                         B     vW=vZ
                                                                     A
                          G2                  G2              VOL            vZ vs vW
                  Y             Z        vY              vZ
                                                                 0                 vW

---
## Slide 11: Basic memory elements: latches and flip-flops

History
     In 1918 William H. Eccles and Frank W. Jordan, while working at City and Guilds
     Technical College in London, filed the first patent for an electronic bistable element,
     the bellwether of the digital electronic age. The initial design captured the idea of a
     closed positive-feedback loop involving two inverting direct-coupled amplifiers, along
     with “gating” to allow signals to be injected. While the first designs used vacuum
     tubes, the same structure was extended to bipolar and MOS transistors as those
     technologies became commercially available. The Eccles-Jordan flip-flop remains,
     nearly a century later, as an enormous milestone in digital computing.

---
## Slide 12: Basic memory elements: latches and flip-flops

NOR SR Latch
        The SR latch is a bistable device with two inputs (S and R) and two outputs (Q
        and Q), which has two stable states (SET and RESET)
        It is formed by using either two NOR gates or two NAND gates to replace the
        inverters in the simple latch scheme
        The NOR implementation of a SR latch is shown below along with its symbol and
        truth table
        For R = S = 1 we obtain the incoherent state Q = Q = 0, so this combination is
        not used (forbidden state)
          S
                             Q                                    S   R   Qn+1
                                       S   Q                      0   0    Qn
                                                                  0   1    0
                                       R   Q                      1   0    1
                             Q                                    1   1    —
         R

---
## Slide 13: Basic memory elements: latches and flip-flops

NAND SR Latch
        The NAND implementation of a SR latch is shown below along with its symbol
        and truth table
        In this implementation the latch is in complemented logic
        The forbidden state is for R = S = 0 and leads to the incoherent state Q = Q = 1
         S
                              Q                                     S   R   Qn+1
                                        S    Q                      1   1    Qn
                                                                    1   0    0
                                        R    Q                      0   1    1
                              Q                                     0   0    —
         R

---
## Slide 14: Basic memory elements: latches and flip-flops

Flip-flop
            A latch is always sensitive to the variation of its inputs
            If an ‘enable’ signal (clock) is properly added to a latch, a flip-flop is obtained
            Therefore, a flip-flop is sensitive to the variation of the inputs only if the clock is
            enabled
            Different types of flip-flop can be implemented:
                 SR flip-flip
                 JK flip-flop
                 T flip-flop
                 D flip-flop

---
## Slide 15: Basic memory elements: latches and flip-flops

SR Flip-Flop
       The SR Flip-Flop is obtained by adding two        CK    S     R    Qn+1
       AND ports and a clock signal to a SR latch         0   any   any    Qn
       Signals S and R are applied to the SR latch        1    0     0     Qn
       only if CK = 1                                     1    0     1     0
                                                          1    1     0     1
       CK = R = S = 1 is the forbidden state
                                                          1    1     1     —
                     S
                                                     Q
                                                         S Q
                   CK                                    CK
                                                         R Q
                                                     Q
                     R

---
## Slide 16: Basic memory elements: latches and flip-flops

JK Flip-Flop
        A JK Flip-Flop is identical to a SR flip-flop but       CK    J     K    Qn+1
        the forbidden state is turned into a toggle state        0   any   any    Qn
        It is implemented by adding a proper feedback            1    0     0     Qn
        to a NAND SR flip-flop                                   1    0     1     0
                                                                 1    1     0     1
                                                                 1    1     1     Qn
                     J
                                         S    Q             Q    J  Q
                   CK                                            CK
                                         R    Q             Q    K Q
                     K

---
## Slide 17: Basic memory elements: latches and flip-flops

T Flip-Flop
          The T Flip-Flop is obtained by connecting together the inputs of a JK Flip-Flop,
          so only the states J = K = 0 and J = K = 1 have to be considered
          The T Flip-Flop has only two states: memory and toggle
          It is the basic element of counters
                                                                    CK      T    Qn+1
               T      J  Q      Q         T     Q
              CK      CK                                             0     any    Qn
                      K Q       Q         CK Q                       1      0     Qn
                                                                     1      1     Qn

---
## Slide 18: Basic memory elements: latches and flip-flops

D Flip-Flop
        The D Flip-Flop is obtained by connecting an
        inverter between J and K inputs of a JK Flip-Flop,        CK    D    Qn+1
        so only the states J = K̄ = 0 and J = K̄ = 1 have          0   any    Qn
        to be considered                                           1    0     0
        The input is transferred to the output with a delay        1    1     1
        and it is maintained until the input changes
        The D-Flip-Flop is the basic element of shift
        registers
                      CK
                                        J  Q      Q           D   Q
                                        CK
                        D               K Q       Q           CK Q

---
## Slide 19: Basic memory elements: latches and flip-flops

Flip-Flop race around condition
          Suppose to use a D Flip-Flop to invert the output state Q at each clock impulse
          If the clock period, Tck , is too long with respect to the loop delay τloop , the
          output will change many times before the clock returns to zero
          This phenomenon is called race around condition and it happens when typical
          system delays are lower than Tck
          To avoid this situation, Flip-Flops are implemented within master-slave or
          edge-triggered configurations
                                                     VCK
                                        τloop
                                                                            t
                                          D     Q
                                                       Q
                                  VCK     CK Q
                                                                            t
                                                                 τloop

---
## Slide 20: Basic memory elements: latches and flip-flops

Master-Slave SR Flip-Flop
          A Master-Slave SR Flip-Flop is implemented by using two cascaded SR flip-flops
          driven by opposite-phase clock signals
          The first flip-flop is the principal one and is called Master
          The second flip-flop is the auxiliary one and is called Slave
          The input-output path is not continuous
                                          Master        Slave
                                S          S Q          S Q         Q
                               CK          CK           CK
                                R          R Q          R Q         Q

---
## Slide 21: Basic memory elements: latches and flip-flops

Master-Slave SR Flip-Flop
          The slave flip-flop changes its state only when the state of the master is changed
          Master and slave flip-flops are never enabled at the same time
                  Master    Slave                             CK        S     R    Qn+1
          S       S Q       S Q         Q                      0       any   any    Qn
         CK       CK        CK
          R       R Q       R Q         Q
                                                                        0     0     Qn
                                                                        0     1     0
                                                                        1     0     1
                                                                        1     1     —
                                            MASTER   SLAVE    MASTER
                                            ACTIVE   ACTIVE   ACTIVE
                                CK
                                    S
                                    R
                             QM=SS
                                    Q

---
## Slide 22: Basic memory elements: latches and flip-flops

Master-Slave JK Flip-Flop
                  Master    Slave
                                                CK    J     K    Qn+1
       J          J  Q      J  Q    Q
                                                 0   any   any    Qn
      CK          CK        CK
       K          K Q       K Q     Q                 0     0     Qn
                                                      0     1     0
                                                      1     0     1
                                                      1     1     Qn

---
## Slide 23: Basic memory elements: latches and flip-flops

Edge-triggered SR JK Flip-Flop
          If CK = 0 the outputs of the NAND/OR gates are high thus setting S = R = 1
          and freezing the output of the flip-flop
          If CK = 1 the outputs of the OR gates are surely high, thus forcing S = R = 1
          and freezing again the flip-flop
          During the clock transition from 0 to 1 (   ), the outputs of the OR gates are
          maintained high
                 J        Δτ
                                             S    Q         Q           J   Q
               CK                                                        CK
                                             R    Q         Q           K Q
                K         Δτ

---
## Slide 24: Basic memory elements: latches and flip-flops

Edge-triggered SR JK Flip-Flop
          During the clock transition from 1 to 0 ( ), the outputs of the two NAND gates
          do not go high instantaneously but after the gate propagation delay, ∆τ
          In this interval, ∆τ , the outputs of the two NAND gates (that depend on the
          signals J-Q̄ and K -Q) are transferred to the inputs of the SR flip-flop thus
          updating the outputs of the whole gate
                 J        Δτ
                                             S    Q         Q           J   Q
               CK                                                        CK
                                             R    Q         Q           K Q
                K         Δτ

---
## Slide 25: Basic memory elements: latches and flip-flops

Edge-triggered SR JK Flip-Flop
                                 CK     J     K    Qn+1
                                 any   any   any    Qn
                                        0     0     Qn
                                        0     1     0
                                        1     0     1
                                        1     1     Qn
                 J        Δτ
                                         S    Q           Q   J   Q
               CK                                              CK
                                         R    Q           Q   K Q
                K         Δτ

---
## Slide 26: Basic memory elements: latches and flip-flops

JK Flip-Flop comparison
           Master-Slave               Positive                Negative
                                   Edge-Triggered           Edge-Triggered
              J  Q                      J   Q                    J   Q
              CK                         CK                       CK
              K Q                       K Q                      K Q
      CK      J     K     Qn+1   CK     J     K    Qn+1   CK     J     K    Qn+1
       0     any   any     Qn    any   any   any    Qn    any   any   any    Qn
              0     0      Qn           0     0     Qn           0     0     Qn
              0     1      0            0     1     0            0     1     0
              1     0      1            1     0     1            1     0     1
              1     1      Qn           1     1     Qn           1     1     Qn

---
## Slide 27: Basic memory elements: latches and flip-flops

JK Flip-Flop comparison
          Master-Slave                              Positive E.T.                     Negative E.T.
     CK      J       K         Qn+1           CK      J     K    Qn+1           CK       J     K    Qn+1
      0     any     any         Qn            any    any   any    Qn            any     any   any    Qn
             0       0          Qn                    0     0     Qn                     0     0     Qn
             0       1          0                     0     1     0                      0     1     0
             1       0          1                     1     0     1                      1     0     1
             1       1          Qn                    1     1     Qn                     1     1     Qn
                                      1   2          3       4          5   6          7
                          CK
                           J
                           K
                   Q(M-S)
                  Q(P.E.T.)
                  Q(N.E.T.)

---
## Slide 28: Shift registers


---
## Slide 29: Shift registers

       Registers are devices able to memorize binary words of n bits, which can represent
       numbers, codes, or other information
       To store an n-bit word, n D flip-flops (D-FF) are required
       A register contains a number of bits equal to the number of its D-FFs
       Data of shift registers can be read/write in serial (i.e., one bit at a time on one
       line) or in parallel (n bits simultaneously on n lines)
       Four types of shift registers can be implemented:
           Parallel input – Parallel output (PI–PO)
           Serial input – Serial output (SI–SO)
           Serial input – Parallel output (SI–PO)
           Parallel input – Serial output (PI–SO)
                                             write
                             write                        read
                                             read

---
## Slide 30: Shift registers

Parallel input - Parallel output (PI-PO)
                         D3                 D2            D1            D0
                              D     Q            D   Q         D   Q         D   Q
                               CK Q              CK Q          CK Q          CK Q
                CK
                                           Q3            Q2            Q1            Q0

---
## Slide 31: Shift registers

Serial input - Serial output (SI-SO)
                D            D    Q    D   Q   D   Q   D   Q   Q
                             CK Q      CK Q    CK Q    CK Q
               CK

---
## Slide 32: Shift registers

Serial input - Parallel output (SI-PO)
                  D           D     Q         D   Q        D   Q        D   Q
                               CK Q           CK Q         CK Q         CK Q
                CK
                                         Q3           Q2           Q1           Q0

---
## Slide 33: Shift registers

Parallel input - Serial output (PI - SO)
                                 D3            D2       D1              D0
         Load/Shift
                                   D       Q    D   Q    D   Q            D     Q   Q
                                   CK Q         CK Q     CK Q             CK Q
                 CK
                           a
                                       y
                           b                            y = a · sel + b · sel
                                sel

---
## Slide 34: Counters


---
## Slide 35: Counters

      A counter is a register that stores a binary word representing the number of
      counted impulses
      The basic element of a counter is a JK negative edge-triggered (NET) flip flop in
      TOGGLE operation (i.e., a T flip-flop)
      The number of T-FFs and the type of connection determine the module of the
      counter
      With n T-FFs the counter is able to count up to 2n impulses
                  ‘1’
                             T    Q         T    Q         T   Q
                 CK           CK Q           CK Q          CK Q
                                      Q0             Q1            Q2

---
## Slide 36: Counters

      The outputs Q0, Q1, and Q2 (in inverse order) represent the (binary) number of
      impulses counted by the device
      The counters can be also used as frequency dividers
                       ‘1’
                               T    Q            T   Q        T   Q
                      CK        CK Q             CK Q         CK Q
                                        Q0               Q1           Q2
                 0       1      2            3       4        5            6   7
           CK
           Q0
           Q1
           Q2
