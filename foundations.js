// Thai and English teaching pairs, with one short prediction before each lab.
const firstSteps = `ทายตัวถัดไปจากสิ่งที่เปลี่ยน|Predict the next term
ร้านแจกแต้มสะสม ยอดหลังซื้อแต่ละครั้งเป็น 4, 7, 10, 13 เลขแต่ละตัวคือยอดรวม สิ่งที่อยากรู้คือร้านเพิ่มให้ครั้งละเท่าไร|A loyalty balance reads 4, 7, 10, 13 after successive purchases. Each number is a total. What does each purchase add?
4 → +3 → 7 → +3 → 10 → +3 → 13
เอาตัวหลังลบตัวหน้า เรียกผลที่ได้ว่า “ผลต่าง” ถ้าผลต่างคงที่ให้บวกต่อ ถ้าเลขโตเร็วลองหารตัวหลังด้วยตัวหน้าที่ไม่เป็นศูนย์เพื่อหาอัตราส่วน|Subtract adjacent terms to get differences. If they stay constant, keep adding. For rapid growth, divide by the previous nonzero term to look for a constant ratio.
ถ้าเป็น 3, 6, 12, 24 และใช้ตัวคูณเดิม ตัวถัดไปคืออะไร|With a constant multiplier, what follows 3, 6, 12, 24?
48 เพราะ 6 ÷ 3, 12 ÷ 6 และ 24 ÷ 12 ได้ 2 ทุกคู่ จึงคูณ 24 ด้วย 2|48. Every ratio is two, so double 24. Adding the last gap again would break that rule.
---
รู้ก่อนว่าอะไรคือ 100%|Identify the whole
คำว่า 20% อ่านว่า 20 ส่วนจาก 100 ส่วน ถ้าค่าสินค้า 300 บาท นึกว่ามีเงิน 100 บาทสามกอง ลดกองละ 20 บาทจึงลดทั้งหมด 60 บาท|20% means 20 out of 100. Think of 300 as three piles of 100. Saving 20 from each pile saves 60 in total.
300 × 20 ÷ 100 = 60 → 300 − 60 = 240
ราคาเต็มคือฐาน ส่วนลดคือจำนวนที่เอาออก ราคาสุทธิคือจำนวนที่เหลือ ถ้าโจทย์ถามว่า “ลดไปกี่เปอร์เซ็นต์” ให้เอาจำนวนที่ลดหารฐานเดิมแล้วคูณ 100|The original price is the base. The discount is the amount removed. To recover the discount percentage, divide the amount removed by the original base and multiply by 100.
ลดจาก 80 เหลือ 60 บาท ลด 20% ใช่ไหม|Is a drop from 80 to 60 a 20% discount?
ลด 20 บาท แต่คิดเป็น 20 ÷ 80 = 1/4 หรือ 25% ถ้าลด 20% จริงจะเหลือ 64 บาท|It saves 20, which is a quarter of 80, or 25%. A 20% discount would leave 64.
---
งานต่อเวลา กับเวลาต่องาน|Jobs per hour or hours per job?
ถ้าแพ็กได้ 12 กล่องใน 3 ชั่วโมง ลองแบ่ง 12 กล่องเป็น 3 กองเท่า ๆ กัน หนึ่งกองคืองานเฉลี่ยในหนึ่งชั่วโมง|Packing 12 boxes in three hours is like splitting 12 into three equal groups. One group gives the average output per hour.
12 ÷ 3 = 4 / h → 60 ÷ 4 = 15 min
อัตรา 4 กล่องต่อชั่วโมงบอกความเร็ว ส่วน 15 นาทีต่อกล่องบอกเวลาที่ใช้หนึ่งชิ้น ก่อนรวมงานหลายคนต้องเปลี่ยนให้ทุกคนใช้หน่วยเวลาเดียวกัน|Four boxes per hour describes output. Fifteen minutes per box describes time per unit. Convert rates to a common time unit before adding them.
สองคนทำได้คนละ 4 กล่องต่อชั่วโมง ทำพร้อมกันครึ่งชั่วโมงได้กี่กล่อง|Two people each pack four boxes per hour. How many in half an hour?
คนละ 2 รวม 4 กล่อง เพราะเวลาลดครึ่งหนึ่ง งานที่ทำได้ด้วยอัตราเดิมก็ลดครึ่งหนึ่ง|Four boxes. Each packs two in half the time at the same rate.
---
นับทางที่เป็นไปได้ให้ครบ|Count possible outcomes
ถุงมีลูกบอลแดง 1 และฟ้า 3 ทุกลูกมีโอกาสถูกหยิบเท่ากัน แม้จะมีสองสี แต่ละสีมีจำนวนลูกไม่เท่ากัน โอกาสได้แดงจึงเป็น 1 จาก 4|A bag has one red ball and three blue balls. Each ball is equally likely. Two colours do not imply equal chances because one colour has more balls.
R · B · B · B → P(R) = 1/4 = 25%
P คือโอกาสเกิดเหตุการณ์ มีค่าตั้งแต่ 0 ถึง 1 ถ้าทุกทางมีโอกาสเท่ากัน ให้นับทางที่ต้องการหารทางทั้งหมด การหยิบโดยไม่คืนเปลี่ยนจำนวนทางของครั้งถัดไป|P denotes probability from zero to one. For equally likely outcomes divide favourable cases by all cases. Drawing without replacement changes the next sample space.
หยิบฟ้าออกหนึ่งลูกแล้วไม่คืน ครั้งต่อไปโอกาสได้แดงเท่าไร|After drawing one blue without replacement, what is the chance of red?
เหลือแดง 1 ฟ้า 2 จากทั้งหมด 3 ลูก จึงเป็น 1/3 ถ้าคืนลูกฟ้าจะกลับเป็น 1/4|One red and two blue remain. That gives 1/3. Replacing the blue would restore 1/4.
---
คนเดียวมีชื่ออยู่สองกลุ่มได้|One person can belong to both groups
Set คือกลุ่มที่นับสมาชิกแต่ละคนครั้งเดียว สมมติร้าน A มีลูกค้าเมย์กับบี ร้าน B มีบีกับซี ถ้าเอาจำนวนมาบวกจะนับบีสองครั้ง|A set counts each member once. Shop A serves May and Bee. Shop B serves Bee and Cee. Adding the two headcounts counts Bee twice.
A {May, Bee} → A ∩ B {Bee} → B {Bee, Cee}
∩ คือคนที่อยู่ทั้งคู่ เรียกว่า Intersection ส่วน ∪ คือคนที่อยู่ในอย่างน้อยหนึ่งกลุ่ม เรียกว่า Union รวมสองร้านจึงมีลูกค้าจริง 3 คน|Intersection means membership in both groups. Union means membership in at least one. These shops serve three distinct people.
ถ้าถาม exactly one ต้องนับใครบ้าง|Who belongs to exactly one shop?
เมย์กับซี รวม 2 คน บีอยู่ทั้งสองร้านจึงไม่เข้าเงื่อนไข|May and Cee. Bee belongs to both, so Bee does not count.
---
แยกสิ่งที่แน่ใจออกจากสิ่งที่อาจจริง|Certainty versus possibility
สมมติกฎว่า “ถ้าฝนตก ถนนจะเปียก” คำว่า ถ้า บอกเงื่อนไข ลูกศรชี้จากเงื่อนไขไปผลที่กฎรับประกัน|Assume rain guarantees a wet road. The arrow points from the condition to the guaranteed outcome.
Rain ⇒ Wet → ¬Wet ⇒ ¬Rain
¬ อ่านว่า ไม่ ถ้าถนนแห้ง ฝนจะตกตามกฎนี้ไม่ได้ แต่ถ้าถนนเปียก อาจมีรถฉีดน้ำผ่านก็ได้ แค่หาสาเหตุอื่นได้หนึ่งกรณีก็พอหักล้างคำว่า “ต้อง”|The sign ¬ means not. A dry road rules out rain under this rule. A wet road could come from a sprinkler. One possible alternative defeats a claim of necessity.
รู้ว่าไม่ตก สรุปได้ไหมว่าถนนแห้ง|Does no rain guarantee a dry road?
ไม่ได้ กฎรับประกันผลเฉพาะตอนมีฝน ตอนฝนไม่ตกถนนจะเปียกหรือแห้งก็ได้|No. The rule only constrains rainy cases. Without rain the road may be wet or dry.
---
กองจานกับแถวรออาหาร|A plate stack and a line at a counter
วางจาน A แล้วซ้อน B และ C จะหยิบได้ทันทีแค่ C เพราะอยู่บนสุด ในแถวลูกค้า A มาก่อน B กับ C จึงเป็นคนแรกที่ได้อาหาร ความต่างอยู่ที่กติกาว่าใครออกก่อน|Stack plates A, B and C. C is easiest to lift because it sits on top. In a waiting line A arrived first and gets served first. The removal rule changes the result.
A → B → C → Stack pops C · Queue serves A
Stack ใช้ Push วางเพิ่มและ Pop หยิบออกที่ปลายเดียว เรียก LIFO ส่วน Queue ใช้ Enqueue ต่อท้ายและ Dequeue นำหัวออก เรียก FIFO ดูค่าอย่างเดียวด้วย Peek จะยังไม่ลบของ|Stack pushes and pops at one end, last in first out. Queue adds at the back and removes from the front, first in first out. Peek only inspects the next item.
นำออกจากทั้งคู่หนึ่งครั้งแล้วเพิ่ม D ถ้านำออกอีกครั้งจะได้อะไร|Remove once from each, add D and remove again. What comes out?
Stack เหลือ A B ก่อนวาง D จึงหยิบ D ส่วน Queue เหลือ B C พอ D ต่อท้าย คนแรกยังเป็น B ลองทำตามภาพข้างล่างด้วยปุ่มนำออกทั้งคู่|The stack holds A B then D, so D comes off. The queue holds B C then D, so B leaves first.
---
ถ้าข้อมูลเพิ่ม งานจะเพิ่มตามแค่ไหน|How does work grow as input grows?
สมมติหารหัสร้านหนึ่งร้านในสมุด n หน้า n คือขนาดข้อมูล ถ้ารู้เลขหน้าอยู่แล้วก็เปิดได้เลย ถ้าต้องเปิดดูทุกหน้าอาจต้องดูครบ n ครั้ง|Let n be the number of pages in a shop directory. Knowing the exact page takes one lookup. Searching page by page can take n checks.
8 → 4 → 2 → 1
ถ้าเรียงตามรหัส ลองเปิดกลางเล่มแล้วตัดครึ่งที่เป็นไปไม่ได้ การหารสองจาก 8 จนเหลือ 1 ใช้ 3 รอบ จึงเขียน log₂ 8 = 3 เพราะ 2 × 2 × 2 = 8|In sorted order a middle check can discard half the range. Three halvings take eight to one. We write log₂ 8 = 3 because multiplying three twos gives eight.
ถ้ามี 16 หน้า ต้องแบ่งครึ่งกี่ครั้งเพื่อเหลือหน้าเดียว|How many halvings reduce sixteen pages to one?
4 ครั้ง ตามเส้น 16 → 8 → 4 → 2 → 1 นี่นับจำนวนครั้งที่แบ่งครึ่ง ไม่รวมการเปิดตรวจหน้าสุดท้าย|Four halvings. The sequence is 16, 8, 4, 2, 1. A final equality check is separate.
---
อ่านตารางให้เป็นก่อนเขียน SQL|Read the table before the query
ฐานข้อมูลเก็บข้อมูลเป็นตาราง แต่ละแถวคือหนึ่งรายการ แต่ละคอลัมน์บอกเรื่องหนึ่ง เช่น รหัสลูกค้า ในตารางออเดอร์ ลูกค้าคนเดิมจึงปรากฏหลายแถวได้|A database table stores records in rows and attributes in columns. A customer can appear in multiple rows if each row represents one order.
Order 1 · May → Order 2 · May → Order 3 · Bee
SQL คือภาษาที่ใช้ถามฐานข้อมูล SELECT บอกว่าอยากได้อะไร FROM บอกว่าจากตารางไหน WHERE เลือกแถวที่ตรงเงื่อนไข COUNT(*) นับทุกแถวที่ผ่าน|SQL is a language for querying data. SELECT states what to return, FROM identifies the table, WHERE keeps matching rows and COUNT(*) counts those rows.
SELECT COUNT(*) FROM orders WHERE customer = 'May' ได้เท่าไร|What does SELECT COUNT(*) FROM orders WHERE customer = 'May' return?
2 เพราะเหลือออเดอร์ 1 กับ 2 แม้เป็นลูกค้าคนเดียว ถ้าต้องการนับคนให้ใช้ COUNT(DISTINCT customer)|Two orders match. To count unique people use COUNT(DISTINCT customer).
---
ถ้าเพิ่มแต้มให้เพื่อนไม่ได้ ต้องทำอย่างไรกับแต้มที่หักไป|What happens to a failed points transfer?
สมมติย้ายแต้ม 10 คะแนนจากกระเป๋า A ไป B ระบบต้องหักแล้วเพิ่ม ถ้าไฟดับตรงกลาง คะแนนอาจหาย จึงจับคำสั่งที่ต้องไปด้วยกันเป็นชุดเรียกว่า Transaction|Moving ten points requires subtracting from A and adding to B. A crash in between could lose points. A transaction groups the changes into one unit.
A 30 · B 0 → A 20 · B 0 → A 20 · B 10
BEGIN เปิดชุดงาน COMMIT ยืนยันผลเมื่อครบ ROLLBACK ย้อนผลที่ยังไม่ยืนยัน คิดเหมือนเก็บฉบับร่างก่อนกดบันทึก กฎสำคัญคือโอนแล้วคะแนนรวมต้องยังเป็น 30|BEGIN starts the work. COMMIT finalizes it. ROLLBACK cancels uncommitted changes. The invariant here is a combined balance of thirty.
ถ้าเพิ่มเข้า B ไม่สำเร็จแล้ว rollback ทั้งชุด A ควรเหลือเท่าไร|If the credit fails and the transaction rolls back, what remains in A?
30 เพราะต้องยกเลิกการหัก 10 ด้วย ไม่เช่นนั้นคะแนนรวมจะลดทั้งที่ไม่มีการใช้แต้ม|Thirty. Undo the debit too, or points would disappear without being spent.
---
โปรแกรมเดียวทำไมเหมือนทำหลายงานพร้อมกัน|How can one app handle many tasks?
เวลาสั่งอาหาร คุณยังเลื่อนเมนูได้ระหว่างรอรูปโหลด ระบบปฏิบัติการหรือ OS จัดเวลา CPU ซึ่งเป็นส่วนที่ทำตามคำสั่ง ให้หลายงานมีโอกาสเดินต่อ|You can scroll while images load. The operating system schedules work on the CPU, the part that executes instructions.
CPU 1 → A → B → A → B
หนึ่งแกนสลับงานเร็ว ๆ ได้ เรียกว่า concurrency เมื่องานทำพร้อมกันจริงบนหลายแกนเรียก parallelism บนแกนเดียวช่วงที่ A รอเครือข่าย B อาจใช้ CPU ได้|Concurrency allows tasks to make progress by interleaving. Parallelism runs work simultaneously. On one core, B can run while A waits for the network.
งานใช้ CPU ล้วน 2 งาน งานละ 3 ms มีแกนเดียว ไม่คิดเวลาสลับ จะเสร็จครบเร็วสุดเมื่อไร|Two CPU-only tasks each need 3 ms. On one core with no overhead, when can both finish?
6 ms เพราะต้องใช้เวลาแกนเดียวรวม 3 + 3 แม้จะสลับไปมา|Six milliseconds. Switching order cannot remove the six milliseconds of CPU work.
---
จากแตะเมนูไปถึงข้อมูลบนหน้าจอ|From a tap to a response
มือถือเป็น Client หรือผู้ขอข้อมูล ส่วน Server คือระบบที่ตอบกลับ สิ่งที่ส่งไปเรียก Request สิ่งที่ได้คืนเรียก Response ระหว่างทางมีทั้งเวลาเดินทางและเวลาประมวลผล|The phone is the client. It sends a request to a server and receives a response. Waiting includes travel and processing.
App → 20 ms → Server 10 ms → 20 ms → App
Round trip คือเวลาเดินทางไปและกลับรวมกัน ตัวอย่างนี้ 40 ms ส่วน Latency ที่ผู้ใช้รอในตัวอย่างรวมเวลาประมวลผลอีก 10 ms เป็น 50 ms หนึ่งวินาทีมี 1,000 ms|Round-trip travel takes 40 ms here. Adding 10 ms of server work gives a user wait of 50 ms. A second has 1,000 milliseconds.
ถ้าโจทย์ให้ round trip 40 ms มาแล้ว ต้องคูณสองไหม|Should a given 40 ms round trip be doubled?
ไม่ต้อง เพราะรวมไปและกลับแล้ว คูณสองเฉพาะเมื่อรู้เวลาเที่ยวเดียวและสมมติว่าขากลับเท่ากัน|No. Both directions are included. Double a one-way time only if the return trip is assumed equal.
---
ทำไมเปิดร้านเดิมรอบสองเร็วกว่ารอบแรก|Why might a second visit load faster?
ลองนึกถึงโต๊ะที่วางหนังสือได้สองเล่ม หยิบเล่มบนโต๊ะใช้เวลาแป๊บเดียว แต่ถ้าไม่มีต้องเดินไปชั้น โต๊ะคือ Cache ชั้นหนังสือคือแหล่งข้อมูลต้นทาง|Imagine a desk with room for two books. Taking a book from the desk is quick. Missing books require a trip to the shelf. The desk acts as a cache.
A · B → read A → B · A
เจอของบนโต๊ะเรียก Hit หาไม่เจอเรียก Miss ถ้าโต๊ะเต็มต้องเลือกหนึ่งเล่มคืน วิธี LRU ดูว่าเล่มไหนไม่ได้เปิดนานที่สุด ในภาพนี้ซ้ายคือเก่า ขวาคือเพิ่งใช้|A hit finds a local copy. A miss requires a fetch. When full, LRU removes the least recently used item. Here the left end is oldest.
ถ้าอ่าน A ซ้ำแล้วหยิบ C มา ต้องคืนหนังสือเล่มไหน|After rereading A, which book leaves to make room for C?
คืน B แม้เอา A เข้ามาก่อน เพราะเพิ่งเปิด A อ่าน ถ้าดูเวลาที่เข้ามาอย่างเดียวจะกลายเป็น FIFO|Return B. Reading A refreshed its position. Using arrival time alone would be FIFO.
---
เริ่มที่ราก แต่ทำไมคำตอบตัวแรกอยู่ซ้ายสุด|Why can traversal start at the root yet print the leftmost value first?
Tree คือจุดข้อมูลที่เชื่อมเป็นชั้น แต่ละจุดเรียก Node จุดบนสุดคือ Root จุดที่ต่อออกไปข้างล่างเรียก Child จุดที่ไม่มีลูกคือ Leaf ใน Binary Tree แต่ละจุดมีลูกได้ไม่เกินสองตัว|A tree links data points called nodes. The top is the root. Nodes below a parent are children. A leaf has no children. A binary tree allows up to two children per node.
Root 8 → Left 3 · Right 10 → 3 has children 1, 6
การเดินไปถึงจุดหนึ่งกับการจดค่านั้นเป็นคนละการกระทำ Inorder สั่งให้ไปจัดการฝั่งซ้ายก่อน ถ้าจุดนั้นยังมีลูกซ้ายก็ใช้กฎเดิมต่อจนไม่มีให้ลงแล้ว|Reaching a node and recording it are separate actions. Inorder visits the left subtree first. Repeat that instruction at each node until there is no left child.
จาก 8 ลง 3 ลง 1 แล้ว Inorder จดสองตัวแรกเป็นอะไร|After descending from 8 to 3 to 1, what are the first two inorder outputs?
จด 1 แล้วกลับมาจด 3 ก่อนจะไป 6 ถ้าต้องการให้ 8 ออกก่อนให้เลือก Preorder แล้วลองกด Play เทียบกัน|Record 1, return to record 3, then move to 6. Select preorder to see 8 recorded first.
---
แบบพิมพ์กับของที่สร้างจริง|Blueprints and instances
แบบฟอร์มออเดอร์เปล่าเปรียบเป็น Class เมื่อกรอกข้อมูลของแต่ละคนจะได้ Object คนละใบ แต่ละใบมีช่องข้อมูลเรียก Field เช่น ราคา และมีคำสั่งเรียกใช้เรียก Method เช่น คำนวณยอด|An order template is a class. Each completed order is an object. A field stores data such as price. A method performs an action such as calculating a total.
Order → A.price = 50 → B.price = 80
เวลาอ่าน A.price ให้เริ่มจากของชิ้นไหน แล้วดูว่าขอข้อมูลช่องไหน ถ้ามีวงเล็บอย่าง A.total() คือให้เรียกทำงานเพื่อหาผล|Read A.price as the price belonging to A. Parentheses in A.total() ask the object to run a method.
ถ้าแก้ A.price เป็น 60 ราคาของ B จะเปลี่ยนไหม|Does setting A.price to 60 change B?
ไม่เปลี่ยนเมื่อเป็นคนละ object ที่มีช่องราคาของตัวเอง B ยังเป็น 80|No. Separate objects with their own price fields keep separate values. B stays at 80.
---
แอปสองส่วนคุยกันอย่างไร|How do programs communicate?
ลองนึกถึงใบสั่งอาหารที่มีช่องชื่อเมนูกับจำนวน API คือข้อตกลงว่าฝั่งหนึ่งส่งคำขอรูปแบบไหนได้บ้างและจะได้อะไรกลับ อีกฝั่งทำงานเบื้องหลังอย่างไรเป็นเรื่องภายใน|An API is an agreement about requests and responses. Like a restaurant order slip, it specifies the required details without exposing how the kitchen works.
POST /orders → item = tea · qty = 2 → order ID 42
POST ในตัวอย่างนี้ส่งคำขอสร้างออเดอร์ ID คือรหัสที่ใช้ค้นรายการเดิม การทดสอบเริ่มจากกำหนดผลที่ควรเกิด แล้วเปรียบเทียบกับผลจริง|Here POST requests a new order. Its ID identifies the result. A test defines the expected outcome and compares it with what actually happened.
ถ้าสั่งได้ 1 ถึง 10 แก้ว การลองแค่ 5 แก้วพอไหม|If 1 through 10 cups are allowed, is testing just 5 enough?
ยังพลาดข้อผิดพลาดตรงขอบได้ ลอง 0, 1, 10, 11 เพื่อดูว่ารับค่าขอบและปฏิเสธค่าที่เลยขอบถูกต้อง|Try 0, 1, 10 and 11. A middle value cannot expose a boundary that incorrectly rejects ten.
---
ตัวแปรคือช่องจดค่า ลูปคือทำซ้ำ|Variables hold values and loops repeat work
อ่าน s = 0 ว่าเก็บเลข 0 ในช่องชื่อ s ส่วน s = s + 2 ให้อ่านขวาก่อน หยิบค่าเก่ามาบวก 2 แล้วเขียนกลับช่องเดิม|Read s = 0 as storing zero under the name s. In s = s + 2 evaluate the right side first and replace the old value.
s = 0 → s += 2 → s = 2 → s += 2 → s = 4
for ให้ทำชุดคำสั่งซ้ำ ตัวแปร i รับค่าของแต่ละรอบ ส่วน s ใช้จำผลรวมที่ผ่านมา คำสั่งที่ย่อหน้าเข้าไปใน Python คือส่วนที่ทำซ้ำ|A for loop repeats a block. The loop variable i gets the current value. A separate s can retain a running sum. Indentation marks the Python loop body.
ถ้าเริ่ม s = 5 แล้วทำ s += 2 สามครั้ง จะพิมพ์อะไรหลังจบ|Start at 5 and add 2 three times. What prints after the loop?
11 เพราะค่าเดินจาก 5 ไป 7 ไป 9 ไป 11 ถ้าตั้ง s = 5 ใหม่ในทุกรอบ จะจบแค่ 7|Eleven. The values are 5, 7, 9 and 11. Resetting s to 5 inside every round would give only 7.
---
สองชื่ออาจชี้ของชิ้นเดียวกัน|Two names can share one object
ลองนึกว่ามีสมุดหนึ่งเล่มกับป้ายชื่อสองแผ่น เขียนผ่านป้ายไหนก็เปลี่ยนสมุดเล่มเดียวกัน Reference คือทางที่ใช้ไปหาของจริง|Imagine two labels on one notebook. Writing through either label changes the same pages. A reference leads to the underlying object.
a = [4, 7] → b = a → b[0] = 9
ใน Python รายการในวงเล็บเหลี่ยมเรียกว่า list ช่องแรกใช้หมายเลข 0 เมื่อสั่ง b = a จึงยังมี list แค่ชุดเดียว การเปลี่ยน b[0] คือเขียนที่ช่องแรกของชุดนั้น|A Python list stores items at positions starting from zero. Assigning b = a keeps a single list. Updating b[0] writes into its first slot.
เปิดดู a จะเห็นอะไรหลังจากนั้น|What does a contain now?
[9, 7] เพราะสองชื่อชี้ชุดเดียว ถ้าต้องการแยก list ตัวเลขนี้ตั้งแต่แรกให้ใช้ b = a.copy()|Both point to [9, 7]. For this flat list of numbers use b = a.copy() before editing to make an independent list.
---
เรียกงานเดิมกับปัญหาที่เล็กลง|Solve a smaller version of the same problem
สมมติอยากรวม 1 ถึง 3 คุณเก็บ 3 ไว้ก่อนแล้วขอให้คนถัดไปหาผลรวม 1 ถึง 2 เขาเก็บ 2 แล้วถามคนที่รู้คำตอบของ 1|To sum one through three, hold three and ask someone for the sum through two. They hold two and ask for the sum through one.
sum(3) → 3 + sum(2) → 3 + 2 + sum(1)
ฟังก์ชันคือชุดคำสั่งมีชื่อ เลขในวงเล็บคือข้อมูลที่ส่งให้ return คือส่งผลกลับ ถ้าฟังก์ชันเรียกตัวเองเรียก Recursion ต้องมีกรณีที่ตอบได้ทันทีและแต่ละรอบต้องเข้าใกล้กรณีนั้น|A function names a task. The argument is the input. Return sends a result back. Recursion calls the same function with a smaller task until a directly solvable base case.
ถ้า sum(1) คืน 1 แล้ว sum(2) กับ sum(3) คืนอะไร|If sum(1) returns 1, what do sum(2) and sum(3) return?
sum(2) คืน 2 + 1 = 3 จากนั้น sum(3) คืน 3 + 3 = 6 ค่าที่รออยู่จะถูกใช้จากชั้นในออกมา|The inner call returns 2 + 1 = 3. The outer call then returns 3 + 3 = 6.
---
อ่านเครื่องหมายจากสิ่งที่มันทำ|Understand the operation
มีขนม 14 ชิ้น ใส่ถุงละ 4 ชิ้น จำนวนถุงเต็มกับจำนวนขนมเหลือเป็นคนละคำตอบ การหารจำนวนเต็มบวกช่วยหาถุง ส่วน % หาเศษ|Pack fourteen snacks in bags of four. The whole quotient counts full bags. The remainder operator % counts leftovers.
14 = 4 × 3 + 2 → 14 % 4 = 2
% ในโค้ดตัวเลขนี้หมายถึงเศษหลังหาร เช่น x % 2 == 0 ถามว่าหารสองลงตัวไหม เครื่องหมาย == เปรียบเทียบว่าค่าเท่ากันหรือไม่|In this expression % computes a remainder. The comparison == tests equality. So x % 2 == 0 asks whether x is even.
17 % 5 กับ 17 % 2 ได้เท่าไร|What are 17 % 5 and 17 % 2?
ได้ 2 กับ 1 เพราะ 17 = 5 × 3 + 2 และ 17 = 2 × 8 + 1 ตามลำดับ|Two and one. Seventeen is three fives plus two, or eight twos plus one.
---
แยกตำแหน่งออกจากค่าที่เก็บ|Separate positions from values
มอง array เป็นแถวตู้เก็บของ หมายเลขตู้เรียก Index ส่วนสิ่งที่อยู่ในตู้เรียก Value ถ้าช่องแรกเก็บ 9 หมายเลขตำแหน่งยังเป็น 0|Picture numbered lockers. An index is a locker number and the value is its contents. Locker zero may contain nine.
a = [9, 2, 8, 5] → a[0] = 9 → a[2] = 8
Slice เลือกช่วงด้วยตำแหน่ง เช่น a[1:3] เอาช่อง 1 ถึงก่อน 3 ส่วน Filter เลือกตามเงื่อนไข เช่น เก็บทุกค่าที่มากกว่า 5|A slice selects positions. The Python slice a[1:3] takes index one up to but excluding three. A filter selects by a condition on each value.
a[1:3] กับการเลือกค่ามากกว่า 5 ได้ชุดเดียวกันไหม|Does a[1:3] give the same result as keeping values above five?
ไม่เหมือนกัน Slice ได้ [2, 8] ส่วน Filter จากทั้งชุดได้ [9, 8] เพราะถามคนละเงื่อนไข|The slice gives [2, 8]. Filtering the original list by value gives [9, 8].
---
คำสั่งไหนได้ทำจริง|Which instructions run?
พนักงานเปิดดูออเดอร์ทีละใบ เจอใบยกเลิกให้ข้ามไปใบถัดไป ถ้าร้านปิดให้หยุดตรวจทั้งกอง สองสถานการณ์นี้ตรงกับ continue และ break|A worker skips a cancelled order but stops processing altogether when the shop closes. These actions correspond to continue and break.
A ✓ → B skip → C ✓ → D stop → E ?
if คือด่านตรวจเงื่อนไข ถ้าจริงจึงทำคำสั่งข้างใน continue ตัดงานที่เหลือของรอบนี้ ส่วน break ทำให้ไปยังคำสั่งหลังลูป|An if condition gates the code inside it. Continue skips the rest of the current iteration. Break moves execution past the loop.
ถ้า A ถึง E อยู่ในลูปเดียวกัน ใบใดทำสำเร็จบ้าง|Which orders finish in this single loop?
A กับ C เท่านั้น B ข้ามแต่ยังไป C ได้ D ทำให้จบก่อนแตะ E|Only A and C. Skipping B still allows C. Stopping at D prevents E.
---
เก็บคำสั่งไว้เรียกทีหลัง|Saving work for later
สมมติคุณเขียนกระดาษว่า “ตอนเรียกให้ดูเลขบนกระดาน” กับเขียนว่า “ตอบ 5” แบบแรกจะตอบตามเลขตอนเปิดอ่าน ส่วนแบบหลังมีค่าตายตัว|Compare a note saying read the board when asked with a note saying answer five. Only the first depends on a later board value.
let x = 5 → const f = () => x → x = 9 → f()
Scope คือบริเวณที่ชื่อหนึ่งถูกเรียกใช้ได้ ใน JavaScript ส่วน () => x สร้างฟังก์ชันที่อ่าน x เมื่อเรียก f() แม้จะสร้างฟังก์ชันไว้ก่อนแล้ว|Scope is where a name is accessible. The arrow function reads x when f() is called, not when the function is created.
ตัวอย่างนี้ f() ตอบ 5 หรือ 9|Does f() return 5 or 9 here?
9 เพราะอ่าน x ตอนเรียก ถ้าเก็บผล f() ใส่ตัวแปรเลขไว้ก่อนเปลี่ยน x ผลที่เก็บตอนนั้นจะเป็น 5|Nine. Calling earlier and saving the numeric result would instead preserve five.
---
ทำตารางแทนการจำทุกค่าในหัว|Use a trace table instead of memorizing
State คือข้อมูลที่โปรแกรมจำอยู่ ณ ตอนหนึ่ง เช่น รายชื่อคนที่เคยรับคูปองกับยอดคนที่มารับซ้ำ เวลา Trace ให้เดินทีละคำสั่งและแก้เฉพาะค่าที่คำสั่งนั้นแตะ|State is what the program remembers at a moment, such as previous visitors and a count of repeat visits. Trace one instruction at a time and update only the affected fields.
A → B → A → A
Set ตอบได้ว่าเคยพบชื่อนี้หรือยัง แต่เก็บชื่อเดิมแค่ครั้งเดียว ถ้าอยากรู้ว่าเคยมากี่ครั้งให้ใช้ตารางจับคู่ชื่อกับตัวนับ เช่น A มี 3 ครั้ง|A set answers whether a name appeared before. For frequency, map each name to a count. Here A appears three times.
มีคนไม่ซ้ำกี่คน และมีการมาซ้ำกี่ครั้ง|How many unique people and repeat visits?
2 คนและ 2 ครั้ง การมาครั้งที่สามกับสี่เป็นชื่อ A ที่เคยเจอแล้ว แม้คนที่กลับมาจะมีแค่คนเดียว|Two people and two repeat visits. Both the third and fourth events repeat A, even though only one person returns.
---
คนหายไประหว่างขั้นตอนไหน|Where do customers leave?
นึกถึงลูกค้า 10 คนเดินเข้าร้าน 6 คนหยิบของ และ 3 คนจ่ายเงิน เรียงตัวเลขตามเส้นทางที่ต้องผ่านแล้วจะเห็นว่าคนลดลงคล้ายรูปกรวย จึงเรียก Funnel|Ten visitors enter a shop, six pick up an item and three pay. Each required stage narrows the group. This is a funnel.
10 visitors → 6 carts → 3 buyers
Conversion คือสัดส่วนที่ทำสิ่งที่ต้องการสำเร็จ ก่อนหารให้ถามว่า “ในบรรดาใคร” ถ้าถามคนที่หยิบของแล้วจ่าย ให้เริ่มจาก 6 ถ้าถามคนเข้าร้านแล้วจ่าย ให้เริ่มจาก 10|Conversion is the share completing a target action. Ask among whom before dividing. Use six for cart users or ten for all visitors.
ร้านเดียวกันตอบ 50% กับ 30% ถูกทั้งคู่ได้ไหม|Can both 50% and 30% be correct?
ได้ 3 ÷ 6 คือครึ่งหนึ่งของคนหยิบของ ส่วน 3 ÷ 10 คือ 30% ของคนเข้าร้าน ทุกครั้งที่ตอบอัตราควรบอกตัวหารด้วย|Yes. Three of six cart users paid, compared with three of ten visitors. Specify the denominator.
---
ดีขึ้นกี่จุด กับดีขึ้นกี่เปอร์เซ็นต์|Points versus relative change
เดิมคน 100 คนจ่าย 10 คน หลังเปลี่ยนหน้าจอคน 100 คนจ่าย 15 คน มองจากคนทั้งหมดเพิ่ม 5 ในร้อย แต่มองจากคนซื้อเดิม 10 คน จำนวนที่เพิ่มคือครึ่งหนึ่ง|With 100 visitors in each group, buyers rise from ten to fifteen. The gain is five per hundred visitors, or half the original number of buyers.
10% → 15% → +5 pp → +50% relative
pp ย่อจาก percentage points หรือจุดเปอร์เซ็นต์ ใช้ลบอัตราตรง ๆ ส่วน relative change ใช้ผลต่างหารค่าเริ่มต้นเพื่อบอกขนาดการเปลี่ยนเทียบของเดิม|Percentage points subtract rates directly. Relative change divides the gap by the starting rate to express it against the baseline.
ถ้ากลับจาก 15% ลงมา 10% จะลด 50% ด้วยไหม|Is the reverse move from 15% to 10% a 50% decrease?
ลด 5 จุดเหมือนเดิม แต่ฐานเริ่มที่ 15 จึงลด 5 ÷ 15 หรือประมาณ 33.3%|The drop is five points. The base is now fifteen, so the relative decrease is one third.
---
อยากรู้ว่าใครกลับมา ต้องจำว่าใครเคยมา|Which users actually returned?
วันแรกมีคนสมัคร A B C D วันที่เจ็ดคนที่เข้าแอปคือ B D E F จำนวนเท่าเดิมก็จริง แต่คนเดิมกลับมาแค่บางส่วน|A B C D sign up on day zero. B D E F visit on day seven. The totals match but only some original users returned.
D0 {A B C D} → D7 {B D E F} → {B D}
Cohort คือกลุ่มที่เริ่มในช่วงเดียวกัน Retention คือสัดส่วนสมาชิกเดิมที่กลับมาทำกิจกรรมตามเกณฑ์ ถ้าเกณฑ์คือสั่งซื้อ แค่เปิดแอปยังไม่นับ|A cohort groups users sharing a starting period. Retention counts those who return and perform the specified action. Opening the app may not qualify if the action is buying.
ถ้าวัดการกลับมาเปิดแอปตรงวันที่เจ็ดจะได้กี่เปอร์เซ็นต์|What is retention for opening the app on day seven?
B กับ D รวม 2 คนจาก 4 คนเดิม เท่ากับ 50% ส่วน E และ F ไม่ได้อยู่ในกลุ่มตั้งต้น|B and D make two of the original four, or 50%. E and F are outside the cohort.
---
ขายได้หนึ่งครั้ง เหลือเงินจริงเท่าไร|What remains from one order?
ลูกค้าสั่งอาหาร 200 บาท เงินทั้งหมดไม่ได้เข้าบริษัท สมมติแพลตฟอร์มได้ค่าบริการ 40 บาท ต้องจ่ายค่าใช้จ่ายที่เกิดตามออเดอร์ 25 บาท|A customer buys food for 200. Suppose the platform earns 40 in fees and pays 25 in costs triggered by that order.
40 revenue → −25 variable cost → 15 contribution
Unit คือหนึ่งหน่วยที่เลือกวัด เช่น หนึ่งออเดอร์ Variable cost คือต้นทุนที่เพิ่มตามงาน ส่วนที่เหลือเรียก Contribution ยังต้องช่วยจ่ายค่าใช้จ่ายคงที่ เช่น ค่าเช่า|The unit here is one order. Variable costs rise with activity. Contribution is what remains for fixed expenses such as rent.
ถ้าบริษัทออกคูปองเพิ่มอีก 20 บาทต่อออเดอร์ จะเหลือเท่าไร|What if the platform also funds a coupon of 20 per order?
เหลือ 15 − 20 = −5 บาทต่อรายการ ยิ่งขายแบบนี้ก็ยิ่งเสียเพิ่ม ถ้าไม่มีรายได้อื่นมาชดเชย|The contribution becomes −5. Each extra order adds a loss unless another benefit offsets it.
---
ตัวเลขดีขึ้น แต่ใครอาจเสียประโยชน์|Who might lose when a metric improves?
สมมติแอปเปลี่ยนปุ่มสั่งให้เร็วขึ้น เป้าคือคนจ่ายสำเร็จมากขึ้น แต่ถ้ากดพลาดแล้วต้องคืนเงินบ่อย ลูกค้าอาจแย่ลง|A faster order button could increase purchases but also lead to more accidental orders and refunds.
Goal → Paid orders ↑ → Risk → Accidental orders ↑
Metric คือสิ่งที่วัดเป็นตัวเลข Primary metric ตอบว่าถึงเป้าหมายไหม Guardrail คือตัววัดอีกด้านที่เฝ้าว่ามีผลเสียเกินระดับที่ยอมรับหรือยัง|A metric is a numerical measure. The primary metric tracks the goal. A guardrail checks whether harm crosses an agreed limit.
ถ้าตั้งเป้าลดเวลาส่ง ควรดูจำนวนเที่ยวอย่างเดียวพอไหม|For faster deliveries, is tracking trip count alone enough?
ไม่พอ ดูเวลาส่งจริงเป็นหลัก แล้วเฝ้าความเสียหาย เช่น สัดส่วนอาหารเสียหายหรือเหตุด้านความปลอดภัยต่อเที่ยว|Measure delivery time directly and monitor side effects such as damaged orders or safety incidents per trip.
---
อยากรู้ว่าปุ่มใหม่ช่วยจริงไหม|Did the new button cause the improvement?
ยอดวันเสาร์อาจสูงกว่าวันจันทร์อยู่แล้ว ถ้าเปลี่ยนปุ่มพร้อมเปลี่ยนวัน เราจะไม่รู้ว่าเหตุไหนทำให้ยอดต่างกัน จึงลองให้สองกลุ่มใช้คนละแบบในช่วงเดียวกัน|Saturday traffic may already differ from Monday. If both day and design change together we cannot separate their effects. Compare two versions at the same time.
Random split → A old · B new → Compare paid %
A คือกลุ่มควบคุมที่ใช้ของเดิม B ใช้ของใหม่ สุ่มเพื่อลดโอกาสที่กลุ่มหนึ่งมีแต่ลูกค้าประจำ ควรตกลงว่าจะวัดอะไรและนานแค่ไหนก่อนเริ่ม|A is the control. B receives the change. Random assignment reduces systematic differences in who joins each group. Define the outcome and duration first.
กลุ่มละ 10 คน A ซื้อ 2 คน B ซื้อ 3 คน ควรปล่อยใหม่ให้ทุกคนทันทีไหม|With two buyers in A and three in B out of ten each, should B ship immediately?
ยังเร็วไป ต่างกันเพียงหนึ่งคน ผลอาจมาจากความบังเอิญ ให้ตรวจความไม่แน่นอนและเก็บข้อมูลตามแผนก่อน|One person separates the groups. Chance variation is plausible. Check uncertainty and follow the sampling plan.
---
แยกเหตุการณ์จริงออกจากตัวเลขที่บันทึก|Separate reality from measurement
หน้าร้านเห็นยอดขายในรายงานลดลง ลองคิดสองทาง ลูกค้าซื้อน้อยลงจริง หรือระบบลืมบันทึกบางรายการ สองสาเหตุนี้แก้คนละอย่าง|A sales report falls. Either fewer customers bought or some purchases were never recorded. These explanations require different fixes.
Purchase → Event → Report
Event คือบันทึกว่าเกิดอะไรขึ้น เช่น จ่ายสำเร็จ Log คือบันทึกที่ช่วยไล่การทำงาน Dashboard คือหน้ารวมตัวเลข ลองตามรหัสเดียวกันผ่านแต่ละจุดเพื่อหาว่าหายที่ไหน|An event records an occurrence. Logs help trace processing. A dashboard summarizes measurements. Follow one transaction ID across the stages to locate a gap.
มีใบเสร็จจริง 10 ใบ ระบบส่งเหตุการณ์ 10 ครั้ง แต่รายงานเห็น 7 ควรเริ่มตรงไหน|Ten receipts and ten corresponding events but seven reported purchases. Where do you start?
ตรวจขั้นหลังส่งเหตุการณ์ เช่น ตัวกรอง วันเวลา และรายการที่รายงานรับเข้า เทียบรหัสสามรายการที่หายก่อนเปลี่ยนปุ่มจ่าย|Inspect downstream ingestion, filters and time windows. Match the three missing IDs before changing checkout.
---
เลือกสิ่งที่ควรทำก่อน|Choose the next action
มีสองเรื่องพร้อมกัน ลูกค้าบางคนถูกหักเงินซ้ำ และทีมอยากเปลี่ยนสีปุ่มให้ขายดีขึ้น ประเมินก่อนว่าถ้ารออีกหนึ่งชั่วโมงใครจะเสียหายและย้อนคืนได้ยากแค่ไหน|Customers report duplicate charges while a button redesign might increase sales. Ask who is harmed by another hour of delay and how reversible the harm is.
Stop harm → Check impact → Repair → Prevent
ถ้าความเสียหายกำลังเกิดให้จำกัดผลก่อน เช่น ปิดช่องทางที่ผิดชั่วคราว จากนั้นตรวจรายการที่ได้รับผลและแก้คืน เมื่อสถานการณ์ปกติค่อยเทียบประโยชน์กับแรงที่ต้องใช้|Contain active harm first, for example by disabling a faulty path. Identify affected records and repair them. Compare benefit per effort once urgent harm is contained.
ถ้าหน้าจอจ่ายเงินหมุนค้าง แปลว่ายังไม่หักเงินแน่ไหม|Does a frozen payment screen prove no money was taken?
ยังไม่รู้ ระบบอาจหักแล้วแต่คำตอบกลับมาไม่ถึง ต้องตรวจรายการเดิมก่อนสั่งตัดใหม่|No. A successful charge may have lost its response. Look up the existing operation before considering another charge.
---
ทำไมระบบสั่งอาหารต้องมีหลายส่วน|Why split an ordering system into parts?
คิดถึงร้านที่มีคนรับออเดอร์ สมุดจด คิวใบงาน และคนทำอาหาร ถ้าคนรับออเดอร์ต้องทำอาหารเองจนเสร็จ ลูกค้าคนต่อไปก็ต้องยืนรอ|Imagine a cashier, an order book, a ticket queue and a cook. If the cashier must cook every dish before serving the next person, the line stalls.
API → Database → Queue → Worker
API คือทางรับคำขอ Database เก็บหลักฐานที่ต้องไม่หาย Queue พักงานที่รอได้ Worker รับงานไปทำต่อ แยกให้ชัดว่างานใดต้องเสร็จก่อนบอกลูกค้าว่าสำเร็จ|An API accepts requests. A database preserves records. A queue holds pending tasks. A worker processes them. Decide what must finish before promising success.
ระหว่างเก็บออเดอร์กับส่งอีเมลใบเสร็จ งานใดควรเสร็จก่อนยืนยันรับออเดอร์|Which must happen before confirming an order, saving it or emailing its receipt?
ต้องเก็บออเดอร์สำเร็จก่อน อีเมลส่งทีหลังได้ถ้าจดงานส่งไว้อย่างเชื่อถือได้และลองใหม่ได้|Save the order first. Email can follow if its pending work is recorded reliably and can be retried.
---
ปล่อยของใหม่อย่างไรให้พลาดแล้วเสียหายน้อย|How can a release limit the impact of mistakes?
สมมติร้านเปลี่ยนเครื่องรับออเดอร์ ลองหนึ่งสาขาก่อนย่อมเห็นข้อผิดพลาดโดยกระทบลูกค้าน้อยกว่าเปลี่ยนทั้งประเทศพร้อมกัน|Try a new order terminal in one branch first. A failure then affects fewer customers than a nationwide switch.
Old 100% → New 5% → Compare → Expand or revert
Release คือเปิดให้ใช้รุ่นใหม่ Canary คือเริ่มกับกลุ่มเล็ก Monitoring คือเฝ้าตัวเลขต่อเนื่อง Alert คือสัญญาณเตือนเมื่อเข้าเงื่อนไข Rollback คือย้อนกลับรุ่นเดิม|A release exposes a new version. A canary starts small. Monitoring tracks behaviour, alerts signal defined problems and rollback restores the prior version.
รุ่นใหม่รับคำสั่งซื้อไม่ได้ แม้แอปเปิดได้ตามปกติ แบบนี้ควรดูตัวเลขอะไร|The app opens but orders fail. Which measure best detects this?
ดูจำนวนสั่งสำเร็จหารจำนวนที่พยายามสั่ง แยกตามรุ่น เปิดแอปได้ไม่ได้แปลว่าทำงานหลักได้|Compare successful orders per attempt by version. App launches alone cannot measure ordering reliability.
---
แยกสิ่งที่คนขอออกจากปัญหาที่เขาเจอ|Find the problem behind a feature request
ร้านบอกว่า “อยากได้เสียงเตือนดังขึ้น” สิ่งที่รู้แน่คือร้านขอปรับเสียง แต่ยังไม่รู้ว่าทำไม ต้องถามถึงครั้งล่าสุดที่พลาดออเดอร์และสังเกตว่าตอนนั้นใครอยู่ตรงไหน|A restaurant asks for a louder alert. That is a proposed feature. Ask about the last missed order and observe where the staff were before assuming the cause.
Missed orders → Observe → Try a change → Check results
สมมติฐานคือคำอธิบายที่เรายังต้องตรวจ ถ้าพนักงานอยู่ในครัวไกลจากเครื่อง ลองส่งแจ้งเตือนไปที่จอในครัวกับร้านไม่กี่แห่งก่อน การทดลองวงเล็กแบบนี้เรียกว่า Pilot|A hypothesis is an explanation to test. If the kitchen is far from the terminal, try alerts on a kitchen display at a few shops. This small trial is a pilot.
ถ้าอยากรู้ว่าร้านพลาดออเดอร์น้อยลง ควรนับจำนวนเสียงเตือนหรือสัดส่วนงานที่หมดเวลาก่อนกดรับ|To measure missed orders, count alert sounds or the share of orders expiring before acceptance?
ดูสัดส่วนงานที่หมดเวลา เสียงดังขึ้นหรือถี่ขึ้นก็ยังอาจพลาดเท่าเดิม ติดตามด้วยว่าพนักงานกดปิดเสียงเพราะรำคาญหรือไม่|Use the expired share. More alerts may leave misses unchanged. Also check whether staff mute the alerts.
---
เครื่องเรียนรู้อะไรจากข้อมูลเก่า|How does a model learn from earlier examples?
อยากทายว่าข้าวจะถึงกี่นาที ลองดูงานเก่าหลายเที่ยว แต่ละเที่ยวมีระยะทาง ฝนตกไหม และเวลาที่ใช้จริง ระบบเรียนความสัมพันธ์เพื่อนำไปประมาณเวลาของงานใหม่|To estimate arrival time, look at previous trips with distance, rain and actual duration. A model learns relationships and estimates duration for a new trip.
Distance + Rain → Model → 20 min → Actual 25 min
Feature คือข้อมูลที่ใช้ทาย Model คือวิธีคำนวณที่เรียนจากตัวอย่าง Prediction คือค่าที่ทาย Label คือคำตอบจริงที่ใช้สอนหรือตรวจ พอส่งถึงแล้วจึงรู้ว่าคลาดเคลื่อนเท่าไร|Features are inputs. The model learns a rule from examples. A prediction is its estimate. The label is the true outcome used for training or evaluation.
ทาย 20 นาที ส่งจริง 25 นาที ผิดเท่าไร และใช้เวลาส่งจริงเป็นข้อมูลตอนทายได้ไหม|If the estimate is 20 and the trip takes 25, how far off was it? Could actual duration be an input?
ทายสั้นไป 5 นาที ตอนทายยังไม่รู้เวลาจริง การเอาคำตอบอนาคตไปช่วยทายเรียกข้อมูลรั่วหรือ Data leakage ทำให้ผลฝึกดูดีเกินจริง|Five minutes too short. Using the future outcome at prediction time creates data leakage and an unrealistically good evaluation.`.split('\n---\n').map(r=>r.split('\n').map(v=>v.split('|')))

