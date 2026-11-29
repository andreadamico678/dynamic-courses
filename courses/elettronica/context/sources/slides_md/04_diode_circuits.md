# 04 Diode circuits


---
## Slide 1: Electronics

       Diode circuits
prof. ing. Gianluca Giustolisi
  Academic Year 2026/2027
      (ver. September 30, 2026)

---
## Slide 2: Outline

   1 Diode circuits
   2 Small-signal analysis
   3 Multiple-diode circuits
   4 Rectifier circuits
   5 Half-wave rectifier circuits
   6 Full-wave rectifier circuits
   7 Full-wave bridge rectification
   8 Voltage regulation
   9 Dynamic switching behavior of the diode
   10 Photo diodes, solar cells, and light-emitting diodes

---
## Slide 3: Diode circuits


---
## Slide 4: Diode circuit analysis

       The objective of the analysis is to find the quiescent operating point (Q-point), or
       bias point for the diode, defined by the couple of values (VD , ID )
       The loop equation V = ID R + VD represents the constraint placed on the diode
       operating point by the circuit elements
       The diode i-v characteristic represents the allowed dc voltage/current values
       Q-point is obtained by simultaneous solution of these two constraints
                                                                      R 10kΩ
                                                        V            ID             VD
                                                             10V

---
## Slide 5: Diode circuit analysis: methods

       Graphical analysis using the load-line technique
       Analysis with the mathematical model for the diode
       Simplified analysis with an ideal diode model
       Simplified analysis using the constant voltage drop model
       The circuit is ruled by the two equations
               V = ID R + VD                                        R 10kΩ
                       V    
                          D
               ID = IS e − 1
                        VT
                                                          V         ID       VD
                                                              10V

---
## Slide 6: Diode circuit analysis

Load-line analysis
        The diode i-v characteristic may be
        available only in graphical form
        Equation V = ID R + VD defines the
        load line in the ID –VD plane, that is
                   V − VD
              ID =
                      R
                   10 V − 0.6 V
                 =              = 0.94 mA
                      10 kΩ
        The Q-point is the intersection of the
        load line with the diode characteristic
        Q-point = (0.6 V, 0.94 mA)

---
## Slide 7: Diode circuit analysis

Mathematical model for the diode
          Write the i-v equation of the diode solving for VD
                                   V                               
                                      D                         ID
                          ID = IS e − 1
                                     VT
                                                 ⇒ VD = VT ln      +1
                                                                IS
          Substitute VD into the circuit equation V = ID R + VD
                                                             
                                                        ID
                                     V = ID R + VT ln      +1
                                                        IS
          The transcendental equation does not have a closed-form solution but it can be
          solved with iterative methods
          To find an iterative equation, isolate the linear term, ID , to the left-hand side and
          move the logarithmic one to the right-hand side of the equation
                                                                 
                                           1                ID
                                    ID =      V − VT ln        +1
                                          R                 IS

---
## Slide 8: Diode circuit analysis

Mathematical model for the diode
          Since the log function does not change for large variations of ID , we can write the
          iterative equation                "                      !#
                                                            (k)
                                  (k+1)   1                ID
                                 ID     =     V − VT ln         +1
                                          R                 IS
          For every estimation of ID at the iterative step k, we can find a new estimation of
          ID at the iterative step k + 1
                                    (0)
          Choose a reasonable ID and iterate until
                                              (k+1)      (k)
                                             ID       − ID     < error
          Example with IS = 10 fA
                                   step       ID            VD
                                     0    0.93668 mA     0.6332 V
                                     1    0.93684 mA     0.6316 V
                                     2    0.93684 mA     0.6316 V    ← Q-point

---
## Slide 9: Diode circuit analysis

The ideal diode model
          The diode is a non-linear device, but a piecewise linear approximation can be used
          thus enabling linear circuit analysis
          The ideal diode model is the simplest model and consists of two straight-line
          segments
          If the diode is forward-biased (i.e., iD > 0) then the voltage across the diode
          vD = 0 (short-circuit)
          If the diode is reverse-biased (i.e., vD < 0) then the current through the diode
          iD = 0 (open circuit)
                                    ideal diode             short circuit           open circuit
                                                               iD > 0                  iD = 0
                                  A iD            C     A                   C   A                  C
                                                               vD = 0                 vD < 0
                                         vD

---
## Slide 10: Diode circuit analysis

Analysis using the ideal diode model
          The diode has two possible states, and our analysis of diode circuits proceeds as
          follows:
             1 Select a model for the diode
             2 Identify the anode and cathode of the diode and label the diode voltage vD and
               current iD
             3 Make an (educated) guess concerning the region of operation of the diode based on
               the circuit configuration
             4 Analyze the circuit using the diode model appropriate for the assumption in third
               step
             5 Check the results to see if they are consistent with the assumptions
          The complexity of diode circuit analysis increases rapidly as the number of diodes
          increases
          With N diodes the number of possible states is 2N

---
## Slide 11: Diode circuit analysis

Analysis using the ideal diode model
        Guess the diode is on                              Guess the diode is off
        Replace it with a short circuit                    Replace it with an open circuit
                         VD = 0 V                                         ID = 0 A
        Evaluate                                           Evaluate
                        V − VD
                 ID =          = 1 mA                            VD = −V − ID R = −10 V
                          R
        Q-point = (0 V, 1 mA)                              Q-point = (−10 V, 0 A)
              R 10kΩ                   R 10kΩ                   R 10kΩ                R 10kΩ
   V                         V         ID       VD   V                       V        ID       VD
  10V                       10V                      10V                    10V

