# 10 Operational amplifiers


---
## Slide 1: Electronics

   Operational Amplifiers
prof. ing. Gianluca Giustolisi
  Academic Year 2026/2027
      (ver. September 30, 2026)

---
## Slide 2: Outline

   1 Introduction to operational amplifiers
   2 The ideal operational amplifier
   3 Operational amplifier circuits
   4 Non-ideal operational amplifiers

---
## Slide 3: Introduction to operational amplifiers


---
## Slide 4: Introduction to operational amplifiers

       The operational amplifier, or op-amp, is a fundamental building block of analog
       circuit design
       The name originates from their use in specific electronic circuit functions or
       operations, such as scaling, summation, and integration, in analog computers
       Early op-amps were constructed from discrete components (vacuum tubes and
       then transistors, and resistors), and their cost was prohibitively high (tens of
       dollars)
       In the mid-1960s the first integrated-circuit (IC) op-amp was produced: the
       µA709 was made up of a relatively large number of transistors and resistors all on
       the same silicon chip
       Although it had poor characteristics and a high price, its appearance signaled a
       new era in electronic circuit design
       One of the reasons for the popularity of the op-amp is its versatility (one can do
       almost anything with op-amps!)

---
## Slide 5: Introduction to operational amplifiers

The differential amplifier
           The differential amplifier has two inputs, to which the input signals v+ and v− are
           connected, and a single output vO
                                        vo = A (v+ − v− ) = Avid
           They are all referenced to the common (ground or GND) terminal between the
           two power supplies VCC and VEE
           The amplifier is most often drawn without showing the power supplies, or the
           ground connection
                                                       VCC
                                               vo
                                    A                          vid     A
                  v+
                                                                                 vo
                                                       VEE
                             v–

---
## Slide 6: Introduction to operational amplifiers

Differential amplifier: voltage transfer characteristic (VTC)
      The total input voltage, vID , and the total
      output voltage, vO , are the sum of a
      dc-value and a small-signal component
                       vID = VID + vid
                        vO = VO + vo
      The voltage gain A is is defined by the
      slope of the amplifier’s VTC, evaluated for
      a given dc bias voltage, VID
      We have
                           vo = Avid
                                                                     ∂vO
                                                                A=
                                                                     ∂vID vID =VID

---
## Slide 7: Introduction to operational amplifiers

Differential amplifier: signal amplification
           To provide linear amplification of the signal vid , the total input signal must be
           biased by the dc voltage VID into the central high-slope region of the characteristic

---
## Slide 8: Introduction to operational amplifiers

Differential amplifier: distortion
           If the input signal is too large, then the output waveform will be significantly
           distorted
           A measure of the distortion in such a signal is given by its Total Harmonic
           Distortion (THD)

---
## Slide 9: Introduction to operational amplifiers

Differential amplifier: model
           For purposes of signal analysis, the differential amplifier can be represented by its
           input resistance Rid , output resistance Ro , and controlled voltage source Avid
           The v+ and v− terminals are therefore referred to as the non-inverting input and
           inverting input, respectively
                                     i+
                                v+
                                                        Ro            vo
                                      vid      Rid
                                     i–               Avid
                                v–

---
## Slide 10: Introduction to operational amplifiers

Differential amplifier: model
           In a typical application, the amplifier is driven by a signal source having a
           Thévenin equivalent voltage vi and resistance RI and is connected to a load
           represented by the resistor RL
                                RI
                                                      Ro            vo
                           vi        vid     Rid
                                                    Avid
                                                                         RL

---
## Slide 11: The ideal operational amplifier


---
## Slide 12: The ideal operational amplifier

       The ideal operational amplifier is a special case of the differential amplifier, in
       which A = ∞, Rid = ∞ and Ro = 0, hence
                                             vo = Avid
                                  i+
                            v+
                                                       Ro             vo
                                    vid       Rid
                                  i–                 Avid
                            v–

---
## Slide 13: The ideal operational amplifier

Assumptions for ideal op-amp
          In presence of negative feedback, the output voltage will be finite (i.e., |vo | < ∞)
          If A is infinite, then the input voltage vid will be zero
                                              vo
                                   vid = lim     =0        or     v+ = v−
                                        A→∞ A
          This condition is the Assumption 1 for ideal op-amp circuit analysis and is also
          called virtual short-circuit
                                    i+
                               v+
                                                      Ro             vo
                                     vid      Rid
                                    i–               Avid
                               v–

---
## Slide 14: The ideal operational amplifier

