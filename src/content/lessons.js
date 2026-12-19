const lessons=`Patterns|Find what changes between neighbours. Try alternating rules if one rule fails.|หาสิ่งที่เปลี่ยนระหว่างตัวติดกัน ถ้ากฎเดียวใช้ไม่ได้ ลองแยกตำแหน่งคู่กับคี่|3 → ×2 → 6 → +3 → 9 → ×2 → 18
Percent|Percent means per hundred. Each change multiplies the latest value.|เปอร์เซ็นต์คือสัดส่วนต่อร้อย แต่ละครั้งใช้ฐานล่าสุด จึงบวกแล้วลดเท่ากันไม่ได้ราคาเดิม|100 → +20% → 120 → −20% → 96
Work rates|Rate is jobs per unit of time. Add rates when people work together.|อัตราคืองานต่อเวลา เมื่อทำพร้อมกันให้บวกงานที่ทำได้ในเวลาเท่ากัน|2/h + 3/h → 5/h → 2 h → 10
Probability|For at least one success, subtract the chance all attempts fail from one.|อย่างน้อยหนึ่งครั้งคิดง่ายด้วย 1 ลบโอกาสพลาดทุกครั้ง ถ้าอิสระให้คูณโอกาสพลาด|P(fail) = ½ → ½ × ½ → 1 − ¼ → ¾
Sets|Union counts everyone once. Exactly one excludes the overlap completely.|Union คือรวมคนไม่ซ้ำ หักส่วนทับซ้อนครั้งเดียว ถ้าถามแค่กลุ่มเดียวให้หักสองครั้ง|A = 8, B = 5 → A ∩ B = 2 → A ∪ B = 11 → XOR = 9
Deduction|If A guarantees B, observing no B rules out A. Observing B alone cannot prove A.|ถ้า A ทำให้เกิด B แน่ เมื่อไม่เกิด B แปลว่าไม่มี A แต่เห็น B ยังฟันธง A ไม่ได้|A ⇒ B → ¬B ⇒ ¬A → B ⇏ A
Stack & queue|Stack pops the newest item. A queue serves the oldest. A circular queue wraps with modulo.|Stack ดึงตัวล่าสุด Queue ดึงตัวเก่าสุด คิววงกลมใช้เศษจากการหารด้วยความจุเพื่อวนดัชนี|A, B, C → Stack ⇢ C → Queue ⇢ A → Tail = (front + size) % cap
Complexity|Count how work grows with input size. Halving gives logarithmic growth. BFS visits neighbours by distance.|ดูว่างานโตตามขนาดข้อมูลอย่างไร หารครึ่งซ้ำคือ log ส่วน BFS ไล่เพื่อนบ้านทีละชั้น|16 → 8 → 4 → 2 → 1
SQL|JOIN pairs matching rows. WHERE filters before grouping, HAVING after. COUNT(column) skips NULL.|JOIN จับคู่ทุกแถวที่ตรงกัน WHERE คัดก่อนจัดกลุ่ม HAVING คัดหลังรวม COUNT ชื่อคอลัมน์ข้าม NULL|[7, NULL, 9] → COUNT(*) = 3 → COUNT(price) = 2
Transactions|One transaction groups changes. Atomicity is all or nothing. Durability protects committed results. Stale writes can lose updates.|Transaction คือชุดคำสั่งที่ยืนยันผลด้วยกัน เช่น หักเงินผู้ส่งและเพิ่มเงินให้ผู้รับ ถ้าทำไม่ครบต้องยกเลิกทั้งชุด เรียกคุณสมบัตินี้ว่า Atomicity|A − 50 → B + 50 ✕ → rollback → Δ = 0
Operating systems|Processes own resources. Threads share a heap but have separate stacks. Memory pages are fixed-size chunks.|Process ถือทรัพยากร Thread ในงานเดียวกันใช้ heap ร่วมแต่แยก stack หน่วยความจำแบ่งเป็นหน้าขนาดคงที่ เศษก็ใช้หนึ่งหน้า|9 KiB → 4 + 4 + 1 → 3 pages
Network|Latency is elapsed time. Add sequential waits. Parallel independent calls finish with the slowest.|Latency คือเวลารอ เรียกทีละงานให้บวก เรียกพร้อมกันแล้วรอครบให้ใช้เวลาตัวช้าสุด|30 ms, 50 ms → serial = 80 → parallel = 50
Cache|A cache keeps a nearby copy. LRU evicts the least recently used entry. TTL limits how long copies live.|Cache เก็บสำเนาใกล้ผู้ใช้ LRU เอาตัวที่ไม่ได้ใช้นานสุดออก TTL กำหนดอายุสำเนา|A B → read A → B A → add C → A C
Trees|A tree is connected with no cycles. Heap children start at 2i+1 for zero-based arrays. A BST orders keys left to right.|Tree เชื่อมครบและไม่มีวงจร Heap นับจาก 0 ลูกซ้าย 2i+1 ลูกขวา 2i+2 ส่วน BST เรียงซ้ายเล็ก ขวาใหญ่|[9,7,6,1,2] → i = 1 (7) → 3 (1) & 4 (2)
Objects|An instance owns its fields. Static fields are shared. A virtual call follows the actual object type.|Object แต่ละตัวมีข้อมูลของตัวเอง แต่ static ใช้ร่วมกัน virtual เลือก method ตามชนิดจริงตอนทำงาน|Animal ref → Dog object → speak() → woof
Testing & APIs|Test both sides of a limit. Idempotency means retries have the same intended effect as a single request.|ลองทั้งสองฝั่งของขอบเขต Idempotency คือส่งซ้ำแล้วผลที่ต้องการยังเหมือนทำครั้งเดียว|1 ≤ x ≤ 5 → 0 ✕ → 1 ✓ → 5 ✓ → 6 ✕
Loops|Write one row per iteration. Python range excludes its stop. C++ integer division truncates toward zero.|เขียนหนึ่งแถวต่อรอบ range ไม่รวมตัวท้าย หารจำนวนเต็ม C++ ตัดเศษเข้าหาศูนย์|range(1,4) → s = 1 → s = 3 → s = 6
References|Assignment can share an array. Repeating a nested list repeats references to the same inner object.|ตัวแปรสองตัวอาจชี้ข้อมูลเดียวกัน การทำซ้ำ list ชั้นในอาจได้หลายทางเข้าไปยังข้อมูลก้อนเดิม|a = [2] → b = a → b[0] = 8 → a[0] = 8
Recursion|Find the stopping case first. Expand smaller calls, then substitute return values on the way back.|Recursion คือเรียกตัวเอง เริ่มหาจุดหยุดก่อน แตกงานย่อยแล้วแทนค่ากลับจากด้านใน|f(3) → 3 + f(2) → 3 + 2 + f(1) → 3 + 2 + 1
Operators|Remainder is what division leaves. JavaScript + can concatenate when one operand is a string.|% ให้เศษจากการหาร ส่วน + ใน JavaScript เมื่อตัวหนึ่งเป็นข้อความอาจเป็นการต่อข้อความ|17 ÷ 5 → 3 × 5 + 2 → 17 % 5 = 2
Slices & filters|Slices select positions up to an excluded stop. Filter keeps matches. Reduce folds them into one result.|Slice เลือกตามดัชนีไม่รวมปลาย Filter เก็บตัวที่ผ่านเงื่อนไข Reduce รวมเป็นค่าเดียว|[1,2,3,4] → > 2 → [3,4] → sum = 7
Control flow|Continue skips this iteration. Break leaves only the innermost enclosing loop.|continue ข้ามรอบนี้ไปเริ่มรอบหน้า break ออกจาก loop ชั้นที่อยู่ใกล้ที่สุด|1 2 3 4 → skip 2 → stop at 4 → 1 3
Scope|A closure can read a variable later. C++ & parameters refer to the caller's variable instead of copying it.|Closure เก็บทางเข้าถึงตัวแปรไว้ใช้อีกที ส่วน & ในพารามิเตอร์ C++ อ้างถึงตัวจริงของผู้เรียก|a = 2 → ref = a → ref += 3 → a = 5
State tracing|Track state after every update. A set contains each distinct value once. Check membership before insertion.|จดสภาพหลังแต่ละคำสั่ง Set เก็บค่าไม่ซ้ำ ถ้าจะหาตัวซ้ำให้ตรวจว่าเคยเห็นก่อนเพิ่ม|2, 3, 2 → {2} → {2,3} → repeat 2
Funnel|A funnel tracks stages towards a goal. Overall conversion divides finishers by starters.|Funnel คือลำดับขั้นก่อนถึงเป้าหมาย Conversion รวมคือจำนวนที่จบหารคนเริ่ม ถ้าถามรายขั้นให้ใช้ฐานของขั้นนั้น|100 views → 40 carts → 20 paid → 20% overall
Lift|Percentage points subtract rates. Relative lift divides the difference by the original rate.|จุดเปอร์เซ็นต์คือลบอัตราโดยตรง ถ้าถามว่าโตขึ้นกี่เปอร์เซ็นต์ต้องหารด้วยฐานเดิมอีกครั้ง|20% → 25% → +5 pp → 5 ÷ 20 = +25%
Retention|A cohort is a group that started together. Count returning members of that same group only.|Cohort คือกลุ่มที่เริ่มในช่วงเดียวกัน Retention วัดว่ากลุ่มเดิมกลับมากี่คน ห้ามรวมคนใหม่|80 joined → 20 returned → 20 / 80 → 25%
Unit economics|Contribution is what remains after variable costs. Acquisition cost divides spend by new customers.|Contribution คือเงินที่เหลือหลังหักต้นทุนผันแปร ต้นทุนหาลูกค้าใหม่หารด้วยคนใหม่เท่านั้น|THB 60 → − THB 35 cost → − THB 5 promo → THB 20
Guardrails|Measure the user goal directly. Add a guardrail metric to catch side effects that a primary metric misses.|เลือกตัววัดเป้าหมายตรง ๆ แล้วเพิ่ม Guardrail เป็นตัวเฝ้าผลเสียที่อาจตามมา|Faster checkout → Paid orders ↑ → Check errors → Refund rate?
Experiments|Randomize comparable groups at the same time. Define the decision rule first. An interval crossing zero leaves direction uncertain.|A/B test สุ่มแบ่งกลุ่มให้เทียบกันในเวลาเดียวกัน ตั้งกติกาก่อนดูผล ช่วงที่คร่อมศูนย์ยังสรุปทิศทางไม่ได้|Eligible users → A 50% / B 50% → Compare rates → Check uncertainty
Diagnosis|Check tracking first. Split by version, segment or stage. Averages can hide a slow tail or shifts in audience.|ตรวจว่าตัวเลขถูกบันทึกจริงก่อน แล้วแยกตามรุ่น กลุ่ม หรือขั้นที่เปลี่ยน ค่าเฉลี่ยอาจซ่อนกลุ่มที่ช้ามาก|Drop → Verify logs → Segment → Isolate step → Test cause
Priorities|Contain ongoing harm first. For reversible improvements compare impact with effort and test on a small group.|หยุดความเสียหายที่กำลังเกิดก่อน ถ้าเป็นการปรับปรุงทั่วไปให้เทียบผลกับแรงที่ใช้ ทดลองกลุ่มเล็กและย้อนกลับได้|Harm? → Contain → Verify → Repair → Monitor`.split('\n').map(r=>r.split('|'))

