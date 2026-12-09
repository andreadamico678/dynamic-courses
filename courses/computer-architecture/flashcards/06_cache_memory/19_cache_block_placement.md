#flashcards/computer-architecture/06_cache_memory/19_cache_block_placement

Why does a processor place a small **SRAM cache** between CPU registers and main **DRAM**?
?
To serve most accesses at ==~1-cycle SRAM speed== instead of waiting $40\text{--}80\text{ ns}$ on ==off-chip DRAM==, while DRAM still provides ==large capacity==.

---

What is **temporal locality** and how does a cache exploit it?
?
==Recently accessed== instructions or data are likely to be ==accessed again soon==; keeping active copies in SRAM turns repeat accesses into ==hits==.

---

What is **spatial locality** and how does a cache exploit it?
?
Addresses ==near a recent access== are likely to be accessed soon; on a miss, the cache fetches a ==contiguous== $B$-byte **block** so ==neighboring words hit==.

---

What is a cache **block**, and how many slots ($B_{\text{num}}$) fit in a cache of capacity $C$ bytes?
?
A ==fixed-size== $B$-byte chunk of data; each cache slot holds ==1 block==, so $B_{\text{num}} = \frac{C}{B}$.

---

What is the physical containment hierarchy inside a cache?
?
**Cache** ($B_{\text{num}}$ slots) $\to$ $S_{\text{num}}$ **==Sets==** $\to$ $N$ **==Ways==** $\to$ ==1 Block== ($B$ bytes).

---

How is main memory block number $j$ computed from a byte address?
?
==Floor divide== the byte address by block size $B$:
$$j = \left\lfloor \frac{\text{Byte Address}}{B} \right\rfloor$$

---

What is **associativity ($N$)**, and how does it determine the number of sets $S_{\text{num}}$?
?
**Associativity ($N$)** is the ==number of ways== (slots) inside ==each set==:
$$S_{\text{num}} = \frac{B_{\text{num}}}{N}$$

---

How does **Direct-Mapped ($N = 1$)** placement map block $j$, and what lookup hardware does it need?
?
Each slot is its own set ($S_{\text{num}} = B_{\text{num}}$), mapping block $j$ to $\text{Slot} = j \bmod B_{\text{num}}$; lookup needs ==1 comparator== and ==no multiplexer== (==fastest hit time== $t_{\text{hit}}$).

---

What causes **ping-pong thrashing** in a Direct-Mapped cache?
?
When two active blocks satisfy $j_1 \bmod B_{\text{num}} = j_2 \bmod B_{\text{num}}$, they map to the ==same single slot== and ==overwrite each other== every iteration while ==other slots sit empty==.

---

How does **$N$-Way Set-Associative** placement map block $j$, and what lookup hardware does it need?
?
Block $j$ maps to $\text{Set} = j \bmod S_{\text{num}}$ and can occupy ==any of the== $N$ ==ways== inside that set, requiring $N$ ==parallel comparators== and an $N$-to-$1$ ==multiplexer==.

---

Why does **$N$-Way Set-Associative** placement reduce conflict evictions compared to Direct-Mapped?
?
Each block gets $N$ ==choices (degrees of freedom)== inside its set instead of ==1 forced slot==, so conflicts happen only when ==more than== $N$ ==active blocks== land on the ==same set==.

---

How does **Fully Associative ($N = B_{\text{num}}$)** placement work, and why is it limited to tiny lookup tables?
?
All $B_{\text{num}}$ slots form $S_{\text{num}} = 1$ ==single set== so block $j$ can sit ==anywhere== ($0$ conflicts), but checking every slot in one cycle requires $B_{\text{num}}$ ==parallel comparators== (==high area, power, and delay==).

---

Why does higher associativity $N$ not automatically guarantee faster overall cache performance?
?
Higher $N$ cuts ==conflict misses==, **but** extra comparators and a wider multiplexer slow down ==hit time== ($t_{\text{hit}}$)—it wins only if the ==miss savings outweigh== the hit-time penalty.

---

Why does a **Direct-Mapped** cache require **zero** replacement policy or tracking bits?
?
Each set has only ==1 slot== ($N = 1$), so an incoming block ==overwrites it unconditionally==.

---

How does **LRU** differ from **FIFO** when evicting a block from a full $N$-way set?
?
**LRU** evicts the ==least recently accessed== way (==lowest miss rate==, needs ==age tracking bits==); **FIFO** evicts the ==earliest-loaded== way ==regardless of later hits== using a simple counter.

---

What is the hardware trade-off of **Random** replacement in an $N$-way set?
?
It picks a victim way ==uniformly== with ==zero per-set tracking bits==, trading a ==slightly higher miss rate== than LRU for ==minimal hardware==.
