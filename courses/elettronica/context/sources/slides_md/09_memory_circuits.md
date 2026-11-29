# 09 Memory circuits


---
## Slide 1: Electronics

      Memory circuits
prof. ing. Gianluca Giustolisi
  Academic Year 2026/2027
      (ver. September 30, 2026)

---
## Slide 2: Outline

   1 Basic concepts
   2 Random-access memory (RAM)
   3 Read-only memory (ROM)

---
## Slide 3: Basic concepts


---
## Slide 4: Basic concepts

Types and architectures
          Computer memory can be divided into two types: main memory and mass-storage
          memory
          The main memory is usually the most rapidly accessible memory from which
          instructions in programs are executed
          The main memory is usually a random-access memory (RAM) in which the time
          required for storing (writing) information and for retrieving (reading) information
          is independent of the physical location in which the information is stored
          A memory is volatile if it requires power supply to maintain the stored information,
          while it is non-volatile if it can store information without power supply
          Finally, a memory can be a read/write (R/W) memory or read-only memory
          (ROM)

---
## Slide 5: Random-access memory (RAM)


---
## Slide 6: Random-access memory (RAM)

Classification: SRAM and DRAM
         Early memory designs were static RAM or SRAM circuits in which the information
         remains stored in memory as long as the power supply voltage is maintained
         The SRAM cell requires the equivalent of 6 transistors per memory bit and
         features nondestructive readout
         In the dynamic RAM or DRAM circuit, information is stored as a charge on a
         capacitor, and the data must be periodically refreshed in order to prevent
         information loss
         The process of reading the data out of most DRAMs destroys the information,
         and the data must be put back into memory as part of the read operation
         Because the SRAM cell takes up considerably more area than the DRAM cell, an
         SRAM memory chip typically has only one-fourth the number of bits as a DRAM
         memory of the same technology generation

---
## Slide 7: Random-access memory (RAM)

Static memory (SRAM: 6T-cell)
         A typical volatile CMOS static memory cell is a latch made of two cross-coupled
         inverters and two access transistors, M5 and M6 (called 6T-cell)
         M5 and M6 are turned on when the word line is selected (its voltage raised to
         VDD ) and connect the latch to the column (bit or B) lines
         A 6T-cell provides both b and b
                                                        VDD
                                bit line      M3              M4               bit line
                                           M5 b
                                                               b M6
                                       word line
                                                   M1         M2
                                                                   word line

---
## Slide 8: Random-access memory (RAM)

Dynamic memory (DRAM: 1T-cell)
         The most important volatile DRAM cell consists of a single NMOS transistor,
         known as the access transistor, and a storage capacitor CS
         The gate of the transistor is connected to the word line, and its drain is connected
         to the bit line
         When the cell is storing a ‘1’, the capacitor is charged to VDD
         When a ‘0’ is stored, the capacitor is discharged to zero Volt
                                   word line
                                        M
                                                        bit line
                                         CS
                                                 cell

---
## Slide 9: Random-access memory (RAM)

Dynamic memory (DRAM: 1T-cell)
         During the reading phase, the MOS is turned on and the charge is shared between
         CS and the bit-line capacitance
         Since the reading phase is destructive for the information, the cell must be written
         again
         In addition, the inverse saturation currents due to substrate diodes tend to
         discharge the cell and thus a refresh operation (read and write) is required
                                   word line
                                        M
                                                        bit line
                                         CS
                                                 cell

---
## Slide 10: Read-only memory (ROM)


---
## Slide 11: Read-only memory (ROM)

MOS ROM
      The memory consists of an array of NMOSs whose gates are connected to the
      word lines, sources are grounded, and drains are connected to the bit lines
      Each bit line is connected to VDD via a PMOS load transistor
      An NMOS exists in a particular cell if the cell is storing a 0, on the other hand a
      cell storing a 1 has no MOS
                                             VDD
                           WL[0]
                                                                   GND
                           WL[1]
                           WL[2]
                                                                   GND
                           WL[3]
                                   BL[0]   BL[1]   BL[2]   BL[3]

---
## Slide 12: Read-only memory (ROM)

Erasable Programmable ROMs
         An erasable programmable ROM, or EPROM, is a ROM that can be erased and
         reprogrammed by the user
         It is the most versatile type of read-only memory
         The process of erasure and reprogramming is time consuming
         EPROMs use an NMOS device with two gates made of polysilicon material known
         as a floating-gate transistor
         The memory cell is known as the stacked-gate cell
                                      control gate
                             oxide
                                            floating gate
                       source
                                                  drain
                                n+           n+
                                                  substrate
                               p–

---
## Slide 13: Read-only memory (ROM)

Erasable Programmable ROMs
         The bottom gate is not electrically connected to any other part of the circuit;
         rather, it is left floating and is appropriately called a floating gate
         The upper gate, called a select gate, works as the gate of a regular enhancement
         MOS device
         The charge in the floating gate can be properly programmed and controlled
         Once programmed, the charge is trapped in the floating gate
                                      control gate
                             oxide
                                             floating gate
                       source
                                                  drain
                                n+           n+
                                                  substrate
                               p–

---
## Slide 14: Read-only memory (ROM)

Erasable Programmable ROMs
         In a not-programmed cell, no charge exists in the floating gate and the transistor
         operates as the regular NMOS device in curve (a); a logic ‘1’ is stored
         In a programmed cell, the charge stored in the floating gate increases the
         threshold voltage, VTN , as in curve (b); a logic ‘0’ is stored
         Once programmed, the floating-gate device retains its i-v characteristic even when
         the power supply is turned off
                                 iD               ‘1’         ‘0’
                                         (a)            (b)
                                  0                           vGS
                                        sense voltage

---
## Slide 15: Read-only memory (ROM)

Erasable Programmable ROMs
         To read a stacked-gate cell a proper sense voltage, VGS⋆ , somewhere between the
         low and high threshold values is applied to the selected gate.
         While a programmed device (one that is storing a 0) will not conduct, a
         not-programmed device (one that is storing a 1) will conduct heavily
                                 iD              ‘1’         ‘0’
                                         (a)           (b)
                                 0                           vGS
                                       sense voltage

---
## Slide 16: Read-only memory (ROM)

Electrically Erasable Programmable ROMs (EEPROM)
         The erasure process of an EPROM consists of illuminating the cell with ultraviolet
         light for a specified duration
         Indeed, the ultraviolet light imparts sufficient photon energy to the trapped
         electrons to allow them to overcome the inherent energy barrier, and thus be
         transported through the oxide, back to the substrate
         A more versatile programmable ROM is the electrically erasable PROM
         (EEPROM) that can be erased and reprogrammed electrically without the need
         for illumination
         EEPROMs utilize a variant of the floating-gate MOS
         An important class of EEPROMs are the flash memories
