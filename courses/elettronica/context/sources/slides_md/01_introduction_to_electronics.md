       Electronics
 Introduction to electronics


prof. ing. Gianluca Giustolisi




  Academic Year 2025/2026
      (ver. September 30, 2025)
Outline

   1 A Brief History of Electronics

   2 Classification of Electronic Signals

   3 Notational Conventions

   4 Problem-Solving Approach

   5 Important Concepts from Circuit Theory

   6 Frequency Spectrum of Electronic Signals

   7 Amplifiers

   8 Element variations in circuit design

   9 Examples
A Brief History of Electronics
The beginning of modern electronics




    John Bardeen, William Shockley, and       The first germanium bipolar transistor. In
        Walter Brattain in Brattain’s        2008 more than 10% of the world GDP was
            laboratory in 1948.                   directly traceable to electronics.
 In 1947 Brattain and Bardeen invented the
             bipolar transistor.
Milestones in electronics
   YEAR EVENT
   1874    Ferdinand Braun invents the solid-state rectifier
   1906    Deforest invents triode vacuum tube (audion)
   1907–27 First radio circuits developed from diodes and triodes
   1925    Lilienfeld files patent application on the field-effect device
   1947    Bardeen and Brattain invent the bipolar transistors
   1952    Commercial production of silicon BJTs at TI
   1956    Bardeen, Brattain, and Shockley receive Nobel prize
   1958    Integrated circuit developed simultaneously by Kilby and Noyce-Moore
   1961    First commercial digital IC available from Fairchild Sem.
   1968    First commercial IC operational amplifier introduced
   1970    One-transistor dynamic memory cell invented at IBM
   1971    4004 microprocessor introduced by Intel
   1974    First commercial 1-kilobit memory chip developed
   1974    8080 microprocessor introduced
   1984    Megabit memory chip introduced
   1995    Experimental gigabit memory chip presented at ISSCC
   2000    Alferov, Kilby, and Kromer share the Nobel prize in physics
Evolution of electronic devices

        vacuum tubes              individual transistors




 integrated circuits in           ICs in surface mount
 dual-in-line packages            packages
                (DIPs)
Diffusion of microelectronics


       The first integrated circuit was invented in 1958
       The complexities of memory chips and microprocessors have grown exponentially
       with time.
       In the four decades since 1970, the number of transistors on a microprocessor chip
       has increased by a factor of one million
       The increases in density have been achieved through a continued reduction of the
       minimum feature size
       Today discussions focus on ultra-large-scale integration (ULSI) and giga-scale
       integration (GSI, above 109 components/chip)
       Moore’s law is the observation that the number of transistors in a dense
       integrated circuit doubles about every two years
      Minimum feature size and density
dual transistors, (c) integrated circuits in dual-in-line packages (DIPs),

992

                                                      Minimum feature size                          Density
                                          10
                                                                                 ISSCC data
                                                                                 ITRS projections
        Minimum DRAM feature size (!m)




                                           1




                                          0.1




                                         0.01
                                            1965      1975     1985     1995     2005       2015
                                                                      Year

                                                Figure 1.5 DRAM feature size versus year.
                                    Figure 1.3 Comparison of (a) vacuum tubes, (b) individual transistors, (c) integrated circuits in dual-in-line packages (DIPs),
Microprocessors        complexity
       and (d) ICs in surface mount packages.
                                    Source: (a) Courtesy ARRL Handbook for Radio Amateurs, 1992


                                                                                                                                     10
                           1.E+10
                                                                              MULTI
                                                                                                                                                The complexity is related   to
                                                                                                                                                                      ISSCC data
                                                                               CORE                                                             the minimum feature size
                                                                                                                                                                      ITRS projections
                           1.E+09
                                                                       P4                                                                       The smaller is the minimum




                                                                                                   Minimum DRAM feature size (!m)
                           1.E+08                                                                                                               feature size, the larger is
                                                                            IA 64                                                     1
   Number of transistors




                                                                                                                                                number of transistors per unit
                           1.E+07                                      K6                                                                       area
                                                              P3

                           1.E+06                     486DX    68040
                                                 386SX    68030                                                                      0.1
                           1.E+05             80286

                                          8086
                           1.E+04              8085                          Microprocessors
                                       8008   6800                           ITRS projections
                                    4004
                           1.E+03                                                                                                   0.01
                                1965      1975         1985     1995         2005       2015                                           1965      1975     1985     1995     2005       2015
                                                              Year                                                                                               Year

                           Figure 1.4 Microprocessor complexity versus time.                                                               Figure 1.5 DRAM feature size versus year.