---
## Slide 12: Diode circuit analysis

Constant voltage drop model
          The piecewise linear model for the diode is improved by the constant voltage drop
          (CVD) model
          The diode is modeled by a voltage source Von in the on-state and by an open
          circuit in the off state
          Alternatively, the CVD model can be seen as a constant voltage Von in series with
          the ideal diode
          A reasonable choice for Von is 0.6 to 0.7 V
                                    real diode              on state           off state
                                                             iD > 0             iD = 0
                                 A iD            C      A              C   A               C
                                        vD                  vD = Von            vD < 0

---
## Slide 13: Diode circuit analysis

Model comparison
          The table compares the results obtained by different analysis methods on the
          reported example circuit
          The current is quite insensitive to the actual choice of diode voltage as a result of
          the exponential dependence of diode current and of the high source voltage (10 V
          in this example)
          The situation would be significantly different if the source voltage were only 1 V,
          suggesting the use of the CVD model
                   R 10kΩ                   Analysis technique          ID         VD
                                            Load-line analysis      0.94 mA       0.6 V
      V            ID       VD              Mathematical model      0.937 mA    0.6316 V
           10V                              Ideal diode model         1 mA         0V
                                            CVD model                0.94 mA      0.6 V

---
## Slide 14: Small-signal analysis


---
## Slide 15: Small-signal analysis

Notations
            In many applications a device is biased by a constant value (Q-point) and a small
            and time-variant signal is superimposed to it
            This class of circuits are studied using the small-signal analysis
            All the variables are expressed as a constant value (Q-point) with a superimposed
            time-variant component, known as small-signal component
                      iD (t) = ID +          id (t)        and   v (t) = VD + vd (t)
                      | {z }   |{z}          |{z}                |D{z }  |{z} | {z }
                      overall   constant   small-signal          overall    constant   small-signal
                                                           iD(t)=ID+id(t)
                                                   vd(t)
                                           vD(t)
                                                      VD

---
## Slide 16: The Taylor expansion

      Omitting for simplicity the explicit dependence on t, the i-v diode equation is
                                               v      
                                                  D
                                      iD = IS e VT − 1
      For the Q-point (constant component) we can write
                                           V      
                                              D
                                   ID = IS e − 1
                                             VT
      however the Q-point (VD , ID ) is often computed using one of the methods
      described before
      For the small-signal component we use a Taylor expansion
                                                                     x     ↔    vD
                          df (x)                                      x0     ↔    VD
      f (x) ≈ f (x0 ) +              · (x − x0 )            where
                           dx x=x0                                 f (x)     ↔    iD
                              
                          diD                                     f (x0 )    ↔    ID
        iD ≈ ID +                    · (vD − VD )
                          dvD vD =VD

---
## Slide 17: Small-signal analysis

       From the Taylor expansion
                                                  
                                           diD
                                 iD − ID =                   · (vD − VD )
                                           dvD      vD =VD
       we observe that
         1   (vD − VD ) is the small-signal voltage, vd
         2   (iD − ID ) is the small-signal current, id
         3   the derivative evaluated for vD = VD means evaluating it in the Q-point, (VD , ID )
       We can write the Taylor expansion in a compact form
                                                           1
                                         id = gd · vd =      · vd
                                                          rd
       where gd and rd define the small-signal conductance and the small-signal
       resistance, respectively
                                             1    diD
                                     gd =       =
                                            rd    dvD Q

---
## Slide 18: Small-signal analysis

The small-signal parameters of a pn junction
          Assume that the diode is biased in the forward region and let us evaluate its
          small-signal conductance, gd
                                                   v       
                                 diD         d        D            IS VVD
                           gd =         =      IS e − 1
                                                     VT
                                                                =      e T
                                 dvD Q     dvD                Q    VT
          Since we are in the forward region, we can assume VD > 4VT ∼ 100 mV, so that
          the exponential term is large with respect to ‘−1’
          Hence                                                VD
                                                      ID ≈ IS e VT
          and
                                                      ID              VT
                                               gd =        ;   rd =
                                                      VT              ID
          The bias current of the diode is a fundamental parameter for the determination of
          the small-signal conductance (or resistance)

---
## Slide 19: Small-signal analysis

The geometrical meaning
    The small-signal analysis has a geometrical                        id = gd · vd
    meaning
    When voltage, vD , is moved back and forth         iD
                                                                                                        slope in the
                                                      (mA)
    with respect to VD , the point Q moves up and      1.5
                                                                                                        Q-point = gD
    down along the black exponential curve
                                                                           Q-point
    In the small-signal analysis we approximate the          ID
                                                       1.0
    black (non-linear) curve with the gray line                                                                 t
    (linear) and assume that the point Q moves
    along this line                                    0.5
                                                                                                    id(t)
    A complex non-linear circuit is therefore
    linearized                                                                              VD
                                                         0
                                                             0.55   0.60   0.65      0.70        0.75    0.80
                                                                                                                vD (V)
    The small-signal analysis allows us to use the
    techniques used to solve systems of linear                                               vd(t)
    equations
                                                                                        t

---
## Slide 20: Small-signal analysis