Assumptions for ideal op-amp
          An infinite value for the input resistance Rid forces the two input currents, i+ and
          i− , to be zero, which will be Assumption 2 for analysis of ideal op-amp circuits
          Note that Assumption 2 is verified also when Rid is finite, thanks to the virtual
          short-circuit (i.e., vid = 0)
                                    i+
                               v+
                                                      Ro            vo
                                     vid     Rid
                                    i–              Avid
                               v–

---
## Slide 15: The ideal operational amplifier

Characteristics of the ideal op-amp
          Infinite open-loop gain A
          Infinite input impedance
          Zero output impedance
          Infinite bandwidth
                            inverting input
                                      1    i1=0
                           v1                                       3 vo
                                                  A(v2 – v1)
                                      2    i2=0
                                                                output
                                v2
                                          non inverting input

---
## Slide 16: Operational amplifier circuits


---
## Slide 17: Operational amplifier circuits

Early op-amps and analog computation
    In 1941, Karl D. Swartzel Jr. of Bell Labs patented “the summing amplifier,” a high-gain dc
    inverting amplifier, intended to be used with negative feedback. This precursor of the op-amp
    used three vacuum tubes (the predecessor of the transistor) and ±350-V power supplies to
    achieve a gain of 90 dB. Though lacking a differential input, it provided the usual applications
    of summation, integration, and general filtering using convenient passive resistive and
    capacitive components.
    Soon after (1942), Loebe Julie, working with Professor John R. Regazzini at Columbia
    University, created a differential version, still using vacuum tubes. During World War II, these
    units were used extensively to provide analog computational functions in association with
    radar-directed antiaircraft firing control involving aircraft speed projection.
    In the early 1950s, driven by the demonstrated wartime success of op-amp-based computation,
    general-purpose commercial systems called “analog computers” began to appear. They
    consisted of a few dozen op-amps and associated passive components, including
    potentiometers; the interconnections required for programming were achieved with plug boards.
    These computers were used to solve differential equations.

---
## Slide 18: Operational amplifier circuits

The inverting configuration
          An inverting-amplifier circuit is built by grounding the positive input of the
          op-amp and connecting resistors R1 and R2 , called the feedback network, between
          the inverting input and the signal source and amplifier output node
                                                   i 2 R2
                                   i1 R1    i–=0
                                                               vo
                              vi

---
## Slide 19: Operational amplifier circuits

The inverting configuration: voltage gain
          Considering that v− = v+ = 0 (assumption 1), the currents across the resistors are
                               vi − v−    vi             v− − v o      vo
                          i1 =         =       and i2 =           =−
                                  R1     R1                 R2         R2
          Considering that i− = 0 (assumption 2), the KCL imposes
                                                    i1 = i2 + i− = i2
          Substituting i1 and i2 , the voltage gain, Av = vo /vi , results
                                                        R2
                                                Av = −
                                                        R1
                                                             i 2 R2
                                            i1 R1     i–=0
                                                                        vo
                                  vi

---
## Slide 20: Operational amplifier circuits

The inverting configuration: input resistance
          The input resistance is defined as the equivalent resistance seen by the input
          voltage source
          Following the definition, it is given by
                                                            vi
                                                    Rin =
                                                            i1
          We found that i1 = vi /R1 , hence
                                                    Rin = R1
                                                           i2 R2
                                            i1 R1   i–=0
                                                                   vo
                                 vi
                                         Rin

---
## Slide 21: Operational amplifier circuits

The inverting configuration: output resistance
          To find the output resistance, we nullify all the independent sources (i.e., vi = 0)
          and place a current test generator, ix , at the node of interest
          Reading the voltage across the test generator allows us to find the output
          resistance
                                                     vx
                                              Rout =
                                                     ix
                                                    i2   R2
                                   i1   R1       i–=0
                                                                     ix   vx
                                                              Rout

---
## Slide 22: Operational amplifier circuits

The inverting configuration: output resistance
          Since v− = 0 (assumption 1)
                                                         v− − 0
                                                  i1 =          =0
                                                           R1
          Since i− = 0 (assumption 2), we have i2 = i1 + i− = 0
          Writing the Ohm law across R2 means vx − v− = R2 i2 = 0 that leads to vx = 0
          The output resistance is
                                             Rout = 0
                                                    i2   R2
                                   i1   R1       i–=0
                                                                       ix   vx
                                                                Rout

---
## Slide 23: Operational amplifier circuits