Classification of Electronic Signals
    Types of signals
er 1 Introduction to Electronics


        v(t) or i(t)                                                    v(t) or Analog
                                                                                i(t)   signals assume continuous
                                                                               values (typically, voltage or current)
                                                                               Digital signals assume discrete values
                                                                          Binary signals with two discrete levels
                                                                          are commonly used
                                                      1.2 Classification of Electronic Signals            9
                                                                          The low level is the logic-0 and the
                                                              t           high level is the logic-1             t
        (a)                                                             (b)    Modern flash memories use multilevel
           Amplitude                                                           logic
                           Figure 1.7 (a) A continuous analog signal; (b) sampled data version of signal in (a).
         High
                                                          1
         level
                       n       Digital-to-analog                                           Analog-to-digital       n
                                  converter                     +        +                    converter
         Low                        (DAC)                                                      (ADC)
                                                          0     vO      vX
         level                                                 t
    Analog and digital signals
ter11 Introduction
er     IntroductiontotoElectronics
                        Electronics



        v(t)
         v(t)orori(t)
                  i(t)                                              v(t)
                                                                     v(t)orori(t)
                                                                              i(t)




                                                              tt                                                    tt
        (a)
         (a)                                                        (b)
                                                                     (b)
               Analog signals are continuous-time                          A digital signal is sampled and
               signals inFigure
                          Figure1.7
                                 1.7or
                           voltage  (a)
                                     (a)AAcontinuous  analogsignal;
                                           continuousanalog
                                        current                      (b)sampled
                                                             signal;(b)  sampled dataversion
                                                                                data
                                                                           quantized              signalinin(a).
                                                                                      versionofofsignal      (a).

               Also the charge can be used as                               Sampling discretizes the time intervals
               continuous-time   signal                                     Quantization  discretizes the
                          Digital-to-analog
                         nnDigital-to-analog                                        Analog-to-digital
                                                                                     Analog-to-digital nn amplitude
                                      converter
                                       converter            ++       ++                converter
                                                                                         converter
                                                                            values
                                       (DAC)
                                        (DAC)                                              (ADC)
                                                                                            (ADC)
Digital-to-Analog Conversion (D/A)
       10       Chapter 1 Introduction to Electronics

      For an n-bit D/A Converter (DAC), the output voltage is
                        v(t) or i(t)                          v(t) or i(t)
                  VO = b1 2−1 + b2 2−2 + · · · + bn 2−n VFS for bi ∈ {0, 1}
                                                       

      being VFS the full-scale voltage
      The smallest voltage change takes place when the least significant bit bn , or LSB,
      changes from 0 to 1
                                                             t
      The minimum voltage(a)
                             change is the resolution of the converter
                                                                                         (b)
                                                                    −n
                                                       LSB(a)=
                                                FigureV1.7     2 VFSanalog signal; (b) sampled data version of signal in (a).
                                                             A continuous



                                           n        Digital-to-analog                                     Analog-to-digital     n
                                                       converter                  +       +                  converter
                                                         (DAC)                                                (ADC)
                                                                                 vO      vX

                                       n-bit binary                               –       –                                 n-bit binary
                                        input data                                                                          output data
                                     (b1, b2, …, bn )                                                                     (b1, b2, …, b
     Analog-to-Digital Conversion (A/D)
 to Electronics



t)                                         input
                   The continuous analogv(t) or i(t) signal, vX , is converted into an n-bit binary number
                   that represents the ratio between the input voltage and VFS
                   In a 3-bit converter, the signal 0 → VFS leads to 000 → 111
                   The quantization error is

                                   vϵt = vX − b1 2−1 + b2 2−2 + · · · + bn 2−n
                                                                                   
                                                                             t
                                                                                 VFS
                                                      (b)
                  For a given output code,                 the value of the input voltage lies somewhere within a
          Figure 1.7
                  1-LSB quantization interval data version of signal in (a).
                     (a) A continuous analog signal; (b) sampled



     n        Digital-to-analog                           Analog-to-digital     n
                 converter            +      +               converter
                   (DAC)                                      (ADC)
                                      vO    vX