Example of small-signal analysis
     1   Nullifying the time-dependent generator(s), evaluate the         iD   R 10kΩ
         Q-point (e.g., using the CVD model)
                                                                    vs
                         Q-point = (0.6 V, 0.94 mA)                              D1     vD
                                                                    VS
     2   Evaluate the small-signal parameter(s)
                                                                    10V
                            VT   0.025 V
                       rd =    =         = 26.6 Ω                              R 10kΩ
                            ID   0.94 mA                                  id
     3   Solve the small-signal equivalent circuit
                                                                    vs
                    rd         26.6                                                rd   vd
             vd =        vs =       vs = 2.65 · 10−3 · vs [V]
                  R + rd      10027
                    vs        vs
             id =         =        = 99.7 · 10−6 · vs     [A]
                  R + rd    10027

---
## Slide 21: Small-signal analysis

Example of small-signal analysis
     4   Combine the results of the Q-point with the                     iD   R 10kΩ
         small-signal components
                       rd                                          vs
          vD = VD +         vs = 0.6 + 2.65 · 10−3 · vs      [V]                D1     vD
                     R + rd
                      vs                                           VS
          iD = ID +         = 0.94 · 10−3 + 99.7 · 10−6 · vs [A]
                    R + rd                                         10V
         The small-signal analysis is performed as a sort of             id   R 10kΩ
         superposition principle. First, we find the Q-point by
         acting the bias components only. Then we find the         vs
         effects of the time-variant components. Finally we put
                                                                                  rd   vd
         them all together.

---
## Slide 22: Multiple-diode circuits


---
## Slide 23: Multiple-diode circuits

Example with two diodes
                                          We use the ideal model of the diode
       C 10kΩ     D            E 5kΩ F    Assume D1 and D2 are on
      +15V                D2       –10V                (15 − 0) V
             D1                                    I1 =           = 1.5 mA
                                                          10 kΩ
                                                       [0 − (−10)] V
                                                 ID2 =               = 2 mA
                                                            5 kΩ
                                                 ID1 = I1 − ID2 = −0.5 mA
       C 10kΩ I1 D        ID2 E 5kΩ F     ID1 < 0 is not consistent with D1 on
      +15V                D2       –10V   A new hypothesis is required
               D1 ID1
                                          Since ID2 is consistent and ID1 is not
                                          consistent, the second trial will be. . .

---
## Slide 24: Multiple-diode circuits

Example with two diodes
                                          The second trial will assume D1 off and
       C 10kΩ     D            E 5kΩ F    D2 on
      +15V                         –10V                [15 − (−10)] V
             D1           D2                 I1 = ID2 =               = 1.67 mA
                                                         (10 + 5) kΩ
                                           VD1 = 15 − 1.67 mA × 10 kΩ = −1.67 V
                                          Results are consistent with the hypothesis
                                          The Q-points are:
       C 10kΩ I1 D        ID2 E 5kΩ F
                                              D1 is OFF: Q-point = (−1.67 V, 0 mA)
      +15V                D2       –10V       D2 is ON: Q-point = (0 V, 1.67 mA)
               D1 VD1

---
## Slide 25: Multiple-diode circuits

Example with three diodes
           With three diodes there are eight ON/OFF combinations
           The number of combinations can be reduced by inspection and by using first trials
                               +10V                               D1    D2    D3
                                                                  off   off   off
                      R1       10kΩ
                                                                  off   off   on
                 D1            I1   D2           D3               off   on    off
           A                               C                      off   on    on
            I2             B               I3                     on    off   off
                                                                  on    off   on
      R2       10kΩ                   R3       10kΩ
                                                                  on    on    off
               –20V                            –10V               on    on    on

---
## Slide 26: Multiple-diode circuits

Example with three diodes
             Assume the three diodes are off
             By inspection, there are too high direct voltages
             We need to change our assumptions
                            +10V                                   +10V
                   R1       10kΩ
              D1            I1   D2           D3
       A                                C                    30V     20V     10V
        I2              B               I3                   D1      D2      D3
  R2       10kΩ                    R3       10kΩ
           –20V                             –10V          –20V             –10V

---
## Slide 27: Multiple-diode circuits

Example with three diodes
       Assume the three diodes are on
       (VA = VC = −0.6 V; VB = 0 V)                                      +10V
       Currents are                                                 R1    10kΩ
       I1 = (10 − 0)/10 · 103 = 1 mA                         0.6V        I1     0.6V        0.6V
                                  3                     A                              C
       I2 = [−0.6 − (−20)]/10 · 10 = 1.94 mA
                                                        I2          ID1 B ID2          I3          ID3
       I3 = [−0.6 − (−10)]/10 · 103 = 0.94 mA
                                                   R2       10kΩ                  R3       10kΩ
       Diode currents are
                                                            –20V                           –10V
       ID1 = I2 = 1.94 mA
       ID2 = I1 − I2 = −0.94 mA       ← not consistent with the assumptions
       ID3 = I3 − ID2 = 1.86 mA

---
## Slide 28: Multiple-diode circuits

Example with three diodes
       Assume D1 and D3 are on; D2 is off
       Currents I1 = ID1 = I2 are                                       +10V
                 10 + 20 − 0.6                                  R1      10kΩ
         ID1 =                 = 1.47 mA > 0
                    20 · 103                             0.6V           I1                   0.6V
                                                    A                                   C
       Current I3 = ID3 are                                     ID1 B        VD2                    ID3
                                                    I2                                  I3
                 −0.6 − (−10)
         ID3 =                = 0.94 mA > 0    R2       10kΩ                       R3       10kΩ
                   10 · 103
       Voltage VD2 is                                   –20V                                –10V
        VD2 = 10 − R1 I1 − (−0.6) =                 ID1 > 0, ID3 > 0 and VD2 < 0 are
             = 10 − 14.7 + 0.6 = −4.1 V < 0         consistent with the assumptions