// One case per topic. Rows contain a calculation, Thai reasoning and English reasoning.
const casesByTopic = `หากฎของ 2, 5, 11, 23, …|Find a rule for 2, 5, 11, 23, …
5−2, 11−5, 23−11|ลองลบตัวที่อยู่ติดกัน ได้ 3, 6, 12 ส่วนต่างไม่คงที่จึงบวกเลขเดิมซ้ำไม่ได้|Subtract neighbours. The gaps 3, 6, 12 rule out a constant increment.
3 → 6 → 12 → 24|ช่องว่างเพิ่มเป็นสองเท่า ช่องถัดไปจึงน่าจะกว้าง 24|Each gap doubles. The next gap should be 24.
23 + 24 = 47|ตรวจย้อนอีกทาง ทุกตัวคูณ 2 บวก 1 ก็ได้ผลเดิม เช่น 11 × 2 + 1 = 23|Cross-check with another expression. Doubling and adding one reproduces every transition.
ลองกฎกับทุกคู่ ถ้าโจทย์สลับสองกฎ ให้เขียนเครื่องหมายบนแต่ละลูกศร ตัวเลขไม่กี่ตัวอาจตั้งกฎได้หลายแบบ|Test every transition. For alternating operations label each arrow. A short sequence alone need not determine a unique rule.
---
ลด 20% แล้วต้องขึ้นกี่เปอร์เซ็นต์ถึงราคาเดิม|What increase reverses a 20% discount?
250 × (1 − 0.20) = 200|เริ่มที่ 250 บาท ลด 20 จากทุก 100 บาท เหลือจ่าย 80%|Start at 250. Removing 20 per hundred leaves 80% of the price.
250 − 200 = 50|ต้องเพิ่มกลับ 50 บาท แต่คนตั้งราคาตอนนี้มองจากราคา 200 บาท|The shortfall is 50. The starting point for the increase is now 200.
50 ÷ 200 × 100 = 25%|เอาส่วนที่เพิ่มหารด้วยฐานก่อนเพิ่ม ตรวจได้จาก 200 × 1.25 = 250|Divide the change by the price before the increase. Check that 200 × 1.25 = 250.
ถ้ารู้ราคาหลังลด ให้หารด้วยสัดส่วนที่เหลือ เช่น 200 ÷ 0.8 ไม่ใช่บวก 20% ของ 200 ซึ่งได้แค่ 240|To recover the original price divide by the remaining fraction. Adding 20% to 200 gives only 240.
---
เครื่อง A ทำงานหนึ่งชุดใน 6 นาที B ใช้ 3 นาที ถ้าแบ่งงานกันได้จะใช้เวลาเท่าไร|A needs 6 minutes per job and B needs 3. How long for one divisible job together?
A = 1/6 · B = 1/3|เปลี่ยนหน่วยจากนาทีต่องานเป็นงานต่อนาที เพื่อให้บวกกันได้|Invert minutes per job to get jobs completed per minute.
1/6 + 2/6 = 1/2|ในหนึ่งนาทีทั้งสองช่วยกันได้ครึ่งงาน เมื่อทำพร้อมกันด้วยอัตราคงที่|Working concurrently at constant rates they finish half a job per minute.
1 ÷ (1/2) = 2 min|เวลาคือปริมาณงานหารอัตรารวม ถ้าเปลี่ยนเป็น 4 งานจะใช้ 8 นาที|Time equals work divided by total rate. Four divisible jobs take eight minutes.
ถ้าแต่ละงานแบ่งไม่ได้ เช่น ส่งพัสดุคนละชิ้น ต้องนับรอบเต็มของแต่ละคน ใน 2 นาทีตัวอย่างนี้ยังไม่มีใครทำงานเดี่ยวเสร็จ|For indivisible jobs count whole completions per worker. In two minutes neither worker finishes a separate job.
---
มีตั๋วทอง 2 ใบ ธรรมดา 3 ใบ หยิบสองครั้งไม่คืน โอกาสได้ทองอย่างน้อยหนึ่งใบ|Two gold and three plain tickets. Draw twice without replacement. Chance of any gold?
P(plain₁) = 3/5|คำว่าอย่างน้อยหนึ่งรวมทั้งได้ทองหนึ่งและสองใบ คิดทางกลับโดยหากรณีไม่ได้ทองเลย|At least one includes one or two gold tickets. The complement is drawing only plain tickets.
P(plain₂ given plain₁) = 2/4|เมื่อครั้งแรกหยิบธรรมดาออกไป เหลือตั๋ว 4 ใบ เป็นธรรมดา 2 ใบ|Given a plain first draw, two of the four remaining tickets are plain.
1 − (3/5 × 2/4) = 7/10|โอกาสพลาดทั้งคู่คือ 3 ใน 10 จึงเหลือ 70% ที่ได้ทอง|Both draws miss with probability 3/10. The remaining 70% include gold.
ถ้าใส่คืนทุกครั้ง โอกาสพลาดครั้งที่สองยังเป็น 3/5 คำตอบจึงเปลี่ยนเป็น 1 − 9/25 = 64%|With replacement the second miss probability stays 3/5. The answer becomes 1 − 9/25 = 64%.
---
ลูกค้า 100 คน สั่งอาหาร 60 เรียกรถ 35 ใช้ทั้งคู่ 15|Of 100 customers, 60 order food, 35 book rides and 15 use both
Food only = 60 − 15 = 45|วาดวงกลมสองวง ใส่ 15 ตรงกลางก่อน แล้วลบออกเพื่อหาส่วนอาหารอย่างเดียว|Put 15 in the shared region first. Subtract it from food users to isolate food only.
45    ∩ 15    20|ฝั่งรถอย่างเดียวเหลือ 35 − 15 = 20 รวมคนที่ใช้บริการเดียวได้ 45 + 20 = 65|Rides only has 35 − 15 = 20. Exactly one service covers 45 + 20 = 65 people.
100 − (45 + 15 + 20) = 20|คนในสองวงรวมกัน 80 คน นอกวงคืออีก 20 คนที่ไม่ใช้เลย|The union contains 80 people. The remaining 20 use neither.
อ่านคำถามก่อนบวกตัวเลข both คือส่วนกลาง either or both รวมส่วนกลาง exactly one ต้องข้ามส่วนกลาง|Both means the overlap. Either or both includes it. Exactly one excludes it.
---
ถ้าจ่ายสำเร็จต้องมีใบเสร็จ เห็นใบเสร็จแล้วสรุปอะไรได้|Payment guarantees a receipt. What does seeing a receipt prove?
P ⇒ R|P คือจ่ายสำเร็จ R คือมีใบเสร็จ กฎห้ามเกิดกรณีจ่ายแล้วไม่มีใบเสร็จเพียงกรณีเดียว|P means paid, R means receipt. The rule excludes just one case, payment without a receipt.
¬R ⇒ ¬P|ถ้าไม่มีใบเสร็จ จะจ่ายสำเร็จไม่ได้ เพราะจะขัดกับกฎ เรียกการกลับทางพร้อมปฏิเสธทั้งคู่ว่า contrapositive|No receipt rules out payment. Reversing the implication and negating both sides gives the contrapositive.
R ⇏ P|ถ้าระบบออกใบเสร็จให้รายการฟรีด้วย เราอาจเห็นใบเสร็จโดยไม่ได้จ่าย จึงยังสรุปไม่ได้|A free order might also generate a receipt. This counterexample prevents the reverse inference.
คำว่า must true ต้องจริงทุกกรณีที่กฎอนุญาต ลองสร้างตัวอย่างโต้แย้งสักหนึ่งกรณีก่อนเลือก|A must-be-true claim must hold in every allowed case. Try to construct one counterexample.
---
งาน A, B, C เข้ามาตามลำดับ ใครได้ออกก่อน|Jobs arrive A, B, C. Which leaves first?
Stack   [A B C] → pop C|นึกถึงจานซ้อนกัน push วางบนสุด pop หยิบจากบนสุด งาน Undo จึงใช้ Stack เพื่อย้อนสิ่งล่าสุดก่อน|Push places a plate on top and pop removes that plate. Undo uses this last-in, first-out order.
Queue   A ← [A B C] ← D|คิวรับงานใหม่ที่ท้ายด้วย enqueue และนำงานจากหัวด้วย dequeue จึงเหมาะกับงานพิมพ์ตามลำดับรับ|Enqueue at the back and dequeue at the front. A print queue preserves arrival order.
index   0  1  2  3  4 / data    C  –  –  A  B|คิววงกลมมี 5 ช่อง หัวอยู่ช่อง 3 มี 3 งาน A B C เมื่อถึงช่อง 4 ต้องวนไป 0 งาน D จึงลงช่อง (3 + 3) % 5 = 1|In a five-slot ring with front 3 and size 3, C wraps to 0. Insert D at (3 + 3) % 5 = 1.
front + size ชี้ช่องเขียนถัดไปเมื่อยังไม่เต็ม ส่วนตัวท้ายที่มีข้อมูลอยู่ที่ (front + size − 1) % capacity เมื่อคิวไม่ว่าง|For a nonempty queue the last occupied slot is (front + size − 1) % capacity. Check for a full queue before inserting.
---
ถ้าข้อมูลเพิ่มจาก 8 เป็น 16 งานเพิ่มแค่ไหน|What changes when input size grows from 8 to 16?
Θ(1)   1 → 1 / Θ(log₂ n)   3 → 4|อ่าน array ด้วยดัชนีที่รู้ใช้จำนวนขั้นคงที่ ส่วน Binary search บนข้อมูลเรียงแล้วทิ้งตัวเลือกครึ่งหนึ่งแต่ละรอบ ข้อมูลเพิ่มเท่าตัวจึงเพิ่มการแบ่งครึ่งอีกครั้ง|Direct array access takes constant work. Binary search discards half of a sorted range each round. Doubling the range adds one halving.
Θ(n)   8 → 16 / Θ(n²)   64 → 256|วนครบทุกตัวงานเพิ่มสองเท่า แต่ loop ซ้อนที่ทั้งสองชั้นเดินครบ n รอบจะเพิ่มสี่เท่า|One full scan doubles. Two nested full scans multiply the work by four.
3n² + 20n + 7 → Θ(n²)|Θ บอกอัตราการเติบโตที่ครอบทั้งบนและล่าง เมื่อ n โตมาก พจน์กำลังสองเป็นตัวกำหนด เลยตัดค่าคงที่กับพจน์เล็กกว่า|Theta gives a tight growth rate. For large n the quadratic term dominates constants and linear work.
Loop ต่อกันให้บวกจำนวนงาน Loop ซ้อนให้นับงานรวมทุกแถว ส่วน array ที่ขยายเท่าตัวอาจคัดลอก n ช่องครั้งหนึ่ง แต่เฉลี่ยระยะยาวต่อ append เป็น Θ(1)|Add consecutive loops and sum inner work across outer iterations. Doubling an array may copy n items once but gives amortized constant append time.
---
ร้าน A มีอาหาร 2 เมนูและรีวิว 3 รายการ ทำไม JOIN แล้วนับได้ 6|Shop A has two dishes and three reviews. Why does a join produce six rows?
D1 × R1 R2 R3 / D2 × R1 R2 R3|JOIN เอาแถวที่ตรงเงื่อนไขมาจับคู่ ถ้าเชื่อมแค่ shop_id ทุกเมนูจะตรงกับทุกรีวิวในร้าน จึงได้ 2 × 3 คู่|Joining only on shop_id pairs each dish with every review for that shop. That produces 2 × 3 matches.
COUNT(*) = 6 / COUNT(DISTINCT dish_id) = 2|COUNT(*) นับแถวที่ได้ทั้งหมด DISTINCT ตัดเมนูซ้ำ ถ้ามีร้าน B ไม่มีรีวิว ใช้ร้าน LEFT JOIN รีวิวเพื่อเก็บร้าน B ไว้ และ COUNT(review_id) จะได้ 0 สำหรับ B เมื่อรหัสรีวิวจริงไม่เป็น NULL|COUNT(*) counts output rows. DISTINCT removes repeated dishes. A shop LEFT JOIN reviews retains shop B with no matches. COUNT(review_id) skips its NULL placeholder.
WHERE paid = 1 / GROUP BY shop_id / HAVING COUNT(*) >= 3|ถ้าต้องการร้านที่มีออเดอร์ชำระแล้วอย่างน้อยสามครั้ง ให้เริ่มจากตาราง orders คัดแถวที่จ่ายก่อน รวมตามร้าน แล้วกรองกลุ่มที่มีครบสาม|For shops with at least three paid orders, start from orders, filter paid rows, group by shop and test each group count.
WHERE ตรวจแถวก่อนรวม ส่วน HAVING ตรวจกลุ่มหลังรวม อย่า SUM ยอดเงินหลัง JOIN แบบหนึ่งต่อหลายโดยไม่ตรวจว่าออเดอร์ถูกทำซ้ำหรือไม่|WHERE filters rows and HAVING filters groups. Check for duplicated orders before summing amounts after a one-to-many join.
---
เงินหายได้อย่างไรถ้าหักสำเร็จแต่โอนเข้าไม่สำเร็จ|What if a debit succeeds but the matching credit fails?
A = 100 · B = 20 / BEGIN → A = 70|โอน 30 จาก A ไป B ยอดรวมก่อนโอนคือ 120 ถ้าเก็บแค่ผลการหัก ยอดรวมจะเหลือ 90 จึงต้องรวมสองคำสั่งเป็น Transaction|Transfer 30 from A to B. The total should stay 120. A debit alone leaves 90, so group both writes into one transaction.
B ✕ → ROLLBACK / A = 100 · B = 20|Atomicity คือครบทุกคำสั่งหรือยกเลิกทั้งชุด ส่วน Consistency คือรักษากฎที่กำหนด เช่น ยอดรวมเท่าเดิม เมื่อเขียนตรรกะและข้อบังคับถูกต้อง|Atomicity rolls the whole transfer back on failure. Consistency preserves invariants such as the total when logic and constraints enforce them.
B ✓ → COMMIT / A = 70 · B = 50|Commit คือยืนยันผล Durability ทำให้ผลที่ยืนยันแล้วไม่หายเมื่อระบบล่ม ส่วน Isolation จัดการสิ่งที่งานพร้อมกันมองเห็นตามระดับที่เลือก|Commit finalizes changes. Durability keeps committed changes through a crash. Isolation controls what concurrent transactions may observe.
ถ้าสองคนอ่านสต็อก 10 แล้วต่างเขียน 9 จะหายหนึ่งการลด ใช้ UPDATE stock SET qty = qty − 1 WHERE qty > 0 แล้วตรวจจำนวนแถวที่เปลี่ยน|Two stale writes of 9 after reading 10 lose a decrement. Use a conditional atomic decrement and check how many rows changed.
---
ทำไมงานสองตัวในแอปเดียวกันแก้ข้อมูลชนกันได้|How can two tasks in one app overwrite each other?
Process → T1 stack + T2 stack / Shared heap → stock = 5|Process ให้พื้นที่หน่วยความจำกับโปรแกรม Thread คือทางเดินคำสั่ง แต่ละตัวมี stack ของฟังก์ชันตัวเอง แต่อ้างข้อมูลใน heap ร่วมกันได้|A process provides an address space. Each thread executes instructions with its own call stack and can reference shared heap objects.
T1 reads 5 → T2 reads 5 / T1 writes 4 → T2 writes 4|ถ้าแต่ละ thread ลด stock หนึ่งชิ้น ผลควรเป็น 3 แต่เขียนทับจนเหลือ 4 ผลขึ้นกับจังหวะเรียก race condition|Two decrements should leave 3. Interleaving reads and writes leaves 4 instead. Timing-dependent behaviour is a race condition.
lock → read → write → unlock|Mutex ให้เข้าแก้ช่วงสำคัญทีละ thread แต่ถ้า T1 ถือ A รอ B และ T2 ถือ B รอ A ทั้งคู่จะค้าง เรียก deadlock จึงควรล็อกตามลำดับเดียวกัน|A mutex admits one thread to a critical section. Holding A while waiting for B and vice versa can deadlock. Use consistent lock ordering.
อีกแบบที่เจอบ่อยคือโจทย์หน่วยความจำ Page คือชิ้นขนาดคงที่ ต้องปัดจำนวนหน้าขึ้นเสมอเมื่อมีเศษ เช่น 13 KiB บนหน้า 4 KiB ใช้ 4 หน้า|For memory sizing divide by the fixed page size and round up any fraction. A page-aligned 13 KiB region needs four 4 KiB pages.
---
เปิดหน้าร้าน ต้องโหลดเมนู 120 ms และรีวิว 80 ms|A shop page needs a 120 ms menu and 80 ms reviews
DNS → IP → TCP → HTTP|DNS ค้น IP จากชื่อโดเมน ตัวอย่าง HTTP/1.1 บน TCP จะสร้างช่องทางส่งข้อมูลก่อนขอหน้าเว็บ สมมติจากนี้เชื่อมต่อแล้วและเวลาแต่ละงานรวมไปกลับ|DNS resolves a domain. In HTTP/1.1 over TCP a connection carries the request. Assume an existing connection and that timings include round trips.
Menu 0–120 / Reviews 120–200|ถ้าต้องใช้ผลเมนูไปขอรีวิว จะเริ่มงานสองหลังงานแรกเสร็จ รวมเวลารอ 200 ms|If reviews depend on the menu result, the second call starts at 120 ms and finishes at 200 ms.
Menu 0–120 / Reviews 0–80|ถ้างานอิสระและทรัพยากรพอ เริ่มพร้อมกัน รีวิวเสร็จก่อน แต่หน้าที่ต้องการทั้งคู่พร้อมตอน 120 ms|With independent calls and enough capacity, start both at zero. Reviews finish first but the combined page waits until 120 ms.
201 สร้างสำเร็จ 404 ไม่พบทรัพยากร 500 ระบบภายในผิดพลาด ส่วน timeout คือยังไม่เห็นผลตอบกลับตามเวลา จึงยังไม่รู้ว่างานสำเร็จไหม|201 means created, 404 not found and 500 internal error. A timeout leaves the server outcome uncertain.
---
Cache เก็บได้สองรายการ อ่าน A, B, A, C แล้วอะไรหาย|A two-entry cache reads A, B, A, C. What disappears?
A → [ A · ] / B → [ A B ]|ถ้าหาไม่เจอเรียก miss ต้องไปอ่านจากต้นทางแล้วเก็บสำเนา วางตัวที่เพิ่งใช้ไว้ทางขวา ตอนนี้ A เก่าสุด|A miss fetches and stores a copy. Put the newest access on the right. A is now oldest.
A → [ B A ]|อ่าน A ซ้ำแล้วพบใน cache เรียก hit จึงไม่ต้องดึงใหม่ และเลื่อน A ไปขวาสุดเพราะเพิ่งใช้|A is a hit. Reuse the copy and move A to the recent end.
C → [ A C ]|C ยังไม่มีและพื้นที่เต็ม LRU ย่อจาก Least Recently Used เลือกทิ้ง B ที่ไม่ได้ใช้นานที่สุด ต่างจาก FIFO ที่ทิ้ง A ตามเวลาเข้า|C misses in a full cache. Least Recently Used evicts B. FIFO would evict A by insertion time.
ถ้า hit 80% ใช้ 1 ms และ miss ใช้รวม 11 ms เวลาเฉลี่ยคือ 0.8 × 1 + 0.2 × 11 = 3 ms ส่วน TTL คืออายุสำเนา ยาวขึ้นเสี่ยงอ่านข้อมูลเก่า|With 80% hits at 1 ms and misses costing 11 ms total, the mean is 3 ms. Longer time to live can increase stale reads.
---
ต้นไม้เดียวกันอ่านได้หลายลำดับ เริ่มที่ไหน|Where does a tree traversal start?
       8 /    3     10 / 1    6|เริ่มเรียกที่ root คือ 8 เสมอในตัวอย่างนี้ แต่เวลาจดค่าขึ้นกับกฎ BST เก็บค่าน้อยทางซ้าย มากทางขวาสำหรับ key ไม่ซ้ำ|Start the call at root 8. Visit order determines when to record it. A BST stores smaller distinct keys on the left and larger on the right.
Pre  8 3 1 6 10 / In   1 3 6 8 10 / Post 1 6 3 10 8|Pre จดรากก่อนลูก In จดระหว่างซ้ายขวา Post จดรากหลังลูก ทำกฎเดิมซ้ำทุกต้นย่อย จึงมีแค่ Inorder ของ BST ที่ได้ค่าเรียง|Pre records the root first, in between the subtrees, post last. Repeat recursively. Inorder yields sorted BST keys.
BFS  8 → 3,10 → 1,6|BFS ใช้ Queue อ่านทีละชั้น บนกราฟที่ทุกเส้นมีต้นทุนเท่ากันจะหาระยะสั้นสุดตามจำนวนเส้นได้ Tree ที่มี 5 จุดมี 4 เส้น|Breadth-first search uses a queue for each layer and minimizes hops in unweighted graphs. A five-node tree has four edges.
Max heap บังคับแค่แม่ไม่น้อยกว่าลูก ไม่รับประกันซ้ายเล็กขวาใหญ่ ใน array เริ่ม 0 ลูกอยู่ที่ 2i+1 และ 2i+2 ถ้าดัชนียังไม่เกินขอบ|A max heap orders each parent above its children, not left versus right. Check bounds for indices 2i+1 and 2i+2.
---
ทำไมตัวแปรชนิด Vehicle กลับคิดราคาแบบ Bike|Why does a Vehicle reference use a Bike fare?
Vehicle v = new Bike()|Class คือแบบพิมพ์ Object คือชิ้นที่สร้างจริง ตัวแปรประกาศเป็น Vehicle แต่สิ่งที่มันอ้างถึงคือ Bike ซึ่งสืบทอดจาก Vehicle|A class defines a blueprint, an object is an instance. The declared reference type is Vehicle. The actual object is a Bike subclass.
Vehicle.fee() → 50 / Bike.fee() → 30 / v.fee() → 30|เมื่อ method เป็น virtual และลูกเขียนทับ เรียก override ระบบเลือกตาม object จริง การเรียกชื่อเดียวกันแต่ทำงานต่างกันแบบนี้คือ polymorphism|Virtual dispatch chooses the override on the actual object. The same call supports different implementations, called polymorphism.
bike1.km = 5 · bike2.km = 7 / Bike.count = 2|ระยะทางของแต่ละคันแยกกัน แต่ static count เก็บร่วมกัน ถ้าเริ่ม 0 และสร้างแล้วเพิ่มครั้งละหนึ่ง ทั้งคู่จะเห็น 2|Each instance owns its distance. A shared static count starting at zero and incremented per construction reaches two for both.
Encapsulation จำกัดการแก้ข้อมูลผ่าน method ที่ตรวจเงื่อนไข ส่วน Strategy แยกวิธีคิดราคาเป็นวัตถุที่สลับได้ผ่านสัญญาการเรียกเดียวกัน|Encapsulation controls state changes through validated methods. Strategy swaps pricing algorithms behind one interface.
---
กดจ่ายซ้ำหลังเน็ตหลุด ทดสอบอย่างไรว่าไม่โดนเก็บสองรอบ|How do you test a payment retry after a disconnect?
1 ≤ amount ≤ 500 / 0 ✕   1 ✓   500 ✓   501 ✕|Unit test แยกทดสอบฟังก์ชันเดียว เช่น ตรวจยอด โดยลองตัวเลขทั้งในและนอกขอบ เพราะเครื่องหมาย < กับ ≤ ทำให้ผลต่างกันตรงขอบ|A unit test isolates amount validation. Try both sides of each boundary to catch a strict versus inclusive comparison.
POST #K → paid → timeout / retry #K → same payment|Idempotency คือทำซ้ำแล้วผลหลักเท่าเดิม ติดรหัสการจ่ายเดียวกันเพื่อให้ระบบจำผลเดิมและไม่สร้างรายการใหม่เมื่อส่งซ้ำ|Idempotency preserves the intended effect on retries. Reuse the same payment key so the server recognizes a previous success.
2 requests → 1 charge / database rows = 1|Integration test ตรวจ API กับฐานข้อมูลร่วมกัน ส่งซ้ำแล้วดูจำนวนรายการจริง ส่วน End-to-end ทดสอบตั้งแต่ผู้ใช้กดจนเห็นผล|An integration test checks the API and database together. Assert one persisted charge. End-to-end covers the user journey through confirmation.
ถ้าทดสอบแค่ข้อความบนจอ อาจไม่เห็นยอดที่บันทึกซ้ำ ต้องตรวจผลข้างเคียงและทดสอบคำขอที่มาพร้อมกันด้วย|A success screen alone cannot detect duplicate writes. Inspect side effects and test concurrent requests too.
---
Python · อ่านขอบเขต loop ก่อนคำนวณ|Python · Identify loop bounds before tracing
s = 0 / for i in range(2, 9, 3): /     s += i / print(s)|range(start, stop, step) เริ่มที่ 2 เพิ่มทีละ 3 และหยุดก่อน 9 ส่วน s += i คือใช้ค่า s เดิมบวก i แล้วเขียนกลับ|Start at 2, advance by 3 and stop before 9. The update adds i to the previous s and stores the result.
i   before   after / 2      0       2 / 5      2       7 / 8      7      15|จดตัวแปรที่เปลี่ยนทีละบรรทัด ค่า after ของรอบหนึ่งกลายเป็น before ของรอบต่อไป|Trace each changed variable. Each row’s output becomes the next row’s input.
i = 11 ≥ 9 → stop / print → 15|ค่า 11 ไม่ถูกนำมาบวกเพราะหลุดขอบแล้ว print อยู่นอก loop จึงพิมพ์แค่ผลสุดท้าย|11 is outside the range. The unindented print runs once after all iterations.
ถ้าเลื่อน print เข้าไปใน loop จะเห็น 2, 7, 15 ส่วน while ต้องตามดูด้วยว่าคำสั่งไหนเปลี่ยนตัวแปรจนเงื่อนไขเป็นเท็จ|Indenting print would show 2, 7, 15. With while, locate the update that eventually makes the condition false.
---
Python · ทำไมแก้ช่องเดียวแล้วเปลี่ยนสองแถว|Python · Why does one write change two rows?
a = [[0]] * 2 / a[0] ─┐ / a[1] ─┴→ [0]|การคูณ list ทำซ้ำทางอ้างอิงไปยัง list ชั้นใน ไม่ได้สร้างกล่องใหม่สองกล่อง|List repetition copies references to the inner list. Both slots point to one object.
a[0][0] = 7 / print(a) → [[7], [7]]|คำสั่งนี้เข้าไปเปลี่ยนข้อมูลข้างในกล่องร่วม เปิดดูผ่านแถวไหนจึงเห็น 7 เหมือนกัน|The mutation happens inside the shared object. Both rows show the updated value.
a[0] = [3] / print(a) → [[3], [7]]|ตอนนี้เปลี่ยนทางอ้างอิงเฉพาะช่องแรกไปยังกล่องใหม่ แถวสองยังชี้กล่องเดิม|Rebinding the first slot redirects it to a new list. The second still refers to the old list.
สร้างแถวแยกด้วย [[0] for _ in range(2)] ส่วน a[:] คัดลอกแค่ชั้นนอก ถ้าชั้นในแก้ไขได้ก็ยังแชร์กันได้|Use a comprehension to build independent rows. A slice like a[:] only copies the outer list.
---
Recursion · แยกช่วงเรียกลงกับช่วงคืนค่า|Recursion · Separate calls from returns
def f(n): /     if n <= 1: return 1 /     return n + f(n-2)|Base case คือจุดที่ไม่เรียกซ้ำ ในโจทย์นี้ทั้ง 0 และ 1 คืน 1 เขียนไว้ก่อนเพื่อกันเผลอคืนค่าตาม n|The base case stops further calls. Here both 0 and 1 return 1, even though their input values differ.
f(6) → 6 + f(4) / f(4) → 4 + f(2) / f(2) → 2 + f(0)|การเรียกหนึ่งครั้งเก็บงานที่ค้างอยู่ใน call stack ขณะนี้มี 6, 4, 2 รอผลจากด้านใน|Each call leaves a pending addition on the call stack. The values 6, 4 and 2 are waiting for the inner result.
f(0) = 1 / f(2) = 3 → f(4) = 7 → f(6) = 13|คืนค่าจากล่างขึ้นบน เริ่มที่ 1 แล้วบวก 2, 4, 6 ตามลำดับ มีการเรียกทั้งหมด 4 ครั้งรวมฐาน|Unwind from 1 by adding 2, 4 and 6. There were four calls including the base.
ถ้าโจทย์ถามจำนวนครั้ง อย่าตอบด้วยค่าที่คืน ฟังก์ชันที่เรียกสองกิ่งอาจคำนวณค่าเดิมหลายครั้งถ้าไม่เก็บผลไว้ใช้ซ้ำ|Call count differs from the returned value. Branching recursion can recompute a subproblem unless previous results are cached.
---
อ่านชนิดข้อมูลก่อนตีความเครื่องหมาย|Read the types before interpreting operators
C++   int x = 17; / x /5 = 3   x % 5 = 2|จำนวนเต็มหารจำนวนเต็มใน C++ ตัดส่วนทศนิยมเข้าหาศูนย์ ตรวจด้วย 17 = 5 × 3 + 2 เศษจึงเป็น 2|C++ integer division truncates toward zero. Reconstruct 17 as 5 × 3 + 2 to check the remainder.
Python   17 /5 = 3.4 / 17 // 5 = 3   −7 // 2 = −4|Python ใช้ // ปัดลงไปทางลบ จึงต่างจาก C++ เมื่อผลลบไม่ลงตัว เช่น C++ ได้ −3|Python floor division rounds down. For negative non-integers it differs from C++ truncation, which gives −3 for −7 divided by 2.
JS   "2" + 3 + 4 → "234" / JS   2 + 3 + "4" → "54"|บวกจากซ้ายไปขวา ถ้าถึงคู่ที่มี string จะต่อข้อความ บรรทัดสองบวกเลข 2 กับ 3 สำเร็จก่อนเจอข้อความ|Evaluate left to right. A string operand triggers concatenation here. In the second line numeric addition happens first.
เช็กวงเล็บและลำดับเครื่องหมายก่อนเสมอ เช่น "2" + (3 + 4) ได้ "27" เพราะวงเล็บบังคับให้บวกตัวเลขก่อน|Parentheses can change the operation. "2" + (3 + 4) produces "27" because numeric addition occurs first.
---
จากตำแหน่งใน array ไปจนถึงผลรวม|From array positions to a sum
index   0  1  2  3  4  5 / value   3  8  6  5  4  9|ดัชนีเริ่ม 0 ดังนั้นช่องที่ 1 มีค่า 8 ให้จดแถวดัชนีแยกจากแถวข้อมูลก่อน|Indices start at zero. Index 1 holds 8. Keep positions separate from values.
Python   a[1:6:2] / index   1 → 3 → 5 / value   8 → 5 → 9|เลือกตำแหน่งเริ่ม 1 เพิ่ม 2 ไม่รวมขอบ 6 การข้ามทีละสองไม่ได้แปลว่าเลือกเฉพาะเลขคู่|Select positions starting at 1 and advancing by two before 6. A stride of two says nothing about the parity of the values.
JS   [8,5,9].filter(x => x > 5) / [8,9].reduce((s,x) => s+x, 0) / 0 → 8 → 17|นำผลที่เลือกมาเป็น array ของ JavaScript จากนั้น filter ตัด 5 เพราะเงื่อนไขเข้มกว่า ≥ แล้ว reduce สะสมจาก 0|Using those values in JavaScript, filter removes 5 because the comparison is strict. Reduce accumulates from zero.
map เปลี่ยนแต่ละค่าและคงจำนวนสมาชิกใน array ปกติ filter อาจลดจำนวน ส่วน reduce รวมเป็นผลเดียวที่อาจเป็นเลขหรือ object|Map transforms each entry. Filter may shorten the array. Reduce combines entries into one result, which can itself be an object.
---
continue กับ break ใน loop ซ้อน|Continue and break inside nested loops
s = 0 / for i in [1,2]: /     for j in [1,2,3,4]: /         if j == 2: continue /         if j == 4: break /         s += i * j|ขีดเส้นใต้บรรทัดที่เปลี่ยนผลลัพธ์ แล้วหาเส้นทางที่ไปถึงบรรทัดนั้น มีแค่ j เท่ากับ 1 และ 3|Identify the line that changes the result. Only j = 1 and j = 3 reach it.
i = 1 / j = 1 ✓   2 ↷   3 ✓   4 ✕ / s = 0 + 1 + 3 = 4|j เป็น 2 ข้ามไป 3 ทันที พอเป็น 4 ออกจาก loop ของ j แต่ยังมีรอบ i ถัดไป|At 2 skip to the next iteration. At 4 leave the j loop. The outer loop still advances.
i = 2 / s = 4 + 2 + 6 = 12|รอบนอกเริ่มใหม่ j เริ่ม 1 อีกครั้ง แต่ s ไม่ได้ถูกตั้งศูนย์ใหม่เพราะประกาศไว้ด้านนอก|The inner loop restarts, but s was initialized outside both loops and retains 4.
ถ้าเปลี่ยน continue เป็น break ที่ j = 2 ทั้งสองรอบจะบวกได้แค่ j = 1 เหลือผลรวม 1 + 2 = 3|Replacing continue with break at 2 leaves only j = 1 for each outer iteration, giving 3.
---
JavaScript · ฟังก์ชันใน loop อ่านค่าเมื่อไร|JavaScript · When does a function inside a loop read its value?
const f = []; / for (var i=0; i<3; i++) /   f.push(() => i);|ลูกศรสร้างฟังก์ชันเก็บไว้ ยังไม่อ่านค่า i จนกว่าจะเรียก Closure คือฟังก์ชันที่เข้าถึงตัวแปรจากบริเวณที่สร้างได้|The arrow creates a function without reading i yet. A closure retains access to variables in its surrounding scope.
f[0] ─┐ / f[1] ─┼→ i = 3 / f[2] ─┘|var ในตัวอย่างนี้สร้างตัวแปรร่วมหนึ่งตัว ตอนจบ loop ค่าเป็น 3 เพราะเงื่อนไข i < 3 เพิ่งเป็นเท็จ|These functions share one var binding. The loop stops when i reaches 3 and the test fails.
f[0]() + f[2]() = 3 + 3 = 6 / let → 0 + 2 = 2|เรียกหลัง loop จึงได้ 3 ทั้งคู่ ถ้าประกาศ let ในหัว for จะได้ตัวแปรแยกในแต่ละรอบ|Invoking after the loop reads 3 twice. A let declaration in the for header creates a fresh binding per iteration.
ใน C++ ดูพารามิเตอร์ด้วย int x รับสำเนา ส่วน int& x อ้างตัวแปรจริง ลองวาดลูกศรว่าคำสั่งเขียนกลับไปช่องใด|In C++ int x receives a copy while int& x aliases the caller’s variable. Draw arrows to track which storage is updated.
---
ตามค่า Set เมื่อต้องนับเลขซ้ำ|Tracing a set while counting repeated values
seen = set() / s = 0 / for v in [2,3,2,2,3]: /     if v in seen: s += v /     seen.add(v)|ถามว่าเคยพบหรือยังก่อนใส่ค่าใหม่ Set ใช้เช็กสมาชิกโดยไม่เก็บจำนวนครั้งที่พบ|Test membership before insertion. A set tracks presence but does not record frequency.
v   seen after   s / 2   {2}          0 / 3   {2,3}        0 / 2   {2,3}        2|สองตัวแรกเป็นของใหม่ ตัวที่สามคือ 2 ที่เคยเห็นแล้วจึงเพิ่ม s ครั้งแรก|The first two values are new. The third value is the first repeat and adds 2.
v   seen after   s / 2   {2,3}        4 / 3   {2,3}        7|เลข 2 ตัวที่สี่ก็ยังเคยเห็น จึงบวกซ้ำอีก 2 แล้วบวก 3 ตัวท้าย|The fourth value is still a repeat, so add 2 again. The last 3 brings the total to 7.
ถ้าอยากบวกค่าซ้ำแต่ละชนิดเพียงครั้งเดียวต้องจำด้วยว่าบวกไปแล้วหรือยัง เช่น ใช้ Set อีกตัว ผลจะเป็น 2 + 3 = 5|To count each repeated value once, track which values already contributed with another set. That gives 5.
---
คนดูร้าน 200 คน ใส่ตะกร้า 80 จ่าย 40 ควรแก้ขั้นไหนก่อน|200 visitors, 80 carts, 40 buyers. Which step deserves investigation?
Views  ██████████ 200 / Cart   ████        80 / Paid   ██          40|นับคนไม่ซ้ำกลุ่มเดียวกันในช่วงเดียวกัน คนที่จ่ายต้องผ่านสองขั้นแรก ถ้านับจำนวนคลิกซ้ำจะเทียบกันไม่ได้|Use unique people from the same cohort and time window who moved through the stages in order. Repeated clicks distort the comparison.
80 ÷ 200 = 40% / 40 ÷ 80 = 50% / 40 ÷ 200 = 20%|จากคนดูไปตะกร้าใช้ 200 เป็นฐาน จากตะกร้าไปจ่ายใช้ 80 ถ้าถามตั้งแต่ต้นจนจบให้คูณ 40% กับ 50%|Use 200 for view-to-cart and 80 for cart-to-paid. Multiply the two rates for overall conversion.
200 − 80 = 120 / 80 − 40 = 40|หายมากสุดก่อนใส่ตะกร้า ลองดูค่าจัดส่งและเมนูหมดก่อน แต่ต้องตรวจสาเหตุจริงก่อนแก้|Most losses occur before the cart. Investigate availability and fees before choosing a fix.
ถ้าเพิ่มคนใส่ตะกร้า 20 คนแล้วอัตราจ่ายยัง 50% จะได้คนจ่ายเพิ่มเพียง 10 คน|Twenty extra carts at an unchanged 50% payment rate would yield ten extra buyers.
---
แบบใหม่ขายได้ดีขึ้นกี่เปอร์เซ็นต์|How much did the new design improve conversion?
A  40 ÷ 200 = 20% / B  75 ÷ 300 = 25%|จำนวนผู้ใช้ไม่เท่ากัน ต้องแปลงเป็นอัตราก่อน เทียบแค่ 75 กับ 40 จะปนผลจากขนาดกลุ่ม|Normalize unequal sample sizes. Raw sales mix conversion and audience size.
25% − 20% = 5 pp|ถ้าถาม percentage points ให้ลบตรง ๆ เทียบกับคน 100 คนแบบใหม่ได้เพิ่ม 5 คน|Percentage points measure the absolute gap, five extra buyers per hundred.
5 ÷ 20 = 25%|Relative lift เทียบส่วนต่างกับอัตราเดิม ถ้าคนเท่ากัน 200 คน คาดว่าจาก 40 เป็น 50 เพิ่มหนึ่งในสี่|Relative lift divides by the old rate. With 200 people each that means moving from 40 to 50.
ฐานเดิมเป็นศูนย์จะหารหา relative lift ไม่ได้ ควรรายงานส่วนต่างเป็นจุดเปอร์เซ็นต์|Relative lift is undefined at a zero baseline. Report the absolute gap instead.
---
ลูกค้ากลับมาใช้บริการวันไหน|Who returned on day seven?
D0 = 100 / D7 = 30 returning + 50 new|กำหนดกลุ่มคนสมัครวันแรกไว้ก่อน วันเจ็ดมีคนมาใหม่ 50 คนซึ่งอยู่นอกกลุ่ม|Freeze the signup cohort. Fifty new users on day seven are outside it.
D7 retention = 30 ÷ 100 = 30%|ใช้จำนวนที่กลับมาตรงวันเจ็ดหารกลุ่มเดิม ไม่หารด้วย 80 ซึ่งตอบอีกคำถามว่าคนวันนี้เป็นคนเก่ากี่คน|Divide by original signups. Dividing by 80 instead measures the mix of today's visitors.
A 30/100 · B 30/300 / 60 ÷ 400 = 15%|ถ้ารวมสองรุ่นที่ผ่านเจ็ดวันครบแล้ว ให้รวมจำนวนคนทั้งบนและล่าง ไม่เฉลี่ย 30% กับ 10% ตรง ๆ|Pool counts across mature cohorts. Averaging 30% and 10% equally would overweight the smaller group.
กลับมาตรงวันที่ 7 ต่างจากกลับมาสักครั้งภายใน 7 วัน คนที่กลับแค่วันที่ 2 ผ่านเฉพาะแบบหลัง|Returning on day seven differs from returning within seven days. A day-two-only return qualifies for the latter.
---
โปรโมชันเพิ่มออเดอร์แล้วคุ้มไหม|Do more orders make a promotion worthwhile?
60 − 35 = 25 THB|รายรับแพลตฟอร์ม 60 บาท หักต้นทุนผันแปรต่อรายการ 35 บาท เหลือส่วนช่วยจ่ายต้นทุนคงที่ 25 บาท|Revenue of 60 less variable cost of 35 leaves 25 per order toward fixed costs.
100 × 25 = 2500 / 140 × (25 − 10) = 2100|ก่อนโปรขาย 100 รายการ หลังโปรขาย 140 แต่ต้องจ่ายส่วนลดทุกออเดอร์ ผลรวมจึงลด 400 บาท|All 140 orders get a subsidy of 10, including existing demand. Total contribution falls by 400.
2500 ÷ 15 ≈ 166.67 → 167|หารเป้าหมายเดิมด้วยเงินที่เหลือต่อรายการ ต้องได้อย่างน้อย 167 ออเดอร์จึงเท่าเดิมหรือดีกว่า|Divide baseline contribution by the new unit amount. Round up to 167 orders to match or beat baseline.
ถ้าถาม CAC ให้หารค่าใช้จ่ายหาลูกค้าด้วยลูกค้าใหม่ ลูกค้าเดิมสั่งซ้ำไม่เพิ่มจำนวนคนใหม่|Customer acquisition cost divides acquisition spend by new customers. Repeat orders do not increase that count.
---
ลดขั้นตอนจ่ายเงินแล้วควรปล่อยให้ทุกคนใช้ไหม|Should a faster checkout ship to everyone?
Paid  20% → 24%|ตัววัดหลักคือสัดส่วนที่จ่ายสำเร็จ ดีขึ้น 4 จุด แต่ยังไม่รู้ว่าคนกดผิดมากขึ้นไหม|The primary metric improves four points. It does not capture accidental purchases.
Refunds  10/1000 → 36/1200 / 1% → 3%|ใช้สัดส่วนคืนเงินต่อออเดอร์เป็นตัวเฝ้าผลเสีย แม้จำนวนออเดอร์ต่างกันก็ยังเห็นว่าอัตราเพิ่มสามเท่า|Use refunds per order as a guardrail. Even adjusted for volume the rate tripled.
3% > 2% → pause|สมมติตกลงไว้ล่วงหน้าว่าเกิน 2% ต้องหยุด จึงชะลอขยายผลแล้วตรวจสาเหตุการคืนเงิน|With a pre-agreed 2% ceiling, pause expansion and investigate refund reasons.
จับคู่ผลลัพธ์กับผู้ได้รับผลกระทบ เช่น รวมเที่ยวส่งเพื่อลดระยะทาง ให้ดูส่งช้าต่อเที่ยวและรายได้สุทธิคนขับต่อชั่วโมงด้วย|For batched delivery, pair distance savings with late delivery rate and net rider earnings per hour.
---
เทียบปุ่มเดิมวันธรรมดากับปุ่มใหม่วันหยุดได้ไหม|Can weekday and weekend buttons be compared fairly?
A → Mon–Fri / B → Sat–Sun|วันกับหน้าตาปุ่มเปลี่ยนพร้อมกัน แยกไม่ได้ว่าคนสั่งมากขึ้นเพราะวันหยุดหรือเพราะปุ่ม|Day and design changed together. Either could explain the observed lift.
Users → 50% A + 50% B|สุ่มผู้ใช้ช่วงเดียวกัน ผูกกลุ่มเดิมกับบัญชีเพื่อให้เห็นปุ่มเดิมเสมอ กำหนดตัววัดและเวลาจบก่อนเริ่ม|Randomize concurrently, keep assignments stable by account, and define metrics and stopping rules upfront.
Δ = +2 pp / 95% CI [−1, +5] pp|ช่วงความเชื่อมั่นยังคร่อมศูนย์ จึงมีทั้งค่าที่แย่ลงและดีขึ้นซึ่งสอดคล้องกับข้อมูล ยังสรุปทิศทางไม่ได้|The confidence interval spans zero. Both harm and benefit remain compatible with the data.
ถ้าตั้งใจแบ่งครึ่งแต่ได้ 90 ต่อ 10 จากล้านคน ควรตรวจการสุ่มและการเก็บข้อมูลก่อนแปลผล|A 90/10 split across a million users in a planned 50/50 test warrants an assignment and logging audit.
---
ยอดจ่ายบน dashboard ลดทันทีหลังเปลี่ยนระบบเก็บข้อมูล|Paid events fell after an analytics migration
Dashboard 1000 → 700 / Bank      1000 → 1000|ตรวจแหล่งอิสระก่อน ยอดธนาคารคงที่ทำให้น่าสงสัยว่า event หาย แต่ยังไม่พิสูจน์|Check an independent source. Stable bank counts suggest missing events without proving it.
Android 500 → 500 / iOS     500 → 200|แยกตามระบบปฏิบัติการ พบว่าทั้ง 300 รายการหายจากฝั่ง iOS จึงไล่ดูรุ่นแอปต่อ|Segment by platform. All 300 missing events are on iOS. Narrow down by release next.
payment ID → event ID → report|เทียบรายการสำเร็จกับ log ทีละรหัส ดูว่าหายตอนส่ง บันทึก หรือกรองรายงาน ก่อนเปลี่ยนราคา|Match payment IDs through emission, storage and reporting to isolate loss before changing prices.
ถ้าคนบ่นว่าช้าแต่ค่ากลางคงที่ ลองดู p99 คือเวลาที่ราว 99% ของคำขอไม่เกิน แยกตามรุ่นเครื่อง|For slow-user complaints with a stable median, inspect p99 by device. About 99% of requests finish within that time.
---
ระบบจ่ายเงินหมดเวลา ควรลองหักซ้ำไหม|Payment timed out. Should you charge again?
Request #42 → ?|Timeout คือยังไม่รู้ผล ธนาคารอาจตัดเงินสำเร็จแต่ข้อความตอบกลับมาไม่ถึง|A timeout leaves the outcome unknown. The charge may have succeeded without a response.
#42 → check status → paid|ค้นสถานะด้วยรหัสเดิม ถ้าจ่ายแล้วแสดงผลเดิม ถ้ายังไม่ทราบให้แจ้งว่ารอตรวจสอบโดยไม่สร้างรายการใหม่|Look up the original ID. Show confirmed success or a pending state without creating another payment.
Duplicate confirmed → pause → reconcile|ถ้าพบตัดซ้ำจริง หยุดช่องทางที่เสียก่อน แล้วเทียบรายการ แก้ยอด และแจ้งผู้ได้รับผลกระทบ|For confirmed duplicates, contain the faulty path first, reconcile records, correct charges and communicate.
เมื่อไม่มีความเสียหายเร่งด่วนและจำนวนผู้ใช้เท่ากัน ค่อยเทียบผลต่อแรง เช่น ประหยัด 4 นาทีใช้ 2 วัน คุ้มกว่า 6 นาทีใช้ 6 วัน|For equally broad nonurgent improvements compare benefit per effort. Four minutes saved in two days beats six in six days.`.split('\n---\n').map(r=>r.split('\n').map(line=>line.split('|')))

