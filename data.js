const SUBJECT_DATA = {
  "mpmc": {
    "code": "COPC301",
    "title": "Microprocessor & Microcontroller",
    "syllabus": {
      "title": "MICROPROCESSOR & MICROCONTROLLER",
      "code": "COPC301",
      "semester": "FIFTH (CST)",
      "credits": "3 (L:3, T:0, P:0)",
      "duration": "15 Weeks (45 Contact Hours)",
      "marks": "100 (End Sem: 60, CIA: 20, Attendance: 10, Viva/Quiz: 10)",
      "objectives": [
        "Learn working principle of microprocessor and microcontroller and the basic differences among them.",
        "Understand the internal architecture of 8086 and 8051.",
        "Understand the addressing modes and instruction set of 8086 and 8051.",
        "Understand assembly language programming and write programs using instructions.",
        "Learn interfacing I/O and peripheral devices with 8086 and 8051."
      ],
      "units": [
        {
          "unit": "UNIT 1: Introduction to Microprocessor Architecture of 8086",
          "hours": "10 Hrs",
          "topics": [
            "Introduction and evolution of Microprocessors",
            "Internal Architecture of 8086 (BIU & EU) and 40-pin diagram",
            "Register Organization of 8086 (General Purpose, Segment, Pointer, Index, Flag Register)",
            "Introduction to 80286, 80386, 80486 and Pentium (architectural advancements)",
            "Memory Organization and Segmentation of 8086 (1 MB Physical Memory, 64 KB Segments)",
            "Minimum and Maximum mode operations of 8086",
            "8086 Control signal interfacing, Read and Write cycle timing diagrams"
          ]
        },
        {
          "unit": "UNIT 2: Programming and Interrupt Structure",
          "hours": "6 Hrs",
          "topics": [
            "Instruction sets of 8086 (Data Transfer, Arithmetic, Logical, Shift/Rotate, Control, Machine Control, String, Flag)",
            "Addressing modes of 8086 (Immediate, Register, Direct, Register Indirect, Based, Indexed, Based-Indexed)",
            "Assembly language and Assembler directives (ASSUME, DB, DW, DD, EQU, ORG, SEGMENT, ENDS, END, PROC)",
            "Interrupts of 8086 (Hardware: NMI, INTR; Software: INT n, INT 3, INTO; Interrupt Vector Table)"
          ]
        },
        {
          "unit": "UNIT 3: Interfacing with 8086",
          "hours": "12 Hrs",
          "topics": [
            "8255 PPI: Internal Architecture, Control Word, Modes of operation (Mode 0, Mode 1, Mode 2) with examples",
            "Interfacing A to D (ADC) and D to A (DAC) converters",
            "Stepper motor interfacing using 8255",
            "Architecture and interfacing of 8251 USART (Serial Communication)",
            "Architecture and interfacing of 8254 Programmable Timer/Counter",
            "Architecture and interfacing of 8257 DMA Controller",
            "Architecture of 8259 Programmable Interrupt Controller (PIC), ICWs, OCWs & operating modes"
          ]
        },
        {
          "unit": "UNIT 4: Introduction to 8051 Microcontroller",
          "hours": "10 Hrs",
          "topics": [
            "Basic difference between Microprocessor and Microcontroller",
            "Overview and key features of 8051 Microcontroller",
            "Internal Architecture & 40-pin Signal Description of 8051",
            "Memory Organization in details: 4KB ROM & 128B Internal RAM (Register Banks, Bit-Addressable, Scratchpad)",
            "Special Function Registers (SFRs) and PSW Flag Register of 8051"
          ]
        },
        {
          "unit": "UNIT 5: 8051 Interfacing and Programming",
          "hours": "7 Hrs",
          "topics": [
            "I/O ports (P0–P3 & Port 3 alternate functions) and Interrupts (INT0, TF0, INT1, TF1, RI/TI, IE & IP registers)",
            "Timers and Counters (Timer 0 & Timer 1, TMOD & TCON registers, Modes 0, 1, 2, 3)",
            "Serial Communication (SBUF, SCON, PCON, Baud rate calculation, RS-232 & MAX232 interfacing)",
            "Instruction set and 5 Addressing modes of 8051"
          ]
        }
      ],
      "books": [
        "Douglas V. Hall, 'Microprocessors and Interfacing', McGraw-Hill, 2nd Edition.",
        "Ray & Bhurchandi, 'Advanced Microprocessors and Interfacing', Tata McGraw-Hill.",
        "Kenneth J. Ayala, 'The 8051 Microcontroller Architecture, Programming and Applications', Thomson, 2nd Ed.",
        "Muhammad Ali Mazidi, 'The 8051 Microcontroller and Embedded Systems', Pearson.",
        "Krishna Kant, 'Microprocessors and Microcontrollers', PHI."
      ]
    },
    "notes": [
      {
        "id": "u1",
        "title": "Unit 1: 8086 Architecture & Pinout",
        "sections": [
          {
            "heading": "1. Key Features of Intel 8086",
            "points": [
              "16-bit HMOS microprocessor (1976) with 29,000 transistors in a 40-pin DIP package (+5V supply).",
              "20-bit Address Bus (A0–A19) capable of addressing 2^20 = 1 MB physical memory; 16-bit Data Bus (D0–D15); supports up to 64K I/O ports.",
              "Time-multiplexed Address/Data bus (AD0–AD15) and Address/Status bus (A16/S3–A19/S6) demultiplexed using ALE (Address Latch Enable).",
              "Clock versions: 8086 (5 MHz), 8086-2 (8 MHz), 8086-1 (10 MHz) with 33% duty cycle clock.",
              "Two-stage pipelining via a 6-byte Instruction Stream Byte Queue inside BIU."
            ]
          },
          {
            "heading": "2. Internal Architecture: BIU & EU",
            "points": [
              "Bus Interface Unit (BIU): Handles all external bus operations—fetches instructions, reads/writes memory and I/O ports, computes 20-bit Physical Address (Segment × 10H + Offset), and maintains the 6-byte pre-fetch FIFO queue.",
              "Execution Unit (EU): Decodes instructions from the BIU queue and executes them using the 16-bit ALU, General Purpose Registers (AX, BX, CX, DX), Pointers/Index Registers (SP, BP, SI, DI), and 16-bit Flag Register."
            ]
          },
          {
            "heading": "3. Register Organization & Memory Segmentation",
            "points": [
              "General Data Registers (16-bit / split 8-bit): AX (AH/AL Accumulator), BX (BH/BL Base), CX (CH/CL Counter), DX (DH/DL Data).",
              "Segment Registers (16-bit): CS (Code Segment), DS (Data Segment), SS (Stack Segment), ES (Extra Segment). Divides 1 MB into 64 KB logical segments (overlapping or non-overlapping).",
              "Pointers & Index: IP (with CS), SP & BP (with SS), SI & DI (with DS/ES for string operations).",
              "16-bit Flag Register: 6 Status Flags (CF, PF, AF, ZF, SF, OF) + 3 Control Flags (TF, IF, DF)."
            ]
          },
          {
            "heading": "4. Minimum vs Maximum Mode & Evolution",
            "points": [
              "Minimum Mode (MN/MX' = 1): Single processor mode; 8086 generates all control signals (RD', WR', M/IO', DEN', DT/R', ALE, INTA', HOLD, HLDA).",
              "Maximum Mode (MN/MX' = 0): Multiprocessor/coprocessor (8087) mode; 8086 outputs S2', S1', S0' to 8288 Bus Controller which generates MRDC', MWTC', IORC', IOWC', etc.",
              "Processor Evolution: 80286 (Protected Mode, 16 MB), 80386 (32-bit, Virtual Memory/Paging, 4 GB), 80486 (On-chip 8KB L1 Cache + integrated FPU), Pentium (Superscalar dual pipeline architecture)."
            ]
          }
        ]
      },
      {
        "id": "u2",
        "title": "Unit 2: 8086 Programming & Interrupts",
        "sections": [
          {
            "heading": "1. Addressing Modes of 8086",
            "points": [
              "Immediate: Operand is constant in instruction (e.g., MOV AX, 00F2H).",
              "Register: Both operands in registers (e.g., MOV CX, AX).",
              "Direct / Displacement: 16-bit offset given directly (e.g., MOV AX, [2000H]).",
              "Register Indirect: Offset held in BX, BP, SI, or DI (e.g., MOV AX, [BX]).",
              "Based / Indexed: Offset = [BX/BP] + disp or [SI/DI] + disp (e.g., MOV DX, [BX+04]).",
              "Based-Indexed & Relative Based-Indexed: Offset = [BX/BP] + [SI/DI] + disp (e.g., MOV AX, [BX+SI+05])."
            ]
          },
          {
            "heading": "2. Assembler Directives",
            "points": [
              "ASSUME: Maps logical segment names to segment registers (ASSUME CS:CODE, DS:DATA).",
              "DB, DW, DD, DQ, DT: Allocate and initialize Byte (1B), Word (2B), Doubleword (4B), Quadword (8B), Ten-bytes (10B).",
              "SEGMENT / ENDS: Marks start and end of a logical segment; PROC / ENDP: Marks start and end of a procedure.",
              "ORG: Sets location counter offset; EQU: Assigns symbolic constant; OFFSET / PTR: Returns offset or overrides operand size; END: Terminates program."
            ]
          },
          {
            "heading": "3. Interrupt Structure of 8086",
            "points": [
              "Hardware Interrupts: NMI (Non-Maskable, edge-triggered, Type 2, vector 00008H) and INTR (Maskable via IF flag, uses 2 INTA' pulses to fetch Type X from 8259).",
              "Software Interrupts: INT n (256 types, vector address = n × 4), INT 3 (1-byte breakpoint, opcode CCH, vector 0000CH), INTO (Interrupt on overflow if OF=1, opcode CEH, vector 00010H).",
              "Dedicated Vectors (Type 0–4): Type 0 (Divide by zero, 00000H), Type 1 (Single Step, 00004H), Type 2 (NMI, 00008H), Type 3 (Breakpoint, 0000CH), Type 4 (Overflow, 00010H). IRET returns from ISR."
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Unit 3: 8086 Peripheral Interfacing",
        "sections": [
          {
            "heading": "1. 8255 Programmable Peripheral Interface (PPI)",
            "points": [
              "Consists of three 8-bit ports: Port A (PA0–PA7), Port B (PB0–PB7), Port C (PC0–PC7 split into PC_upper and PC_lower) + Control Word Register.",
              "Mode 0 (Basic I/O): Simple input or output without handshaking across all ports.",
              "Mode 1 (Strobed I/O): Handshaking I/O for Port A and Port B using Port C lines (STB', IBF, INTR for input; OBF', ACK', INTR for output).",
              "Mode 2 (Bidirectional Bus): Supported only by Port A for two-way data bus communication using PC3–PC7 for handshaking."
            ]
          },
          {
            "heading": "2. ADC, DAC & Stepper Motor Interfacing",
            "points": [
              "ADC Interfacing: 8086 sends SOC (Start of Conversion) via Port C, polls EOC (End of Conversion), and reads 8-bit digital output via Port A.",
              "DAC Interfacing: 8086 writes digital byte to Port A of 8255 which drives DAC inputs to generate proportional analog voltage/current (waveforms).",
              "Stepper Motor Interfacing: Output port pins drive stepper windings through ULN2003/driver transistors using sequential bit patterns (e.g., 09H, 05H, 06H, 0AH) for step/direction control."
            ]
          },
          {
            "heading": "3. 8251 USART, 8254 Timer, 8257 DMA & 8259 PIC",
            "points": [
              "8251 USART: Universal Synchronous/Asynchronous Receiver Transmitter for serial communication (TxD, RxD, Control & Status registers).",
              "8254 Programmable Interval Timer: Three independent 16-bit down counters (Counter 0, 1, 2) with 6 operating modes (Interrupt on terminal count, One-shot, Rate generator, Square wave, Software/Hardware triggered strobe).",
              "8257 DMA Controller: 4-channel Direct Memory Access controller transferring high-speed data directly between I/O and memory via HOLD/HLDA without CPU overhead.",
              "8259 PIC: Manages up to 8 vectored interrupts (expandable to 64 in cascade); programmed via ICWs (ICW1–ICW4) and OCWs (OCW1–OCW3) in Fully Nested, Rotating, or Polled modes."
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Unit 4: 8051 Microcontroller Architecture",
        "sections": [
          {
            "heading": "1. Microprocessor vs Microcontroller",
            "points": [
              "Microprocessor (e.g., 8086): CPU only; needs external RAM, ROM, I/O ports, timers; Von Neumann memory; general-purpose computing.",
              "Microcontroller (e.g., 8051): Single-chip computer integrating 8-bit CPU, 4KB ROM, 128B RAM, four 8-bit I/O ports, two 16-bit timers, UART, and interrupt controller; Harvard architecture; low power for embedded control."
            ]
          },
          {
            "heading": "2. 8051 Pinout & Control Signals (40-Pin DIP)",
            "points": [
              "XTAL1 & XTAL2: Crystal oscillator inputs (typically 12 MHz or 11.0592 MHz for exact serial baud rates).",
              "RESET (Pin 9): Active-high reset (for >= 2 machine cycles) sets PC = 0000H, SP = 07H, PSW = 00H.",
              "ALE (Pin 30): Demultiplexes AD0–AD7 (Port 0) into A0–A7 and D0–D7; pulses at 1/6 oscillator frequency.",
              "EA' (Pin 31): External Access. EA' = 1 uses internal 4KB ROM (0000H–0FFFH) + external 60KB (1000H–FFFFH); EA' = 0 discards internal ROM and uses 64KB external ROM (0000H–FFFFH).",
              "PSEN' (Pin 29): Program Store Enable—active-low read strobe for external Program ROM."
            ]
          },
          {
            "heading": "3. Internal RAM (128 Bytes) & SFRs",
            "points": [
              "00H–1FH (32 Bytes): 4 Register Banks (Bank 0–3), 8 registers (R0–R7) each, selected by RS1 & RS0 bits in PSW.",
              "20H–2FH (16 Bytes): Bit-Addressable RAM (128 individual bits addressed 00H–7FH).",
              "30H–7FH (80 Bytes): General-Purpose Scratchpad RAM & Stack area (SP initializes to 07H on reset).",
              "80H–FFH: 21 Special Function Registers (SFRs) including A (E0H), B (F0H), PSW (D0H), SP (81H), DPTR (DPL 82H, DPH 83H), P0–P3, TMOD, TCON, SCON, SBUF, IE, IP, PCON."
            ]
          }
        ]
      },
      {
        "id": "u5",
        "title": "Unit 5: 8051 Interfacing & Programming",
        "sections": [
          {
            "heading": "1. I/O Ports & Alternate Functions",
            "points": [
              "Port 0 (P0.0–P0.7): Open-drain bidirectional I/O (needs external pull-ups) / Multiplexed AD0–AD7.",
              "Port 1 (P1.0–P1.7): Dedicated quasi-bidirectional I/O port with internal pull-ups (no alternate function).",
              "Port 2 (P2.0–P2.7): Bidirectional I/O / High-order address bus (A8–A15).",
              "Port 3 Alternate Functions: P3.0 (RxD), P3.1 (TxD), P3.2 (INT0'), P3.3 (INT1'), P3.4 (T0), P3.5 (T1), P3.6 (WR'), P3.7 (RD')."
            ]
          },
          {
            "heading": "2. Interrupts of 8051 (IE & IP Registers)",
            "points": [
              "5 Vector Interrupts (Priority order on reset): INT0 (0003H), Timer 0 TF0 (000BH), INT1 (0013H), Timer 1 TF1 (001BH), Serial RI/TI (0023H). Reset vector is 0000H.",
              "IE Register (A8H): EA | - | ET2 | ES | ET1 | EX1 | ET0 | EX0. IP Register (B8H) sets High (1) or Low (0) priority.",
              "IT0/IT1 in TCON selects falling-edge trigger (1) or low-level trigger (0). RETI ends ISR and restores EA."
            ]
          },
          {
            "heading": "3. Timers/Counters (TMOD & TCON)",
            "points": [
              "Two 16-bit up-counters (TH0/TL0 and TH1/TL1). C/T' = 0 counts internal f_osc/12 (Timer); C/T' = 1 counts external pulses on T0/T1 pins (Counter).",
              "Mode 0: 13-bit timer (8-bit TH + 5-bit TL, max 8192). Mode 1: 16-bit timer (max 65536).",
              "Mode 2: 8-bit auto-reload (TL counts, reloads from TH on overflow; max 256—used for baud rate). Mode 3: Splits Timer 0 into two 8-bit timers."
            ]
          },
          {
            "heading": "4. Serial Communication & RS-232",
            "points": [
              "Full-duplex UART using SBUF (99H), SCON (98H: SM0, SM1, SM2, REN, TB8, RB8, TI, RI), and PCON.7 (SMOD).",
              "Mode 1 (8-bit UART, 1 start + 8 data + 1 stop): Baud Rate = (2^SMOD / 32) × [f_osc / (12 × (256 - TH1))]. With 11.0592 MHz crystal & SMOD=0, TH1 = FDH gives 9600 baud.",
              "MAX232 line driver converts 8051 TTL levels (0V/+5V) to RS-232 levels (+3..+25V for 0 / -3..-25V for 1)."
            ]
          }
        ]
      }
    ],
    "inst8086": [
      {
        "cat": "Data Transfer",
        "inst": "MOV AX, BX",
        "opcode": "89 D8",
        "bytes": "2",
        "mode": "Register",
        "desc": "Copies 16-bit contents of BX into AX."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOV AL, 05H",
        "opcode": "B0 05",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Loads immediate 8-bit value 05H into AL."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOV AX, [1234H]",
        "opcode": "8B 06 34 12",
        "bytes": "4",
        "mode": "Direct",
        "desc": "Loads word from DS:1234H into AX (little-endian)."
      },
      {
        "cat": "Data Transfer",
        "inst": "PUSH AX",
        "opcode": "50",
        "bytes": "1",
        "mode": "Register",
        "desc": "Decrements SP by 2 and pushes AX onto stack."
      },
      {
        "cat": "Data Transfer",
        "inst": "POP AX",
        "opcode": "8F C0 / 58",
        "bytes": "1",
        "mode": "Register",
        "desc": "Pops top word from stack into AX and increments SP by 2."
      },
      {
        "cat": "Data Transfer",
        "inst": "XCHG AX, BX",
        "opcode": "87 D8 / 93",
        "bytes": "1-2",
        "mode": "Register",
        "desc": "Exchanges contents of AX and BX."
      },
      {
        "cat": "Arithmetic",
        "inst": "ADD AX, BX",
        "opcode": "01 D8",
        "bytes": "2",
        "mode": "Register",
        "desc": "Adds BX to AX (AX = AX + BX) and updates flags."
      },
      {
        "cat": "Arithmetic",
        "inst": "ADD AX, 05H",
        "opcode": "83 C0 05",
        "bytes": "3",
        "mode": "Immediate",
        "desc": "Adds immediate value 5 to AX."
      },
      {
        "cat": "Arithmetic",
        "inst": "SUB AX, BX",
        "opcode": "29 D8",
        "bytes": "2",
        "mode": "Register",
        "desc": "Subtracts BX from AX (AX = AX - BX)."
      },
      {
        "cat": "Arithmetic",
        "inst": "MUL BX",
        "opcode": "F7 E3",
        "bytes": "2",
        "mode": "Register",
        "desc": "Unsigned 16-bit multiply AX * BX; 32-bit result in DX:AX."
      },
      {
        "cat": "Logical",
        "inst": "AND AX, BX",
        "opcode": "23 C3",
        "bytes": "2",
        "mode": "Register",
        "desc": "Bitwise AND between AX and BX, result in AX."
      },
      {
        "cat": "Logical",
        "inst": "OR AX, 0F0FH",
        "opcode": "0D 0F 0F",
        "bytes": "3",
        "mode": "Immediate",
        "desc": "Bitwise OR of AX with immediate 0F0FH."
      },
      {
        "cat": "Control Transfer",
        "inst": "JMP 2000H",
        "opcode": "E9 00 20",
        "bytes": "3",
        "mode": "Direct",
        "desc": "Unconditional near jump to target offset."
      },
      {
        "cat": "Control Transfer",
        "inst": "CALL 3000H",
        "opcode": "E8 00 30",
        "bytes": "3",
        "mode": "Direct",
        "desc": "Pushes return IP onto stack and jumps to subroutine."
      },
      {
        "cat": "Control Transfer",
        "inst": "RET",
        "opcode": "C3",
        "bytes": "1",
        "mode": "Implied",
        "desc": "Pops return IP from stack to resume caller."
      },
      {
        "cat": "Shift & Rotate",
        "inst": "SHL AX, 1",
        "opcode": "D1 E0",
        "bytes": "2",
        "mode": "Register",
        "desc": "Shifts bits of AX left by 1; MSB goes to CF, LSB=0."
      },
      {
        "cat": "Shift & Rotate",
        "inst": "ROR AX, CL",
        "opcode": "D3 D8",
        "bytes": "2",
        "mode": "Register",
        "desc": "Rotates AX right by count in CL."
      },
      {
        "cat": "Machine Control",
        "inst": "NOP / HLT / WAIT",
        "opcode": "90 / F4 / 9B",
        "bytes": "1",
        "mode": "Implied",
        "desc": "No operation / Halts CPU until interrupt / Waits for TEST' pin."
      },
      {
        "cat": "String",
        "inst": "MOVSB / MOVSW",
        "opcode": "A4 / A5",
        "bytes": "1",
        "mode": "Indirect",
        "desc": "Moves byte/word from DS:SI to ES:DI; updates SI, DI via DF."
      },
      {
        "cat": "String",
        "inst": "STOSB / LODSB / SCASB",
        "opcode": "AA / AC / AE",
        "bytes": "1",
        "mode": "Indirect",
        "desc": "Store AL to ES:DI / Load DS:SI to AL / Compare AL with ES:DI."
      },
      {
        "cat": "Flag Control",
        "inst": "CLC / STC / CMC",
        "opcode": "F8 / F9 / F5",
        "bytes": "1",
        "mode": "Implied",
        "desc": "Clear CF=0 / Set CF=1 / Complement CF."
      },
      {
        "cat": "Flag Control",
        "inst": "CLI / STI / CLD / STD",
        "opcode": "FA/FB/FC/FD",
        "bytes": "1",
        "mode": "Implied",
        "desc": "Disable/Enable INTR (IF) and Clear/Set Direction Flag (DF)."
      },
      {
        "cat": "Conditional & Loop",
        "inst": "JE / JNE / JC / JNC",
        "opcode": "74/75/72/73",
        "bytes": "2",
        "mode": "Relative",
        "desc": "Short conditional jump (-128 to +127 bytes) based on ZF/CF."
      },
      {
        "cat": "Conditional & Loop",
        "inst": "LOOP / LOOPE / LOOPNE",
        "opcode": "E2 / E1 / E0",
        "bytes": "2",
        "mode": "Relative",
        "desc": "Decrements CX and jumps if CX != 0 (and ZF condition)."
      }
    ],
    "inst8051": [
      {
        "cat": "Data Transfer",
        "inst": "MOV A, R1",
        "opcode": "E9",
        "bytes": "1",
        "mode": "Register",
        "desc": "Copies contents of R1 into Accumulator A."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOV R2, #0AH",
        "opcode": "7A 0A",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Loads immediate 0AH into R2."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOV A, 30H",
        "opcode": "E5 30",
        "bytes": "2",
        "mode": "Direct",
        "desc": "Moves byte from internal RAM 30H into A."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOVX A, @DPTR",
        "opcode": "E0",
        "bytes": "1",
        "mode": "Indirect",
        "desc": "Reads byte from external RAM pointed by DPTR into A."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOVC A, @A+DPTR",
        "opcode": "93",
        "bytes": "1",
        "mode": "Indexed",
        "desc": "Reads lookup-table byte from Code ROM at A+DPTR."
      },
      {
        "cat": "Data Transfer",
        "inst": "PUSH 20H / POP 20H",
        "opcode": "C0 20 / D0 20",
        "bytes": "2",
        "mode": "Direct",
        "desc": "Pushes/Pops direct RAM byte onto/from internal stack."
      },
      {
        "cat": "Arithmetic",
        "inst": "ADD A, R1 / ADDC A, R2",
        "opcode": "29 / 3A",
        "bytes": "1",
        "mode": "Register",
        "desc": "Adds R1 to A (without/with Carry flag)."
      },
      {
        "cat": "Arithmetic",
        "inst": "INC A / DEC R0",
        "opcode": "04 / 18",
        "bytes": "1",
        "mode": "Register",
        "desc": "Increments A by 1 / Decrements R0 by 1."
      },
      {
        "cat": "Arithmetic",
        "inst": "MUL AB / DIV AB",
        "opcode": "A4 / 84",
        "bytes": "1",
        "mode": "Register",
        "desc": "8-bit unsigned A*B (result B:A) / A/B (quotient A, rem B)."
      },
      {
        "cat": "Logical",
        "inst": "ANL A, #0FH",
        "opcode": "54 0F",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Bitwise AND of A with immediate 0FH."
      },
      {
        "cat": "Logical",
        "inst": "ORL A, #0F0H",
        "opcode": "44 F0",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Bitwise OR of A with immediate F0H."
      },
      {
        "cat": "Logical",
        "inst": "XRL A, #55H",
        "opcode": "64 55",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Bitwise XOR of A with immediate 55H."
      },
      {
        "cat": "Rotate & Swap",
        "inst": "RL A / RR A / SWAP A",
        "opcode": "23 / 03 / C4",
        "bytes": "1",
        "mode": "Accumulator",
        "desc": "Rotate A left / Rotate A right / Swap upper & lower nibbles."
      },
      {
        "cat": "Control Transfer",
        "inst": "SJMP rel / LJMP addr16",
        "opcode": "80 / 02",
        "bytes": "2 / 3",
        "mode": "Relative/Abs",
        "desc": "Short jump (-128..+127) / Long 16-bit absolute jump."
      },
      {
        "cat": "Control Transfer",
        "inst": "ACALL / LCALL / RET / RETI",
        "opcode": "11/12/22/32",
        "bytes": "2/3/1/1",
        "mode": "Abs/Implied",
        "desc": "Subroutine call within 2KB/64KB; Return from subroutine/ISR."
      },
      {
        "cat": "Conditional Jump",
        "inst": "JZ rel / JNZ rel",
        "opcode": "60 / 70",
        "bytes": "2",
        "mode": "Relative",
        "desc": "Jumps if A == 0 / Jumps if A != 0."
      },
      {
        "cat": "Conditional Jump",
        "inst": "DJNZ R1, rel",
        "opcode": "D9",
        "bytes": "2",
        "mode": "Relative",
        "desc": "Decrements R1 and jumps if R1 != 0 (loop control)."
      },
      {
        "cat": "Conditional Jump",
        "inst": "CJNE A, #0AH, rel",
        "opcode": "B4 0A",
        "bytes": "3",
        "mode": "Immediate",
        "desc": "Compares A with 0AH and jumps if not equal."
      },
      {
        "cat": "Bit Manipulation",
        "inst": "SETB C / CLR C / CPL C",
        "opcode": "D3 / C3 / B3",
        "bytes": "1",
        "mode": "Bit",
        "desc": "Sets Carry=1 / Clears Carry=0 / Complements Carry."
      },
      {
        "cat": "Bit Manipulation",
        "inst": "SETB P1.0 / CLR P2.1",
        "opcode": "D2 90 / C2 A1",
        "bytes": "2",
        "mode": "Bit Direct",
        "desc": "Sets P1.0=1 / Clears P2.1=0 directly."
      },
      {
        "cat": "Bit Manipulation",
        "inst": "JB / JNB / JBC bit, rel",
        "opcode": "20 / 30 / 10",
        "bytes": "3",
        "mode": "Bit Relative",
        "desc": "Jump if bit=1 / bit=0 / bit=1 then clear bit."
      }
    ],
    "fullForms": [
      {
        "chip": "8086",
        "abbr": "x86",
        "full": "Extended 8086 Architecture"
      },
      {
        "chip": "8086",
        "abbr": "CISC",
        "full": "Complex Instruction Set Computing"
      },
      {
        "chip": "8086",
        "abbr": "RISC",
        "full": "Reduced Instruction Set Computing"
      },
      {
        "chip": "8086",
        "abbr": "BIU",
        "full": "Bus Interface Unit"
      },
      {
        "chip": "8086",
        "abbr": "EU",
        "full": "Execution Unit"
      },
      {
        "chip": "8086",
        "abbr": "ALU",
        "full": "Arithmetic Logic Unit"
      },
      {
        "chip": "8086",
        "abbr": "FPU",
        "full": "Floating Point Unit"
      },
      {
        "chip": "8086",
        "abbr": "BIOS",
        "full": "Basic Input / Output System"
      },
      {
        "chip": "8086",
        "abbr": "DMA",
        "full": "Direct Memory Access"
      },
      {
        "chip": "8086",
        "abbr": "PIC",
        "full": "Programmable Interrupt Controller"
      },
      {
        "chip": "8086",
        "abbr": "PPI",
        "full": "Programmable Peripheral Interface"
      },
      {
        "chip": "8086",
        "abbr": "USART",
        "full": "Universal Synchronous/Asynchronous Receiver Transmitter"
      },
      {
        "chip": "8086",
        "abbr": "IRQ",
        "full": "Interrupt Request"
      },
      {
        "chip": "8086",
        "abbr": "NMI",
        "full": "Non-Maskable Interrupt"
      },
      {
        "chip": "8086",
        "abbr": "IVT",
        "full": "Interrupt Vector Table"
      },
      {
        "chip": "8086",
        "abbr": "ISR",
        "full": "Interrupt Service Routine"
      },
      {
        "chip": "8086",
        "abbr": "CS / DS / SS / ES",
        "full": "Code / Data / Stack / Extra Segment"
      },
      {
        "chip": "8086",
        "abbr": "IP / SP / BP",
        "full": "Instruction / Stack / Base Pointer"
      },
      {
        "chip": "8086",
        "abbr": "SI / DI",
        "full": "Source Index / Destination Index"
      },
      {
        "chip": "8086",
        "abbr": "BHE",
        "full": "Bus High Enable"
      },
      {
        "chip": "8086",
        "abbr": "ALE",
        "full": "Address Latch Enable"
      },
      {
        "chip": "8086",
        "abbr": "DEN / DT/R",
        "full": "Data Enable / Data Transmit or Receive"
      },
      {
        "chip": "8086",
        "abbr": "ALP",
        "full": "Assembly Language Programming"
      },
      {
        "chip": "8086",
        "abbr": "T-state",
        "full": "Time State (One Clock Cycle)"
      },
      {
        "chip": "8086",
        "abbr": "MIPS",
        "full": "Million Instructions Per Second"
      },
      {
        "chip": "8086",
        "abbr": "GDT / LDT",
        "full": "Global / Local Descriptor Table"
      },
      {
        "chip": "8086",
        "abbr": "PGA / DIP",
        "full": "Pin Grid Array / Dual In-line Package"
      },
      {
        "chip": "8086",
        "abbr": "CF / PF / AF / ZF / SF / OF",
        "full": "Carry / Parity / Auxiliary Carry / Zero / Sign / Overflow Flag"
      },
      {
        "chip": "8086",
        "abbr": "DF / IF / TF",
        "full": "Direction / Interrupt / Trap Flag"
      },
      {
        "chip": "8051",
        "abbr": "MCS-51",
        "full": "Microcontroller System 51 (Intel Designation)"
      },
      {
        "chip": "8051",
        "abbr": "MCU",
        "full": "Microcontroller Unit"
      },
      {
        "chip": "8051",
        "abbr": "SFR",
        "full": "Special Function Register"
      },
      {
        "chip": "8051",
        "abbr": "PSW",
        "full": "Program Status Word"
      },
      {
        "chip": "8051",
        "abbr": "DPTR",
        "full": "Data Pointer (DPH + DPL)"
      },
      {
        "chip": "8051",
        "abbr": "SP / PC",
        "full": "Stack Pointer / Program Counter"
      },
      {
        "chip": "8051",
        "abbr": "PSEN",
        "full": "Program Store Enable"
      },
      {
        "chip": "8051",
        "abbr": "EA",
        "full": "External Access"
      },
      {
        "chip": "8051",
        "abbr": "UART",
        "full": "Universal Asynchronous Receiver Transmitter"
      },
      {
        "chip": "8051",
        "abbr": "SBUF / SCON / PCON",
        "full": "Serial Buffer / Serial Control / Power Control Register"
      },
      {
        "chip": "8051",
        "abbr": "TMOD / TCON",
        "full": "Timer Mode / Timer Control Register"
      },
      {
        "chip": "8051",
        "abbr": "IE / IP",
        "full": "Interrupt Enable / Interrupt Priority Register"
      },
      {
        "chip": "8051",
        "abbr": "PWM",
        "full": "Pulse Width Modulation"
      },
      {
        "chip": "8051",
        "abbr": "ADC / DAC",
        "full": "Analog-to-Digital / Digital-to-Analog Converter"
      },
      {
        "chip": "8051",
        "abbr": "WDOG",
        "full": "Watchdog Timer"
      },
      {
        "chip": "8051",
        "abbr": "GPIO",
        "full": "General Purpose Input / Output"
      },
      {
        "chip": "8051",
        "abbr": "SPI / I2C",
        "full": "Serial Peripheral Interface / Inter-Integrated Circuit"
      },
      {
        "chip": "8051",
        "abbr": "RS-232 / RS-485",
        "full": "Recommended Standard 232 / 485 (Serial Standards)"
      },
      {
        "chip": "8051",
        "abbr": "ISP",
        "full": "In-System Programming"
      },
      {
        "chip": "8051",
        "abbr": "EEPROM / FLASH",
        "full": "Electrically Erasable Programmable ROM / Flash Memory"
      },
      {
        "chip": "8051",
        "abbr": "SMD / PLCC",
        "full": "Surface Mount Device / Plastic Leaded Chip Carrier"
      },
      {
        "chip": "8051",
        "abbr": "TXD / RXD",
        "full": "Transmit Data / Receive Data"
      },
      {
        "chip": "8051",
        "abbr": "RTS / CTS / DTR",
        "full": "Request To Send / Clear To Send / Data Terminal Ready"
      },
      {
        "chip": "8051",
        "abbr": "AC / OV / CY / P",
        "full": "Auxiliary Carry / Overflow / Carry / Parity Flag"
      },
      {
        "chip": "8051",
        "abbr": "RS0 / RS1",
        "full": "Register Bank Select Bit 0 / Bit 1"
      }
    ],
    "mcqs": {
      "Unit 1: 8086 Architecture": [
        {
          "q": "What year was the first microprocessor, the Intel 4004, released?",
          "opts": [
            "1968",
            "1971",
            "1975",
            "1980"
          ],
          "ans": 1,
          "just": "The Intel 4004 is considered the first commercially available microprocessor, released in 1971."
        },
        {
          "q": "Which architecture does the 8086 microprocessor use?",
          "opts": [
            "RISC",
            "CISC",
            "VLIW",
            "SIMD"
          ],
          "ans": 1,
          "just": "The 8086 microprocessor is based on Complex Instruction Set Computing (CISC) architecture, allowing a wide range of instructions."
        },
        {
          "q": "How many bits is the data bus width of the 8086 microprocessor?",
          "opts": [
            "8 bits",
            "16 bits",
            "32 bits",
            "64 bits"
          ],
          "ans": 1,
          "just": "The 8086 microprocessor has a 16-bit data bus, allowing it to handle 16 bits of data at a time."
        },
        {
          "q": "What is the maximum addressable memory for the 8086 microprocessor?",
          "opts": [
            "64 KB",
            "1 MB",
            "16 MB",
            "32 MB"
          ],
          "ans": 1,
          "just": "The 8086 can address a maximum of 1 MB (2^20 bytes) of memory due to its 20-bit address bus."
        },
        {
          "q": "The 8086 has how many general-purpose/index/pointer registers in EU?",
          "opts": [
            "4",
            "8",
            "16",
            "32"
          ],
          "ans": 1,
          "just": "The 8086 Execution Unit contains eight 16-bit registers: AX, BX, CX, DX, SP, BP, SI, and DI."
        },
        {
          "q": "What are the two modes of operation for the 8086 microprocessor?",
          "opts": [
            "Single and Double",
            "Minimum and Maximum",
            "Real and Protected",
            "Direct and Indirect"
          ],
          "ans": 1,
          "just": "The 8086 operates in Minimum mode (single processor, MN/MX'=1) or Maximum mode (multiprocessor, MN/MX'=0)."
        },
        {
          "q": "Which segment in the 8086 architecture is used for storing code?",
          "opts": [
            "Data Segment",
            "Stack Segment",
            "Code Segment",
            "Extra Segment"
          ],
          "ans": 2,
          "just": "The Code Segment (CS) is specifically used to store executable program instructions."
        },
        {
          "q": "What is the main function of the segment registers in 8086?",
          "opts": [
            "To store data",
            "To store addresses",
            "To point to memory segments",
            "To control I/O operations"
          ],
          "ans": 2,
          "just": "Segment registers hold the 16-bit starting base addresses pointing to code, data, stack, and extra segments."
        },
        {
          "q": "The 80286 microprocessor introduced which feature?",
          "opts": [
            "32-bit architecture",
            "Protected mode",
            "Super pipelining",
            "Floating-point unit"
          ],
          "ans": 1,
          "just": "The 80286 introduced Protected Mode, enabling hardware memory protection and multitasking."
        },
        {
          "q": "What significant advancement did the 80386 microprocessor have over the 80286?",
          "opts": [
            "Integrated graphics",
            "32-bit architecture",
            "Multicore processing",
            "Enhanced clock speed"
          ],
          "ans": 1,
          "just": "The 80386 was Intel's first 32-bit x86 microprocessor with virtual memory paging support."
        },
        {
          "q": "The 80486 microprocessor integrated which component on-chip?",
          "opts": [
            "Cache memory",
            "Memory management unit",
            "Graphics processing unit",
            "All of the above"
          ],
          "ans": 0,
          "just": "The 80486 integrated an 8 KB on-chip L1 cache (along with FPU), greatly boosting execution speed."
        },
        {
          "q": "What is the primary function of the control signals in the 8086 microprocessor?",
          "opts": [
            "To manage memory access",
            "To execute instructions",
            "To synchronize operations",
            "To interface with I/O devices"
          ],
          "ans": 2,
          "just": "Control signals coordinate and synchronize timing across internal units, memory, and peripheral devices."
        },
        {
          "q": "In the 8086, what is the role of the Instruction Pointer (IP)?",
          "opts": [
            "To store data",
            "To point to the next instruction",
            "To manage the stack",
            "To hold status flags"
          ],
          "ans": 1,
          "just": "The Instruction Pointer (IP) holds the offset address of the next instruction byte to be fetched from CS."
        },
        {
          "q": "What is the pin configuration of the 8086 microprocessor?",
          "opts": [
            "20 pins",
            "40 pins",
            "50 pins",
            "60 pins"
          ],
          "ans": 1,
          "just": "The Intel 8086 is packaged in a 40-pin Dual In-line Package (DIP)."
        },
        {
          "q": "In which mode does the 8086 allow the use of a coprocessor?",
          "opts": [
            "Minimum mode",
            "Maximum mode",
            "Protected mode",
            "Real mode"
          ],
          "ans": 1,
          "just": "Maximum mode supports multiprocessor configurations and math coprocessors like the 8087."
        },
        {
          "q": "Which of the following is NOT a general-purpose register in the 8086?",
          "opts": [
            "AX",
            "BX",
            "SP",
            "CS"
          ],
          "ans": 3,
          "just": "CS (Code Segment) is a 16-bit segment register, not a general-purpose EU register."
        },
        {
          "q": "In the memory segmentation of 8086, what does the Data Segment register (DS) point to?",
          "opts": [
            "The stack area",
            "The data area",
            "The code area",
            "The instruction area"
          ],
          "ans": 1,
          "just": "DS points to the 64 KB segment of memory used for storing program variables and data."
        },
        {
          "q": "Which processor generation popularized superscalar execution (noted in course module)?",
          "opts": [
            "It is 16-bit",
            "It lacks an integrated FPU",
            "It introduced superscalar architecture",
            "It is solely designed for personal computers"
          ],
          "ans": 2,
          "just": "As noted in Unit 1 notes, advanced x86 (486/Pentium) introduced superscalar execution to run multiple instructions per clock cycle."
        },
        {
          "q": "What happens during a 'read cycle' in the 8086 microprocessor?",
          "opts": [
            "Data is sent to memory",
            "Data is received from memory",
            "Control signals are disabled",
            "The clock speed increases"
          ],
          "ans": 1,
          "just": "During a read cycle (RD' active low), the microprocessor reads data from memory or an I/O port."
        },
        {
          "q": "In 8086, what is the purpose of the Stack Segment (SS)?",
          "opts": [
            "To store executable code",
            "To handle interrupts",
            "To manage the stack for function calls",
            "To store user data"
          ],
          "ans": 2,
          "just": "The Stack Segment (SS) along with SP/BP manages stack storage for subroutine calls, return addresses, and local data."
        }
      ],
      "Unit 2: 8086 Programming & Interrupts": [
        {
          "q": "What is the primary function of the instruction set in the 8086 microprocessor?",
          "opts": [
            "To manage memory",
            "To perform calculations",
            "To provide a list of operations the CPU can execute",
            "To control input/output devices"
          ],
          "ans": 2,
          "just": "The instruction set defines the complete list of machine operations (data transfer, arithmetic, logic, control) the CPU executes."
        },
        {
          "q": "Which of the following is an example of a data transfer instruction in 8086?",
          "opts": [
            "ADD",
            "MOV",
            "CMP",
            "JMP"
          ],
          "ans": 1,
          "just": "MOV transfers a byte or word between registers, memory, and immediate operands."
        },
        {
          "q": "Which addressing mode uses a register to hold the operand?",
          "opts": [
            "Immediate addressing",
            "Direct addressing",
            "Register addressing",
            "Indirect addressing"
          ],
          "ans": 2,
          "just": "In Register addressing mode, the operand resides directly inside a CPU register (e.g., MOV CX, AX)."
        },
        {
          "q": "In which addressing mode is the effective address specified directly in the instruction?",
          "opts": [
            "Direct addressing",
            "Indirect addressing",
            "Indexed addressing",
            "Register indirect addressing"
          ],
          "ans": 0,
          "just": "Direct addressing provides the 16-bit displacement/offset directly inside the instruction (e.g., MOV AX, [0500H])."
        },
        {
          "q": "What is the purpose of the assembler directive ORG?",
          "opts": [
            "To define a variable",
            "To specify the starting address of the program",
            "To allocate memory space",
            "To comment code"
          ],
          "ans": 1,
          "just": "ORG (Origin) sets the assembler's location counter to a specified starting offset address."
        },
        {
          "q": "Which directive is used to define a byte-sized variable in assembly language?",
          "opts": [
            "DB",
            "DW",
            "EQU",
            "END"
          ],
          "ans": 0,
          "just": "DB (Define Byte) allocates and optionally initializes 8-bit byte variables or strings in memory."
        },
        {
          "q": "How does the INT instruction work in the 8086 microprocessor?",
          "opts": [
            "It halts the processor",
            "It performs a software interrupt",
            "It clears a register",
            "It manages memory"
          ],
          "ans": 1,
          "just": "INT n triggers a software interrupt, pushing FLAGS, CS, IP and jumping to vector address n × 4."
        },
        {
          "q": "What type of interrupt is a hardware interrupt?",
          "opts": [
            "INT",
            "INTR",
            "INT 21h",
            "INT 10h"
          ],
          "ans": 1,
          "just": "INTR (Interrupt Request) is an external hardware interrupt input pin on the 8086."
        },
        {
          "q": "Which of the following is NOT an addressing mode supported by the 8086?",
          "opts": [
            "Register addressing",
            "Indexed addressing",
            "Immediate addressing",
            "Floating-point addressing"
          ],
          "ans": 3,
          "just": "The 8086 integer core has no separate floating-point addressing mode (handled externally by 8087)."
        },
        {
          "q": "In which addressing mode is the effective address calculated by adding a constant value to an index register?",
          "opts": [
            "Direct addressing",
            "Indirect addressing",
            "Indexed addressing",
            "Base addressing"
          ],
          "ans": 2,
          "just": "Indexed addressing computes Effective Address = [SI or DI] + 8-bit/16-bit displacement."
        },
        {
          "q": "What is the function of the assembler directive EQU?",
          "opts": [
            "To reserve memory",
            "To define a constant",
            "To end the program",
            "To define a procedure"
          ],
          "ans": 1,
          "just": "EQU (Equate) assigns a symbolic name to a constant value or expression during assembly."
        },
        {
          "q": "What type of instruction is CALL in 8086 assembly language?",
          "opts": [
            "Data transfer instruction",
            "Arithmetic instruction",
            "Control transfer instruction",
            "Logic instruction"
          ],
          "ans": 2,
          "just": "CALL transfers program execution control to a near or far subroutine after saving return address on stack."
        },
        {
          "q": "Which of the following interrupt types allows the processor to respond to external events?",
          "opts": [
            "Software interrupt",
            "Timer interrupt",
            "Hardware interrupt",
            "I/O interrupt"
          ],
          "ans": 2,
          "just": "Hardware interrupts (NMI and INTR) allow external peripherals to asynchronously request CPU attention."
        },
        {
          "q": "What does the assembler directive END signify?",
          "opts": [
            "The end of a loop",
            "The end of a procedure",
            "The end of the program",
            "The end of a data segment"
          ],
          "ans": 2,
          "just": "END marks the physical end of the assembly source file so the assembler stops reading further lines."
        },
        {
          "q": "In the addressing mode 'indirect addressing,' where is the operand located?",
          "opts": [
            "In a register",
            "Directly in the instruction",
            "At the address contained in a register",
            "At a fixed address"
          ],
          "ans": 2,
          "just": "In Register Indirect mode, BX, BP, SI, or DI holds the memory offset address of the operand."
        },
        {
          "q": "Which instruction is used to return from a procedure in 8086 assembly?",
          "opts": [
            "RET",
            "RETURN",
            "EXIT",
            "HALT"
          ],
          "ans": 0,
          "just": "RET pops the saved return IP (and CS for far calls) from the stack back to the calling program."
        },
        {
          "q": "Which of the following is an example of an immediate addressing mode?",
          "opts": [
            "MOV AX, 5",
            "MOV AX, BX",
            "MOV AX, [2000h]",
            "MOV AX, [BX]"
          ],
          "ans": 0,
          "just": "MOV AX, 5 contains the immediate constant 5 directly inside the instruction."
        },
        {
          "q": "The PUSH instruction is used for which of the following?",
          "opts": [
            "To transfer data",
            "To store a value on the stack",
            "To clear a register",
            "To call a subroutine"
          ],
          "ans": 1,
          "just": "PUSH decrements SP by 2 and stores a 16-bit word onto the top of the stack."
        },
        {
          "q": "Which of the following interrupts is triggered by a divide error?",
          "opts": [
            "INT 00h",
            "INT 01h",
            "INT 02h",
            "INT 03h"
          ],
          "ans": 0,
          "just": "Type 0 (INT 00H, vector 00000H) is automatically invoked on division by zero or quotient overflow."
        },
        {
          "q": "In the 8086, what is the purpose of the IRET instruction?",
          "opts": [
            "To initiate an interrupt",
            "To return from an interrupt service routine",
            "To terminate a program",
            "To enable interrupts"
          ],
          "ans": 1,
          "just": "IRET pops IP, CS, and FLAGS from the stack to cleanly return from an Interrupt Service Routine."
        }
      ],
      "Unit 3: 8086 Interfacing": [
        {
          "q": "What is the primary function of the 8255 PPI?",
          "opts": [
            "To generate interrupts",
            "To perform arithmetic operations",
            "To interface microprocessors with peripheral devices",
            "To manage memory"
          ],
          "ans": 2,
          "just": "The 8255 Programmable Peripheral Interface provides 24 programmable I/O pins (Ports A, B, C) to connect peripherals."
        },
        {
          "q": "How many modes of operation does the 8255 PPI support?",
          "opts": [
            "2",
            "3",
            "4",
            "5"
          ],
          "ans": 1,
          "just": "The 8255 supports three I/O modes: Mode 0 (Basic I/O), Mode 1 (Strobed I/O), and Mode 2 (Bidirectional Bus)."
        },
        {
          "q": "In Mode 1 of the 8255, what is the purpose of the control word?",
          "opts": [
            "To set the data direction",
            "To enable interrupts",
            "To configure ports as input or output",
            "All of the above"
          ],
          "ans": 3,
          "just": "The Control Word configures port directions, operating modes, and Port C handshake/interrupt lines."
        },
        {
          "q": "Which of the following is a valid application of the 8255 PPI?",
          "opts": [
            "Stepper motor control",
            "ADC interfacing",
            "DAC interfacing",
            "All of the above"
          ],
          "ans": 3,
          "just": "The 8255 is widely used to interface ADCs, DACs, stepper motors, keyboards, and displays."
        },
        {
          "q": "What type of converter is typically interfaced with the 8255 PPI?",
          "opts": [
            "Only ADCs",
            "Only DACs",
            "Both ADCs and DACs",
            "None of the above"
          ],
          "ans": 2,
          "just": "Both Analog-to-Digital (ADC) and Digital-to-Analog (DAC) converters are interfaced via 8255 parallel ports."
        },
        {
          "q": "In a typical A to D converter interfacing, which port of the 8255 is often used to read data?",
          "opts": [
            "Port A",
            "Port B",
            "Port C",
            "Any port"
          ],
          "ans": 0,
          "just": "Port A is commonly configured as an 8-bit input port to read the converted digital byte from the ADC."
        },
        {
          "q": "Which mode of operation in the 8255 allows for bidirectional data transfer?",
          "opts": [
            "Mode 0",
            "Mode 1",
            "Mode 2",
            "None of the above"
          ],
          "ans": 2,
          "just": "Mode 2 allows Port A to act as an 8-bit bidirectional bus using Port C lines for handshaking."
        },
        {
          "q": "What is the function of the 8251 USART?",
          "opts": [
            "Timer generation",
            "Serial data communication",
            "Memory management",
            "A/D conversion"
          ],
          "ans": 1,
          "just": "The 8251 Universal Synchronous/Asynchronous Receiver Transmitter handles serial data transmission and reception."
        },
        {
          "q": "How many data bus lines does the 8251 USART use to interface with CPU?",
          "opts": [
            "4",
            "8",
            "16",
            "32"
          ],
          "ans": 1,
          "just": "The 8251 uses an 8-bit bidirectional data bus (D0–D7) to transfer data, control, and status words."
        },
        {
          "q": "Which component is used to control timing and event counting in 8086 systems?",
          "opts": [
            "8255",
            "8254",
            "8251",
            "8259"
          ],
          "ans": 1,
          "just": "The 8254 Programmable Interval Timer contains three 16-bit counters for delays, square waves, and event counting."
        },
        {
          "q": "Which operating modes are supported by the 8254 Timer?",
          "opts": [
            "One-shot mode and square wave mode",
            "Rate generator and strobe modes",
            "Both A and B",
            "None of the above"
          ],
          "ans": 2,
          "just": "The 8254 supports 6 programmable modes including One-Shot, Rate Generator, Square Wave, and Strobe modes."
        },
        {
          "q": "What is the primary function of the DMA controller (8257)?",
          "opts": [
            "To handle serial communication",
            "To manage direct memory access for data transfer",
            "To control timers",
            "To interface with peripherals"
          ],
          "ans": 1,
          "just": "The 8257 DMA controller transfers data directly between memory and high-speed peripherals without CPU intervention."
        },
        {
          "q": "How many channels does the 8257 DMA controller have?",
          "opts": [
            "1",
            "2",
            "4",
            "8"
          ],
          "ans": 2,
          "just": "The 8257 provides 4 independent DMA channels (CH0–CH3), each with 16-bit address and 14-bit counter registers."
        },
        {
          "q": "What is the primary role of the 8259 Programmable Interrupt Controller?",
          "opts": [
            "To generate clock signals",
            "To prioritize and manage interrupts",
            "To control timers",
            "To perform A/D conversion"
          ],
          "ans": 1,
          "just": "The 8259 PIC prioritizes up to 8 interrupt requests and supplies the interrupt vector type to the 8086."
        },
        {
          "q": "Which command word is used to initialize the 8259?",
          "opts": [
            "Initialization Command Word (ICW)",
            "Operation Command Word (OCW)",
            "Control Command Word (CCW)",
            "Mode Command Word (MCW)"
          ],
          "ans": 0,
          "just": "Initialization Command Words (ICW1–ICW4) configure trigger mode, vector base address, and cascade settings."
        },
        {
          "q": "What is the main advantage of using a programmable interrupt controller like the 8259?",
          "opts": [
            "Increased clock speed",
            "Simplified programming",
            "Improved interrupt handling and prioritization",
            "Reduced hardware complexity"
          ],
          "ans": 2,
          "just": "The 8259 resolves priorities among multiple interrupt sources dynamically, improving real-time responsiveness."
        },
        {
          "q": "In interfacing a stepper motor, which signal pattern controls the rotation steps?",
          "opts": [
            "Analog voltage",
            "Digital pulse sequence",
            "Serial data",
            "Interrupt signal"
          ],
          "ans": 1,
          "just": "Sequential digital excitation pulses applied to stator windings step the rotor accurately."
        },
        {
          "q": "What type of input does the 8254 timer count?",
          "opts": [
            "Digital clock pulses",
            "Analog voltage",
            "Serial characters",
            "Interrupt vectors"
          ],
          "ans": 0,
          "just": "Each counter in the 8254 counts digital clock pulses on its CLK input pin."
        },
        {
          "q": "In the context of the 8255 PPI, what does the term 'strobe' refer to?",
          "opts": [
            "A continuous signal",
            "A handshaking signal indicating valid data",
            "A power-saving mode",
            "A type of interrupt"
          ],
          "ans": 1,
          "just": "In Mode 1, STB' (Strobe) is an active-low handshaking signal indicating data is ready to be latched."
        },
        {
          "q": "What is the function of the OUT instruction when used with the 8255?",
          "opts": [
            "To read data from the port",
            "To write data/control word to the port",
            "To reset the PPI",
            "To disable interrupts"
          ],
          "ans": 1,
          "just": "The OUT instruction writes a byte from AL/AX to the selected 8255 port or control register."
        }
      ],
      "Unit 4: 8051 Architecture": [
        {
          "q": "What is the primary difference between a microprocessor and a microcontroller?",
          "opts": [
            "Microcontrollers have more memory",
            "Microprocessors are more powerful",
            "Microcontrollers integrate memory & peripherals on-chip",
            "Microprocessors are designed for specific tasks"
          ],
          "ans": 2,
          "just": "Microcontrollers integrate CPU, RAM, ROM, timers, UART, and I/O ports on a single chip."
        },
        {
          "q": "Which of the following best describes the 8051 microcontroller?",
          "opts": [
            "A 32-bit microprocessor",
            "A low-power 8-bit embedded microcontroller",
            "A high-performance desktop CPU",
            "A graphics processor"
          ],
          "ans": 1,
          "just": "The 8051 is an 8-bit, low-power monolithic microcontroller designed for embedded control systems."
        },
        {
          "q": "What is the word size (ALU width) of the 8051 microcontroller?",
          "opts": [
            "4 bits",
            "8 bits",
            "16 bits",
            "32 bits"
          ],
          "ans": 1,
          "just": "The 8051 has an 8-bit CPU and 8-bit data bus, processing 8 bits of data per operation."
        },
        {
          "q": "How many 8-bit registers are present in each register bank of the 8051's internal RAM?",
          "opts": [
            "4",
            "8",
            "16",
            "32"
          ],
          "ans": 1,
          "just": "Each of the 4 register banks contains 8 general-purpose 8-bit registers (R0 through R7)."
        },
        {
          "q": "In the 8051 microcontroller, what is the function of the Program Memory (ROM)?",
          "opts": [
            "To store temporary variables",
            "To hold the firmware or program code",
            "To manage stack operations",
            "To cache RAM"
          ],
          "ans": 1,
          "just": "Non-volatile ROM (4 KB on-chip) permanently stores executable program code and lookup tables."
        },
        {
          "q": "What is the total internal data RAM size of the standard 8051 microcontroller?",
          "opts": [
            "128 bytes",
            "256 bytes",
            "512 bytes",
            "1 KB"
          ],
          "ans": 0,
          "just": "The standard 8051 includes 128 bytes of internal data RAM (00H–7FH), separate from the 128-byte SFR space (80H–FFH)."
        },
        {
          "q": "How is the 8051 microcontroller's memory organized?",
          "opts": [
            "Only into RAM",
            "Into separate ROM and RAM (Harvard Architecture)",
            "Into Flash and EEPROM",
            "Single unified Von Neumann memory"
          ],
          "ans": 1,
          "just": "The 8051 uses Harvard architecture with separate address spaces for Program Memory (ROM) and Data Memory (RAM)."
        },
        {
          "q": "What does SFR stand for in the context of the 8051 microcontroller?",
          "opts": [
            "Special Function Registers",
            "Single Function Registers",
            "Standard Function Registers",
            "Systematic Frequency Registers"
          ],
          "ans": 0,
          "just": "SFR stands for Special Function Registers (located at 80H–FFH), controlling timers, ports, serial, and interrupts."
        },
        {
          "q": "Which of the following is an example of an SFR in the 8051?",
          "opts": [
            "Accumulator (A)",
            "Data Pointer (DPH/DPL)",
            "Stack Pointer (SP)",
            "All of the above"
          ],
          "ans": 3,
          "just": "A (E0H), B (F0H), PSW (D0H), SP (81H), and DPTR (82H–83H) are all mapped in the SFR space."
        },
        {
          "q": "Which SFR in the 8051 is used to configure serial communication modes and flags?",
          "opts": [
            "TH0",
            "SCON",
            "PSW",
            "TMOD"
          ],
          "ans": 1,
          "just": "SCON (Serial Control, 98H) sets serial modes (SM0, SM1), enables reception (REN), and holds TI/RI flags."
        },
        {
          "q": "What is the primary purpose of the PSW register in the 8051?",
          "opts": [
            "To store temporary data",
            "To control serial baud rate",
            "To hold status flags and register bank select bits",
            "To manage external ROM"
          ],
          "ans": 2,
          "just": "PSW (Program Status Word, D0H) holds CY, AC, F0, RS1, RS0, OV, and P flags."
        },
        {
          "q": "How many bits are in the accumulator (A) of the 8051?",
          "opts": [
            "4 bits",
            "8 bits",
            "16 bits",
            "32 bits"
          ],
          "ans": 1,
          "just": "The Accumulator (A) is an 8-bit bit-addressable register used in ALU and external memory operations."
        },
        {
          "q": "Which of the following is NOT a primary function of the 8051 microcontroller?",
          "opts": [
            "Embedded control operations",
            "Bit manipulation",
            "High-end 3D graphics rendering",
            "Serial & I/O interfacing"
          ],
          "ans": 2,
          "just": "The 8051 is designed for real-time industrial and appliance control, not heavy 3D graphics processing."
        },
        {
          "q": "What type of memory does the 8051 microcontroller use for its non-volatile program storage?",
          "opts": [
            "SRAM",
            "DRAM",
            "ROM",
            "Cache"
          ],
          "ans": 2,
          "just": "Program code is stored in non-volatile ROM (4 KB internal, expandable up to 64 KB externally)."
        },
        {
          "q": "In the 8051 architecture, which register holds the current top address of the stack?",
          "opts": [
            "DPTR",
            "PC",
            "SP",
            "PSW"
          ],
          "ans": 2,
          "just": "The 8-bit Stack Pointer (SP) points to the top of the stack in internal RAM (initializes to 07H on reset)."
        },
        {
          "q": "How many parallel 8-bit I/O ports does the 8051 microcontroller have?",
          "opts": [
            "1",
            "2",
            "3",
            "4"
          ],
          "ans": 3,
          "just": "The 8051 has four 8-bit bidirectional I/O ports: P0, P1, P2, and P3 (total 32 I/O lines)."
        },
        {
          "q": "Which term best describes the single-chip integration of the 8051 microcontroller?",
          "opts": [
            "Monolithic",
            "Multi-chip module",
            "Distributed",
            "Discrete"
          ],
          "ans": 0,
          "just": "The 8051 has a monolithic architecture where CPU, memory, timers, UART, and I/O reside on one silicon chip."
        },
        {
          "q": "What is the role of the Timer/Counters in the 8051 microcontroller?",
          "opts": [
            "To decode instructions",
            "To generate precise time delays and count external events",
            "To hold opcode bytes",
            "To select register banks"
          ],
          "ans": 1,
          "just": "Timer 0 and Timer 1 generate accurate time delays, baud rates, and count external pulses on T0/T1."
        },
        {
          "q": "Which SFR is used to configure the operating modes of Timer 0 and Timer 1?",
          "opts": [
            "TMOD",
            "TCON",
            "SCON",
            "PCON"
          ],
          "ans": 0,
          "just": "TMOD (89H) selects Gate, C/T' (Timer/Counter), and mode bits (M1, M0) for both timers."
        },
        {
          "q": "In 8051 variants/MCS-51 architecture (unit note reference), how many interrupt sources are supported in standard 8051 vs extended?",
          "opts": [
            "5 standard (6 with Reset)",
            "7",
            "8",
            "12"
          ],
          "ans": 0,
          "just": "Standard 8051 handles 5 maskable interrupt sources (INT0, TF0, INT1, TF1, RI/TI) plus Reset."
        }
      ],
      "Unit 5: 8051 Interfacing & Programming": [
        {
          "q": "What is the primary function of I/O ports in a microcontroller?",
          "opts": [
            "To perform division",
            "To interface with external sensors, actuators, and displays",
            "To store firmware",
            "To generate clock pulses"
          ],
          "ans": 1,
          "just": "I/O ports (P0–P3) connect the 8051 to external peripherals such as LEDs, switches, LCDs, ADCs, and motors."
        },
        {
          "q": "Which port in the 8051 microcontroller can be used as a general-purpose I/O port?",
          "opts": [
            "P0",
            "P1",
            "P2",
            "All of the above"
          ],
          "ans": 3,
          "just": "All four ports (P0, P1, P2, P3) can operate as general-purpose bidirectional I/O ports (P1 has no alternate function)."
        },
        {
          "q": "How many vectored interrupt sources (excluding Reset) does the standard 8051 support?",
          "opts": [
            "4",
            "5",
            "6",
            "8"
          ],
          "ans": 1,
          "just": "The 8051 supports 5 interrupt sources: INT0, Timer 0 (TF0), INT1, Timer 1 (TF1), and Serial (RI/TI)."
        },
        {
          "q": "What is the purpose of a timer in a microcontroller?",
          "opts": [
            "To store permanent code",
            "To perform serial parity check",
            "To generate time delays and event counting",
            "To reset the CPU"
          ],
          "ans": 2,
          "just": "Timers count internal machine cycles (f_osc/12) for delays or external pulses on T0/T1 for event counting."
        },
        {
          "q": "Which register is used to set the operating mode (Mode 0–3) of timers in the 8051?",
          "opts": [
            "TMOD",
            "TCON",
            "SCON",
            "PSW"
          ],
          "ans": 0,
          "just": "TMOD (Timer Mode Register, 89H) configures Gate, C/T', M1, and M0 for Timer 0 and Timer 1."
        },
        {
          "q": "What is the function of the TCON register in the 8051?",
          "opts": [
            "To configure serial baud rate",
            "To hold timer run/overflow bits and external interrupt flags/triggers",
            "To store stack pointer",
            "To select register bank"
          ],
          "ans": 1,
          "just": "TCON (88H) contains TF1, TR1, TF0, TR0, IE1, IT1, IE0, and IT0 control/status bits."
        },
        {
          "q": "In serial communication, what does UART stand for?",
          "opts": [
            "Universal Asynchronous Receiver Transmitter",
            "Universal Asynchronous Register Transmitter",
            "Unified Asynchronous Receiver Transmitter",
            "Universal Asynchronous Relay Transmitter"
          ],
          "ans": 0,
          "just": "UART stands for Universal Asynchronous Receiver Transmitter, enabling start/stop-bit serial framing."
        },
        {
          "q": "Which of the following modes is NOT a serial communication mode of the 8051?",
          "opts": [
            "8-bit variable baud rate (Mode 1)",
            "9-bit fixed baud rate (Mode 2)",
            "8-bit synchronous shift register (Mode 0)",
            "16-bit variable baud rate"
          ],
          "ans": 3,
          "just": "The 8051 serial port supports Modes 0, 1, 2, and 3 (8-bit or 9-bit frames), not a 16-bit frame mode."
        },
        {
          "q": "What addressing mode involves specifying the constant operand directly with '#' in the instruction?",
          "opts": [
            "Direct addressing",
            "Indirect addressing",
            "Immediate addressing",
            "Register addressing"
          ],
          "ans": 2,
          "just": "Immediate addressing prefixes the constant data with '#' (e.g., MOV A, #35H)."
        },
        {
          "q": "Which of the following is an example of direct addressing mode in 8051?",
          "opts": [
            "MOV A, 30H",
            "MOV A, #05H",
            "MOV A, R0",
            "MOV A, @R0"
          ],
          "ans": 0,
          "just": "MOV A, 30H accesses the internal RAM or SFR byte located directly at address 30H."
        },
        {
          "q": "What is the role of the instruction DJNZ in 8051 assembly language?",
          "opts": [
            "To jump unconditionally",
            "To decrement a register/byte and jump if not zero",
            "To increment and jump",
            "To divide two numbers"
          ],
          "ans": 1,
          "just": "DJNZ (Decrement and Jump if Not Zero) is the primary loop-counter instruction in 8051."
        },
        {
          "q": "Which addressing mode uses R0 or R1 with '@' to hold the address of the operand?",
          "opts": [
            "Direct addressing",
            "Register indirect addressing",
            "Indexed addressing",
            "Immediate addressing"
          ],
          "ans": 1,
          "just": "Register indirect addressing uses @R0 or @R1 as a pointer to internal/external RAM (e.g., MOV A, @R0)."
        },
        {
          "q": "How many 16-bit timers/counters does the standard 8051 microcontroller have?",
          "opts": [
            "1",
            "2",
            "3",
            "4"
          ],
          "ans": 1,
          "just": "The standard 8051 contains two 16-bit timers/counters: Timer 0 (TH0/TL0) and Timer 1 (TH1/TL1)."
        },
        {
          "q": "Which of the following is a common application of serial communication?",
          "opts": [
            "Data logging",
            "PC / GSM / GPS interfacing",
            "Industrial networking (RS-232/485)",
            "All of the above"
          ],
          "ans": 3,
          "just": "Serial communication is used for PC interfacing, data logging, wireless modules, and long-distance links."
        },
        {
          "q": "What does the MOV instruction do in 8051 assembly language?",
          "opts": [
            "Performs addition",
            "Copies data from source to destination",
            "Jumps to a label",
            "Complements a bit"
          ],
          "ans": 1,
          "just": "MOV copies data between registers, internal RAM, SFRs, and immediate operands without altering source."
        },
        {
          "q": "Which SFR holds the serial mode bits (SM0, SM1) and TI/RI flags in the 8051?",
          "opts": [
            "TMOD",
            "SCON",
            "TCON",
            "DPTR"
          ],
          "ans": 1,
          "just": "SCON (Serial Port Control, 98H) controls serial modes, REN, TB8/RB8, and TI/RI interrupt flags."
        },
        {
          "q": "What does the instruction CLR A do?",
          "opts": [
            "Clears the accumulator to 00H",
            "Clears carry flag",
            "Clears external RAM",
            "Clears Port 0"
          ],
          "ans": 0,
          "just": "CLR A resets all 8 bits of the Accumulator (A) to 00H."
        },
        {
          "q": "In the 8051, which addressing mode accesses Code ROM lookup tables using A + DPTR or A + PC?",
          "opts": [
            "Direct addressing",
            "Indirect addressing",
            "Indexed addressing",
            "Immediate addressing"
          ],
          "ans": 2,
          "just": "Indexed addressing (MOVC A, @A+DPTR) adds offset A to base DPTR/PC to read ROM lookup tables."
        },
        {
          "q": "Which of the following interrupts has the highest default priority after Reset in the 8051?",
          "opts": [
            "Timer 0 interrupt",
            "External interrupt 1",
            "External interrupt 0 (INT0)",
            "Timer 1 interrupt"
          ],
          "ans": 2,
          "just": "Upon reset, External Interrupt 0 (INT0, vector 0003H) holds the highest interrupt priority."
        },
        {
          "q": "In the context of timers, what does 'Mode 1' refer to in the 8051?",
          "opts": [
            "16-bit timer/counter mode",
            "8-bit timer mode",
            "8-bit auto-reload mode",
            "13-bit timer mode"
          ],
          "ans": 0,
          "just": "Mode 1 configures all 16 bits (THx and TLx) as a 16-bit up-counter (0000H to FFFFH, 65,536 counts)."
        }
      ]
    },
    "papers": [
      {
        "id": "endsem1",
        "tabLabel": "End-Sem Model Paper 1 (60 Marks)",
        "institution": "West Bengal State Council of Technical & Vocational Education and Skill Development",
        "exam": "END SEMESTER MODEL QUESTION PAPER — SET 1 (JUNE 2024 PATTERN)",
        "subject": "MICROPROCESSOR & MICROCONTROLLER (COPC301)",
        "time": "3 Hours",
        "marks": "60 Marks",
        "instructions": "Answer to Question No. 1 of Group A must be written in the main answer script (1 mark for right answer + 1 mark for correct explanation; any 10). Answer any FIVE (05) questions from Group B.",
        "groupA": [
          "i) Which of the following is a characteristic feature of the 8086 microprocessor? a) 16-bit architecture  b) 32-bit architecture  c) 8-bit architecture  d) 64-bit architecture",
          "ii) The number of segments in 8086 memory segmentation is: a) 2  b) 4  c) 16  d) 8",
          "iii) In the minimum mode of operation of 8086, the control signals are generated by: a) 8086 itself  b) 8284  c) 8255  d) 8259",
          "iv) The primary function of the 8255 PPI is to: a) Control timers  b) Interface with peripheral devices  c) Manage interrupts  d) Process serial communication",
          "v) The interrupt vector table in 8086 starts at memory address: a) 00000H  b) 0040H  c) 0070H  d) 0080H",
          "vi) Which instruction is used for moving data from one register to another in 8086? a) MOV  b) ADD  c) SUB  d) CMP",
          "vii) In the architecture of the 8051 microcontroller, the total internal RAM is: a) 256 bytes  b) 512 bytes  c) 1024 bytes  d) 128 bytes",
          "viii) The purpose of a DMA controller like the 8257 is to: a) Directly transfer data between I/O devices and memory  b) Generate interrupts  c) Control timers  d) Provide serial communication",
          "ix) Which of the following addressing modes allows access to memory through a register? a) Direct addressing  b) Register addressing  c) Indirect addressing  d) Immediate addressing",
          "x) In 8051 microcontroller, SFRs are: a) Special Function Registers  b) Serial Function Registers  c) Standard Function Registers  d) Simple Function Registers",
          "xi) The architecture of 8086 microprocessor supports how many address lines? a) 16  b) 20  c) 24  d) 32",
          "xii) The 8259 Programmable Interrupt Controller can handle up to how many interrupts (single chip)? a) 8  b) 16  c) 32  d) 64",
          "xiii) The primary function of timers in the 8051 microcontroller is to: a) Generate delays  b) Control interrupts  c) Interface with A/D converters  d) Communicate serially",
          "xiv) The segment registers in 8086 include all except: a) CS  b) DS  c) ES  d) FS",
          "xv) In 8086, the minimum mode system consists of: a) A single microprocessor  b) Multiple processors  c) Only peripheral devices  d) None of the above"
        ],
        "groupB": [
          "2. Explain the internal architecture of the 8086 microprocessor, including its functional blocks (BIU & EU). (3+5)",
          "3. Describe the different addressing modes supported by the 8086 microprocessor with examples. (4+4)",
          "4. Illustrate the memory organization and segmentation in the 8086 microprocessor. Discuss the implications of segmentation on memory access. (4+4)",
          "5. Discuss the control signals generated during the read and write cycles of the 8086 microprocessor. Include timing diagrams in your explanation. (4+4)",
          "6. Compare the architectural advancements of the 80286, 80386, and 80486 microprocessors with that of the 8086. (4+4)",
          "7. Describe the internal architecture of the 8255 PPI and explain its modes of operation with suitable examples. (4+4)",
          "8. Explain the concept of interrupt handling in the 8086 microprocessor. Describe the types of interrupts available. (4+4)",
          "9. Outline the interfacing techniques of the 8051 microcontroller with external devices, focusing on I/O ports and interrupts. (4+4)",
          "10. Write down the difference between Microprocessor and Microcontroller. Describe the pin diagram of 8051 microcontroller with proper diagram. (4+4)"
        ]
      },
      {
        "id": "endsem2",
        "tabLabel": "End-Sem Model Paper 2 (60 Marks)",
        "institution": "West Bengal State Council of Technical & Vocational Education and Skill Development",
        "exam": "END SEMESTER MODEL QUESTION PAPER — SET 2 (JUNE 2024 PATTERN)",
        "subject": "MICROPROCESSOR & MICROCONTROLLER (COPC301)",
        "time": "3 Hours",
        "marks": "60 Marks",
        "instructions": "Answer to Question No. 1 of Group A must be written in the main answer script (1 mark for right answer + 1 mark for correct explanation; any 10). Answer any FIVE (05) questions from Group B.",
        "groupA": [
          "i) The 8086 microprocessor can address a maximum of: a) 1 MB of memory  b) 2 MB of memory  c) 4 MB of memory  d) 16 MB of memory",
          "ii) Which of the following is NOT a segment register of 8086? a) AX  b) CS  c) DS  d) SS",
          "iii) The control signal generated in maximum mode operation is provided by: a) 8086  b) 8288 Bus Controller  c) 8255  d) 8259",
          "iv) The 8254 Timer is primarily used for: a) Serial communication  b) Timing events and counting  c) Data transfer  d) Interrupt handling",
          "v) The address bus width of the 80386 microprocessor is: a) 16 bits  b) 20 bits  c) 24 bits  d) 32 bits",
          "vi) Which mode of operation in 8255 is used for simple input/output? a) Mode 0  b) Mode 1  c) Mode 2  d) None of the above",
          "vii) In 8086 microprocessor, the CS register points to: a) Code Segment  b) Data Segment  c) Stack Segment  d) Extra Segment",
          "viii) The function of the 8259 is to: a) Control data buses  b) Manage interrupts  c) Count events  d) Interface with memory",
          "ix) Which of the following addressing modes provides flexible indexed access to arrays/tables? a) Immediate  b) Direct  c) Indexed / Indirect  d) Implied",
          "x) The number of I/O pins (lines) available across 4 ports in the 8051 microcontroller is: a) 32  b) 64  c) 128  d) 256",
          "xi) The concept of segmentation allows: a) Efficient use of memory  b) Simplified relocation  c) Isolation of code and data  d) All of the above",
          "xii) The primary advantage of using a DMA controller like 8257 is: a) It speeds up data transfer  b) It reduces CPU workload  c) High-speed block transfer  d) All of the above",
          "xiii) The SFR in 8051 microcontroller stands for: a) System Function Registers  b) Special Function Registers  c) Secondary Function Registers  d) Standard Function Registers",
          "xiv) The 80386 microprocessor introduced: a) Virtual memory support  b) Dual processing  c) Increased addressable memory  d) All of the above",
          "xv) The most commonly used instruction for addition operations in 8086 is: a) ADD  b) SUB  c) MUL  d) DIV"
        ],
        "groupB": [
          "2. Discuss the register organization of the 8086 microprocessor, explaining the purpose of each type of register. (4+4)",
          "3. Explain the concept of minimum and maximum mode operation in 8086. What are the key differences between them? (4+4)",
          "4. Describe the architecture of the 8251 USART and explain its interfacing with the 8086 microprocessor. (4+4)",
          "5. Outline the function and architecture of the 8254 Timer/Counter, providing an example of its application. (4+4)",
          "6. Discuss the role of the 8259 Programmable Interrupt Controller and describe its command words and operating modes. (4+4)",
          "7. Explain the serial communication capabilities of the 8051 microcontroller and describe the process involved. (4+4)",
          "8. Discuss the importance of timers and counters in microcontroller programming with examples from 8051. (4+4)",
          "9. Compare and contrast the features of the 80486 and Pentium processors, focusing on architectural advancements. (4+4)",
          "10. Write down the difference between Microprocessor and Microcontroller. Describe the pin diagram of 8051 microcontroller with proper diagram. (4+4)"
        ]
      },
      {
        "id": "int1_s1",
        "tabLabel": "1st Internal — Set 1 (20 Marks)",
        "institution": "SHREE RAMKRISHNA INSTITUTE OF SCIENCE & TECHNOLOGY (Dakshin Gobindapur, Sonarpur, Kolkata: 700145)",
        "exam": "1ST INTERNAL EXAMINATION — OCT 2024 (SET 1)",
        "subject": "Microprocessor & Microcontroller (COPC301) • Dept: CST (5th Sem)",
        "time": "1 Hour",
        "marks": "20 Marks",
        "instructions": "Group-A: Answer any THREE questions with proper explanation (3 × 2 = 6 Marks). Group-B: Answer any TWO questions (2 × 7 = 14 Marks).",
        "groupA": [
          "1. What is Microprocessor? a) A multipurpose PLD that accepts binary data as input  b) Accepts integer as input  c) Accepts whole numbers  d) Accepts prime numbers",
          "2. The microprocessor of a computer can operate on any information if it is present in: a) Program Counter  b) Flag  c) Main Memory  d) Secondary Memory",
          "3. In 8-bit microprocessor, how many opcodes are present? a) 246  b) 278  c) 250  d) 256",
          "4. Which of the following is true about microprocessors? a) It has an internal memory  b) It has interfacing circuits  c) It contains ALU, CU, and registers  d) It uses Harvard architecture only",
          "5. Which of the following is a special-purpose register of microprocessor? a) Program counter  b) Instruction register  c) Accumulator  d) Temporary register"
        ],
        "groupB": [
          "1. Explain the internal architecture and pin diagram of 8086 microprocessor with diagram. (4+3)",
          "2. What is interrupts? Write down the types of interrupts? (1+6)",
          "3. What is instruction? Write down the types of instruction? (2+5)",
          "4. What is memory? What is register? Explain the types of register. (2+2+3)"
        ]
      },
      {
        "id": "int1_s2",
        "tabLabel": "1st Internal — Set 2 (20 Marks)",
        "institution": "SHREE RAMKRISHNA INSTITUTE OF SCIENCE & TECHNOLOGY (Dakshin Gobindapur, Sonarpur, Kolkata: 700145)",
        "exam": "1ST INTERNAL EXAMINATION — OCT 2024 (SET 2)",
        "subject": "Microprocessor & Microcontroller (COPC301) • Dept: CST (5th Sem)",
        "time": "1 Hour",
        "marks": "20 Marks",
        "instructions": "Group-A: Answer any THREE questions with proper explanation (3 × 2 = 6 Marks). Group-B: Answer any TWO questions (2 × 7 = 14 Marks).",
        "groupA": [
          "1. Which of the following is correct about 8086 microprocessor? a) Intel's first x86 processor  b) Motorola's first x86 processor  c) STMicroelectronics' first x86 processor  d) NanoXplore x86 processor",
          "2. Which of the following is a type of microprocessor? a) CISC  b) RISC  c) EPIC  d) All of the mentioned",
          "3. Which of the following technology was used by Intel to design its first 8-bit microprocessor? a) NMOS  b) HMOS  c) PMOS  d) TTL",
          "4. In 8-bit microprocessor, how many opcodes are present? a) 246  b) 278  c) 250  d) 256",
          "5. Which of the following is not a property of TRAP interrupt in microprocessor? a) It is a non-maskable interrupt  b) It is of highest priority  c) It uses edge-triggered signal  d) It is a vectored interrupt"
        ],
        "groupB": [
          "1. Explain the internal architecture and pin diagram of 8086 microprocessor with diagram. (4+3)",
          "2. What is flags? Write down the types of flags? (1+6)",
          "3. What is instruction? Write down the types of instruction? (2+5)",
          "4. What is register? Explain the types of register. (2+5)"
        ]
      },
      {
        "id": "int2_s1",
        "tabLabel": "2nd Internal — Set 1 (20 Marks)",
        "institution": "SHREE RAMKRISHNA INSTITUTE OF SCIENCE & TECHNOLOGY (Dakshin Gobindapur, Sonarpur, Kolkata: 700145)",
        "exam": "2ND INTERNAL EXAMINATION — DEC 2024 (SET 1)",
        "subject": "Microprocessor & Microcontroller (COPC301) • Dept: CST (5th Sem)",
        "time": "1 Hour",
        "marks": "20 Marks",
        "instructions": "Group-A: Answer any THREE questions with proper explanation (3 × 2 = 6 Marks). Group-B: Answer any TWO questions (2 × 7 = 14 Marks).",
        "groupA": [
          "1. What is the primary difference between a microprocessor and a microcontroller? A) Microcontrollers have more memory  B) Microprocessors are more powerful  C) Microcontrollers integrate peripherals on-chip  D) Microprocessors are designed for specific tasks",
          "2. What is the word size of the 8051 microcontroller? A) 4 bits  B) 8 bits  C) 16 bits  D) 32 bits",
          "3. In the 8051 microcontroller, what is the function of the Program Memory (ROM)? A) To store temporary data  B) To hold the firmware or program code  C) To manage input/output operations  D) To cache data",
          "4. What does SFR stand for in the context of the 8051 microcontroller? A) Special Function Registers  B) Single Function Registers  C) Standard Function Registers  D) Systematic Frequency Registers",
          "5. What is the primary purpose of the PSW register in the 8051? A) To store temporary data  B) To control arithmetic operations  C) To hold status flags  D) To manage interrupts"
        ],
        "groupB": [
          "1. Differentiate between a microprocessor and a microcontroller. Discuss their typical applications. (4+3)",
          "2. Draw the pin diagram of the 8051 microcontroller. Describe its key features. (4+3)",
          "3. Classify the instruction set of the 8051. Provide one example for each. (7)",
          "4. What are SFR? Explain the role of any four SFRs used in the 8051 microcontroller. (3+4)"
        ]
      },
      {
        "id": "int2_s2",
        "tabLabel": "2nd Internal — Set 2 (20 Marks)",
        "institution": "SHREE RAMKRISHNA INSTITUTE OF SCIENCE & TECHNOLOGY (Dakshin Gobindapur, Sonarpur, Kolkata: 700145)",
        "exam": "2ND INTERNAL EXAMINATION — DEC 2024 (SET 2)",
        "subject": "Microprocessor & Microcontroller (COPC301) • Dept: CST (5th Sem)",
        "time": "1 Hour",
        "marks": "20 Marks",
        "instructions": "Group-A: Answer any THREE questions with proper explanation (3 × 2 = 6 Marks). Group-B: Answer any TWO questions (2 × 7 = 14 Marks).",
        "groupA": [
          "1. Which of the following best describes the 8051 microcontroller? A) A 32-bit microprocessor  B) A low-power microcontroller  C) A high-performance computing unit  D) A simple arithmetic processor",
          "2. How many 8-bit registers are there in each bank of the 8051 microcontroller's internal RAM? A) 4  B) 8  C) 16  D) 32",
          "3. What is the total internal RAM size of the 8051 microcontroller? A) 128 bytes  B) 256 bytes  C) 512 bytes  D) 1 KB",
          "4. Which of the following is an example of an SFR in the 8051? A) Accumulator (A)  B) Data Pointer (DPTR)  C) Stack Pointer (SP)  D) All of the above",
          "5. In the 8051 architecture, which register is used to hold the current address of the stack? A) DPTR  B) PC  C) SP  D) PSW"
        ],
        "groupB": [
          "1. Differentiate between a microprocessor and a microcontroller. Discuss their typical applications. (4+3)",
          "2. Provide an overview of the 8051 microcontroller. Describe its key features. (4+3)",
          "3. What are Special Function Registers? Explain the role of any four SFRs used in the 8051 microcontroller. (3+4)",
          "4. Classify the instruction set of the 8051 microcontroller. Provide one example for each. (7)"
        ]
      }
    ],
    "longQuestions": {
      "UNIT 1: 8086 Architecture": [
        "Explain the evolution of microprocessors from early designs to modern processors. Highlight key milestones in terms of speed, architecture, and performance.",
        "Describe the internal architecture of the 8086 microprocessor. Explain the significance of the BIU (Bus Interface Unit) and EU (Execution Unit) in its operation.",
        "Draw the pin diagram of 8086 and explain the function of any five key pins.",
        "Discuss the register organization of the 8086 processor. Explain the purpose of general-purpose, segment, and control registers with examples.",
        "Compare the architectural advancements between 80286, 80386, 80486, and Pentium processors.",
        "Explain memory organization and segmentation in the 8086 processor. How does the concept of segments help in efficient memory management?",
        "Differentiate between the minimum and maximum modes of operation in the 8086. Discuss the control signals that define these modes.",
        "Describe the read and write cycle timing diagrams of the 8086 microprocessor. Explain the sequence of signals during these cycles.",
        "Explain how control signals are used to interface external devices with the 8086.",
        "Illustrate and explain the role of ALE (Address Latch Enable) in demultiplexing the address and data bus."
      ],
      "UNIT 2: 8086 Programming & Interrupts": [
        "Classify the instruction set of 8086 microprocessor into various types. Provide examples for each category.",
        "Explain the concept of addressing modes in 8086. Describe any four addressing modes with examples.",
        "Write an assembly language program using 8086 instructions to perform addition of two 16-bit numbers and store the result in memory.",
        "Discuss the role of assembler directives in 8086 assembly programming (SEGMENT, ASSUME, END, DB, DW, EQU).",
        "Describe the different types of interrupts supported by 8086. What is the significance of software and hardware interrupts?",
        "Explain the function of the INT instruction in 8086. Provide an example program.",
        "Describe the steps involved in the interrupt handling process in 8086 and the role of the Interrupt Vector Table (IVT).",
        "What is the significance of non-maskable interrupts (NMI) in 8086? How are they different from maskable interrupts?",
        "Write an assembly language program to display a character on the screen using the INT 21H interrupt.",
        "Explain the concept of priority in 8086 interrupts when multiple interrupts occur simultaneously."
      ],
      "UNIT 3: 8086 Interfacing": [
        "Draw and explain the internal architecture of the 8255 Programmable Peripheral Interface (PPI). Highlight the role of its control register.",
        "Describe the three modes of operation of the 8255. Provide an example for Mode 0 (Simple I/O) and explain its configuration.",
        "Explain the concept of interfacing an Analog to Digital (A/D) converter with a microprocessor system.",
        "Discuss the process of interfacing a Digital to Analog (D/A) converter with 8086 and its applications.",
        "Describe the steps involved in interfacing a stepper motor with a microprocessor using the 8255 PPI.",
        "Draw the internal architecture of the 8251 USART and explain its transmitter, receiver, and status register.",
        "Explain the role of 8254 Timer/Counter in microprocessor systems and describe its operating modes.",
        "Describe the architecture and working of the 8257 DMA controller. How does it reduce CPU workload?",
        "Explain the architecture and function of the 8259 PIC and the role of ICW/OCW command words.",
        "Discuss the operating modes of the 8259 PIC and priority management during multiple interrupts."
      ],
      "UNIT 4: Introduction to 8051": [
        "Differentiate between a microprocessor and a microcontroller. Discuss their typical applications.",
        "Provide an overview of the 8051 microcontroller. Describe its key features and common applications.",
        "Explain the internal architecture of the 8051 microcontroller (ALU, registers, memory, timers).",
        "Discuss the significance of memory organization in the 8051 microcontroller (RAM and ROM).",
        "Describe the structure of the 128-byte internal RAM in 8051 (register banks, bit-addressable, scratchpad).",
        "Explain the purpose of on-chip ROM in the 8051 microcontroller and the role of the EA' pin.",
        "What are Special Function Registers (SFRs)? Explain the role of any four SFRs used in 8051.",
        "Draw the memory organization of the 8051 microcontroller showing code memory and data memory.",
        "Explain the concept of register banks in 8051 and how PSW (RS1, RS0) switches between banks.",
        "Describe the function of the TCON and IE SFRs in handling interrupts."
      ],
      "UNIT 5: 8051 Interfacing & Programming": [
        "Describe the I/O ports of the 8051 microcontroller. Explain the dual functionality of Port 0, Port 2, and Port 3.",
        "Explain the role of interrupts in the 8051 microcontroller, their vector addresses, and priority levels.",
        "What is the difference between timers and counters in the 8051 microcontroller? Provide examples.",
        "Discuss the structure and operation of Timer 0 and Timer 1 across Modes 0, 1, 2, and 3.",
        "Explain serial communication in the 8051 microcontroller using SBUF, SCON, and MAX232.",
        "What is the importance of the TH1 register in baud rate generation? Show the baud rate formula.",
        "Classify the instruction set of the 8051 microcontroller into categories with one example for each.",
        "Explain the five addressing modes supported by the 8051 microcontroller with examples.",
        "Write an 8051 assembly language program to toggle an LED connected to Port 1 using Timer 1 delay.",
        "Describe how serial data transmission and reception are achieved in 8051 Mode 1."
      ]
    }
  },
  "mcia": {
    "code": "Subject 02",
    "title": "Microcontroller & Its Applications",
    "syllabus": {
      "title": "MICROCONTROLLER & ITS APPLICATIONS",
      "code": "MCIA-CORE",
      "semester": "Diploma / Engineering",
      "credits": "3 Credits",
      "duration": "15 Weeks",
      "marks": "100 Marks",
      "objectives": [
        "Understand advanced microcontroller architectures (8051 family, AVR/PIC/ARM overview).",
        "Master Embedded C and Assembly programming for timers, interrupts, and serial communication.",
        "Design real-world interfacing circuits with LCDs, Keypads, Sensors, ADC/DAC, Relays, and Motors.",
        "Develop complete industrial and IoT embedded control applications."
      ],
      "units": [
        {
          "unit": "UNIT 1: Microcontroller Architecture & Family Overview",
          "hours": "8 Hrs",
          "topics": [
            "Comparison of 8-bit, 16-bit, and 32-bit Microcontrollers (8051, PIC, AVR, ARM Cortex-M)",
            "Harvard vs Von Neumann Architecture; RISC vs CISC in Embedded Systems",
            "Internal Architecture, Memory Map, and Clock/Reset Circuits"
          ]
        },
        {
          "unit": "UNIT 2: Embedded Programming (Assembly & Embedded C)",
          "hours": "10 Hrs",
          "topics": [
            "I/O Port Bit & Byte Manipulation in Embedded C",
            "Timer/Counter Programming & Waveform Generation",
            "Interrupt Service Routines (ISR) & Priority Handling",
            "UART Serial Port Programming & Protocol Framing"
          ]
        },
        {
          "unit": "UNIT 3: Peripheral & Sensor Interfacing",
          "hours": "10 Hrs",
          "topics": [
            "16x2 Alphanumeric LCD (4-bit & 8-bit modes) and 4x4 Matrix Keypad Interfacing",
            "7-Segment Display Multiplexing",
            "External ADC (ADC0804/0808) and DAC (DAC0808) Interfacing",
            "Temperature (LM35), IR, and Ultrasonic Sensor Interfacing"
          ]
        },
        {
          "unit": "UNIT 4: Actuator & Industrial Control Applications",
          "hours": "9 Hrs",
          "topics": [
            "Relay, Optocoupler, and Buzzer Driver Interfacing",
            "DC Motor Speed Control using PWM (L293D / L298N)",
            "Stepper Motor & Servo Motor Position Control"
          ]
        },
        {
          "unit": "UNIT 5: Communication Protocols & Case Studies",
          "hours": "8 Hrs",
          "topics": [
            "Serial Protocols: RS-232, RS-485, SPI, and I2C Bus Interfacing",
            "Case Studies: Digital Thermometer, Traffic Light Controller, Home Automation & Data Logger"
          ]
        }
      ],
      "books": [
        "Muhammad Ali Mazidi, 'The 8051 Microcontroller and Embedded Systems Using Assembly and C', Pearson.",
        "Kenneth J. Ayala, 'The 8051 Microcontroller', Cengage Learning.",
        "Raj Kamal, 'Embedded Systems: Architecture, Programming and Design', McGraw-Hill."
      ]
    },
    "notes": [
      {
        "id": "mcia_u1",
        "title": "Module 1: Embedded System & Interfacing Basics",
        "sections": [
          {
            "heading": "1. Upload Your Custom Notes Anytime",
            "points": [
              "This section mirrors the exact structure of Subject 1 (Syllabus, Notes, Q&A Set with Justification, Interactive Exam/Quiz, and Full Semester Question Papers).",
              "Once you share your PDF/notes for 'Microcontroller & Its Applications', simply paste them into assets/data.js under SUBJECT_DATA.mcia."
            ]
          },
          {
            "heading": "2. Quick Embedded C & Interfacing Reference",
            "points": [
              "16x2 LCD Interfacing: Uses RS (Register Select: 0=Command, 1=Data), RW (0=Write, 1=Read), and EN (High-to-Low latch pulse) along with D0–D7.",
              "PWM Motor Control: Duty Cycle = (T_ON / T_TOTAL) × 100%, controlling average DC voltage delivered to motors via L293D H-bridge driver.",
              "I2C vs SPI: I2C uses 2 open-drain lines (SDA, SCL) with 7-bit addressing; SPI uses 4 lines (MOSI, MISO, SCK, SS) for full-duplex high-speed transfer."
            ]
          }
        ]
      }
    ],
    "inst8086": [],
    "inst8051": [
      {
        "cat": "Data Transfer",
        "inst": "MOV A, R1",
        "opcode": "E9",
        "bytes": "1",
        "mode": "Register",
        "desc": "Copies contents of R1 into Accumulator A."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOV R2, #0AH",
        "opcode": "7A 0A",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Loads immediate 0AH into R2."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOV A, 30H",
        "opcode": "E5 30",
        "bytes": "2",
        "mode": "Direct",
        "desc": "Moves byte from internal RAM 30H into A."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOVX A, @DPTR",
        "opcode": "E0",
        "bytes": "1",
        "mode": "Indirect",
        "desc": "Reads byte from external RAM pointed by DPTR into A."
      },
      {
        "cat": "Data Transfer",
        "inst": "MOVC A, @A+DPTR",
        "opcode": "93",
        "bytes": "1",
        "mode": "Indexed",
        "desc": "Reads lookup-table byte from Code ROM at A+DPTR."
      },
      {
        "cat": "Data Transfer",
        "inst": "PUSH 20H / POP 20H",
        "opcode": "C0 20 / D0 20",
        "bytes": "2",
        "mode": "Direct",
        "desc": "Pushes/Pops direct RAM byte onto/from internal stack."
      },
      {
        "cat": "Arithmetic",
        "inst": "ADD A, R1 / ADDC A, R2",
        "opcode": "29 / 3A",
        "bytes": "1",
        "mode": "Register",
        "desc": "Adds R1 to A (without/with Carry flag)."
      },
      {
        "cat": "Arithmetic",
        "inst": "INC A / DEC R0",
        "opcode": "04 / 18",
        "bytes": "1",
        "mode": "Register",
        "desc": "Increments A by 1 / Decrements R0 by 1."
      },
      {
        "cat": "Arithmetic",
        "inst": "MUL AB / DIV AB",
        "opcode": "A4 / 84",
        "bytes": "1",
        "mode": "Register",
        "desc": "8-bit unsigned A*B (result B:A) / A/B (quotient A, rem B)."
      },
      {
        "cat": "Logical",
        "inst": "ANL A, #0FH",
        "opcode": "54 0F",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Bitwise AND of A with immediate 0FH."
      },
      {
        "cat": "Logical",
        "inst": "ORL A, #0F0H",
        "opcode": "44 F0",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Bitwise OR of A with immediate F0H."
      },
      {
        "cat": "Logical",
        "inst": "XRL A, #55H",
        "opcode": "64 55",
        "bytes": "2",
        "mode": "Immediate",
        "desc": "Bitwise XOR of A with immediate 55H."
      },
      {
        "cat": "Rotate & Swap",
        "inst": "RL A / RR A / SWAP A",
        "opcode": "23 / 03 / C4",
        "bytes": "1",
        "mode": "Accumulator",
        "desc": "Rotate A left / Rotate A right / Swap upper & lower nibbles."
      },
      {
        "cat": "Control Transfer",
        "inst": "SJMP rel / LJMP addr16",
        "opcode": "80 / 02",
        "bytes": "2 / 3",
        "mode": "Relative/Abs",
        "desc": "Short jump (-128..+127) / Long 16-bit absolute jump."
      },
      {
        "cat": "Control Transfer",
        "inst": "ACALL / LCALL / RET / RETI",
        "opcode": "11/12/22/32",
        "bytes": "2/3/1/1",
        "mode": "Abs/Implied",
        "desc": "Subroutine call within 2KB/64KB; Return from subroutine/ISR."
      },
      {
        "cat": "Conditional Jump",
        "inst": "JZ rel / JNZ rel",
        "opcode": "60 / 70",
        "bytes": "2",
        "mode": "Relative",
        "desc": "Jumps if A == 0 / Jumps if A != 0."
      },
      {
        "cat": "Conditional Jump",
        "inst": "DJNZ R1, rel",
        "opcode": "D9",
        "bytes": "2",
        "mode": "Relative",
        "desc": "Decrements R1 and jumps if R1 != 0 (loop control)."
      },
      {
        "cat": "Conditional Jump",
        "inst": "CJNE A, #0AH, rel",
        "opcode": "B4 0A",
        "bytes": "3",
        "mode": "Immediate",
        "desc": "Compares A with 0AH and jumps if not equal."
      },
      {
        "cat": "Bit Manipulation",
        "inst": "SETB C / CLR C / CPL C",
        "opcode": "D3 / C3 / B3",
        "bytes": "1",
        "mode": "Bit",
        "desc": "Sets Carry=1 / Clears Carry=0 / Complements Carry."
      },
      {
        "cat": "Bit Manipulation",
        "inst": "SETB P1.0 / CLR P2.1",
        "opcode": "D2 90 / C2 A1",
        "bytes": "2",
        "mode": "Bit Direct",
        "desc": "Sets P1.0=1 / Clears P2.1=0 directly."
      },
      {
        "cat": "Bit Manipulation",
        "inst": "JB / JNB / JBC bit, rel",
        "opcode": "20 / 30 / 10",
        "bytes": "3",
        "mode": "Bit Relative",
        "desc": "Jump if bit=1 / bit=0 / bit=1 then clear bit."
      }
    ],
    "fullForms": [
      {
        "chip": "8051",
        "abbr": "MCS-51",
        "full": "Microcontroller System 51 (Intel Designation)"
      },
      {
        "chip": "8051",
        "abbr": "MCU",
        "full": "Microcontroller Unit"
      },
      {
        "chip": "8051",
        "abbr": "SFR",
        "full": "Special Function Register"
      },
      {
        "chip": "8051",
        "abbr": "PSW",
        "full": "Program Status Word"
      },
      {
        "chip": "8051",
        "abbr": "DPTR",
        "full": "Data Pointer (DPH + DPL)"
      },
      {
        "chip": "8051",
        "abbr": "SP / PC",
        "full": "Stack Pointer / Program Counter"
      },
      {
        "chip": "8051",
        "abbr": "PSEN",
        "full": "Program Store Enable"
      },
      {
        "chip": "8051",
        "abbr": "EA",
        "full": "External Access"
      },
      {
        "chip": "8051",
        "abbr": "UART",
        "full": "Universal Asynchronous Receiver Transmitter"
      },
      {
        "chip": "8051",
        "abbr": "SBUF / SCON / PCON",
        "full": "Serial Buffer / Serial Control / Power Control Register"
      },
      {
        "chip": "8051",
        "abbr": "TMOD / TCON",
        "full": "Timer Mode / Timer Control Register"
      },
      {
        "chip": "8051",
        "abbr": "IE / IP",
        "full": "Interrupt Enable / Interrupt Priority Register"
      },
      {
        "chip": "8051",
        "abbr": "PWM",
        "full": "Pulse Width Modulation"
      },
      {
        "chip": "8051",
        "abbr": "ADC / DAC",
        "full": "Analog-to-Digital / Digital-to-Analog Converter"
      },
      {
        "chip": "8051",
        "abbr": "WDOG",
        "full": "Watchdog Timer"
      },
      {
        "chip": "8051",
        "abbr": "GPIO",
        "full": "General Purpose Input / Output"
      },
      {
        "chip": "8051",
        "abbr": "SPI / I2C",
        "full": "Serial Peripheral Interface / Inter-Integrated Circuit"
      },
      {
        "chip": "8051",
        "abbr": "RS-232 / RS-485",
        "full": "Recommended Standard 232 / 485 (Serial Standards)"
      },
      {
        "chip": "8051",
        "abbr": "ISP",
        "full": "In-System Programming"
      },
      {
        "chip": "8051",
        "abbr": "EEPROM / FLASH",
        "full": "Electrically Erasable Programmable ROM / Flash Memory"
      },
      {
        "chip": "8051",
        "abbr": "SMD / PLCC",
        "full": "Surface Mount Device / Plastic Leaded Chip Carrier"
      },
      {
        "chip": "8051",
        "abbr": "TXD / RXD",
        "full": "Transmit Data / Receive Data"
      },
      {
        "chip": "8051",
        "abbr": "RTS / CTS / DTR",
        "full": "Request To Send / Clear To Send / Data Terminal Ready"
      },
      {
        "chip": "8051",
        "abbr": "AC / OV / CY / P",
        "full": "Auxiliary Carry / Overflow / Carry / Parity Flag"
      },
      {
        "chip": "8051",
        "abbr": "RS0 / RS1",
        "full": "Register Bank Select Bit 0 / Bit 1"
      }
    ],
    "mcqs": {
      "Sample Set: Microcontroller Applications": [
        {
          "q": "Which pin of a 16x2 LCD is used to select between Command Register and Data Register?",
          "opts": [
            "EN",
            "RS",
            "RW",
            "VEE"
          ],
          "ans": 1,
          "just": "RS (Register Select) = 0 selects the Instruction/Command register, while RS = 1 selects the Data register."
        },
        {
          "q": "Which IC is commonly used as a dual H-bridge motor driver for DC motors?",
          "opts": [
            "MAX232",
            "L293D",
            "ADC0804",
            "74LS373"
          ],
          "ans": 1,
          "just": "L293D is a quadruple high-current half-H driver capable of bidirectional control of two DC motors."
        },
        {
          "q": "How many signal wires are required for standard I2C serial communication?",
          "opts": [
            "1",
            "2",
            "3",
            "4"
          ],
          "ans": 1,
          "just": "I2C uses two bidirectional lines: SDA (Serial Data) and SCL (Serial Clock) with pull-up resistors."
        },
        {
          "q": "What does PWM stand for in DC motor speed and LED brightness control?",
          "opts": [
            "Pulse Width Modulation",
            "Phase Wave Modulation",
            "Peripheral Write Mode",
            "Power Width Management"
          ],
          "ans": 0,
          "just": "Pulse Width Modulation varies the ON-time duty cycle of a square wave to regulate average power."
        }
      ]
    },
    "papers": [
      {
        "id": "mcia_model1",
        "tabLabel": "Model Question Paper (Template)",
        "institution": "SHREE RAMKRISHNA INSTITUTE OF SCIENCE & TECHNOLOGY",
        "exam": "MODEL SEMESTER QUESTION PAPER — MICROCONTROLLER & ITS APPLICATIONS",
        "subject": "Microcontroller & Its Applications",
        "time": "3 Hours",
        "marks": "60 Marks",
        "instructions": "Group A: Answer any 10 MCQs with justification (2 × 10 = 20 Marks). Group B: Answer any 5 descriptive questions (8 × 5 = 40 Marks).",
        "groupA": [
          "i) Which crystal frequency is preferred for standard 9600 serial baud rate generation in 8051? a) 12 MHz  b) 11.0592 MHz  c) 8 MHz  d) 16 MHz",
          "ii) In 16x2 LCD interfacing, a high-to-low pulse is applied to which pin to latch data? a) RS  b) RW  c) EN  d) D7",
          "iii) Which protocol uses MOSI, MISO, SCK, and SS lines? a) UART  b) I2C  c) SPI  d) CAN"
        ],
        "groupB": [
          "2. Draw and explain the interfacing diagram of a 16x2 LCD with an 8051 microcontroller. Write an Embedded C routine to display 'SRKIST'. (4+4)",
          "3. Explain ADC0804 interfacing with a microcontroller using SOC, EOC, and INTR signals. (4+4)",
          "4. Describe bidirectional DC motor speed control using PWM and L293D driver IC. (4+4)",
          "5. Compare UART, SPI, and I2C serial communication protocols in embedded applications. (8)"
        ]
      }
    ],
    "longQuestions": {
      "Sample Question Bank": [
        "Explain 4x4 Matrix Keypad scanning algorithm and interfacing with a microcontroller.",
        "Design a microcontroller-based temperature monitoring system using LM35 sensor and ADC.",
        "Explain stepper motor full-step and half-step drive sequences with interfacing circuit."
      ]
    }
  }
};