---
## Slide 29: Rectifier circuits


---
## Slide 30: Rectifier circuits

       A diode rectifier is an essential building block of dc power supplies within a power
       electronic equipment
            The power transformer steps down the line voltage and provides electrical isolation
            between the electronic equipment and the power-line circuit
            The diode rectifier converts the input sinusoid vS to a unipolar pulsating waveform.
            The latter is unsuitable as a dc source for electronic circuits and hence requires a
            filter block
            The output of the rectifier filter still contains a time-dependent component, known
            as ripple, that can be reduced by a voltage regulator, mainly based on a Zener diode

---
## Slide 31: Half-wave rectifier circuits


---
## Slide 32: Half-wave rectifier circuits

with resistive load (ideal model for the diode)
           A single diode is used to form the half-wave rectifier circuit
           A sinusoidal voltage source vS is connected to the series combination of diode D1
           and load resistor R
           During the first half of the cycle, for which vS > 0, the source forces a current
           through D1 in the forward direction, and D1 will be on
           During the second half of the cycle, vS < 0 and D1 turns off
            iD     D1
           vS=VPsin(ωt) R          vO

---
## Slide 33: Half-wave rectifier circuits

with resistive load (CVD model for the diode)
        In some cases, the forward voltage drop across
        the diode cannot be neglected
        During the conduction interval, the output
        voltage is one diode drop, Von , smaller than
        the input voltage
                       vO = VP sin ωt − Von
        The output voltage starts increasing only when
        vS > Von
        The output voltage remains zero during the
        off-state interval

---
## Slide 34: Half-wave rectifier circuits

Transformer-driven half-wave rectifier
           A transformer is used to convert the ac voltage available from the power line to
           the desired ac voltage level
           The transformer can step the voltage up or down depending on the application
           It enhances safety by providing isolation from the power line
           The unfiltered output of the half-wave rectifier is not suitable for operation of
           most electronic circuits because constant power supply voltages are required to
           establish proper bias for the electronic devices
           A filter capacitor (or more complex circuit) can be added to filter the output of
           the circuit to remove the time-varying components from the waveform
                               v1                vI=VPsin(ωt)    R    vO

---
## Slide 35: Half-wave rectifier circuits

Rectifier filter capacitor (peak detector)
            As the input voltage starts to rise, the diode turns on and connects the capacitor
            to the source
            At the peak of the input voltage waveform the diode cuts off and is disconnected
            from the rest of the circuit
            The capacitor charges up to
                           Vdc = VP − Von
       v1                        vI=VPsin(ωt)   C   vO

---
## Slide 36: Half-wave rectifier circuits

Half-wave rectifier with RC load
          During the first quarter cycle, the diode conducts and the capacitor is charged
          toward the peak value of the input voltage source
          The diode cuts off at the peak of vI , and the capacitor voltage then discharges
          exponentially through the resistor R
          The discharge continues until the input
          voltage exceeds the output voltage
          The process is then repeated once every
          cycle
     vS                     vI=VPsin(ωt) C   R   vO

---
## Slide 37: Half-wave rectifier circuits

Half-wave rectifier with RC load: ripple voltage
        The circuit is designed so that RC ≫ T
        In the following we shall refer to the t ′ axis
        (note that ωt ′ = ωt − π2 )
        The output voltage ripple, Vr , is the
        difference between the output voltage in
        t ′ = 0 and the one in t ′ = T − ∆T
        Since
                     vO (0) = VP − Von
                                                   T −∆T
            vO (T − ∆T ) = (VP − Von ) e− RC
        we have
                                      T −∆T
                                             
                Vr = (VP − Von ) 1 − e− RC

---
## Slide 38: Half-wave rectifier circuits

Half-wave rectifier with RC load: ripple voltage and equivalent dc current
        Considering that, for small x, ex ≈ 1 + x,
        we have
                                       T − ∆T
                  Vr ≈ (VP − Von )
                                         RC
        Since ∆T ≪ T , we further approximate
                                     T        T
                Vr ≈ (VP − Von )        = Idc
                                     RC       C
        where
                            VP − Von
                        Idc =
                                R
        represents the equivalent dc current that
        discharges the capacitor C in the time
        interval T

---
## Slide 39: Half-wave rectifier circuits

Half-wave rectifier with RC load: conduction interval and conduction angle
        ∆T defines the conduction interval and
        θc = ω∆T defines the conduction angle
        ∆T is found by equating the input to the
        output voltages at t ′ = T − ∆T
        VP cos [ω(T − ∆T )]−Von = (VP −Von )−Vr
        Since ωT = 2π, we have
                  VP cos (ω∆T ) = VP − Vr
                                            2
        Considering that cos x ≈ 1 − x2 , we obtain
                      s                         s
                 1        2Vr                       2Vr
            ∆T =                 and    θc =
                 ω        VP                        VP

---
## Slide 40: Half-wave rectifier circuits

Half-wave rectifier with RC load: diode currents
        A nonzero current is present in the diode
        only during ∆T
        An almost constant dc current is flowing
        out of the filter capacitor to the load
        The diode current has a triangular-like
        shape, whose area corresponds to the
        charge required to restore the one lost
        from the capacitor during each cycle
        A short ∆T leads to high peak diode
        currents
                    iD                  iL
                                       iC
                 vI=VPsin(ωt)      C    R     vO

---
## Slide 41: Half-wave rectifier circuits