The trans-resistance amplifier: I/V converter
          In the inverting amplifier, the input voltage source injects a current into the
          summing node through resistor R1
          If instead the current is directly injected by a current source, we form a
          transresistance amplifier, also called current-to-voltage (I-V) converter
          The transresistance gain, Atr = vo /ii has units of resistance and is equal to −R2
          Both input, Rin , and output, Rout , resistances are zero
                              i2    R2
                                                                      Atr = −R2
                                                                      Rin = 0
                                                vo
                ii                                                    Rout = 0

---
## Slide 24: Operational amplifier circuits

The non-inverting configuration
          The op-amp can also be used to construct a noninverting amplifier
          The input signal is applied to the positive or (non inverting) input terminal
          A portion of the output signal is fed back to the negative input terminal (negative
          feedback)
                                               i2   R2
                                    i1    R1
                                                                vo
                                         vi

---
## Slide 25: Operational amplifier circuits

The non-inverting configuration: voltage gain
          Considering that v− = v+ = vi (assumption 1), the currents across the resistors
          are
                                          vi              vo − vi
                                     i1 =      and i2 =
                                          R1                R2
          Considering that i1 = i2 (assumption 2), the voltage gain, Av = vo /vi , results
                                                                R2
                                                     Av = 1 +
                                                                R1
                                                      i2   R2
                                        i1      R1
                                                                     vo
                                             vi

---
## Slide 26: Operational amplifier circuits

The non-inverting configuration: input and output resistances
          Using Assumption 2, i+ = 0, and the input resistance of the non inverting
          amplifier is given by
                                             Rin = ∞
          The output resistance is evaluated using the same topology of the inverting
          configuration, hence
                                              Rout = 0
            Input resistance evaluation                         Output resistance evaluation
                          i2   R2                                         i2   R2
                   R1                                                R1                Rout
             i1                                                 i1
                                            vo
                                                                                       ix      vx
                  vi

---
## Slide 27: Operational amplifier circuits

The voltage follower (Unity-gain buffer)
          A special case of the noninverting amplifier is the unity-gain buffer, or voltage
          follower, in which the value of R1 is infinite and that of R2 is zero
                                                  Av   =1
                                                  Rin = ∞
                                                  Rout = 0
                                     R2
                      R1
                                             vo                                    vo
                      vi                                     vi

---
## Slide 28: Operational amplifier circuits

Summary of the Ideal Inverting and Noninverting Amplifiers
                Inverting Amplifier                               Non Inverting Amplifier
                               R2                                                   R2
                R1                                                 R1
                                            vo                                              vo
       vi
                                                                   vi
                                           Inverting amplifier   Non inverting amplifier
                Voltage gain Av                    − RR21                1 + RR12
                Input resistance Rin                R1                     ∞
                Output resistance Rout               0                      0

---
## Slide 29: Operational amplifier circuits

The summing amplifier
         The summing amplifier is based on an inverting configuration
         The output voltage sums the scaled replicas of the two input voltages, and the
         scale factors may be independently adjusted
         The inverting input node is known as the summing node
         Any number of inputs can be connected to the summing node
                               i 3 R3                      Using the superposition
                                                           principle, it is easy to
               i1 R1    i–=0                               demonstrate that
                                           vo                          
                                                                          R3      R3
                                                                                        
        v1
                                                              vo = −         v1 +    v2
                                                                          R1      R2
               i2 R2
        v2

---
## Slide 30: Operational amplifier circuits

The summing amplifier: Digital-to-Analog Converter (DAC) Circuits
          The weighted resistor DAC is one of the simplest digital-to-analog converter
          The output is
                     vo = b1 2−1 + b2 2−2 + · · · + bn 2−n VREF for bi ∈ [1, 0]
                                                          
          where b1 is the MSB and bn the LSB
          It is very difficulty to maintain accurate resistor ratios over a very wide range of
          resistor values (e.g., 4096:1 for 12 bits)
                                                                             R
                                                                                 vo
                             2nR                   4R            2R
                    bn                    b2            b1
                         0                     1             0
                                                                      VREF

---
## Slide 31: Operational amplifier circuits

The summing amplifier: Digital-to-Analog Converter (DAC) Circuits
          The R-2R ladder avoids the problem of a wide range of resistor values and is
          well-suited to integrated circuit realization
          By forming successive Thévenin equivalents proceeding from left to right at each
          node in the ladder, we can show that the contribution of each bit is reduced by a
          factor of 2 going from the MSB to LSB
                                                                                R
                      2R             R                 R
                                                                                    vo
                                    2R                2R            2R
                           bn                b2            b1
                                0                 1             0
                                                                         VREF

