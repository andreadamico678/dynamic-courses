# 02 Solid-state electronics


---
## Slide 1: Electronics

   Solid-state electronics
prof. ing. Gianluca Giustolisi
  Academic Year 2026/2027
      (ver. September 30, 2026)

---
## Slide 2: Outline

   1 Solid-state electronic materials
   2 Covalent bond model
   3 Drift currents and mobility in semiconductors
   4 Resistivity of intrinsic silicon
   5 Impurities in semiconductors
   6 Electron and hole concentrations in doped semiconductors
   7 Mobility and resistivity in doped semiconductors
   8 Diffusion currents
   9 Total current
   10 Energy band model
   11 Overview of integrated circuit fabrication

---
## Slide 3: Solid-state electronic materials


---
## Slide 4: Solid-state electronic materials

       Electronic materials generally can be divided into three categories:
         1   insulators (ρ > 105 Ω cm)
         2   semiconductors (10−3 Ω cm < ρ < 105 Ω cm)
         3   conductors (ρ < 10−3 Ω cm)
       Elemental semiconductors formed from a single type of atom (column IV of the
       periodic table of elements, e.g. Si and Ge)
       With respect to Ge, Silicon
         1   has a wider bandgap energy
         2   is a low cost material
         3   oxidation forms a stable insulating oxide on silicon
       Compound semiconductors can be formed from combinations of elements from
       columns III and V or columns II and VI (gallium arsenide GaAs, indium phosphide
       InP, silicon carbide SiC, and silicon germanium SiGe)

---
## Slide 5: Semiconductor materials

      Semiconductor       EG (eV)
      Carbon (diamond)      5.47
      Silicon               1.12
      Germanium             0.66
      Gallium arsenide      1.42
      Gallium nitride       3.49
      Indium phosphide      1.35
      Boron nitride         7.50
      Silicon carbide       3.26
      Silicon germanium     1.10
      Cadmium selenide      1.70

---
## Slide 6: Covalent bond model


---
## Slide 7: Covalent bond model

                 Atoms can bond together in amorphous, polycrystalline, or single-crystal forms
Jaeger-1820037
                 Most
                 book
                        of the properties
                       January 15, 2010   21:29
                                                        of semiconductors occur in high-purity single-crystal
                 material
                 Silicon has four electrons in the outer shell
                 Single-crystal material is formed by the covalent bonding of each silicon atom
          46          Chapter 2 Solid-State Electronics
                 with its four nearest neighbors
            l
                                                 a /2
           (a)                                  ( b)                         (c)

---
## Slide 8: Covalent bond model