Half-wave rectifier with RC load: diode repetitive current
          The diode repetitive current can be modeled approximately by a triangle of height
          IP and width ∆T
          Equating the charge supplied through the diode during ∆T to the charge lost
          from the filter capacitor during T − ∆T yields
                                                ∆T
                                       Q = IP      = Idc (T − ∆T ) ≈ Idc T
                                                 2
          The diode repetitive current is
                                  2T
                       IP = Idc
                                  ∆T
          being
                             VP − Von
                     Idc =
                                R

---
## Slide 42: Half-wave rectifier circuits

Half-wave rectifier with RC load: surge (non repetitive) current
        When the power supply is first turned on,
        the capacitor is completely discharged and
        there will be an even larger current
        through the diode
        The current through the diode is given by
                              d
        id (t) = ic (t) ≈ C      VP sin ωt = ωCVP cos ωt
                              dt
        The peak value of this initial surge current
        occurs at t = 0+ and is given by
                          ISC = ωCVP

---
## Slide 43: Half-wave rectifier circuits

Half-wave rectifier with RC load: peak-inverse-voltage (PIV) rating
        Rectifier diodes are characterized by the
        peak-inverse-voltage (PIV) rating
        The worst-case situation occurs when the
        ripple voltage, Vr , is small and vI (t) is at
        its minimum
            PIV ≥ Vdc − vImin = Vdc − (−VP ) =
                 = VP − Von + VP ≈ 2VP
        In the half-wave rectifier diode must have
        a PIV rating equal to twice the peak
        voltage supplied by the source                          vS    vI=VPsin(ωt) C   R   vO
                           PIV ≥ 2VP

---
## Slide 44: Half-wave rectifier circuits

Diode power dissipation
          In high-current power supply applications, the power dissipation in the rectifier
          diodes can become significant
          Assuming the diode voltage is constant at Von and the diode current has a
          triangular shape, the average diode power dissipation results
                      1 T                      Von T
                        Z                         Z
                                                                     Von ∆T
               PD =          vD (t)iD (t) dt =           iD (t) dt =    IP      = Von Idc
                      T 0                       T T −∆T               T     2
          being Idc = (VP − Von )/R

---
## Slide 45: Half-wave rectifier circuits

Diode power dissipation
          Another source of power dissipation is caused by resistive loss due to internal
          diode series resistance RS
          The average power dissipation in RS can be easily calculated with triangular-shape
          approximation for the diode current
                                                  Z T
                                             1
                                        PD =            iD2 (t)RS dt
                                             T      0
          The evaluation of the integral leads to
                                        1       ∆T   4 T 2
                                    PD = IP2 RS    =     I RS
                                        3       T    3 ∆T dc
          It can be greater than the power dissipation caused by the diode on-voltage
          It can be reduced by minimizing the peak current IP through the use of the
          minimum required size of filter capacitor or by using the full-wave rectifier circuits

---
## Slide 46: Half-wave rectifier circuits

Half-wave rectifier with negative output voltage
          The two circuits below can also be used to produce a negative output voltage
          The diode conducts on the negative half-cycle of the transformer voltage, vI , and
          the dc output voltage is
                                       Vdc = −(VP − Von )
     v1                vI=VPsin(ωt) C        R     vO   v1          vI=VPsin(ωt) C    R    vO

---
## Slide 47: Full-wave rectifier circuits


---
## Slide 48: Full-wave rectifier circuits

       Full-wave rectifier circuit cuts the capacitor discharge time in half, while requiring
       only one-half the filter capacitance to achieve a given ripple voltage
       It uses a center-tapped transformer to generate two voltages with equal
       amplitudes and 180 degrees out of phase
       The diodes operates on alternate half cycles of the input waveform
            For vI > 0, D1 works as a half-wave rectifier and D2 is off
            For vI < 0, D1 is off and D2 works as a half-wave rectifier
       The current in the load has the same direction
       One-half of the transformer is utilized during each half cycle
                                                  D1
                                             vI               C     R     vO
                      vS=VPsin(ωt)
                                             vI
                                                  D2

---
## Slide 49: Full-wave rectifier circuits

      The load receives two current                             D1
      pulses per cycle
                                                           vI             C   R
      The capacitor discharge time is
      less than T2
                                                           vI
      An analysis similar to that for the                        D2 off
                                            vS=VPsin(ωt)
      half-wave rectifier yields the same
      formulas except that the discharge
                                                                 D1 off
      interval is T2 rather than T
      For a given capacitor value, the                     vI             C   R
      ripple voltage is one-half as large
                                                           vI
                                            vS=VPsin(ωt)        D2

---
## Slide 50: Full-wave rectifier circuits

Full-wave rectifier equations
     Vdc = VP − Von
             VP − Von T
     Vr =
                R     2C
             VP − Von
     Idc   =
              sR                       s
          1        T (VP − Von )   1       2Vr
     ∆T =                        =
          ω       RC     VP        ω       VP
                     s
                       2Vr
     θc    = ω∆T =
                       VP
                 T
     IP    = Idc
                 ∆T
     PIV = 2VP

---
## Slide 51: Full-wave rectifier with negative output voltage

       By reversing the polarity of the diodes a full-wave rectifier circuit with a negative
       output voltage is realized
                                                   D1
                                              vI              C    R    vO
                        vS=VPsin(ωt)
                                              vI
                                                   D2

---
## Slide 52: Full-wave bridge rectification