n-bit binary                          –      –                              n-bit binary
 input data                                                                 output data
1, b2, …, bn )                                                            (b1, b2, …, bn )
)                                           (b)
ADC characteristics                                                                                                                                          1.2 1.2
                                                                                                                                                                 Classification of Electronic
                                                                                                                                                                     Classification           Signals
                                                                                                                                                                                     of Electronic Signals      11 11


                                                                                                                                                1.5 1.5

                                  111 111
 Binary output code (b1b2 b3)
                                Binary output code (b1b2 b3)




                                                                                                       Quantization error (LSB)
                                 110 110




                                                                                                                                  Quantization error (LSB)
                                                                                                                                                 0.5 0.5
                                  101 101

                                 100 100

                                  011 011
                                                                                                                                    – 0.5– 0.5
                                 010 010
                                                                                                                                                                                       1 LSB
                                                                                                                                                                                           1 LSB
                                                                                    1 LSB
                                                                                        1 LSB
                                  001 001

                                 000 000                                                                                           –1.5–1.5
                                     0 0                       VFS VFS VFS VFS 3VFS3VFS      VFS VFS                                   0 0                              VFS VFS VFS VFS 3VFS3VFS             VFS VFS
                                                                4 4         2 2        4 4                                                                               4 4         2 2        4 4
                                                                            voltage
                                                                     InputInput voltage                                                                                              voltage
                                                                                                                                                                              InputInput voltage
    (a) (a)
                                                                        vϵ = vX − b1 2−1 + b2(b)
                                                                                              2−2(b)+ · · · + bn 2−n VFS
                                                                                                                       
Exercises




       A 10-bit D/A converter has VFS = 5.12 V. What is the output voltage for a binary
       input code of (11 0001 0001)? What is VLSB ? What is the size of the MSB?
       [Answers: 3.925 V; 5 mV; 2.56 V]
       An 8-bit A/D converter has VFS = 5 V. What is the digital output code word for
       an input of 1.2 V? What is the voltage range corresponding to 1 LSB of the
       converter?
       [Answer: 0011 1101; 19.5 mV]
Notational Conventions
Notational conventions
      In many circuits we will be dealing with both dc and time-varying values of
      voltages and currents
      We adopt the following conventions
        1 Total quantities will be represented by lowercase letters with capital subscripts, such
          as vT and iT
        2 The dc components are represented by capital letters with capital subscripts as, for
          example, VDC and IDC
        3 changes or variations from the dc value are represented by signal components vsig
          and isig

                                             vT = VDC + vsig
                                              iT = IDC + isig

      Components, such as resistors, will be indicated as Rx or rx
      The related conductance is
                                                  1
                                           Gx =
                                                 Rx
Dependent sources

         In electronics, dependent (controlled) sources are used extensively
         The voltage-controlled current source (VCCS)
         The voltage-controlled voltage source (VCVS)
         The current-controlled current source (CCCS)
         The current-controlled voltage source (CCVS)




    v1         gmv1         v1        Av1            i1          βi1           i1          Ki1



         VCCS                    VCVS                     CCCS                      CCVS
Problem-Solving Approach
Solving problems


      State the problem as clearly as possible
      List the known information and given data
      Define the unknowns that must be found to solve the problem
      List your assumptions
      Develop an approach from a group of possible alternatives
      Perform an analysis to find a solution to the problem (be sure to draw the circuit
      and label the variables)
      Check the results
      Evaluate the solution
      Use computer-aided analysis (SPICE) to verify your results