function foundation(k){
 const [title,story,figure,reason,prompt,answer]=firstSteps[k]
 return `<section class="first">
 <h3>${esc(T(...title))}</h3><p>${esc(T(...story))}</p>
 <div class="flow">${figure[0].split(' → ').map(v=>'<span class="step">'+esc(v)+'</span>').join(' → ')}</div>
 <p>${esc(T(...reason))}</p>
 <div class="predict"><b>${T('ลองตอบในใจก่อน','Make a prediction')}</b><p>${esc(T(...prompt))}</p>
 <details><summary>${T('เปิดคำตอบและดูวิธีคิด','Reveal the reasoning')}</summary>${esc(T(...answer))}</details></div>
 </section>`
}
const starterLinks={
 7:[16],8:[4],9:[8],10:[9],11:[15],12:[6],13:[6],14:[17],15:[11],16:[19],17:[20],18:[6,16],19:[16],20:[16],21:[16],22:[17],23:[4,16],24:[1],25:[1,24],26:[4,24],27:[1],28:[24],29:[25,28],30:[24],31:[15],32:[6,9,15],33:[1,28,32],34:[24,28,29],35:[1,29,30]
}
function beforeStudy(k){
 const links=starterLinks[k]||[]
 return links.length?`<div class="vrow"><small>${T('ถ้าคำไหนยังใหม่ ลองทวน','Related basics')}</small>${links.map(j=>btn(lessons[j][0],'openTopic('+j+')','link')).join('')}</div>`:''
}