---
## Slide 53: Full-wave bridge rectification

       The center-tapped transformer can be eliminated through two additional diodes in
       the full-wave bridge rectifier circuit
       For vS > 0, D2 and D4 are on and D1 and D3 are off
       For vS < 0, D1 and D3 are on and D2 and D4 are off
       The full transformer voltage is reduced of two diode voltage drops,
       Vdc = VP − 2Von
       As with the previous rectifier circuits, a negative output voltage can be generated
       by reversing diode direction
                                                    D2
                                                    D3
                                    vS                   C    R   vO
                                                    D1
                                                    D4
                                   vS=VPsin(ωt)

---
## Slide 54: Full-wave bridge rectification

peak-inverse-voltage (PIV) rating
          In all cases, Vout = VP − 2Von
          In the case of vS > 0, we have
                                    VA = VP − Von
                                    VB = −Von
                                    VD1 = VA − 0 = VP − Von
                                    VD3 = Vout − VB = VP − Von
                                                A        D2   out
                                                    D3
                                       vS                     C     R
                                                    D1
                                                         D4
                                     vS > 0 B

---
## Slide 55: Full-wave bridge rectification

peak-inverse-voltage (PIV) rating
          In the case of vS < 0, we have
                                    VA = −Von
                                    VB = VP − Von
                                    VD2 = Vout − VA = VP − Von
                                    VD4 = VB − 0 = VP − Von
          In all cases, PIV = VP − Von ≈ VP
                                                A             out
                                                    D2
                                                         D3
                                       vS                     C     R
                                                         D1
                                                    D4
                                     vS < 0 B

---
## Slide 56: Rectifier comparison and design tradeoffs


---
## Slide 57: Rectifier comparison and design tradeoffs

         Rectifier              Half-wave           Full-wave        Full-wave bridge
         parameter               rectifier           rectifier            rectifier
         Filter capacitor      C = VP −V
                                      Vr
                                         on T
                                            R     C = VP −V
                                                         Vr
                                                            on T
                                                               2R    C = VP −2V
                                                                            Vr
                                                                               on T
                                                                                  2R
         PIV rating                 2VP                2VP                  VP
         Peak diode current       Highest            Reduced             Reduced
           at constant Vr            IP                IP /2               IP /2
         Surge current            Highest         Reduced (∝ C )      Reduced (∝ C )
         Comments             Least complexity   Smaller capacitor   Smaller capacitor
                                                     2 diodes            4 diodes
                                                  Requires CTT           No CTT
       The filter capacitor is significant in terms of cost and size
       Full-wave rectifiers can reduce heat dissipation in the diodes
       The benefits of full-wave rectification outweigh the increased circuit complexity
       The bridge eliminates the center-tapped transformer (CTT) and reduces the PIV

---
## Slide 58: Example: AM demodulator

      The waveform of a 100% AM signal is
                                 vAM = 2 (1 + sin ωM t) × sin ωC t
      where ωC = 2πfC is the carrier frequency (fC = 50 kHz) and ωM = 2πfM is the
      message frequency (fM = 5 kHz)
      The envelope of the AM signal contains the information being transmitted and
      can be recovered using the half-wave rectifier
                           6V
                                                                    AM signal
                                                                    message
                           4V
                           2V
                           0V
                           −2V
                           −4V
                              0s     200us   400us          600us       800us   1ms
                                                     Time

---
## Slide 59: Example: AM demodulator

                      vAM R1 2 D1            3
                                                             R3
                                                                    4   AM demodulator
        x              1 1kΩ                             10kΩ           Vx x 0 sin 0 2 50k
                                   D1N4148
                                                                        Vy y 0 sin 1 1 5k
                  y                                                     * Behavioral model of
            vC                          R1         C2         C3
                      vM               5kΩ        20nF        2nF       * the multiplier
                                                                        EAM 1 0 VALUE={V(x)*V(y)}
                                   0                                    R1 1 2 1k
                                                                        D1 2 3 D1N4148
                                                                        R2 3 0 5k
                                                                        C1 3 0 20n
   6V                                                                   R3 3 4 10k
                                              AM signal                 C2 4 0 2n
   4V                              demodulated message                  .tran 1n 1e-3
   2V                                                                   .four 5k v(4)
                                                                        .model D1N4148 D(IS=2.682N N=1.836
   0V
                                                                        + RS=.5664 IKF=44.17M XTI=3 EG=1.11
  −2V                                                                   + CJO=4P M=.3333 VJ=.5 FC=.5
  −4V                                                                   + ISR=1.565N NR=2 BV=100 IBV=100U
     0s          200us     400us          600us      800us        1ms   + TT=11.54N BV=5V)
                                   Time

---
## Slide 60: Example: AM demodulator

                   vAM R1 2 D1        3
                                                  R3
                                                         4   AM demodulator
     x              1 1kΩ                        10kΩ        Vx x 0 sin 0 2 50k
                            D1N4148
                                                             Vy y 0 sin 1 1 5k
               y                                             * Behavioral model of
         vC                      R1        C2      C3
                   vM           5kΩ       20nF     2nF       * the multiplier
                                                             EAM 1 0 VALUE={V(x)*V(y)}
                            0                                R1 1 2 1k
                                                             D1 2 3 D1N4148
                                                             R2 3 0 5k
                                                             C1 3 0 20n
 Fourier components of V(4)                                  R3 3 4 10k
 DC component:0.663264                                       C2 4 0 2n
 Harmonic Frequency Fourier                                  .tran 1n 1e-3
  Number    [Hz]    Component                                .four 5k v(4)
     1     5.000e+3 0.55570                                  .model D1N4148 D(IS=2.682N N=1.836
     2     1.000e+4 0.04099                                  + RS=.5664 IKF=44.17M XTI=3 EG=1.11
     3     1.500e+4 0.01336                                  + CJO=4P M=.3333 VJ=.5 FC=.5
     4     2.000e+4 0.00293                                  + ISR=1.565N NR=2 BV=100 IBV=100U
 Total Harmonic Distortion: 10.519936                        + TT=11.54N BV=5V)

