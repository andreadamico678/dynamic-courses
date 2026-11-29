       Electronics
   The SPICE simulator


prof. ing. Gianluca Giustolisi




  Academic Year 2025/2026
        (ver. October 8, 2025)
The SPICE simulator




      SPICE is a circuit simulator developed at Berkeley University
      Both commercial and freeware versions exist
      We shall use the LTspice simulator developed by Linear Technology (now Analog
      Devices)
      https://www.analog.com/en/design-center/design-tools-and-calculators.html
How does SPICE work

                   ASCII
                   word         <mylib>
                 processor        .lib


                                  SPICE                        ASCII
                <mydesign>        circuit    <mydesign>        word
                   .cir         simulator     .out or .log   processor


                 Schematic                                    Graphic
                   entry                     <mydesign>        post
                  program                     .dat or .raw   processor

      <mydesign>.cir is the design to be simulated
      <mylib>.lib is the library with active component models
      <mydesign>.out (or .log) is the output or log file
      <mydesign>.dat (or .raw) is the file containing the simulation waveforms
.cir file format

       The first row of the file is the ‘circuit title’ and shall be ignored by the simulator
       Topology description
            nodes
            elements type (R, L, C, diodes, transistors, etc.)
            element values
            element models
            sources
       Analysis description
       Output variables definition
       .END defines the end of the file (it can be omitted)
       * Start a comment at the beginning of a line
       ; Start a comment from this point up to the end of the line
       + The line continues from the previous one
Example: Bridge-T circuit

                            5Ω                                Spice netlist
                                                  BRIDGE-T CIRCUIT
                            R4                    *
                     10Ω              5Ω          Vbias 1 0 12
                 1          2              3      R1 1 2 10
                                                  R2 2 0 10
         VBIAS       R1               R3          R3 2 3 5
                                                  R4 1 3 5
        12V           10Ω        R2               *
                                                  .op
                 0           0

      Nodes must be assigned to the circuit
      Elements are connected between nodes
      Node names can be numeric or alphanumeric
      Node 0 is reserved for ground (gnd)
Circuit elements (LTspice syntax)

     A Special device               M MOSFET
     B Arbitrary waveform           O Lossy transmission line
     C Capacitor                    Q BJT
     D Diode                        R Resistor
     E VCVS                         S Voltage-contr. switch
     F CCCS                         T Lossless transm. line
     G VCCS                         U Uniform RC line
     H CCVS                         V Voltage generator
     I Current generator            X Subcircuit
     J J-FET                        W Current-contr. switch
     K Mutual inductor              Z GaAs MESFET
     L Inductor
Passive elements

   General syntax for ideal passive elements

                     <element name>   <node plus>   <node minus>   <value>

   The current flows from the positive node to the negative one

       500-Ohm Resistor
       R1 1 2 500
       3-kOhm Resistor
       R3 1 2 3k
       1-µF Capacitor
       C1 5 6 1u
       5-mH Inductor
       L1 6 7 5m
Expressing element values



     Floating point/Scientific notation   Suffix for scale
         5 5. 5.0                              F = 1e-15
         5e+3 5.0e+3 5.e3                      P = 1e-12
                                               N = 1e-9
     Suffix for measurement units              U = 1e-6
         V = volt                              M = 1e-3
         A = ampere                            K = 1e3
         HZ = hertz                            MEG = 1e6
         OHM = ohm                             G = 1e9
         H = henry                             T = 1e12
         F = farad
         DEG = degree
Dot commands




     Several SPICE commands or directives starts with a dot and are known as
     dot-commands
     They are used to specify
         Device models
         Types of outputs
         Options
         Types of analyses
         The end of file
.OP and .NODESET commands



     .OP perform a dc operating point solution with capacitances open circuited and
     inductances short circuited
     Usually a dc solution is performed as part of another analysis in order to find the
     operating point of the circuit
                                               .OP
     If a circuit has multiple possible dc states as, for example, a flipflop, the iteration
     process for finding the dc solution may never converge
     A .NODESET directive can be used to lead the circuit to one or another state
                       .NODESET V(n1)=<voltage> [V(n2)=<voltage [...]]
Example: Bridge-T circuit (operating point analysis)

                                 5Ω                                          Spice netlist

                                 R4                              BRIDGE-T CIRCUIT
                                                                 *
                          10Ω              5Ω
                      1          2                3              Vbias 1 0 12
                                                                 R1 1 2 10
              VBIAS       R1               R3                    R2 2 0 10
                                                                 R3 2 3 5
            12V            10Ω        R2
                                                                 R4 1 3 5
                                                                 *
                      0           0                              .op


   Operating Bias Point Solution:
              V(1)                  12          voltage
              V(2)                   8          voltage
              V(3)                  10          voltage
             I(R4)                 0.4          device_current
             I(R3)                -0.4          device_current
             I(R2)                 0.8          device_current
             I(R1)                 0.4          device_current
          I(Vbias)               -0.8           device_current