(a)                                               ( b)                                           (c)
                                    ( b)                                           (c)
        At T =        0 K, all the electrons reside in the covalent bonds shared between the
                  Figure 2.1 Silicon crystal lattice structure. (a) Diamond lattice unit cell. The cube side length l = 0.543 nm. (b) Enlarged
      Figure 2.1 Silicon crystal lattice structure. (a) Diamond lattice unit cell. The cube side length l = 0.543 nm. (b) Enlarged
        atoms
      top corner of in
                    the the
                  top  corner ofarray:          electrons
                                           nolattice,
                                 the diamond
                        diamond lattice, showing
                                                      showing thefree
                                                  the four                forbonding
                                                                   four nearest
                                                           nearest neighbors    conduction
                                                                                neighbors bonding within the structure.
                                                                                      within the structure.
                    Source: (c) From Sze, Semiconductor Devices: Physics and Technology. Copyright © 1985 John Wiley & Sons. Reprinted by permission.
      Source: (c) From Sze, Semiconductor Devices: Physics and Technology. Copyright © 1985 John Wiley & Sons. Reprinted by permission.
       At T > 0 K, some bonds break, freeing a small number of electrons for conduction
                             Si                   Si                 Si
                Si                  Si                   Si                                            Si                 Si                  Si
                                                                                         Si                 Si                  Si
                                                                                                                            Free electron
                                                                                                                Free electron      ("q)
                                                                                                              Hole     ("q)
                                                                                                 Hole
                                                                                                              (!q)
                             Si                   Si                 Si                          (!q)
                Si                  Si                   Si                                          Si                   Si                  Si
                                                                                         Si                 Si                  Si
                             Si                   Si                 Si
                Si                  Si                   Si                                            Si                 Si                  Si
                                  Covalent bond                                          Si                 Si                  Si
                     Covalent bond
                                   filled with
                      filled with
                                   an electron
                      an electron

---
## Slide 9: Intrinsic carrier density

       The density of the free electrons is the intrinsic carrier density ni (cm−3 ) which is
       determined by material properties and temperature
                                                     
                                                  EG                 
                              ni2 = BT 3 exp −                 cm−6
                                                  kT
       where
            EG is the semiconductor bandgap energy in eV
            k is the Boltzmann’s constant (1.38 · 10−23 J/K or 8.62 · 10−5 eV/K)
            T is the absolute temperature in K
            B is a material-dependent parameter
       The bandgap energy EG is the minimum energy needed to break a covalent bond
       in the semiconductor crystal, thus freeing electrons for conduction

---
## Slide 10: Intrinsic carrier density                                                                                                                                   2.

                                                                                                               Temperature (K)
      The term intrinsic refers to the generic
                                                                                         500                  333             250              200
      properties of pure material                                                   1016
      The density of conduction electrons                                           1014
                                                                                                                        Germanium
      (or free electrons) is represented by
                                                 Intrinsic carrier density (cm!3)
                                                                                      12
      the symbol n (electrons/cm3 )                                                 10
      For intrinsic material                                                        1010
                                                                                    108
                       n = ni                                                                                                        Silicon
                                                                                    106
                                                                                                                                                             B
               B (K−3 cm−6 )    EG (eV)                                                  4
                                                                                    10                       Gallium arsenide                         Si
        Si      1.08 · 1031      1.12
                                                                                                                                                     Ge
        Ge      2.31 · 1030      0.66                                               102
       GaAs     1.27 · 1029      1.42                                                                                                                GaAs
                                                                                    100
                                                                                             2                3               4                 5
                                                                                                       Reciprocal temperature (1000/T )
                                                                                                 Figure 2.4 Intrinsic carrier density versus temperature fro

---
## Slide 11: Electrons and holes

      As an electron (−q) moves away from the covalent bond, it leaves behind a
      vacancy in the bond structure (+q)
      An electron from an adjacent bond can fill this vacancy thus allowing the vacancy
      to move through the crystal
      The moving vacancy behaves just as a particle with charge +q and is called a hole
      Hole density is represented by the symbol p (holes/cm3 )
      Since a broken bond generates two charged particles (a free electron and a hole),
      in intrinsic silicon we have
                                        n = p = ni
      In thermal equilibrium the product pn is constant
                                           pn = ni2
      which is knows as mass action law

---
## Slide 12: Drift currents and mobility in semiconductors


---
## Slide 13: Drift current

       The current, I (A), represents the amount of total charge, Qt (C), that flows
       through a conductor per unit time (s), that is
                                                     dQt
                                                I =
                                                      dt
       If the velocity of the particles, v (cm/s), is constant, we have
                                                  Qt     Qt
                                             I =     =      v
                                                  t      L
       The current density, j (A/cm2 ), is
                                                  
                                           I       Qt
                                      j= =               v =Q ·v
                                          A        AL
       being Q (C/cm3 ) the charge density per unit volume
                                  v
                                       A
                                            L

---
## Slide 14: Mobility

       In vacuum a charged particle under a constant electric field has a uniformly
       accelerated motion
       In our case, due to the interactions with the atoms of the material, a charged
       particle moves with a drift velocity
       For small electric fields (E < 103 V/cm) the drift velocity is proportional to the
       field itself
                       vn = −µn E (electrons) and vp = µp E (holes)
       where µn and µp (cm2 /Vs) defines the mobility of electrons and holes, respectively
       The hole mobility is smaller than the electron mobility
       In intrinsic silicon
                          µn = 1350 cm2 /Vs     and   µp = 500 cm2 /Vs
       Note that positive charges drift in the same direction as the electric field, whereas
       negative charges drift in a direction opposed to the electric field

---
## Slide 15: VelocityChapter 2

50         saturation
                 Solid-State Electronics
                                                                      108
                                                                                  GaAs (electrons)
                                      Carrier drift velocity (cm/s)
                                                                      107
                                                                            Ge
                                                                      106
                                                                                                                          T = 300 K
                                                                                       Si                                   Electrons
                                                                                                                            Holes
                                                                      105
                                                                         102     103                  104           105                 106
                                                                                            Electric field (V/cm)
                               Figure 2.5 Carrier velocity versus electric field in semiconductors at 300 K.
       The mobility is   constantDevices:
                   Source: Semiconductor forPhysics
                                             small        electric
                                                    and Technology        fields
                                                                   by S. M. Sze © 1985only
                                                                                      Reproduced with permission
                               of John Wiley & Sons, Inc.
       As the electric field increases above 103 V/cm, the velocity reaches the saturation
                        7 cm/s
             2.4
       value, v    RESISTIVITY
                sat ∼ 10       OF INTRINSIC SILICON
                We are now in a position to calculate the electron and hole drift current densities jndrift and j pdrift .

---
## Slide 16: Resistivity of intrinsic silicon


---
## Slide 17: Resistivity of intrinsic silicon

        Both carriers contribute to the drift current
                       jndrift = Qn vn = (−qn) (−µn E) = qnµn E           (A/cm2 )
                       jpdrift = Qp vp = (+qp) (+µp E) = qpµp E           (A/cm2 )
        The total drift current is
                            jTdrift = jndrift + jpdrift = q (nµn + pµp ) E = σE
        The parameter σ defines the electrical conductivity
                                  σ = q (nµn + pµp )          (Ω cm)−1
        and its reciprocal is the resistivity
                                                1
                                           ρ=           (Ω cm)
                                                σ

---
## Slide 18: Impurities in semiconductors


---
## Slide 19: Impurities in semiconductors

       The real advantages of semiconductors emerge when impurities are added to the
       material
       This process is called impurity doping, or just doping, and the material that
       results is termed a doped semiconductor
       Impurity doping enables us change the electron or hole population and control the
       resistivity of the material
       The impurities that we use with silicon are from columns III (B) and V (P, As) of
       the periodic table

---
## Slide 20: Donor impurities on silicon

                     52       Chapter 2 Solid-State Electronics
     Donor impurities in silicon are from
     column V (P, As, Sb)
                                                                                  Si                Si                Si
     Four of the five electrons fill the
     covalent bond structure
                                                                                             !q            "q
     The fifth electron can easily become
                                                                                  Si                 P                Si
     free and contribute to the conduction
     At T = 300 K, every donor atom
     donates its electron
                                                                                  Si                Si                Si
     Each donor atom that becomes
     ionized has a net charge of +q
     (positive fixed charge)                                      Figure 2.6 An extra electron is available from a phosphorus donor atom.
                                         over a very wide range and to determine whether the electron or hole population controls th

---
## Slide 21: Acceptor impurities on silicon

                                                                                                2.6   Electron and Hole Conce
     Acceptor impurities in silicon are from
     column III (B)                                        Si                Si                Si                       Si
     The three electrons fill the covalent
     bond structure
                                                                                  "q
     A vacancy or hole exists in the bond                  Si                B                 Si                       Si
     structure that can be filled by a nearby
     electron                                                   Hole
                                                                !q
     The hole is a positive mobile charge                  Si                Si                Si                       Si
     At T = 300 K, every acceptor atom
     becomes ionized and has a net charge         (a)                                                          (b)
     of −q (negative fixed charge)
                                                Figure 2.7 (a) A hole is created after boron atom accepts an electron. The i
                                                charge of −q. The vacancy in the silicon bond structure represents a mobile
                                                through the silicon lattice.

---
## Slide 22: Acceptor impurities on silicon

                                                       2.6   Electron and Hole 2.6   Electron in
                                                                               Concentrations  and Hole Concentrations
                                                                                                 Doped  Semiconductorsin Doped    53
                                                                                                                               Semiconductors        53
                Si                Si Si              Si Si                  Si Si                  Si Si               Si Si                    Si
                                      "q                     "q                                        "q                      "q
                Si                B Si               Si B                   Si Si                  B Si                Si B                     Si
                     Hole                  Hole
                     !q                    !q                                           Hole                    Hole
                                                                                        !q                      !q
                Si                Si Si              Si Si                  Si Si                  Si Si               Si Si                    Si
         The mobile (a)
       (a)                                 (b)
                     vacancy represents a hole that can (b)move through the lattice
                         Figure
     Figure 2.7 (a) A hole is     2.7after
                              created (a) Aboron
                                             hole is
                                                 atomcreated after
                                                        accepts anboron  atom
                                                                   electron.  accepts
                                                                             The ionized electron.
                                                                                      an boron atomThe          boron atom
                                                                                                       ionized an
                                                                                                     represents            represents an immobilized
                                                                                                                   immobilized
         The hole may simply be visualized as a particle with a charge of +q
                             chargeinofthe−q.
     charge of −q. The vacancy                 The bond
                                           silicon vacancy in the silicon
                                                        structure         bond
                                                                  represents   structure
                                                                             a mobile    represents
                                                                                      hole with     a mobile
                                                                                                charge       holeMobile
                                                                                                       +q. (b)         charge +q.
                                                                                                                  with hole moving(b) Mobile hole moving
                             through the silicon lattice.
     through the silicon lattice.
         The ionized atom is a negative fixed charge
     p-type. The carrierp-type.      carrier with
                                Thelarger
                          with the                the is
                                          population  larger  population
                                                         called the      is called
                                                                    majority       the and
                                                                              carrier, majority carrier,
                                                                                           the carrier   and the carrier with
                                                                                                       with

---
## Slide 23: Electron and hole concentrations

    in doped semiconductors

---
## Slide 24: Carrier concentrations in doped semiconductors

      In doped material, the electron and hole concentrations are no longer equal
      If n > p, the material is called n-type, if p > n, the material is referred to as
      p-type
      The carrier with the larger population is called the majority carrier, the other one
      is the minority carrier
      We define
                    ND = donor impurity concentration         (atoms/cm3 )
                    NA = acceptor impurity concentration      (atoms/cm3 )
      The sum of the total positive charge (fixed and mobile) and negative charge (fixed
      and mobile) is zero
                                  q (ND + p − NA − n) = 0
      The mass action law still holds for doped semiconductors
                                            pn = ni2

---
## Slide 25: n-type materials

       In this case ND > NA
       Concentrations are denoted as nn and pn
       Substituting pn = ni2 /nn into (ND + pn − NA − nn ) = 0 leads to
                                 nn2 − (ND − NA ) nn − ni2 = 0
       We solve with respect to nn by taking the positive solution
                                               q
                                 ND − N A 1
                           nn =            +     (ND − NA )2 + 4ni2
                                     2       2
       Under the common case of ND − NA ≫ 2ni , we have
                                                             ni2
                              nn = ND − NA   and   pn =
                                                          ND − N A

---
## Slide 26: p-type materials

       In this case NA > ND
       Concentrations are denoted as pp and np
       Substituting np = ni2 /pp into (ND + pp − NA − np ) = 0 leads to
                                  pp2 − (NA − ND ) pp − ni2 = 0
       We solve with respect to pp by taking the positive solution
                                               q
                                 NA − N D    1
                           pp =            +     (NA − ND )2 + 4ni2
                                     2       2
       Under the common case of NA − ND ≫ 2ni , we have
                                                              ni2
                              pp = NA − ND    and   np =
                                                           NA − N D

---
## Slide 27: Doping levels

      Usual doping levels range from 1014 cm−3 to 1021 cm−3
      Hence we can always approximate
                                                      ni2
                      nn = ND − NA      and   pn =                n-type
                                                   ND − N A
                                                      ni2
                      pp = NA − ND     and    np =                p-type
                                                   NA − N D
      The majority carrier concentration is independent of the temperature (in practical
      ranges) and depends on the fabrication
      The minority carrier concentration is proportional to ni2 and is strongly dependent
      on the temperature

---
## Slide 28: Mobility and resistivity in doped semiconductors


---
## Slide 29: Mobility in doped semiconductors

                56                                     Chapter 2 Solid-State Electronics
                                                       1400
                                                                                      Electrons
                                                       1200
                                                       1000
                       Mobility at 300 K in cm2/ V·S
                                                                                                                                                         Mobility approximations
                                                        800                                                                                                           1270
                                                                                                                                                   µn = 92 +      !             "0.91
                                                                                                                                                                        NT
                                                                                                                                                              1+
                                                        600                                                                                                         1.3 × 10 17
                                                                                                                                                                       447
                                                                                                                                                   µ p = 48 +     !             "0.76
                                                        400                           Holes                                                                             NT
                                                                                                                                                              1+
                                                                                                                                                                    6.3 × 10 16
                                                        200
                                                          0
                                                           10 14        10 15       10 16       10 17      10 18       10 19    10 20      10 21
                                                                                Total impurity concentration NT in atoms/cm3
                                                                           Figure 2.8 Dependence of electron and hole mobility on total impurity concentration in silicon at 300 K.
                                                                   1270                                                                            447
           µn = 92 +                                                           0.91                     µp = 48 +                                        0.76
                                                                     Exercise:
                                                                     NT        What are the electron and hole mobilities in a silicon
                                                                                                                                    NTsample with an acceptor im-
                                1+                                          density of 1016 /cm3 ?
                                                                     purity17
                                                                   1.3·10
                                                                                                                                 1+           6.3·1016
                                                                     Answers: 1250 cm2 /V · s; 400 cm2 /V · s

---
## Slide 30: Resistivity in doped semiconductors

                   1          1                 1          1
            ρn =      ≈                  ρp =      ≈
                   σn   qµn (ND − NA )          σp   qµp (NA − ND )

---
## Slide 31: Diffusion currents


---
## Slide 32: Diffusion currents

       In real semiconductors the doping level is not constant thus leading to gradients in
       the electron and hole concentrations
       Gradients in these free carrier densities give rise to a second current flow
       mechanism, called diffusion
       The free carriers tend to move (diffuse) from regions of high concentration to
       regions of low concentration
       The phenomenon is similar to a puff of smoke in one corner of a room rapidly
       spreads throughout the entire room

---
## Slide 33: A simple one-dimensional gradient in the electron or hole density is shown

                                      gradient in this figure is positive in the +x direction, but the carriers diffuse in the −
Diffusion currents                    high to low concentration. Thus the diffusion current densities are proportional
                                      the carrier gradient:
       The diffusion current densities are                           !      "
                                                                        ∂p             ∂p
                                                  j pdiff = (+q)D p −       = −q D p
                                           ∂n               ∂n          ∂ x            ∂ x
                       jndiff = (−q) Dn −       = +qDn               !
                                                                     (A/cm  "2 )                                       A/cm2
                                           ∂x                           ∂n             ∂n
                                                  jndiff ∂x
                                                            = (−q)Dn −        = +q Dn
                                                                        ∂x             ∂x
                                           ∂p               ∂p
                       jpdiff = (+q) Dp −       = −qDp               (A/cm2 )
                                           ∂x               ∂x
       The gradient is positive in the +x                               n(x) or p(x)
       direction, but the carriers diffuse in the
                                                                                             Carrier
       −x direction                                                                         diffusion
       The diffusion current densities are                                         Hole                 Electron
       proportional to the negative of the                                        current               current
       carrier gradient
                                                                                                Positive
                                                                                              concentration
                                                                                                gradient
                                                                                                                   x

---
## Slide 34: Einstein’s relationship

       Dn and Dp (cm2 /s) are the electron and hole diffusion coefficients, respectively
       It can be demonstrated that the diffusion coefficients and the mobilities are
       related by Einstein’s relationship
                                     Dn   Dp   kT
                                        =    =    = VT
                                     µn   µp    q
       The quantity VT = kT /q defines the thermal voltage
       VT ≈ 25 mV at room temperature

---
## Slide 35: Total current


---
## Slide 36: Total current

       The total current in a semiconductor is the sum of the drift and the diffusion
       current
                                                          ∂n
                                       jnT = qµn nE + qDn
                                                          ∂x
                                                          ∂p
                                       jpT = qµp pE − qDp
                                                          ∂x
       Using the Einstein’s relationship we have
                                                            
                                     T                  1 ∂n
                                    jn = qµn n E + VT
                                                        n ∂x
                                                            
                                     T                  1 ∂p
                                    jp = qµp p E − VT
                                                        p ∂x
       In the following we shall use also the Gauss’s law for analyzing the behavior of
       semiconductors
                                                    Q
                                            ∇·E =
                                                    ϵs

---
## Slide 37: Energy band model


---
## Slide 38: Energy band model                                                                Table 2.3 listed examples of the

                                                                       2.10.1
      It is known that a single atom has discrete states of allowed energy     ELECTRON–HOLE
                                                                           levels for its
      electrons                                                                SEMICONDUCTO
                                                                                 In silicon at very low temperatu
      In a regular cristalline structure, the discrete energy levels turn into
                                                                           trons,periodic
                                                                                  and the onduction band s
      quantized ranges of allowed and disallowed energy states, or energy bands
                                                               Energy                                  Energy
      Permitted energy levels are in the
      conduction band and in the valence
                                                                             Conduction band
      band
                                                                   EC                                      EC
      EC is the bottom of the conduction
      band                                                                EG ! energy bandgap
      EV is the top of the valence band
                                                                   EV                                      EV
      EG = EC − EV is the bandgap energy
                                                                              Valence band
                                                               Figure 2.10 Energy band model for a     Figure 2.1

---
## Slide 39: E G = EC − E V           E G = EC − E V                  (2.19)                     (2.19)

   Electrons and holes in intrinsic semiconductors
                Tableof2.3
 2.3 listed examples    thelisted examples
                             bandgap energyoffor
                                              thea bandgap energy for
                                                   number of          a number of semiconductors.
                                                             semiconductors.
.1 ELECTRON–HOLE2.10.1 PAIRELECTRON–HOLE
                                     GENERATION    PAIR
                                                      IN ANGENERATION
                                                                INTRINSIC IN AN INTRINSIC
            At T = 0 K the
    SEMICONDUCTOR          SEMICONDUCTOR
                                   valence band states                         At T > 0 K a few electrons jump from
            low In silicon
con at very are            at very
                 temperatures
                  completely   (≈ 0 low
                                 filled temperatures
                                      K), the
                                         with valence (≈
                                                      band0 K),
                                                electrons,   states   valence
                                                                 theare        band states
                                                                        completely
                                                                               the    filled
                                                                                      valenceare
                                                                                             withband
                                                                                                  elec-         thewith elec-
                                                                                                         intofilled
                                                                                                 completely         conduction
                trons,
and the conduction     and
                    band   the conduction
                          states are        band
                                     completely
            and the conduction band states are   states
                                                 empty, are
                                                         as completely
                                                            shown   in   empty,
                                                                       Fig. 2.11. as
                                                                                  Theshown   in Fig.
                                                                                       semiconductor 2.11. The semiconductor
                                                                               band creating an electron-hole pair
            completely empty
nergy             Energy                   Energy                Energy                  Energy
                                                                                Conduction band            Conduction band
 band        Conduction band       Conduction band          Conduction band
                                                                                           Electron                  Electron
   EC                 EC                       EC                    EC                      EC
andgap    EG ! energy bandgap EG                       EG
   EV                 EV                       EV                    EV                      EV
                                                                                           Hole                      Hole
band           Valence band         Valence band             Valence band
                                                                                  Valence band              Valence band
gure
model2.10
      for aEnergy band
                 Figuremodel
                        2.11 for a     Figure
                             Semiconductor      2.11
                                           at 0 K withSemiconductor
                                                             Figure at 0
                                                                     2.12  Creation ofFigure
                                                                         K with               2.12 Creation of electron–hole
                                                                                       electron–hole
miconductor with bandgap E .               filled valence band and empty conduction     pair by thermal excitation across the en-

---
## Slide 40: Extrinsic semiconductors

                              2.10.3 2.10.3
                                      COMPENSATED SEMICONDUCTORS
                                            COMPENSATED SEMICONDUCTORS
                          The situation    for a compensated     semiconductor,       oneintroduce
                                                                                            containingenergy
                                                                                                           both accepto
     The donor atoms introduce       The
                                       newsituation  for a     The   acceptor atoms
                                                           compensated       semiconductor,        one containing bo
                          is depicted   in
     localized energy levels at a isdonor  Fig. 2.15 for the case in which    there are  more    donor   atomsEAthan   ac
                                        depicted in Fig. 2.15levels
                                                               for theat
                                                                       casetheinacceptor
                                                                                 which there     are more
                                                                                             energy    leveldonor    atom
                          seek  the lowest   energy  states  available, and   they  fall from    donor   sites, filling al
     energy level ED                 seek the lowest energyFor  states available,
                                                                    boron    (E    −and
                                                                                      E   they
                                                                                          )  is  fall from
                                                                                                approximatelydonor sites
                          sites. The remaining free electron population is given by n = (N D − N A ).
                                                                                A       V
     For phosphorus (EC − The   ED ) sites.
                                      is The
                                      energy
                                                  remaining free
                                               band model just
                                                                   electron
                                                               0.044  eV population
                                                                   discussed
                                                                                              is given by n = (N D
                                                                                represents a conceptual model
     approximately 0.045                   The   energy  band   model   just   discussed     represents
                                                                                                    energya toconceptu
                          to eV
                              the covalent bond model of ItSec.       2.2.very
                                                                  takes     Together
                                                                                little they
                                                                                       thermal  help us   visualize the
                                     to the covalent bond model of Sec. 2.2. Together they help us vis
                          creating holes
     It takes very little thermal    energyandto electrons in doped    semiconductors.
                                                               promote electrons        from the valence
                                     creating holes and electrons in doped semiconductors.
     promote the extra electrons from the                      band into the acceptor energy levels
     donor sites into the conduction band
             Electrons                                   EC
        EC               Electrons                                  EC                                     EC
                   EC                                                                                                 EC
        ED                                ND                                                                    ND
                   ED                               ND
                                                         EA                            NA
                                                                    EA                            NA            NA
                                                         EV
        EV                                                          EV                                     EV
                                                                                     Holes
                   EV                                                                            Holes                EV

---
## Slide 41: ch there are more donor atoms than acceptor atoms. Electrons

ndCompensated
   they fall from semiconductor
                      donor sites, filling all the available acceptor
ation is given     by n = (N
          A semiconductor              N A ).both donor and acceptor atoms is a compensated
                                 D − with
                               doped
ssed represents      a conceptual model that is complementary
          semiconductor
. TogetherIf ND
             they> NAhelp
                        , asus  visualize
                             in the figure, the   processes
                                            electrons          involved
                                                      seek the lowest     in states available and
                                                                      energy
miconductors.
          fill all the available acceptor  sites
            The remaining free electron population is given by
                                               n = N D − NA
                                                Electron
                                EC
                                     ND                 Donor levels
           NA
                                     NA               Acceptor levels
          Holes                 EV

---
## Slide 42: Overview of integrated circuit fabrication


---
## Slide 43: Overview of integrated circuit fabrication

       Solid-state circuits are fabricated through the repeated application of a number of
       basic IC processing steps
           Oxidation: growth of SiO2 layers by heating silicon wafers (∼ 1000◦ C) in the
           presence of oxygen or water vapor
           Thermal diffusion: doping the wafer by diffusing the impurities at high
           temperatures (∼ 1000◦ C) in either an inert or oxidizing environment
           Ion implantation: doping the wafer by bombarding it by high-energy (50-keV to
           1-MeV) acceptor or donor impurity atoms
           Epitaxial growth: technique to form thin high-quality layers of crystalline silicon on
           top of the wafer
           Chemical vapor deposition (CVD): growth of films by precipitating the material
           from a gaseous mixture directly onto the surface of the silicon wafer
           Photolithography: transferring patterns from a mask to the wafer surface through
           the use of high-resolution optical photographic techniques

---
## Slide 44: Integrated circuit fabrication

                         Top view of a pn diode structure

---
## Slide 45: Integrated circuit fabrication

    a) at first mask exposure step
    b) after exposure and development of photoresist
    c) following etching of silicon dioxide
    d) after implantation of acceptor impurity and resist removal

---
## Slide 46: Integrated circuit fabrication

    e) exposure of contact opening mask
     f) after resist development and etching of contact openings
    g) exposure of metal mask
    h) final structure after etching of aluminum and resist removal