---
## Slide 61: Voltage regulation


---
## Slide 62: Voltage regulation

       Voltage regulation can be easily implemented by a Zener diode, which is able to
       maintain a constant voltage across load resistor

---
## Slide 63: Voltage regulation

Analysis of diode in breakdown region
          In breakdown, a Zener diode is modeled by the series of a voltage sourceVZ and a
          resistor RZ
          The breakdown piecewise linear model can be used during circuit analysis
          When the breakdown region is included, diodes have three possible states thus
          increasing the analysis complexity
                                                                              RZ
                                                                              VZ

---
## Slide 64: Voltage regulation

Analysis of diode in breakdown region: example
          Assume the diode in the breakdown region and substitute the equivalent model
          Solve the circuit (in this case, the current IZ )
                                                 (20 − 5) V
                                      IZ =                    = 2.94 mA
                                               (5000 + 100) Ω
          Verify that the solution is consistent with the assumptions
                                                  IZ = −ID > 0
                         IZ 5kΩ                                       5kΩ ID
                                                                          IZ   100Ω
                                           VZ=5V
              20V                   VD     RZ=100Ω        20V
                            ID                                                 5V
                                          ID

---
## Slide 65: Voltage regulation

Zener diode voltage regulator circuit
           In a voltage regulator circuit, the function of the Zener diode is to maintain a
           constant voltage across the load resistor, RL
           As long as the diode is operating in the reverse breakdown region, a voltage of
           approximately VZ will appear across RL
           To ensure that the diode operates in the breakdown region, IZ must be positive
           If the calculated value of IZ were less than zero, then the Zener diode no longer
           controls the voltage across RL , and the voltage regulator is said to have “dropped
           out of regulation”
                    5kΩ IS              IL                     5kΩ IS             IL
                       R       IZ                                  R        IZ
         VS      20V                         5kΩ   RL   VS   20V       VZ    5V        5kΩ   RL>Rmin
                                VZ=5V
                                RZ=0Ω

---
## Slide 66: Voltage regulation

Zener diode voltage regulator circuit
           The currents IS and IL are equal to
                                             VS − VZ    (20 − 5) V
                                        IS =          =            = 3 mA
                                                R          5 kΩ
                                             VZ     5V
                                        IL =    =       = 1 mA
                                             RL    5 kΩ
           The Zener current is IZ = IS − IL = 2 mA and, since it is positive, the Zener diode
           is in the regulation region
                    5kΩ IS              IL                     5kΩ IS             IL
                       R       IZ                                  R        IZ
         VS      20V                         5kΩ   RL   VS   20V       VZ    5V        5kΩ   RL>Rmin
                                VZ=5V
                                RZ=0Ω

---
## Slide 67: Voltage regulation

Zener diode voltage regulator circuit
           The value Rmin is the minimum load resistor that ensures a proper regulation (i.e.,
           IZ > 0)                                              
                                              VS          1    1
                               IZ = IS − IL =    − VZ       +       >0
                                              R           R   RL
           Solving for RL yields a lower bound on the value of load resistance for which the
           Zener diode will continue to act as a voltage regulator
                                                             R
                                                   RL > V         = Rmin
                                                         S
                                                        VZ   −1
                    5kΩ IS              IL                           5kΩ IS            IL
                       R       IZ                                       R        IZ
         VS      20V                         5kΩ   RL       VS    20V       VZ    5V        5kΩ   RL>Rmin
                                VZ=5V
                                RZ=0Ω

---
## Slide 68: Voltage regulation

Zener diode voltage regulator circuit (with Zener resistance)
          The output voltage is now a function of the current IZ through the Zener diode,
          but for small values of RZ output voltage variation will be small
          Use the KCL to evaluate VL
                                  VS − VL   VL − VZ   VL
                                          =         +    ⇒ VL = 5.19 V
                                     R        RZ      RL
          Use the Ohm law across RZ to evaluate IZ
                                                 VL − VZ
                                         IZ =            ⇒ IZ = 1.9 mA
                                                   RZ
                                              5kΩ IS            IL
                                                 R        IZ
                                   VS      20V       RZ   100Ω R         5kΩ VL
                                                                     L
                                                     VZ    5V

---
## Slide 69: Zener diode SPICE simulation

      We can use SPICE to simulate the Zener circuit
      The breakdown region of a diode is defined using SPICE parameters BV, IBV, and
      RS
      BV sets the breakdown voltage, and IBV represents the current at the breakdown
      voltage
      Setting BV = 5 V, RS = 100 Ω and letting IBV default to 1 mA yields VL = 5.21 V
      and IZ = 1.92 mA, which agree well with our hand calculations
                                 5kΩ IS        IL
                                     R    IZ
                        VS     20V                   RL   5kΩ VL
                                           VZ=5V
                                           RZ=100Ω

---
## Slide 70: Voltage regulation