---
## Slide 32: Operational amplifier circuits

The difference amplifier
          The operational amplifier may itself be used in a difference amplifier
          configuration, which amplifies the difference between two input signals
          It is based on a combination of the two inverting and noninverting configurations
          It can be analyzed by using the superposition effect
                                       R1          R2
                                vi1
                                       R3                        vo
                                vi2
                                         R4

---
## Slide 33: Operational amplifier circuits

The difference amplifier
            R1              R2                                R1        R2
    vi1
                                    vo1                                          vo2
                                                              R3
                                                       vi2
     R3       R4                                                 R4
                                                                   
                           R2                      R4            R2         R4 1 + R2 /R1
               vo1 = −        vi1          vo2 =              1+      vi2 =   ·           vi2
                           R1                    R3 + R4         R1         R3 1 + R4 /R3
          Setting R4 /R3 = R2 /R1 we have for vo = vo1 + vo2
                                                   R2
                                          vo = −      (vi1 − vi2 )
                                                   R1

---
## Slide 34: Operational amplifier circuits

The inverting configuration with general impedances
          Consider the inverting closed-loop configuration with impedances Z1 (s) and Z2 (s)
          replacing resistors R1 and R2
                                                          Z2
                                              Z1
                                      Vi
                                                                   Vo
          The closed-loop transfer function is
                                                Vo (s)    Z2 (s)
                                                       =−
                                                Vi (s)    Z1 (s)
          Replacing s by jω provides the transfer function for physical frequencies ω, that is,
          the transmission magnitude and phase for a sinusoidal input signal of frequency ω

---
## Slide 35: Operational amplifier circuits