Reasonable values


      Part of our results check should be to decide if the answer is “reasonable” and
      makes sense
      Typical power supply voltages will be in the 10- to 20-V range
      Typical resistances will range from tens of up to many GΩ
      With few exceptions, the dc voltages in our circuits cannot exceed the power
      supply voltages
      The peak-to-peak amplitude of an ac signal should not exceed the difference of
      the power supply voltages.
      The currents in our circuits will range from microamperes to no more than a
      hundred milliamperes
Important Concepts from Circuit Theory
Techniques of analysis




       Analysis and design of electronic circuits make continuous use of a number of
       important techniques from basic network theory
       Circuits are most often analyzed using a combination of
         1 Kirchhoff’s voltage law (KVL) and current law (KCL)
         2 Systematic application of nodal or mesh analysis
         3 Voltage and current division
         4 Thévenin and Norton circuit transformations
Voltage division
       It can be applied when the current is shared between the two resistors

                                    v1 = is R1    v2 = is R2

       using the KVL, we have
                                                                       v1
             vs = v1 + v2 = is (R1 + R2 )

       and                                                       R1             R2
                            vs
                    is =
                         R1 + R2                     vs               is             v2

       Combining the equations we have
                                      R1                   R2
                             v1 =           vs    v2 =           vs
                                    R1 + R2              R1 + R2
Current division

       It can be applied when the voltage is shared between the two resistors
                                                vs          vs
                                         i1 =        i2 =
                                                R1          R2

       using the KCL, we have

                     is = i1 + i2
                                                                         i1     i2
       and                                             is          vs     R1     R2
                           R1 R2
                   vs =           is
                          R1 + R2

       Combining the equations we have
                                         R2                   R1
                               i1 =            is    i2 =           is
                                       R1 + R2              R1 + R2
Thévenin and Norton equivalent circuits

       Linear circuits can be modeled using Thévenin or Norton equivalent networks
                                        R1
                                  i1
                                       20kΩ      βi1
                            vs                         RS   1kΩ    vo


                                              β=50

           Thévenin equivalent                              Norton equivalent

                      Rth                                     in        Rn
             vth
Thévenin equivalent voltage evaluation
       The Thévenin voltage is the open-circuit output voltage, vth
       Applying the KCL we have
                                     vth                vs − vth     vth
                         i1 + βi1 =       ⇒ (β + 1)              =
                                     RS                    R1        RS
       where we considered i1 = (vs − vth ) /R1
       Solving for vth with respect to vs , leads to
                                            
                 β+1           β+1       1                            (β + 1)RS
                       vs =          +         vth ⇒       vth =                  vs
                   R1           R1      RS                         (β + 1)RS + R1
                                       R1
                                 i1
                                      20kΩ      βi1
                          vs                          RS    1kΩ vth

                                             β=50
Thévenin resistance evaluation
       Applying the generator vx at the output node and evaluating its current, ix , the
       Thévenin resistance is defined by
                                            Rth = vx /ix
       Considering that i1 = −vx /R1 , current ix is
                                                                            
                          vx    vx   vx                           β+1    1
                     ix =    +β    +              ⇒    ix =           +          vx
                          R1    R1 RS                              R1   RS
       Dividing by ix leads to
                                                        R1
                                         Rth = RS ∥
                                                       β+1
                                   R1
                             i1                                   ix
                                  20kΩ      βi1
                                                  RS    1kΩ            vx


                                         β=50
Norton equivalent circuit evaluation
       The Norton current is the short-circuit output current, in
       Considering that the current across RS is zero, the KCL gives
                                             in = i1 + βi1
       Since i1 = vs /R1 we obtain
                                                     vs
                                            in = (β + 1)
                                                     R1
       The Norton resistance is equal to the Thévenin resistance
                                                    R1
                                       Rn = RS ∥
                                                   β+1
                                       R1
                                 i1
                                      20kΩ        βi1
                          vs                            RS   1kΩ   in


                                              β=50