Line and load regulation
          Line regulation characterizes how sensitive the output voltage is to input voltage
          changes and is expressed as mV/V or as a percentage
                                                             dVL
                                         Line regulation =
                                                             dVS
          Load regulation characterizes how sensitive the output voltage is to changes in the
          load current withdrawn from the regulator and has the units of Ohms
                                                             dVL
                                        Load regulation =
                                                             dIL
          For a fixed load current, the line regulation is RZ / (R + RZ )
          For changes in IL , the load regulation is − (RZ ∥ R)
          The load regulation is the Thévenin equivalent resistance looking back into the
          regulator from the load terminals

---
## Slide 71: Example: Cell-phone charger

               D1      D2           isolation and step-down
   86–265 V                                transformer
    ac input
                                   R                      D5        L
               D4      D3                                                    VO
                                   D6                          C2       C3
                              C1
                                                        Feedback control
                                                            circuitry
                                             optically isolated
                                                  switch

---
## Slide 72: Example: Three-terminal voltage regulator

                                    IS     Three-terminal      IL
                                          voltage regulator
                       D                        (5 V)
                                C
   v1             vS=VPsin ωt       CB1            IREG       CB2   R   +5V

---
## Slide 73: Dynamic switching behavior of the diode


---
## Slide 74: Dynamic switching behavior of the diode

     pn-junction diodes do not turn on or off               R1=750Ω
     instantaneously due to internal capacitances
                                                                      iD
     To understand the dynamic behavior of a pn
     junction, we simulated the diode circuit in the   v1        vD    D1
     figure with SPICE
     The input voltage is a square waveform that
     starts from 0 and moves up to +1.5 V and,
     next, down to −1.5 V
     In the first half, the diode is forward biased
     In the second half, the diode is reverse biased

---
## Slide 75: Dynamic switching behavior of the diode

From off to on
          Diode current increases rapidly but the diode voltage doesn’t
          The current overshoots its final value
                          ID |off→on = (v1 − 0)/R1 = (1.5 − 0)/750 = 2 mA
          and then decreases as the diode turns on and the diode voltage reaches 0.7 V
                   IF = ID |steady-state = (v1 − vD )/R1 = (1.5 − 0.7)/750 = 1.1 mA
          The turn-on time is fast and is determined by the charging of depletion
          capacitance, Cj , through the internal resistance RS

---
## Slide 76: Dynamic switching behavior of the diode

From on to off
          Diode current rapidly reverses direction although the diode remains forward-biased
          by the charge stored for a period of time called storage time, τs
                      IR |on→off = (v1 − vD )/R1 = (−1.5 − 0.7)/750 = −2.9 mA
          The storage time is determined by the diode transit time, τT , and by forward and
          reverse currents, IF and IR
                      τs = τT ln [1 + |IF |/|IR |] = 5 × ln [1 + |1.1|/|2.9|] = 1.6 ns
          where we assumed a transit time of 5 ns

---
## Slide 77: Dynamic switching behavior of the diode

From on to off
          Once the stored charge has been removed, the diode voltage begins to drop and
          charges toward the final value of −1.5 V
          The current in the diode drops rapidly to zero as the diode voltage begins to fall
          As for the turn-on time, the recovery-time is fast and is determined by the
          charging of depletion-layer capacitance, Cj , through the internal resistance RS
          pn junction devices do not turn off instantaneously

---
## Slide 78: Photo diodes, solar cells,

and light-emitting diodes

---
## Slide 79: Photo diodes and photodetectors

      A photo diode is a pn junction where electron-hole pairs can be created by
      illuminating the depletion region
      Electron-hole pairs are generated when electrons jump from the valence to the
      conduction band
      The energy of the incident photons, Ep , must exceed the semiconductor bandgap
                         hc
             Ep = hν =      ≥ EG
                         λ
       h   Planck’s constant (6.626 · 10−34 Js)
       ν   frequency of optical illumination
       c   speed of light (3 · 108 m/s)
       λ   wavelength of optical illumination

---
## Slide 80: Photo diodes and photodetectors

     Photon absorption creates an
     additional current that can be                                      iD
     modeled by a current source iPH in
     parallel with the pn junction diode        λ            iPH              vD
     In a photodetector circuit, the diode is
     reverse-biased to enhance the width
     and electric field in the depletion
     region                                         +VB                  +VB
     The photon-generated current iPH will          R                     R
     flow through resistor R and produce
                                                        vO                    vO
     an output signal voltage given by          λ
                                                                   iPH
               vO = VB − R · iPH

---
## Slide 81: Power generation from solar cells

     In a solar cell, the illumination is constant and
     a dc current, IPH , is generated
     The goal is to extract power from the cell
     The i-v characteristics is plotted in terms of
     the cell current IC and cell voltage VC
     ISC is the maximum current available from the
     cell
     VOC is the voltage across the open-circuited
     cell when all the photo current is flowing into           IC
     the internal pn junction
     To supply power, the product IC × VC must be
                                                         IPH        VC
     positive and the cell should operate near the
     point of maximum output power, Pmax

---
## Slide 82: Light-emitting diodes (LEDs)

      LEDs rely on the annihilation of electrons and holes through recombination
      When a hole and electron recombine, an energy equal to the bandgap of the
      semiconductor can be released in the form of a photon
      This recombination process is present in the forward-biased pn junction diode
      Silicon is not efficient to release photons
      Efficient semiconductors are based on the III-V compound semiconductor (GaAs)
      or the ternary materials such as GaIn1−x Asx and GaIn1−x Px
      LEDs in these compound semiconductor materials provide visible illumination, and
      the color of the output can be controlled by varying the fraction x of arsenic or
      phosphorus in the material.