// Independent scenarios inspired by the responsibilities in the role.
const roleCases=[
['System design',
'A queue absorbs short bursts by letting a worker finish slow tasks later. Keep the order itself durable before acknowledging success.',
'Queue คือที่พักงานระหว่างผู้รับคำขอกับ Worker ที่ดึงงานไปทำ เก็บออเดอร์ให้ถาวรก่อนตอบลูกค้า แล้วค่อยทำงานที่รอได้ เช่น ส่งแจ้งเตือน',
'App → API → DB + Outbox → Worker → Receipt',
'เที่ยงวันมีออเดอร์เข้ามาก แต่บริการส่งใบเสร็จช้า จะให้ลูกค้ารอไหม|At lunch the receipt service slows down. Should checkout wait?',
'POST /orders  ·  key K1|แอปส่งรหัสประจำคำสั่งซื้อ ถ้าเน็ตหลุดให้ส่งรหัสเดิม เซิร์ฟเวอร์จึงแยกการกดซ้ำจากการสั่งใหม่ได้|Reuse the operation key on retries. The API can distinguish a retry from a second purchase.',
'BEGIN → order + outbox → COMMIT|เขียนออเดอร์กับงานส่งใบเสร็จที่ยังรออยู่ใน Transaction เดียวกัน เรียกวิธีนี้ว่า Outbox ถ้าเขียนไม่ครบให้ย้อนทั้งคู่|An outbox stores the pending event in the same transaction as the order. Both writes commit or both roll back.',
'120/s in − 100/s out = +20/s|ถ้าคิวเริ่มว่างและอัตราคงที่ 30 วินาที จะค้าง 600 งาน ต้องเพิ่มกำลังประมวลผลหรือลดอัตรารับเข้า ถ้าต้นทางหลั่งไหลต่อเนื่อง|Starting empty, 30 seconds at these rates creates a backlog of 600. Sustained overload needs more capacity or admission control.',
'Worker อาจได้รับงานซ้ำหากทำเสร็จแล้วล่มก่อนแจ้งผล จึงใช้รหัสงานป้องกันการส่งซ้ำด้วย การต่อคิวอย่างเดียวไม่รับประกันทำครั้งเดียว|A worker can crash after sending but before acknowledging. Deduplicate by event ID at the destination. Queuing alone cannot guarantee one delivery.'],
['Release & reliability',
'An SLI measures service quality. An SLO sets a target over a time window. A canary exposes a small portion of traffic before a wider release.',
'SLI คือตัววัดคุณภาพจริง เช่น สัดส่วนคำขอสำเร็จ SLO คือเป้าที่ตั้งไว้ในช่วงเวลาหนึ่ง Canary คือการปล่อยรุ่นใหม่ให้ผู้ใช้บางส่วนก่อน',
'Tests → Canary → Compare → Rollback',
'ถ้าระบบรับงานของไรเดอร์เริ่มล้มเหลว ควรหยุดปล่อยเมื่อไร|When should a rider dispatch release stop?',
'99.9% × 10,000 = 9,990|สมมติตั้งเป้าสำเร็จ 99.9% ในหนึ่งวัน ถ้ามี 10,000 คำขอที่นับตามเกณฑ์ จะพลาดได้ 10 ครั้ง เรียกส่วนที่ยอมพลาดได้ว่า Error budget|For a daily 99.9% target over 10,000 eligible requests the error budget allows ten failures.',
'v1 = 0.1% errors · v2 = 4%|CI รันชุดทดสอบอัตโนมัติก่อนรวมโค้ด แต่ของจริงยังพลาดได้ ถ้ากติกาหยุดที่ 1% และกลุ่มทดสอบมีข้อมูลเพียงพอ ให้หยุดขยายรุ่นใหม่|Automated integration tests can miss production issues. With sufficient observations and a preset 1% stop threshold, halt expansion.',
'Rollback → check SLI → timeline|ย้อนรุ่นเมื่อทำได้อย่างปลอดภัย แล้วตรวจว่าผู้ใช้กดรับงานได้ตามปกติจริง จากนั้นเรียงเหตุการณ์และหาวิธีป้องกันซ้ำโดยไม่โทษบุคคล|Revert safely, confirm rider acceptance has recovered, then reconstruct events and improve safeguards in a blameless review.',
'ถ้าต้องเปลี่ยนฐานข้อมูล ให้เพิ่มคอลัมน์ใหม่แบบที่รุ่นเก่ายังทำงานได้ ย้ายข้อมูล ตรวจแล้วค่อยเอาโครงสร้างเก่าออก เพื่อให้ย้อนรุ่นได้|For database changes add compatible fields first. Backfill and verify before retiring old fields so older code can still run.'],
['Product discovery',
'Identify the affected user, the blocked task and the smallest change that can test your hypothesis. Measure success and a possible adverse effect.',
'เริ่มจากใครติดปัญหา เขาต้องการทำอะไร ตั้งสมมติฐาน แล้วเลือกการทดลองเล็กที่สุดที่บอกได้ว่าแก้ถูกจุดไหม พร้อมวัดผลเสียที่อาจตามมา',
'Observe → Hypothesis → Pilot → Measure',
'ร้านกดยกเลิกบ่อยช่วงเที่ยง ควรสร้างระบบทำนายสต็อกเลยไหม|Merchants cancel at noon. Should the team build a stock predictor immediately?',
'60 / 300 vs 20 / 400|ร้านกลุ่มเดิมยกเลิกช่วงเที่ยง 20% นอกช่วง 5% เจอช่วงที่มีปัญหาแล้ว แต่ยังแยกไม่ได้ว่าของหมดหรือทำไม่ทัน|For the same shops the rates are 20% at noon versus 5% otherwise. This locates the problem without identifying its cause.',
'POS logs + interviews → kitchen full|เทียบเหตุผลที่ร้านกดกับบันทึกขายหน้าร้านและถามร้านที่ได้รับผลกระทบ หากพบว่าครัวเต็ม การทำนายสต็อกก็ไม่ตรงปัญหา|Compare cancellation reasons with point-of-sale logs and interviews. If kitchen capacity is the issue, stock forecasting misses the need.',
'Pilot → pause for 15 min|ลองปุ่มหยุดรับชั่วคราวกับร้านกลุ่มเล็ก เทียบกับกลุ่มควบคุม ดูจำนวนส่งสำเร็จต่อร้านต่อช่วงและเวลาเปิดรับด้วย|Pilot a short pause against a control group. Track completed orders per shop per window and time accepting orders.',
'จำนวนยกเลิกอาจลดเพราะร้านปิดนานขึ้น หากส่งสำเร็จก็ลดลงด้วย ต้องทบทวนเป้าหมายก่อนขยายผล|Cancellations may fall because shops stay closed. If completions also fall, revisit the goal before expanding.'],
['Data quality & ML',
'Data drift means the input distribution has changed. Check the data pipeline and real prediction errors before attributing a problem to the model.',
'Data drift คือรูปแบบข้อมูลเข้าที่เปลี่ยนไป เช่น สัดส่วนงานไกลเพิ่มขึ้น ต้องเช็กทั้งทางส่งข้อมูลและผลทำนายจริงก่อนสรุปว่าโมเดลแย่ลง',
'Input → Validation → Prediction → Actual',
'แอปทายเวลาส่งคลาดเคลื่อนหลังอัปเดต จะตรวจอะไรเป็นอย่างแรก|Delivery estimates deteriorate after an update. Where do you start?',
'2.4 km → 2,400 m|ถ้าแอปเปลี่ยนหน่วยแต่ระบบยังตีความเป็นกิโลเมตร ค่าจะใหญ่เกินจริงพันเท่า ตรวจหน่วย ค่าว่าง และเวลาที่อัปเดตก่อนฝึกโมเดลใหม่|A unit mismatch inflates distance a thousandfold. Check units, missing fields and freshness before retraining.',
'Predicted 20, 30 · Actual 25, 27|วัด MAE หรือค่าเฉลี่ยขนาดความผิดพลาด เอา 5 กับ 3 บวกแล้วหารสองได้ 4 นาที ถ้าไม่ใช้ค่าสัมบูรณ์ ค่าบวกกับลบจะหักล้างกัน|Mean absolute error averages the magnitudes 5 and 3 to get four minutes. Signed errors could cancel.',
'Train Jan → Test Feb → A/B|ฝึกด้วยข้อมูลเก่า ทดสอบกับช่วงใหม่โดยใช้เฉพาะข้อมูลที่รู้ตอนทำนาย จากนั้นสุ่มกลุ่มทดลองจริงเพื่อดูผลต่อการยกเลิกและความตรงเวลา|Train on earlier records and evaluate on later ones using only information available at prediction time. Then test effects on cancellations and timeliness.',
'ถ้าข้อมูลเข้าต่างไปแต่ความคลาดเคลื่อนคงเดิม ยังไม่มีหลักฐานพอว่าโมเดลแย่ลง ให้แยกดูตามพื้นที่และช่วงเวลา|An input shift alone does not prove lower accuracy. Check errors by area and time.']
]
for(const row of roleCases){
 lessons.push(row.slice(0,4))
 casesByTopic.push(row.slice(4).map(line=>line.split('|')))
}