Frequency Spectrum of Electronic Signals
Frequency Spectrum of Electronic Signals
             Jaeger-1820037   book    January 15, 2010    21:25
      Fourier analysis shows that complicated signals are composed of a continuum of
      sinusoidal components, each having a distinct amplitude, frequency, and phase
      The frequency spectrum of a signal presents the amplitude and phase of the
      components of the signal versus frequency
                        22 has continuous
      Non-periodic signals          Chapter 1spectrum     in a wide range of frequencies
                                               Introduction to Electronics
      Periodic signals contain spectral components only at discrete frequencies that are
      related directly to the period of the signal
                              Amplitude                                T A B L E 1.3
                                                                       Frequencies Associated

                                                                       CATEGORY
                                                                       Audible sounds
                                                                       Baseband video (TV) sign
                                                                   f   AM radio broadcasting
                                  0                                    High-frequency radio com
                                                         4.5 MHz
                                                                       VHF television (Channels
Frequencies Associated with Common Signals
            Audible sounds                              20–20000 Hz
            Baseband video (TV) signal                    0–4.5 MHz
            AM radio broadcasting                      540–1600 kHz
            HF radio communication                       1.6–54 MHz
            VHF television (Channels 2–6)                 54–88 MHz
            FM radio broadcasting                       88–108 MHz
            VHF radio communication                    108–174 MHz
            VHF television (Channels 7–13)             174–216 MHz
            Maritime and government communications     216–450 MHz
            Business communications                    450–470 MHz
            UHF television (Channels 14–69)            470–806 MHz
            Analog and digital cellular                806–960 MHz
            Telephones and personal communications   1710–1990 MHz
            Wireless devices                         1990–2690 MHz
            Satellite TV                                 3.7–4.2 GHz
            Wireless devices                             5.0–5.5 GHz
        4.5 MHz                High-frequency radio communications                     1.6    – 54 MHz
   The Fourier Series          VHF   television  (Channels   2–6)                       54    – 88 MHz
ectrum of a TV signal.         FM radio broadcasting                                    88    – 108 MHz
                               VHF radio communication                                 108    – 174 MHz
                                contain
              Periodic signalsVHF          spectral
                                     television              7–13) only at discrete frequencies
                                                       components
                                                 (Channels                             174       thatMHz
                                                                                                      are
                                                                                              – 216
                               to the period
              related directly Maritime           of  the signal
                                          and government communications                216    – 450 MHz
                               Business communications     X∞                          450    – 470 MHz
                               UHF television       co + 14–69)
                                                 (Channels
                                           v (t) =              cn sin (nωo t + ϕn )   470    – 806 MHz
                               Fixed and mobile communications
                                                           n=1         including       806    – 902 MHz
                               Allocations   for analog
              A square waveform with an amplitude VO and period T = 1/fo can be 960 MHz
                                                         and  digital cellular         928    –
                               Telephones, personal communications, and other         1710    – 1990 MHz
              represented by the Fourier series
                               Wireless devices                                      2310   – 2690 MHz
                               Satellite television
                                            2VO                  1               1     3.7    – 4.2 GHz
                         v (t) = VDC +               sin ωo t + sin 3ωo t + sin 5ωo t + . . .
                               Wireless devices
                                              π                  3               5     5.0    – 5.5 GHz
            being ωo = 2πfo = 2π/T (rad/s) the fundamental frequency of the square wave
                                   Amplitude                     Amplitude

                         VDC                        VO
                                                         t                             f
                               0     T    2T   3T              0 fO 2fO 3fO 4fO 5fO
Linearity and Distortion
       The response of a linear circuit to sinusoidal input is a sinusoidal signal
       Nonlinearities can introduce undesired harmonics
       For a periodic signal
                                               ∞
                                               X
                                v (t) = co +         cn sin (nωo t + ϕn )
                                               n=1

       we define the harmonic distortion components as
                                                        ck
                                            HDk =
                                                        c1
       The total harmonic distortion (THD) is defined as
                                             v
                                             u∞
                                             uX
                                      THD = t       HD2k
                                                       k=2
Amplifiers
Amplifiers




       Analog signals are manipulated using linear amplifiers
       Linear amplifiers affect the amplitude and/or phase of the signal without changing
       its frequency
       Although a complex signal may have many individual components linearity
       permits us to use the superposition principle to treat each component individually
Linear amplifiers
       In a linear amplifier, the sinusoidal input/output signals are
                             vs (t) = VS sin (ωs t + ϕ)           (input)
                             vo (t) = VO sin (ωs t + ϕ + θ)       (output)
       Using phasor notation, we have
                              vs = VS ∠ϕ    and vo = VO ∠(ϕ + θ)
       The amplification, A, is a complex number defined as
                                      vo   VO ∠(ϕ + θ)   VO
                                 A=      =             =    ∠θ
                                      vs      VS ∠ϕ      VS


                             A                   vs           A
                   vs                  vo=Avs                               vo=Avs
     Linear amplifiers                                                       1.7 Amplifiers     23


                                                           Inverting amplifier
                                          6


                                          4
 A               +
            vo = Avi                      2
                 –
                            vo (volts)

                                          0


                                         –2

 A               +                       –4
            vo = Avi                                                         Input voltage
                                                                             Output voltage
                 –
                                         –6
                                              0   0.0005   0.001       0.0015         0.002   0.0025
                                                               Time (sec)

 (a) Symbol for amplifier   Figure 1.19 Input
                                         vs =and                waveforms
                                                 output voltage V
                                               sin(2000πt)                      −5 with gain
                                                                    and forAan=amplifier
nput and voltage gain A;    Av = −5 and vi = 1 sin 2000πt V.
The Operational Amplifier (OpAmp)
      The operational amplifier is a differential amplifier that responds to the signal
      voltage that appears between its inverting (−) and non-inverting (+) input
      terminals
                                      vo = Av (v+ − v− )
      The ideal operational amplifier has the following properties
        1   Infinite voltage gain (Av = ∞)
        2   Infinite input resistance (Rin = ∞)
        3   Zero output resistance (Rout = 0)
        4   Infinite bandwidth (BW = ∞)
      Although impossible to realize, the ideal OpAmp is a simple and useful model for
      the analysis and the design of a circuit
                                         i=0
                                    v+
                                               Av=∞     vo
                                    v–
The Inverting Amplifier

       Due to the infinite gain, for the OpAmp to work properly, it must be used in a
       negative feedback configuration
       The negative feedback forces the output to be a finite quantity (i.e., |vo | < ∞)
       Since vo = Av (v+ − v− ), for Av → ∞ the circuit imposes

                                            v− = v+

       which is known to as a virtual ground
                                                  i2
                                                       R2
                                 i1        i–=0
                                      R1                       vo
                          vs
The Inverting Amplifier
       Considering that v− = v+ = 0, currents across R1 and R2 are
                            vs − v−    vs              v− − vo     vo
                       i1 =          =     and i2 =            =−
                               R1      R1                R2        R2
       Considering that i− = 0, the KCL imposes
                                             i1 = i2 + i− = i2
       Substituting i1 and i2 , we obtain
                                                            R2
                                              vo = −           vs
                                                            R1
                                                       i2
                                                            R2
                                   i1           i–=0
                                        R1                          vo
                             vs
 Amplifier frequency response

               Amplifiers can also be designed to selectively process signals of different frequency
               ranges
               In this case, they are called Filters
book                    21:25 categories are shown
               Five possible
        January 15, 2010

                 1 Low-Pass Amplifier (LP)
                 2 High-Pass Amplifier (HP)
                 3 Band-Pass Amplifier (BP)
                 4 Band-Reject
       Chapter 1 Introduction to ElectronicsAmplifier (BR)
                 5 All-Pass Amplifier (AP)

       Amplitude

          A                        A                         A                   A                 A


                             f                        f                      f                 f         f
                      fH                 fL                        fL   fH             fL fH
       (a)                         (b)                       (c)                 (d)               (e)
Element variations in circuit design
Element variations in circuit design


       Every passive component or semiconductor device parameter will all have
       tolerances associated with their nominal values
             Discrete Resistors can be purchased with different tolerances ±10%, ±5%, ±1%, or
             better (IC resistors can exhibit ±30%)
             Capacitors are asymmetric (i.e., +20%/−50%)
             Power supply voltage tolerances are in the range of 1–10%
       The values of the circuit components and parameters will vary with temperature
       and circuit age
       Circuits must be designed taking into account such variations
       Two main methods are used to quantify the effects of tolerances on circuit
       performance
         1   Worst-case or corner analysis (PVT)
         2   Monte Carlo analysis
   Mathematical modeling of tolerances

                A mathematical model for symmetrical parameter variations is

                                         Rnom (1 − ϵ) ≤ R ≤ Rnom (1 + ϵ)
uary 15, 2010   21:25
                being Rnom the nominal value for the resistor (or, in general, for a specific
                parameter) and ϵ its fractional tolerance
                  Another modeling assumes that R is a statistical variable with a probability
pter 1 Introduction
                  density     function (pdf) set by p(r )
                    to Electronics

                The probability that R lies between r and (r + dr ) is equal to p(r )dr
                                 p(r)                       p(n)


                                                  1         1
                                                                            Z +∞
                                                2!Rnom
                                                                                   p(r ) dr = 1
                                                                            −∞
                                                        r                                   n
                   Rnom(1 – !)   Rnom     Rnom(1 + !)       0         0.5             1
                   (a)                                      (b)
Worst-case or Corner analysis

       The nominal voltage is
                                                                       IS R2 36kΩ (5%)
                         R1nom
           VOnom =               V nom
                    R1nom + R2nom S                          VS               R1
                        18 k                                15V             18kΩ    VO
                  =             × 15 = 5 V                (10%)             (5%)
                    18 k + 36 k

       Since VO = 1+RV2S/R1 the output is maximized for VSmax , R1max and R2min while it is
       minimized for VSmin , R1min and R2max

                   VSmax                                          VSmin
        VOmax =                                       VOmin =
                       R2min                                        R max
                  1+   R1max                                    1 + R2min
                                                                      1
                 15 × 1.1                                      15 × 0.9
              =             = 5.87 V                        =             = 4.20 V
                1 + 36×0.95
                    18×1.05                                   1 + 36×1.05
                                                                  18×0.95
Temperature coefficients


      Since all circuit elements change value as the temperature changes, our circuit
      designs must continue to operate properly as the temperature changes
      Typical ranges are [0◦ C, 70◦ C] for commercial products or [−55◦ C, +85◦ C] for
      standard military products
      Other environments (i.e., automotive, aerospace, . . . ) can be even more extreme
      The typical temperature model for the behavior of a parameter P is

                             P = Pnom 1 + α1 ∆T + α2 ∆T 2
                                                              


      where ∆T = T − Tnom
      Common values for α1 range from 0 to plus or minus several thousand of ppm/◦ C
      (1000 ppm/◦ C = 0.1 %/◦ C)
Temperature SPICE Model



      Most SPICE programs contain models for the temperature dependencies of many
      circuit elements
      The temperature-dependent SPICE model for the resistor is
      R(T) = R(TNOM)*[1+TC1*(T-TNOM)+TC2*(T-TNOM)^2]
      where
          TNOM = temperature at which the nominal resistor value is measured
          T = temperature at which the simulation is performed
          TC1 = first-order temperature coefficient
          TC2 = second-order temperature coefficient
Examples
Example 1: MP3 Player Characteristics

                                 The MP3 player can be modeled by a Thévenin
                                 circuit with vth = 2 V and Rth = 32 Ω
                                 It delivers a power of about 15 mW with a
                                 matched impedance of 32 Ω
                                 The output power constant over the
                                 20 Hz–20 kHz frequency range
                                 The total harmonic distortion (THD) is less
                                 than 0.1%
                                                      Rth

                                                      32Ω
                                              vth
                                               2V
Example 2: Amplifiers in a familiar electronic system
The FM radio receiver

          The FM radio receiver uses a number of amplifiers
          The power available from the antenna (∼ µV) may amount to only picowatts
          The audio amplifier can deliver ∼ 100 W audio signal to the speaker
    Antenna


                 RF                               IF            FM           Audio
               amplifier         Mixer         amplifier      detector      amplifier
               and filter                      and filter
              (88–108 MHz)                     (10.7 MHz)                 (50 Hz–15 kHz)


                                Local
                               oscillator
                             (77.3–97.3 MHz)                              Speaker