.AC command


     .AC Perform an Small Signal AC Analysis Linearized About the DC Operating
     Point
     .AC [OCT|DEC|LIN] <Nsteps> <StartFreq> <EndFreq>

     The DC operating point of the circuit is found
     Linearized small signal models for all of the nonlinear devices in the circuit are
     found for this operating point
     Using independent voltage and current sources as the driving signal, the resultant
     linearized circuit is solved in the frequency domain over the specified range of
     frequencies
     The frequency is swept between <StartFreq> and <EndFreq>
     <Nsteps> is the number of points per decade/octave if DEC/OCT is used
Example: RLC-series circuit (ac sweep analysis)

                   200Ω       125mH                                      Spice netlist
            1             2           3
         Vin        R1         L1                          SERIES RLC CIRCUIT (.AC)
                                                           *
                               1μF        C1               VIN 1 0 0 AC 5 0
                                                           L1 2 3 0.125
                                                           C1 3 0 1U
               0                      0
                                                           R1 1 2 200 ; try 50 Ohm
                                                           .AC DEC 100 1 10k

       The ac sweep provides the Bode plot of a circuit
       One or more sources must be specified using the AC directive in independent
       generators
       The AC directive is followed by the value of a phasor (magnitude and an optional
       phase)
                                               VIN 1 0 0 AC 5 0
       The analysis is specified using the .AC dot-command
                                               .AC DEC 100 1 10k
Example: RLC-series circuit (ac sweep analysis)

                   200Ω       125mH                          Spice netlist
           1              2           3
         Vin        R1         L1              SERIES RLC CIRCUIT (.AC)
                                               *
                                1μF       C1   VIN 1 0 0 AC 5 0
                                               L1 2 3 0.125
                                               C1 3 0 1U
               0                      0
                                               R1 1 2 200 ; try 50 Ohm
                                               .AC DEC 100 1 10k
                   R1 = 200 Ω                               R1 = 50 Ω
.TRAN command


     .TRAN Perform a Nonlinear transient analysis
     .TRAN <Tstep> <Tstop> [<Tstart> [<Tmax>]]
     The simulation time always starts from t = 0 s
     <Tstep> is the plotting increment for the waveforms
     <Tstop> is the duration of the simulation
     If <Tstart> is specified, the waveform data between zero and <Tstart> is not
     saved (it allows to ignore startup transients)
     <Tmax> is the maximum time step to take while integrating the circuit equations
     (use also .OPTIONS maxstep=<value>)

     A short version exists in LTSpice
     .TRAN <Tstop>
Example: RLC-series circuit (transient analysis)

                   200Ω       125mH                                    Spice netlist
            1             2           3
         Vin        R1         L1                        SERIES RLC CIRCUIT (.TRAN)
                                                         *
                               1μF        C1             VIN 1 0 0 PWL 0 0 10N 5
                                                         + 25M 5 25.01M 0
                                                         L1 2 3 0.125
               0                      0
                                                         C1 3 0 1U
                                                         R1 1 2 200 ; try 50 Ohm
                                                         .TRAN .2M 50M

       In the transient analysis, time is the independent variable
       One or more sources must be specified using one of the waveforms directive in
       independent generators (i.e., PWL, PULSE, SIN, . . . )
                                VIN 1 0 0 PWL 0 0 10N 5 25M 5 25.01M 0
       The analysis is specified using the .TRAN dot-command
                                               .TRAN .2M 50M
Example: RLC-series circuit (transient analysis)

                   200Ω       125mH                          Spice netlist
           1              2           3
         Vin        R1         L1              SERIES RLC CIRCUIT (.TRAN)
                                               *
                                1μF       C1   VIN 1 0 0 PWL 0 0 10N 5
                                               + 25M 5 25.01M 0
                                               L1 2 3 0.125
               0                      0
                                               C1 3 0 1U
                                               R1 1 2 200 ; try 50 Ohm
                                               .TRAN .2M 50M
                   R1 = 200 Ω                               R1 = 50 Ω