The Miller integrator
          By placing a capacitor in the feedback path (i.e., in place of Z2 in and a resistor
          at the input (in place of Z1 ), we obtain a circuit that realizes the mathematical
          operation of integration
                                                       C
                                          R
                                   Vi
                                                                   Vo
          The circuit is known as the Miller integrator and its transfer function is
                                              Vo (s)     1
                                                     =−
                                              Vi (s)    sRC

---
## Slide 36: Operational amplifier circuits

The integrator: time-domain analysis
          Considering that v− = v+ = 0 (Assumption 1) and that i− = i+ = 0 (Assumption
          2), we have
                            vi − 0               dvc    d(0 − vo )      dvo
                                   = iR = iC = C     =C            = −C
                               R                 dt        dt           dt
          Integrating both sides yields
                                     Z t
                                 1
                     vo (t) = −          vi (τ ) dτ + vo (0)   where vo (0) = −VC (0)
                                RC 0
                                                   iC C
                                        iR R
                                   vi
                                                                    vo

---
## Slide 37: Operational amplifier circuits

The integrator: time-domain analysis
          The circuit provides an output voltage that is proportional to the time integral of
          the input, with VC (0) being the initial condition of integration and RC the
          integrator time constant
          Note that there is a negative sign attached to the output voltage, and thus this
          integrator circuit is said to be an inverting integrator
                              C                                         Z t
                                                                    1
                R                                       vo (t) = −            vi (τ ) dτ + vo (0)
                                                                   RC    0
        Vi
                                       Vo               vo (0) = −VC (0)

---
## Slide 38: Operational amplifier circuits

The integrator: frequency-domain analysis
          The integrator circuit can be described also in the frequency domain by
                                                1
          substituting Z1 (s) = R and Z2 (s) = sC
                                    Vo (s)          1            1
                                                =−          =−
                                    Vi (s) s=jω    sRC s=jω    jωRC
          The Bode plot is a straight line of slope −20 dB/decade
                                                                       1
          The integrator frequency is the transition frequency ωint = RC
         dB                                                                C
                                                              R
                                                       Vi
                         –20dB/dec                                                  Vo
           0
                                   1 ω (log)
                                  RC

---
## Slide 39: Operational amplifier circuits

Dumped integrator
         At ω = 0, the magnitude of the integrator transfer function is infinite i.e., at dc
         the op-amp is operating without negative feedback since the capacitor is open
         The practical effect is the saturation of the output due to a tiny dc input signal
         The circuit must be used inside an external feedback loop
        dB                                                                  C
                                                               R
                                                        Vi
                      –20dB/dec                                                        Vo
          0
                               1 ω (log)
                              RC

---
## Slide 40: Operational amplifier circuits

Dumped integrator
         The dumped integrator uses resistor RF to solve the dc problem
                                        Vo (s)      RF /R
                                               =−
                                        Vi (s)    1 + sRF C
         The dc gain is –RF /R (i.e., the integrator is a simple inverting amplifier)
         The circuit approximates the ideal integrator for ω ≫ 1/(RF C )
        dB                                                                 RF
                                                                            C
                      –20dB/dec
                                                               R
                                                        Vi
                                                                                        Vo
          0
               1               1 ω (log)
              RFC             RC

---
## Slide 41: Operational amplifier circuits

The differentiator
           Interchanging the location of the capacitor and the resistor of the integrator circuit
           results in the circuit that performs the mathematical function of differentiation
                                              Vo (s)
                                                     = −sRC
                                              Vi (s)
           The differentiator is seldom used because of stability problems
                                                      R
                                         C
                                  Vi
                                                                  Vo

---
## Slide 42: Operational amplifier circuits

The differentiator
           Considering that v− = v+ = 0 (Assumption 1) and that i− = i+ = 0 (Assumption
           2), we have
                                dvc    d(vi − 0)    dvi        0 − vo    vo
                      iC = C        =C           =C     = iR =        =−
                                 dt       dt         dt          R       R
           Isolating vo leads to
                                                      dvi (t)
                                         vo (t) = −RC
                                                        dt
         dB                                                        iR R
                                                         iC C
                                                    vi
                                                                                 vo
                               +20dB/dec
           0
                  1                 ω (log)
                 RC

---
## Slide 43: Non-ideal operational amplifiers


---
## Slide 44: Non-ideal operational amplifiers

Limitations of non-ideal op-amps
          Real op-amps do not have any of the characteristics of the ideal one
          In fact, they have additional limitations, as listed below:
                Finite open loop gain
                Finite input resistance
                Nonzero output resistance
                Offset voltage
                Limited output voltage range
                Limited output current capability
                Finite common-mode rejection
                Finite power supply rejection
                Limited bandwidth
                Limited slew rate
          To choose an op-amp is required to understand its limitations
          The effect of each of the nonideal characteristics can be considered
          independently,while assuming the others are ideal

---
## Slide 45: Non-ideal operational amplifiers

Review of negative feedback in electronic systems
          Feedback systems are described by the block-diagram below
          It consists of an amplifier with transfer function A(s), referred to as the open-loop
          amplifier, a feedback network with transfer function β(s), and a summing block
                                                   vd        vo
                                                        A
                                                                     load
                                  vi          vf
                                                        β

---
## Slide 46: Non-ideal operational amplifiers

Review of negative feedback in electronic systems
          Solving for Av = vo /vi yields the expression for the closed-loop gain of a feedback
          amplifier
                             vd                vo
                                   A                                                vd = vi − vf
                                                    load                            vo = Avd
            vi          vf
                                                                                    vf = βvo
                                   β
                                                                                       
                                  vo      A     1         βA                         T
                             Av =    =        =                      = Aideal
                                                                        v
                                  vi   1 + βA   β       1 + βA                      1+T
          The product T = βA defines the loop gain (T > 0 for negative feedback)
          The latter holds for all types of feedback amplifiers

---
## Slide 47: Non-ideal operational amplifiers

Gain error and fractional gain error
           The gain error (GE) is defined as the difference between the ideal gain and the
           actual gain
                                                                      Aideal
                                                                       v
                                  GE = gainideal − gain = Aideal
                                                           v     −A=
                                                                     1+T
           This error is more often expressed as a fractional or percentage error, and the
           fractional gain error (FGE) is defined as
                                                  GE       1    1
                                         FGE =    ideal
                                                        =     ≈
                                                 Av       1+T   T

---
## Slide 48: Non-ideal operational amplifiers

Finite open-loop gain: non-inverting amplifier
          A portion of the output is fed back to the inverting input
                                                        R1
                                             v− =              vo = βvo
                                                      R1 + R 2
          being β = R1R+R
                        1
                          2
                            the feedback factor
          The output depends on the difference voltage vid = v+ − v−
                                        vo = A (v+ − v− ) = A (vi − βvo )
                                                            i2   R2
                                        i1   R1
                                                      vid        A        vo
                                                 vi

---
## Slide 49: Non-ideal operational amplifiers

Finite open-loop gain: non-inverting amplifier
          Solving for vo /vi , we get
                                       vo      A     1 βA               T
                               Av =       =        =          = Aideal
                                                                 v
                                       vi   1 + βA   β 1 + βA          1+T
          where
                                                            1     R2
                                                 Aideal
                                                  v     =     =1+
                                                            β     R1
           The difference input results                                          i2   R2
                          vo    vi                                   R1
                  vid =      =                                  i1
                          A    1+T
                                                                           vid        A    vo
                                                                      vi

---
## Slide 50: Non-ideal operational amplifiers

Finite open-loop gain: inverting amplifier
           Equating i1 and i2 , we find
                                             vi − v−             v− − vo
                                                     = i1 = i2 =
                                                R1                 R2
           Substituting v− = − vAo and solving for vo leads to
                                                 
                                            R1
                          vo       R2     R1 +R2 A               βA             T
                    Av =     =−                     = Aideal
                                                          v           = Aideal
                                                                         v
                          vi       R1 1 +      R1
                                                     A         1 + βA          1+T
                                                     R1 +R2
                                                               i2   R2
                                             i1 R1
                                                         vid        A    vo
                                    vi

---
## Slide 51: Non-ideal operational amplifiers

Non-zero output resistance
          The output resistance is independent of the configuration
          Applying the test generator, vx , the current ix is
                                                    ix = io + i2
          The two currents are
                                             vx − Avid                    vx
                                  io =                    ;    i2 =
                                                Ro                     R1 + R2
                                                         Ro                io     ix
                                            vid   Avid
                                                                                       vx
                                        i–=0                                    Rout
                             R1   i1                      R2          i2
                                       v1

---
## Slide 52: Non-ideal operational amplifiers

Non-zero output resistance
          Since vid = −v1 and v1 = R1R+R
                                       1
                                         2
                                           vx = βvx , we have
                          vx − Avid     vx + Av1    vx + βAvx   1 + βA
                             io =    =            =           =        vx
                              Ro           Ro           Ro        Ro
          Summing the two current contributions, we obtain
                                               1     ix   1 + βA      1
                                                   =    =        +
                                              Rout   vx     Ro     R1 + R 2
                                                                Ro         io     ix
                                                   vid   Avid
                                                                                       vx
                                               i–=0                             Rout
                                    R1   i1                      R2   i2
                                              v1

---
## Slide 53: Non-ideal operational amplifiers

Non-zero output resistance
          The output resistance is
                                        Ro                   Ro
                             Rout =          ∥ (R1 + R2 ) =     ∥ (R1 + R2 )
                                      1 + βA                1+T
          In general Ro / (1 + βA) ≪ (R1 + R2 ), so that
                                                                   Ro
                                                       Rout ≈
                                                                  1+T
                                                             Ro              io     ix
                                                vid   Avid
                                                                                         vx
                                            i–=0                                  Rout
                              R1      i1                        R2      i2
                                           v1

---
## Slide 54: Non-ideal operational amplifiers

Input resistance: inverting amplifier
           The input resistance is dependent on the configuration
           In the inverting configuration we have
                                                          
                                                   R2
                                    Rin = R1 +        ∥ Rid ≈ R1
                                                  1+A
                                                      i2   R2
                                    ix=i1 R1        iid
                                               v1
                                                           Rid          io   vo
                               vx                   vid
                                        Rin                      Avid

---
## Slide 55: Non-ideal operational amplifiers

Input resistance: non-inverting amplifier
           In the non inverting configuration we have
                               Rin = [Rid + (R1 ∥ R2 )] (1 + βA) ≈ Rid (1 + βA)
           where
                                                      Rd ∥ R1          R1
                                            β=                     ≈
                                                   (Rd ∥ R1 ) + R2   R1 + R2
                                              ix
                                                             Rid                io   vo
                                  vx                   vid
                                            Rin                    Avid
                                       R1    i1                       R2   i2
                                                  v1

---
## Slide 56: Non-ideal operational amplifiers

Summary of non-ideal inverting and non-inverting amplifiers
          The table is a summary of the simplified expressions for the closed-loop voltage
          gain, input resistance, and output resistance of the inverting and noninverting
          amplifiers
          Op-amp circuits are usually designed with large loop-gain, thus the gain error
          caused by finite gain will be negligible
                             Inverting amplifier               Non inverting amplifier
                                                                       
                    Av        −R      T
                                R1 1+T ≈ − R1
                                 2             R2
                                                                1+ R2
                                                                   R1
                                                                          T
                                                                         1+T ≈ 1 + R1
                                                                                     R2
                                            
                                    R2
                    Rin     R1 + 1+A    ∥ Rid ≈ R1                   Rid (1 + T )
                                         Ro                              Ro
                    Rout                1+T                             1+T
                                         1                               1
                    FGE                 1+T                             1+T

---
## Slide 57: Non-ideal operational amplifiers

DC error sources
          An important class of error sources results from the need to bias the internal
          circuits that form the op-amp and from mismatches between pairs of devices in
          these circuits
          These dc error sources include the
               The input-offset voltage, VOS
               The input-bias currents, IB1 and IB2
               The input-offset current, IOS

---
## Slide 58: Non-ideal operational amplifiers

DC error sources: input-offset voltage
          When the amplifier inputs of the are both zero, the output will not be zero
          A small equivalent dc voltage seems to have been applied to the input of an
          offset-free amplifier
          The equivalent dc input-offset voltage VOS is defined as
                                                 VO
                                         VOS =
                                                  A v+ =v− =0
          The op-amp output voltage expression including the effects of this offset voltage is
                                         vo = A (vID + VOS )
                                                         VO
                                                 A

---
## Slide 59: Non-ideal operational amplifiers

DC error sources: input-offset voltage
          The offset voltage arises mainly from mismatches in the transistors in the input
          stage of the op-amp
          It varies randomly so the actual sign is not known, and only the magnitude of the
          worst-case value is specified
          Typical offset voltage values are about 10 mV, but internally trimmed op-amps
          have VOS < 0.25 mV
                        voltage follower                non-inverting
                        VOS                            VOS
                                           VO                                 VO
                                                                            R2
                                                                            R1

---
## Slide 60: Non-ideal operational amplifiers

DC error sources: input-offset voltage
          VOS is measured by using a voltage follower configuration or a non inverting
          amplifier
          The offset voltage can be modeled by a voltage source, VOS , in series with the
          input to an ideal amplifier
                        voltage follower                 non-inverting
                        VOS                             VOS
                                           VO                                 VO
                                                                             R2
                                                                             R1

---
## Slide 61: Non-ideal operational amplifiers

Differential and Common-Mode Signals
         Difference amplifiers are, in general, driven by two generic signals v1 and v2 and,
         since the amplifier is linear, we can use the superposition principle to study them
         However, due to the inherent nature of a difference amplifier, a better choice is to
         use a proper linear combination of v1 and v2 and adopt the superposition principle
         on this new couple of signals
         The differential input signal, vid , is the difference between the two input signals v1
         and v2
                                                vid = v2 − v1
         The common-mode input signal, vicm , is the average of the two input signals v1
         and v2 ; namely
                                               1
                                     vicm = (v1 + v2 )
                                               2

---
## Slide 62: Non-ideal operational amplifiers

Differential and Common-Mode Signals
         The input signals, v1 and v2 , can be expressed in terms of their differential and
         common-mode components
                                                           1
                                                v1 = vicm − vid
                                                           2
                                                           1
                                                v2 = vicm + vid
                                                           2
         The superposition principle can then be applied on the two new input signals vid
         and vicm
                              A        B                      A     B
                                                       –vid              +vid
                         v1                v2           2                 2
                                                                  vicm

---
## Slide 63: Non-ideal operational amplifiers

Differential and Common-Mode gain
         In a real difference amplifier, the output voltage also responds to the
         common-mode input signals
         The differential-mode input signal is amplified by the differential-mode gain, A
         The common-mode input signal is amplified by the common-mode gain, Acm
         The overall output voltage is therefore:
                                                                      v1 + v2
                           vo = Avid + Acm vicm = A(v2 − v1 ) + Acm
                                                                         2
                                                    A,Acm      vo
                                    v1
                                         v2

---
## Slide 64: Non-ideal operational amplifiers

Common-mode rejection ratio (CMRR)
         An ideal amplifier would amplify the differential-mode input voltage and totally
         reject the common-mode input signal
         The common-mode rejection ratio (CMRR) is defined by
                                                      A
                                          CMRR =
                                                     Acm
         CMRR is often expressed in dB
                                                            A
                                     CMRRdB = 20 log10
                                                           Acm
         The higher is the CMRR the better the amplifier rejects the common-mode input
         signals
         The gain can be easily expressed in terms of CMRR
                                                     vicm 
                                      vo = A vid +
                                                     CMRR

---
## Slide 65: Non-ideal operational amplifiers

Frequency response and bandwidth of an op-amp
         Op-amps are made with real devices that have internal capacitances that act to
         limit their bandwidths
         Most general-purpose op-amp are low-pass amplifiers with high dc gain and a
         single-pole frequency response
                                                           Ao
                                                A(s) =
                                                         1 + ωsB
          Ao is the open-loop gain at dc, ωB
          is the open-loop bandwidth (i.e.,
          the 3-dB corner frequency) and
          ωT is the unity-gain frequency

---
## Slide 66: Non-ideal operational amplifiers

Frequency response and bandwidth of an op-amp
         The frequency ωT can be found by equating the modulus of the transfer function
         to unity
                                                  Ao         Ao
                              1 = |A(jωT )| = r      2 ≈ ω T
                                                             ωB
                                               1 + ωωTB
         so that
                                           ωT = Ao ωB = GBW
         where GBW defines the gain-bandwidth product (GBW) of the op-amp, another
         figure of merit used to compare amplifiers
         The product of the magnitude of amplifier gain and frequency has a constant
         value equal to the unity-gain frequency, ωT
         This is a general property of single-pole amplifiers

---
## Slide 67: Non-ideal operational amplifiers

Frequency response and bandwidth of an op-amp
         By including the op-amp single-pole frequency response into the closed-loop
         expression, a new single-pole response is obtained for the closed-loop amplifier, Av
                                                           Ao
                                      A(s)      1+ ωs          Ao
                                                    B
                          Av (s) =           =     βAo
                                                        =             s
                                   1 + βA(s)   1+     s   1 + βA o + ωB
                                                           1+ ω
                                                                   B
         or
                                                      Ao
                                                    1+βAo                  Av (0)
                                   Av (s) =              s             =
                                                1 + (1+βA  o )ωB
                                                                           1 + ωsH
         The closed-loop amplifier also has a single-pole response, but its dc gain and
         bandwidth are given by
                                Ao        1
                    Av (0) =           ≈      and ωH = (1 + βAo ) ωB ≈ βωT
                             1 + βAo      β
         The gain-bandwidth product of the closed-loop amplifier is
                                         Av (0) ωH = Ao ωB = ωT

---
## Slide 68: Non-ideal operational amplifiers

Frequency response and bandwidth of an op-amp
       Actually, the dc gain depends on the
       configuration and it can differ from
       1/β
       The closed-loop bandwidth depends
       on β and the transition frequency of
       the amplifier
             ωH = (1 + βAo ) ωB ≈ βωT
       The transition frequency of the
       closed-loop configuration is the same
       of the open-loop amplifier
                                                               Ao
               Av (0) ωH = Ao ωB = ωT           Av (s) =
                                                             1+βAo
                                                                  s
                                                         1 + (1+βA  o )ωB

---
## Slide 69: Non-ideal operational amplifiers

Large-signal limitations: slew rate
           A real op-amp cannot respond instantaneously to changes in the input signal due
           to the internal capacitances and only a finite amount of current available for
           charging them
           The slew rate (SR) defines the maximum rate of change of voltage at the output
           of the operational amplifier
                                                dvO
                                           SR =
                                                 dt max
           Typical values of slew rate for general-purpose op-amps fall into the range
           0.1–10 V/µs
           For a given frequency, slew rate limits the maximum amplitude of a signal that
           can be amplified without distortion

---
## Slide 70: Non-ideal operational amplifiers

Large-signal limitations: slew rate
           If the input signal demands an output response faster than the specified value of
           SR, the op-amp will not comply and its output will change at the maximum
           possible rate, which is equal to its SR
           The amplifier is then said to be slewing, and its output is slew-rate limited
                                                              vO
                                         vI
                                vI                     vO slope=SR
                                         V                         V
                                     0        t           0              t

---
## Slide 71: Non-ideal operational amplifiers

Large-signal limitations: slew rate
           The slew-rate limitation can cause nonlinear distortion to an input sinusoidal signal
           For a sinusoidal output signal, vO = VM sin ωt, the maximum rate of change is
                                      dvO
                                              = VM ω cos ωt|max = VM ω
                                       dt max
           If VM ω exceeds the SR of the op-amp, the output waveform will be distorted

---
## Slide 72: Non-ideal operational amplifiers

Large-signal limitations: full-power bandwidth
          The full-power bandwidth, fM , is the highest frequency at which a full-scale signal
          can be developed
          Denoting the amplitude of the full-scale output signal by VOmax , we have
                                                          SR
                                                 fM =
                                                        2πVOmax
          Output sinusoids of amplitudes VO smaller than VOmax will show slew-rate
          distortion at frequencies higher than
                                                        VOmax
                                                 ω>           ωM
                                                         VO