Voltage generators


   Syntax for voltage generators
   V<name> N+ N- [[DC] <dc val>] [AC <ac mag> [<ac phase>]] [PULSE|SIN|EXP|PWL <args>]

       The current flows from the positive to the negative node
       [DC] <dc val> is used during bias point evaluation or to give a dc value during
       transient analysis (default 0)
       AC <ac mag> [<ac phase>] is used during the ac sweep analysis (in general only
       <ac mag> is given)
       One of the following waveform expressions is used during transient analysis
            PWL T1 V1 T2 V2 ... TN VN
            PULSE V1 V2 TD TR TF PW PER
            SIN VO VA FREQ TD ALP THETA
            EXP V1 V2 TRD TRC TFD TFC
Piece-wise linear waveform




                  PWL <T1> <V1> <T2> <V2> ... <TN> <VN>
Pulse waveform




                 PULSE <V1> <V2> <TD> <TR> <TF> <PW> <PER>
      TR and TF must be set > 0
      For a 50-% duty-cycle use TR=TF and PW+TR=PER/2
Sinusoidal waveform




              SIN <VO> <VA> <FREQ> [<TD> [<ALP> [<THETA>]]]
                   (           π
                                 
                       VO + VA sin   180
                                           θ                            for   t < td
             v (t) =
                       VO + VA e−α(t−td ) sin 2πf (t − td ) + 180
                                                               π
                                                                   
                                                                  θ     for   t > td
Exponential waveform




                              EXP (V1 V2 TRD TRC TFD TFC)
                   
                    V1                                             for   t < TRD
                   
                                                             
                                                     − t−TRD
         v (t) =       v1 (t) = V1 + (V2 − V1 ) 1 − e   TRC         for   TRD < t < TFD
                                                              
                                                         t−TFD
                       v2 (t) = v1 (t) − (V2 − V1 ) 1 − e− TFC      for   t > TFD
                   
Current generators


   Syntax for current generators
   I<name> N+ N- [[DC] <dc val>] [AC <ac mag> [<ac ph>]] [PULSE|SIN|EXP|PWL <args>]

       The current flows from the positive to the negative node
       [DC] <dc val> is used during bias point evaluation or to give a dc value during
       transient analysis (default 0)
       AC <ac mag> [<ac ph>] is used during the ac sweep analysis (in general only
       <ac mag> is given)
       One of the following waveform expressions is used during transient analysis
            EXP I1 I2 TRD TRC TFD TFC
            PULSE I1 I2 TD TR TF PW PER
            PWL T1 I1 T2 I2 ... TN IN
            SIN IO IA FREQ TD ALP THETA
.DC command



     .DC Perform a DC Source Sweep Analysis, that is a DC analysis while sweeping
     the DC value of a source
     .DC <srcnam> <Vstart> <Vstop> <Vincr> [<srcnam2> <Vstart2> <Vstop2> <Vincr2>]
     <srcnam> is the source that is swept from <Vstart> to <Vstop> in <Vincr> step
     sizes
     Nested dc sweep can be performed
     Example
     .DC Vds 3.5 0 -0.05 Vgs 0 3.5 0.5
Example: Series-partition circuit (dc sweep analysis)

                          1kΩ                             Spice netlist
                  1              2
                          R1              SERIES PARTITION CIRCUIT (.DC)
                Vin                       *
           1V              1kΩ       R2   R1 1 2 1k
                                          R2 2 0 1k
                                          VIN 1 0 1
                      0          0
                                          *
                                          .DC VIN -1 1 1m

     The dc sweep provides dc
     transcharacteristics
     We can vary voltage, current,
     parameters, temperature and many
     others
.TF command



     This is an analysis mode that finds the DC small signal transfer function of a node
     voltage or branch current due to small variations of an independent source
     .TF V(<node>[, <ref>]) <source>
     .TF I(<voltage source>) <source>
     Examples
     .TF V(out) Vin
     .TF V(5,3) Vin
     .TF I(Vload) Vin
.FOUR command


     .FOUR Compute a Fourier Component after a .TRAN Analysis
     .FOUR <frequency> [Nharmonics] [Nperiods] <data trace1> [<data trace2> ...]
     This command is performed after a transient analysis
     The output from this command is printed in the .log file
     If the integer <Nharmonics> is present the analysis includes that number of
     harmonics. The number of harmonics defaults to 9 if not specified.
     The Fourier analysis is performed over the period from the final time, <Tend>, to
     one period before <Tend> unless an integer <Nperiods> is given after
     <Nharmonics>
     If <Nperiods> is given as −1, the Fourier analysis is performed over the entire
     simulation data range
Controlled generators
Voltage-Controlled Voltage Source (VCVS)


          E<nome> N+ N- NC+ NC- <gain>
          The output voltage between the nodes N+ and N- depends on the voltage between
          nodes NC+ and NC- through a constant gain
          E<nome> N+ N- NC+ NC- TABLE=(<value pair>, <value pair>, ...)
          A look-up table is used to specify the transfer function. The second value of the
          pair is the output voltage when the control voltage is equal to the first value of
          that pair
          E<nome> N+ N- NC+ NC- LAPLACE=<func(s)>
          The transfer function is specified by its Laplace transform. The operator “^” is
          used to mean exponentiation.
          E<nome> N+ N- NC+ NC- VALUE={<expression>}
          Arbitrary behavioral voltage source (see the arbitrary behavioral voltage source, B,
          in the LTspice help)
Controlled generators
Voltage-Controlled Current Source (VCCS)


          G<nome> N+ N- NC+ NC- <gain>
          The output current between the nodes N+ and N- depends on the voltage between
          nodes NC+ and NC- through a constant transconductance gain
          G<nome> N+ N- NC+ NC- TABLE=(<value pair>, <value pair>, ...)
          A look-up table is used to specify the transfer function. The second value of the
          pair is the output current when the control voltage is equal to the first value of
          that pair
          G<nome> N+ N- NC+ NC- LAPLACE=<func(s)>
          The transfer function is specified by its Laplace transform. The operator “^” is
          used to mean exponentiation.
          G<nome> N+ N- NC+ NC- VALUE={<expression>}
          Arbitrary behavioral current source (see the arbitrary behavioral voltage source, B,
          in the LTspice help)
Controlled generators
Current-Controlled Voltage Source (CCVS) and Current Source (CCCS)



         H<name> N+ N- <Vnam> <transresistance>
         The output voltage between the nodes N+ and N- is equal to the value of the
         transresistance times the current through the voltage source specified as <Vnam>
         H<name> N+ N- VALUE={<expression>}
         Arbitrary behavioral voltage source (see the arbitrary behavioral voltage source, B,
         in the LTspice help)
         F<name> N+ N- <Vnam> <gain>
         The output current between the nodes N+ and N- is equal to the value of the gain
         times the current through the voltage source specified as <Vnam>
         F<name> N+ N- VALUE={<expression>}
         Arbitrary behavioral voltage source (see the arbitrary behavioral voltage source, B,
         in the LTspice help)
.MODEL




     The .MODEL statement allows one to specify only once a set of parameters
     common to a number of elements
                 .MODEL MODname MODtype <PARAM1=val1> <PARAM2=val2> ...
     Complex elements are characterized by both device parameters, defined on the
     element line, and model parameters, grouped in the .MODEL statement
     The .MODEL command for a semiconductor device can be very long and split over
     different lines
Switches

   Syntax for a voltage-controlled switch

                      S<name> <N+> <N-> <NC+> <NC-> <mod name> [ON|OFF]

       ON/OFF specifies the initial state of the switch
       The model is
       .MODEL <mod name> SW [RON=<ron>] [ROFF=<roff>]
       + [[VON=<von>] [VOFF=<voff>] | [VT=<vt>] [VH=<vh>]]
       If VH=0 the switch is either completely off or completely on
       If VH>0 the switch has hysteresis
       If VH<0 the switch does not have hysteresis but works as if VOFF=VT-VH and
       VON=VT+VH
       The syntax of a current-controlled switch is
                          W<name> <N+> <N-> <Vnam> <mod name> <ON/OFF>
.PARAM command




     The .PARAM command allows the creation of user-defined variables
     .PARAM <par name1>=<par value1> [<par name2>=<par value2>]
     To invoke parameter substitution and expression evaluation, enclose the expression
     in curly braces
     The enclosed expression will be replaced with the floating-point value
     All parameter substitution evaluation is done before the simulation begins
.LIB and .INC commands




     The .LIB command allows one to specify an external library files containing the
     used device models
     .LIB <PATH/mylib.lib>
     The .INC command allows one to include an external circuit file containing
     subcircuits
     .INC <PATH/mycirfile.cir>
.OPTIONS command


     The .OPTIONS command set simulator options
     .OPTIONS [(options) name] [<(options) name>=<value>]
     RELTOL Relative error tolerance [1e-3]
     ABSTOL Absolute current error tolerance [1pA]
     VNTOL Sets the absolute voltage error tolerance [1uV]
     CHGTOL Absolute charge tolerance [10fC]
     MAXSTEP Maximum step size for transient analysis
     TEMP Default temperature for circuit element instances that don’t specify
     temperature [27◦ C]
     MEASCPLXFMT=[POLAR|CARTESIAN|BODE] Complex number format of .MEAS
     statement results.
