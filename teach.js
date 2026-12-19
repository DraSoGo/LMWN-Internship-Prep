// Each scene starts with a decision the learner can make without knowing the term.
const scenes=`ร้านแจกแต้มครั้งละเท่าไร|How many points per purchase?
ซื้อครั้งแรกมี 4 แต้ม ครั้งที่สองมี 7 ครั้งที่สามมี 10 ถ้าร้านแจกเพิ่มเท่ากันทุกครั้ง ครั้งที่สี่จะมีกี่แต้ม|You have 4, then 7, then 10 points. Each purchase adds the same amount. What comes next?
4,+3,7,+3,10,+?,?
13|14
จาก 4 ไป 7 เพิ่ม 3 จาก 7 ไป 10 ก็เพิ่ม 3 ถ้าตอบ 14 รอบสุดท้ายจะเพิ่ม 4 ซึ่งผิดกติกา|Both earlier jumps add three. Fourteen would require adding four on the last jump.
4,+3,7,+3,10,+3,13
กฎที่เกิดซ้ำเรียกว่า Pattern เวลาเจอลำดับ ให้เขียนสิ่งที่ทำระหว่างตัวเลขลงในช่องว่าง ลองตรวจทุกช่วงว่ากฎเดียวกันใช้ได้ไหม|A pattern is a repeated rule. Label the gaps with operations and test your rule on every gap.
---
ลด 20% ต้องจ่ายกี่บาท|What do you pay after 20% off?
เสื้อราคา 300 บาท ป้ายบอกว่าทุก 100 บาทจะลดให้ 20 บาท ลองแยกราคาเสื้อเป็นสามกองก่อนจ่าย|A shirt costs 300 baht. The store takes 20 off each hundred. Split the price into three piles. How much will you pay?
100,100,100
240|280
แต่ละกองเหลือ 80 มีสามกองจึงจ่าย 80 + 80 + 80 เท่ากับ 240 ถ้าจ่าย 280 แปลว่าได้ลดแค่กองเดียว|Each pile becomes 80. Three piles cost 240. Paying 280 would apply the discount only once.
80,+,80,+,80,=,240
เปอร์เซ็นต์แปลว่าต่อร้อย ราคาก่อนลดคือฐาน 100% ถ้าโจทย์ถามเงินที่ประหยัดได้ ให้เอา 300 ลบ 240 จึงตอบ 60 บาท|Percent means per hundred. The original price is the 100% base. The amount saved is 300 minus 240, or 60.
---
สองคนช่วยกันจะเสร็จกี่กล่อง|How much can two people pack?
ในหนึ่งชั่วโมงเมย์แพ็กได้ 4 กล่อง บีแพ็กได้ 2 กล่อง ถ้าทั้งคู่เริ่มพร้อมกันและทำได้เร็วเท่าเดิม ผ่านไปครึ่งชั่วโมงจะได้รวมกี่กล่อง|May packs four boxes an hour and Bee packs two. Both start together at steady rates. How many in half an hour?
May:4,Bee:2
3|6
ครึ่งชั่วโมงเมย์ทำได้ครึ่งหนึ่งของ 4 คือ 2 บีทำได้ครึ่งหนึ่งของ 2 คือ 1 รวม 3 ส่วน 6 ต้องให้เวลาครบชั่วโมง|Half the time gives May two and Bee one. Six boxes would need the full hour.
May:2,Bee:1
อัตราบอกงานที่ทำได้ในหนึ่งหน่วยเวลา ถ้าคนทำงานพร้อมกัน ให้เลือกช่วงเวลาเดียวกันก่อนรวมจำนวนงาน|A rate describes work per unit of time. Add work done over the same interval.
---
หยิบได้ลูกสีแดงยากแค่ไหน|How likely is a red ball?
หลับตาหยิบลูกบอลหนึ่งลูกจากถุง ทุกลูกมีโอกาสถูกหยิบเท่ากัน ในถุงมีสองสี โอกาสได้สีแดงเป็นเท่าไร|Draw one ball without looking. Each ball is equally likely. There are two colours. What is the chance of red?
🔴,🔵,🔵,🔵
1/4|1/2
ลองติดเลข 1 ถึง 4 ให้ลูกบอล เราหยิบได้สี่แบบ แต่มีแค่เลข 1 ที่เป็นสีแดง หากในถุงมีแดงสองลูกจึงจะได้ครึ่งหนึ่ง|Number the balls one through four. Only ball one is red. Two red balls would give one half.
1 ✓,2 ✕,3 ✕,4 ✕
ความน่าจะเป็นในกรณีที่ทุกทางมีโอกาสเท่ากัน คือจำนวนทางที่ต้องการหารจำนวนทางทั้งหมด ที่นี่เราสุ่มลูกบอล จึงนับลูกบอล|For equally likely outcomes, divide favourable cases by all cases. You draw balls, so count balls.
---
รวมรายชื่อโดยไม่ซ้ำคน|Count people once
ร้านกาแฟมีลูกค้า May กับ Bee ร้านขนมมี Bee กับ Jay ถ้าจะส่งของขวัญคนละกล่องต้องเตรียมกี่กล่อง|Coffee customers are May and Bee. Cake customers are Bee and Jay. How many gifts for one per person?
May,Bee,＋,Bee,Jay
3|4
วางกล่องให้ May กับ Bee ก่อน พออ่านรายชื่อร้านขนม Bee ได้ไปแล้ว จึงเพิ่มแค่ Jay ถ้าเตรียมสี่กล่อง Bee จะได้สองกล่อง|Give May and Bee one each. Bee already has one, so add only Jay. Four gifts count Bee twice.
May,Bee,Jay
กลุ่มที่นับสมาชิกไม่ซ้ำเรียกว่า Set รวมรายชื่อเรียก Union ส่วนคนที่มีชื่อทั้งสองร้านเรียก Intersection ในที่นี้คือ Bee|A set contains distinct members. Union combines the lists. The intersection contains shared members, here Bee.
---
ถนนเปียก แปลว่าฝนตกแน่ไหม|Does a wet road prove rain?
สมมติว่าเมื่อฝนตกถนนต้องเปียกเสมอ ตอนนี้คุณเห็นถนนเปียกอย่างเดียว คุณยืนยันได้ไหมว่าฝนตก|Assume rain always wets the road. All you see is a wet road. Can you be certain it rained?
🌧️,→,💧
ยังยืนยันไม่ได้~No|ยืนยันได้~Yes
รถฉีดน้ำก็ทำให้ถนนเปียกได้ แค่หาอีกกรณีที่ไม่ขัดกับกฎเจอ ก็พอจะหักล้างคำว่าแน่นอนแล้ว|A street cleaner could wet the road. One valid alternative is enough to disprove certainty.
🚿,→,💧
ลูกศรในตรรกะอ่านว่า ถ้าเกิดด้านซ้าย ด้านขวาต้องเกิด ฉะนั้นถ้าเห็นถนนแห้งจึงตัดฝนทิ้งได้ภายใต้กฎที่ตั้งไว้|An implication guarantees the right side when the left holds. A dry road rules out rain under this rule.
---
ทำไมจานกับคนต่อแถวถึงออกคนละด้าน|Which item leaves first?
วางจาน A ก่อน แล้ววาง B และ C ทับลงไป ถ้าหยิบจานบนสุดหนึ่งใบ ขณะเดียวกันลูกค้า A, B, C เดินมาต่อแถวตามลำดับ ใครได้อาหารก่อน|Stack plates A, B, then C. Customers A, B, C arrive in that order. Which plate comes off the top and who is served first?
pile
จาน C · คน A~Plate C · Person A|จาน A · คน C~Plate A · Person C
จาน C อยู่บนสุดจึงหยิบก่อน แต่คน A ยืนหัวแถว แม้ทั้งสองกลุ่มเข้าตามลำดับเดียวกัน กติกาการนำออกต่างกัน|C is on top. A is first in line. The arrivals match but the removal rules differ.
pileOut
กองจานเรียก Stack เพิ่มบนสุดด้วย Push หยิบด้วย Pop ส่วนแถวเรียก Queue ต่อท้ายด้วย Enqueue เรียกหัวแถวด้วย Dequeue ลองกดนำออกทั้งคู่ในหน้าถัดไป|A stack pushes and pops at the top. A queue enqueues at the back and dequeues at the front. Try removing from both in the lab.
---
เปิดสมุดหาชื่อร้านอย่างไรให้เร็ว|How fast can you narrow a search?
มีร้าน 8 ร้านเรียงตามชื่อ ทุกครั้งที่เปิดดูตรงกลางคุณตัดตัวเลือกทิ้งได้ครึ่งหนึ่ง ต้องแบ่งครึ่งกี่ครั้งจึงเหลือร้านเดียว|Eight shops are sorted by name. Each round halves the candidates. How many rounds leave one?
1,2,3,4,5,6,7,8
3|4
รอบแรกเหลือ 4 รอบสองเหลือ 2 รอบสามเหลือ 1 ถ้านับได้ 4 คุณอาจนับจำนวนที่เขียนลงกระดาษ ลองนับลูกศรแทน|Four remain, then two, then one. Four counts the written numbers. Count arrows instead.
8,→,4,→,2,→,1
ขนาดข้อมูลมักเขียนว่า n การแบ่งครึ่งซ้ำเป็นตัวอย่างงานที่โตแบบ log₂ n ลองนึกว่าถ้าเริ่ม 16 ร้าน จะเพิ่มแค่รอบเดียวเพราะแบ่งครั้งแรกก็กลับมาที่ 8|Input size is often called n. Repeated halving illustrates log₂ n growth. Starting at sixteen adds just one round.
---
ร้านนี้มีลูกค้ากี่คน แล้วได้กี่ออเดอร์|How do people differ from orders?
แต่ละบรรทัดในสมุดร้านคือออเดอร์หนึ่งครั้ง May มาสองรอบ Bee มาหนึ่งรอบ ถ้าเจ้าของร้านอยากรู้ว่ามีลูกค้าไม่ซ้ำกี่คน ควรตอบเท่าไร|Each row is one order. May visited twice and Bee once. How many distinct customers visited?
#01 May,#02 May,#03 Bee
2|3
มีสามออเดอร์ แต่ชื่อ May ปรากฏสองแถว ถ้านับคนให้จด May ครั้งเดียวแล้วเพิ่ม Bee|Three rows represent orders. Keep May once and add Bee to count customers.
May,Bee
SQL คือภาษาสำหรับถามข้อมูลในตาราง COUNT(*) นับแถวจึงได้ 3 ส่วน COUNT(DISTINCT customer_id) นับรหัสลูกค้าไม่ซ้ำจึงได้ 2 เมื่อแต่ละคนมีรหัสของตัวเอง|SQL asks questions about tables. COUNT(*) counts three rows. COUNT(DISTINCT customer_id) counts two unique customer IDs.
---
โอนเงินแล้วแอปล่ม เงินหายไหม|What if the app fails halfway through a transfer?
คุณมี 100 บาท เพื่อนมี 20 บาท คุณจะโอนให้เพื่อน 30 บาท ไม่มีค่าธรรมเนียม ลองดูทั้งสองบัญชีไปพร้อมกัน|You have 100 baht and a friend has 20. Transfer 30 with no fees. Watch both balances.
wallet
100|70
ถ้าการโอนถูกยกเลิกทั้งรายการ ยอดทั้งคู่ต้องเหมือนตอนเริ่ม|If the transfer is cancelled both balances return to their starting values.
wallet
ระบบผูกการหักกับการเพิ่มเป็นรายการเดียว เรียกว่า Transaction|A transaction groups the debit and credit into one operation.
---
สองคนแย่งขายของชิ้นเดียวกันได้อย่างไร|How can two sales overwrite each other?
หน้าร้านกับแอปต่างเห็นขนมเหลือ 5 ชิ้น ทั้งคู่ขายคนละ 1 ชิ้นก่อนเห็นข้อมูลของอีกฝ่าย แล้วต่างบันทึกว่า “เหลือ 4” ถ้าเปิดตู้จริงจะเหลือกี่ชิ้น|The counter and app each see five cakes. Each sells one and saves four before seeing the other sale. How many cakes are physically left?
🍰,🍰,🍰,🍰,🍰
3|4
ของจริงหายไป 2 จึงเหลือ 3 แต่หน้าจอขึ้น 4 เพราะคนหลังเอา 4 ไปเขียนทับ 4 อีกที|Two cakes left the shop, so three remain. The screen shows four because one write replaced the other.
5,−1,−1,=,3
เมื่อผลขึ้นกับจังหวะที่หลายงานเข้าถึงข้อมูลเดียวกัน อาจเกิด Race condition วิธีหนึ่งคือให้คนแรกอ่านและแก้จนเสร็จก่อนปล่อยคนถัดไปอ่าน|A race condition makes the result depend on timing. One solution is to let one task finish its read and update before the next starts.
---
แตะสั่งอาหารแล้วต้องรออะไรบ้าง|What happens after a tap?
ข้อความวิ่งจากมือถือไปที่ร้านใช้ 20 มิลลิวินาที ระบบร้านใช้ 10 มิลลิวินาทีค้นข้อมูล แล้วส่งกลับอีก 20 มิลลิวินาที คุณรอรวมเท่าไร|A message takes 20 ms to reach the shop. Finding the data takes 10 ms and the reply takes 20 ms. How long do you wait?
📱,20 ms,🖥️ 10 ms,20 ms,📱
50 ms|40 ms
ต้องรอทั้งขาไป งานที่ร้าน และขากลับ รวม 20 + 10 + 20 ส่วน 40 นับเฉพาะเวลาเดินทาง|Add the trip out, processing and return. Forty counts travel alone.
20,+10,+20,=,50 ms
มือถือที่ขอข้อมูลเรียกว่า Client ระบบที่ตอบคือ Server เวลาที่ผู้ใช้รอเรียกว่า Latency ในตัวอย่างนี้ 1,000 มิลลิวินาทีเท่ากับหนึ่งวินาที|The requester is the client. The responder is the server. Here latency is the wait the user experiences. A second is 1,000 ms.
---
โต๊ะวางหนังสือได้แค่สองเล่ม|Two books fit on your desk
คุณหยิบเล่ม A ตามด้วย B แล้วเปิดอ่าน A อีกครั้ง ตอนนี้ต้องวาง C บนโต๊ะ กฎคือเก็บเล่มที่ไม่ได้อ่านมานานที่สุดกลับชั้น คุณจะเก็บเล่มไหน|You take A, then B, then reread A. To make room for C, put away the book you have gone longest without reading. Which leaves?
📗 A,📘 B,📗 A,→,📙 C
B|A
ครั้งสุดท้ายที่ใช้ B คือครั้งที่สอง ส่วน A เพิ่งเปิดในการอ่านครั้งที่สาม จึงคืน B แม้ A อยู่บนโต๊ะมาก่อน|B was last touched second. A was used third. Put B away even though A arrived earlier.
📗 A,📙 C
โต๊ะคือที่เก็บสำเนาให้หยิบเร็ว เรียกว่า Cache กฎทิ้งตัวที่ไม่ได้ใช้นานสุดเรียก LRU ถ้าเจอบนโต๊ะเรียก Hit ถ้าต้องไปหยิบจากชั้นเรียก Miss|A cache keeps copies nearby. Least Recently Used evicts the oldest access. A hit finds a copy. A miss requires a fetch.
---
ไปถึงเลข 8 ก่อน ทำไมยังไม่จด 8|Why reach 8 before writing it down?
เริ่มที่วงบนสุด กติกาคือ “ถ้ามีลูกทางซ้าย ให้ไปจัดการฝั่งซ้ายก่อนจดเลขของตัวเอง” ใช้กฎนี้ซ้ำทุกวง เลขแรกที่ได้จดคืออะไร|Start at the top. At every circle, finish its left side before writing its number. Which number gets written first?
tree
1|8
ไปถึง 8 ยังจดไม่ได้เพราะมี 3 ทางซ้าย ไปถึง 3 ยังมี 1 ทางซ้ายอีก พอถึง 1 ไม่มีอะไรค้างซ้ายแล้วจึงจดได้|At 8 the left child 3 must go first. At 3 the left child 1 must go first. At 1 there is no left child, so record it.
treeOut
แต่ละวงคือ Node วงบนสุดคือ Root รูปแบบซ้ายก่อน จดตัวเอง แล้วไปขวาเรียกว่า Inorder ถ้ากติกาเปลี่ยนให้จดทันทีที่ไปถึง เรียกว่า Preorder และจะได้ 8 ก่อน|Each circle is a node. The top is the root. Left, self, right is inorder. Preorder records immediately, so it starts at 8.
---
แก้ราคาชานมแล้วโกโก้เปลี่ยนด้วยไหม|Does changing one order change another?
ร้านใช้ใบสั่งอาหารแบบเดียวกันทุกใบ ใบแรกเป็นชานม 50 บาท ใบสองเป็นโกโก้ 60 บาท ถ้าเพิ่มไข่มุกในใบแรก 10 บาท ใบสองราคาเท่าไร|Two separate slips use the same form. Tea costs 50 and cocoa 60. Add pearls for 10 to the first. How much is the second?
🧋 50,☕ 60
60|70
แก้เฉพาะใบแรก ใบสองจึงยัง 60 แม้หน้าตาแบบฟอร์มเหมือนกัน|Only the first slip changed. Sharing the same form does not share its contents.
🧋 60,☕ 60
แบบพิมพ์เรียก Class สิ่งที่สร้างจริงแต่ละใบเรียก Object ราคาคือข้อมูลของแต่ละใบ ถ้าต้องการตัวนับรวมทุกใบจึงค่อยใช้ข้อมูลร่วมที่เรียกว่า static|A class is the template. Each object is an instance with its own price. A static field can count all instances together.
---
ลองกดสั่งเกินจำนวนที่ร้านรับ|What if you order too many?
ร้านรับครั้งละ 1 ถึง 10 แก้วรวมขอบทั้งสองด้าน ลองเลือกคู่จำนวนที่ตรวจได้ว่าร้านรับถึง 10 จริงและไม่รับเกิน 10|The shop accepts 1 to 10 cups inclusive. Which pair checks that ten passes and the next number fails?
1,2,…,9,10,11
10 และ 11~10 and 11|9 และ 10~9 and 10
10 ต้องผ่าน ส่วน 11 ต้องถูกปฏิเสธ ถ้าลองแค่ 9 กับ 10 ต่อให้ระบบเผลอรับ 11 ก็ยังจับไม่ได้|Ten must pass and eleven must fail. Trying nine and ten never checks a refusal.
9 ✓,10 ✓,11 ✕
การลองค่าชิดเส้นแบ่งเรียกว่า Boundary testing ข้อตกลงที่แอปใช้ส่งออเดอร์ให้ระบบร้านเรียกว่า API ต้องตรวจทั้งข้อมูลที่รับและผลที่ส่งกลับ|Testing values on either side of a limit is boundary testing. An API defines how the app requests an order and how the service responds.
---
ทำไม s = s + 2 ถึงเขียนได้|How can s equal s plus two?
นึกว่ามีกระดาษชื่อ s ตอนนี้เขียนเลข 5 คำสั่งนี้ให้เอาเลขเก่าไปบวก 2 แล้วลบเลขเก่าบนกระดาษออกเพื่อเขียนผลใหม่ ถ้าทำสองรอบจะเห็นอะไร|A note called s holds 5. Read it, add two and overwrite the note. What remains after doing this twice?
s = 5,→,s = s + 2,→,s = s + 2
9|7
รอบแรกอ่าน 5 เขียน 7 รอบสองต้องอ่าน 7 ที่เพิ่งเขียน จึงได้ 9 ถ้าหยุดหลังรอบแรกถึงจะได้ 7|Read five and write seven. Read that seven and write nine. Seven is only the first result.
5,+2,7,+2,9
s คือตัวแปรที่จำค่า เครื่องหมาย = ในคำสั่งนี้เอาผลทางขวามาเก็บทางซ้าย ส่วนการทำชุดคำสั่งซ้ำเรียกว่า Loop|A variable stores a value. Assignment stores the right-hand result in the left-hand name. A loop repeats instructions.
---
สองคนเปิดสมุดเล่มเดียวกัน|Two labels on one notebook
สมุดหนึ่งเล่มมีเลข 4 กับ 7 คุณเรียกสมุดว่า a เพื่อนเรียก b ถ้าเพื่อนเขียนเลขแรกทับเป็น 9 แล้วคุณเปิด a จะเห็นอะไร|One notebook holds 4 and 7. You call it a and a friend calls it b. Your friend changes the first entry to 9. What do you see?
a ↘,📓 [4, 7],↙ b
[9, 7]|[4, 7]
มีแค่ชื่อสองชื่อแต่กระดาษแผ่นเดียวกัน ถ้าเพื่อนถ่ายสำเนาแยกก่อนแก้ คุณจึงจะยังเห็น 4|Both names reach one page. You would still see four only if your friend edited a separate copy.
a ↘,📓 [9, 7],↙ b
ใน Python เมื่อ a เป็น list คำสั่ง b = a ทำให้ทั้งสองชื่ออ้างถึงรายการเดียวกัน ช่องแรกนับเป็น 0 ดังนั้น b[0] = 9 จึงเปลี่ยนสิ่งที่อ่านจาก a[0] ด้วย|For a Python list, b = a shares the list. Positions start at zero. Writing b[0] changes what a[0] reads too.
---
ฝากคนอื่นคิดส่วนที่เหลือ|Pass along a smaller task
คุณต้องบวก 3 + 2 + 1 คุณจำ 3 ไว้แล้วให้เพื่อนหา 2 + 1 ถ้าเพื่อนตอบกลับว่า 3 คุณยังต้องทำอะไรต่อ|You need the sum of 3, 2 and 1. Hold onto three and ask a friend for 2 + 1. They return three. What is your final answer?
3 + (2 + 1),→,3 + (?)
6|3
เพื่อนคืนคำตอบเฉพาะส่วนในวงเล็บ คุณยังมี 3 ตัวแรกที่รออยู่ จึงบวก 3 + 3 ได้ 6|The friend solved only the parentheses. Add the pending three to the returned three.
2 + 1 = 3,→,3 + 3 = 6
ถ้าโปรแกรมเรียกวิธีเดิมกับโจทย์เล็กลง เรียกว่า Recursion ต้องมีจุดที่ตอบได้เลย เช่น ผลรวมจาก 1 ถึง 1 คือ 1 แล้วค่อยส่งคำตอบกลับทีละชั้นด้วย return|Recursion calls the same method on a smaller problem. A base case answers directly. Each return resumes a waiting caller.
---
แบ่งขนมแล้วเหลือกี่ชิ้น|How many snacks remain?
มีขนม 14 ชิ้น จัดเต็มถุงละ 4 ชิ้น ได้ 3 ถุง คำสั่ง 14 % 4 ถามว่าชิ้นที่ไม่ได้อยู่ในถุงมีกี่ชิ้น|Pack fourteen snacks in full bags of four. You fill three bags. The expression 14 % 4 asks how many snacks remain outside.
●●●●,●●●●,●●●●,●●
2|3
สามคือจำนวนถุง ใช้ขนมไป 3 × 4 เท่ากับ 12 เหลือ 14 ลบ 12 เท่ากับ 2|Three counts bags. Twelve snacks were packed, leaving two.
14,−,12,=,2
ในนิพจน์นี้ % คือการหาเศษหลังหาร เช่น 8 % 2 ได้ศูนย์เพราะจับคู่ครบ ถ้าใช้กับจำนวนเต็มบวกจึงตรวจเลขคู่ได้ด้วยวิธีนี้|Here % is the remainder operator. Eight divided into pairs leaves zero. This lets you check evenness.
---
เลือกตามช่องหรือเลือกตามค่า|Choose positions or values?
มีตู้สี่ช่องติดหมายเลข 0, 1, 2, 3 ข้างในมีของราคา 9, 2, 8, 5 บาท ถ้าเปิดช่อง 1 และ 2 จะได้ของราคาเท่าไรตามลำดับ|Four lockers numbered 0 to 3 hold items worth 9, 2, 8 and 5. What values are in lockers 1 and 2?
0 → 9,1 → 2,2 → 8,3 → 5
2 และ 8~2 and 8|9 และ 2~9 and 2
ช่อง 1 คือตู้ใบที่สอง เพราะเริ่มนับจาก 0 ส่วน 9 กับ 2 อยู่ช่อง 0 และ 1|Index one means the second locker. Nine and two occupy indices zero and one.
1 → 2,2 → 8
ใน Python เขียน a[1:3] เพื่อเลือกตั้งแต่ช่อง 1 ถึงก่อน 3 เรียกว่า Slice ส่วน Filter จะดูเงื่อนไขของค่า เช่น ราคาเกิน 5 จึงได้ 9 กับ 8|Python a[1:3] slices positions one and two. A filter checks values. Keeping prices above five gives nine and eight.
---
ข้ามหนึ่งใบกับหยุดทั้งกอง|Skip one or stop completely?
อ่านออเดอร์เรียง A ถึง E ใบ B ถูกยกเลิกให้ข้ามไป ใบ D เป็นป้ายปิดร้านให้หยุดทันที สุดท้ายได้ทำอาหารให้ใครบ้าง|Read A through E. Skip cancelled ticket B. D is a stop sign. Which tickets get cooked?
A,B ↷,C,D ⛔,E
A กับ C~A and C|A กับ C กับ E~A, C and E
พอข้าม B เรายังไปถึง C แต่พอถึง D เราหยุดตรวจทั้งกอง จึงไม่มีโอกาสเห็น E|Skipping B still reaches C. Stopping at D prevents reading E.
A ✓,C ✓
ในลูป continue หมายถึงข้ามส่วนที่เหลือของรอบนี้ ส่วน break ให้ออกจากลูปชั้นที่กำลังอยู่ ถ้ามีลูปครอบอยู่ด้านนอก ชั้นนอกยังทำต่อได้|Continue skips the rest of one iteration. Break exits the innermost loop. Any outer loop can continue.
---
เขียนคำตอบไว้หรือฝากให้อ่านทีหลัง|Did you save a value or a task?
บนกระดานเขียน 5 กระดาษใบหนึ่งสั่งว่า “ตอนเปิดให้อ่านเลขบนกระดาน” ก่อนเปิดกระดาษครูเปลี่ยนเลขเป็น 9 คนเปิดจะตอบอะไร|The board shows five. A note says to read the board when opened. The teacher changes it to nine first. What does the reader say?
x = 5,→,f = () => x,→,x = 9
9|5
กระดาษเก็บคำสั่งให้อ่าน ไม่ได้จดเลข 5 ไว้ เมื่อลงมืออ่านจริงกระดานมี 9 แล้ว|The note stores an instruction. It did not copy the five. The board now shows nine.
f(),→,9
ใน JavaScript f() คือเรียกฟังก์ชันตอนนี้ การที่ฟังก์ชันยังเข้าถึงตัวแปรที่อยู่รอบตัวตอนสร้างได้เรียกว่า Closure|In JavaScript f() invokes the function now. A closure retains access to the surrounding variables.
---
คนเดิมกลับมากี่ครั้ง|How many visits were repeats?
หน้าร้านมีรายชื่อผู้มาใช้คูปอง A, B, A, A ถ้าพนักงานให้คูปองเฉพาะครั้งแรกต่อคน จะต้องปฏิเสธกี่ครั้ง|Visitors arrive as A, B, A, A. Each person gets a coupon only on their first visit. How many visits are declined?
A,B,A,A
2|1
คนที่มาซ้ำมีแค่ A คนเดียว แต่ A ถูกปฏิเสธทั้งครั้งที่สามและสี่ของแถว จึงปฏิเสธสองครั้ง|Only A repeats, but both the third and fourth visits are repeats.
A ✓,B ✓,A ✕,A ✕
ให้ใช้กระดาษสองช่อง ช่องหนึ่งจดชื่อที่เคยพบ อีกช่องนับจำนวนที่ปฏิเสธ ข้อมูลที่จำอยู่ตอนนี้เรียกว่า State การไล่ดูทีละรอบเรียกว่า Trace|Keep a set of names and a separate rejection counter. These remembered values are state. Following them over time is a trace.
---
คนจ่าย 3 คน คิดเป็น 30% หรือ 50%|Do three buyers mean 30% or 50%?
คนเข้าร้าน 10 คน หยิบของ 6 คน จ่าย 3 คน ถ้าเจาะจงถามว่า “ในคนที่หยิบของ มีกี่เปอร์เซ็นต์ที่จ่าย” ควรหารด้วยอะไร|Ten enter, six pick up items and three pay. To find the share of people who paid among those who picked up items, what is the denominator?
👀:10,🛒:6,💳:3
6|10
ถามในกลุ่มคนหยิบของ จึงใช้ 3 จาก 6 หรือ 50% ถ้าถามคนเข้าร้านทั้งหมดจึงเปลี่ยนเป็น 3 จาก 10 หรือ 30%|The question starts at the cart. Three of six is 50%. From entry it is three of ten, or 30%.
🛒:6,💳:3
การเรียงเส้นทางลูกค้าทีละขั้นเรียกว่า Funnel ส่วนสัดส่วนคนที่ไปถึงเป้าหมายเรียกว่า Conversion ก่อนคิดเลขให้วงคำว่า “ในบรรดาใคร” ก่อนเสมอ|A funnel follows people through stages. Conversion is the share reaching a goal. First identify which group you are starting from.
---
เพิ่มขึ้น 5 จุด ทำไมถึงบอกว่าโต 50%|Why can five points mean 50% growth?
จากคนดูร้าน 100 คน เมื่อก่อนมีคนซื้อ 10 ตอนนี้มีคนซื้อ 15 ถ้าถามว่าจำนวนคนซื้อเพิ่มขึ้นกี่เปอร์เซ็นต์เมื่อเทียบกับเดิม ต้องเอา 5 ไปหารอะไร|Out of 100 visitors, buyers rose from 10 to 15. To measure growth relative to the old buyer count, what should divide the gain of five?
Before:10,After:15
10|100
เพิ่ม 5 คนเทียบคนซื้อเดิม 10 คือครึ่งหนึ่ง จึงโต 50% แต่ถ้าเทียบคนดู 100 คน อัตราซื้อขยับจาก 10% เป็น 15% ต่างกัน 5 จุด|Five extra buyers equal half the original ten. That is 50% growth. The conversion rates differ by five percentage points.
5 ÷ 10,=,50%
คำว่า relative lift ถามว่าโตเท่าไรเทียบกับของเดิม ส่วน percentage points ถามผลต่างของอัตราโดยตรง|Relative lift divides the change by the starting rate. Percentage points subtract the two rates.
---
คนเข้าเท่าเดิม แปลว่าคนเดิมกลับมาครบไหม|Same headcount, same people?
วันแรก A B C D สมัคร วันที่เจ็ดมี B D E F เข้ามา คุณจะนับใครว่า “กลับมา” ได้บ้าง|A B C D sign up. On day seven B D E F visit. Which users returned?
A B C D,→,B D E F
B D|B D E F
E กับ F เพิ่งมาใหม่ จึงเหลือคนเดิม B กับ D รวม 2 จาก 4 หรือ 50%|E and F are newcomers. Only B and D returned, two of the original four.
A ✕,B ✓,C ✕,D ✓
กลุ่มที่เริ่มวันเดียวกันเรียกว่า Cohort และอัตราที่คนเดิมกลับมาเรียกว่า Retention กำหนดก่อนว่ากลับมาเปิดแอปหรือกลับมาซื้อ เพราะให้ผลต่างกัน|The starting group is a cohort. Retention measures how many return. Define the qualifying action first.
---
ออเดอร์ 200 บาท ร้านแอปได้เท่าไร|How much of a 200 baht order stays with the platform?
สมมติลูกค้าจ่าย 200 บาท ร้านอาหารได้ 160 บาท ที่เหลือเป็นรายรับของแพลตฟอร์ม ถ้าแพลตฟอร์มยังต้องจ่ายค่าส่งอีก 25 บาท จะเหลือเท่าไร|A customer pays 200. The restaurant receives 160. From the remainder the platform pays 25 for delivery. What remains?
200,−160,−25,?
15|40
40 คือรายรับก่อนจ่ายค่าส่ง หลังหักอีก 25 จึงเหลือ 15 บาทต่อออเดอร์|Forty is revenue before delivery costs. Subtracting 25 leaves 15 per order.
40,−25,=,15
Unit economics คือดูรายรับและต้นทุนต่อหนึ่งหน่วย เช่น หนึ่งออเดอร์ เงิน 15 บาทที่เหลือยังต้องช่วยจ่ายค่าใช้จ่ายประจำ จึงยังสรุปกำไรบริษัทไม่ได้|Unit economics examines one order at a time. The remaining contribution still needs to cover fixed expenses.
---
คนจ่ายเร็วขึ้น มีอะไรต้องระวัง|Faster checkout at what cost?
ทีมเอาหน้ายืนยันออก จำนวนซื้อเพิ่มขึ้น แต่กลัวคนกดผิด ถ้าคุณต้องเลือกตัวเลขหนึ่งตัวไว้เตือนปัญหานี้ จะดูอะไร|Removing confirmation increases purchases. The team worries about accidental taps. Which signal would warn you?
🛒,→,💳,→,?
สัดส่วนแจ้งว่าสั่งผิด~Accidental order rate|จำนวนคนเข้าแอป~App visits
คนเข้าแอปบอกความนิยมแต่ไม่บอกว่ากดพลาด การดูรายงานสั่งผิดต่อจำนวนออเดอร์ช่วยเทียบได้แม้ยอดขายเปลี่ยน|Visits measure reach. Reports per order track errors even as sales volume changes.
1 / 100,→,6 / 200,=,3%
ตัวเลขที่ใช้เฝ้าผลเสียเรียกว่า Guardrail ตัวอย่างนี้จาก 1% เป็น 3% แม้จำนวนออเดอร์เพิ่มสองเท่า ความผิดพลาดต่อออเดอร์ก็ยังสูงขึ้น|A guardrail monitors harm. Here the error rate grew from one to three percent even after accounting for higher volume.
---
ปุ่มใหม่ดีจริง หรือแค่เป็นวันหยุด|Better button or busier weekend?
ลองปุ่มเดิมวันจันทร์และปุ่มใหม่วันเสาร์ คนซื้อวันเสาร์เยอะกว่า ถ้าอยากแยกผลของปุ่มจากผลของวัน ควรลองใหม่อย่างไร|The old button ran Monday and the new one Saturday. More people bought Saturday. How can we isolate the effect of the button?
Mon · A,≠,Sat · B
สุ่มสองแบบในวันเดียวกัน~Randomize both on the same day|ใช้แบบเดิมทุกจันทร์ แบบใหม่ทุกเสาร์~Repeat Monday A and Saturday B
ถ้าใช้คู่วันเดิมซ้ำก็ยังแยกไม่ออกว่าเป็นผลจากวันหรือปุ่ม การสุ่มพร้อมกันทำให้ทั้งสองกลุ่มเจอสภาพวันเดียวกัน|Repeating the schedule preserves the calendar difference. Concurrent randomization exposes both groups to the same days.
Mon · A,Mon · B
A/B test คือให้กลุ่มหนึ่งใช้ของเดิม อีกกลุ่มใช้ของใหม่ ตั้งตัววัดและช่วงทดสอบล่วงหน้า แล้วค่อยดูว่าผลต่างมากพอจะแยกจากความบังเอิญไหม|An A/B test compares control and treatment. Define the outcome and duration in advance and check uncertainty before deciding.
---
ยอดตกจริงหรือแค่รายงานหาย|Did sales drop or did the report lose data?
รายงานขึ้นว่าจ่ายสำเร็จ 7 ครั้ง แต่ธนาคารยืนยันว่ามีคนจ่าย 10 ครั้งตรงช่วงเดียวกัน ก่อนลดราคาดึงลูกค้า ควรทำอะไรก่อน|A report shows seven purchases. The bank confirms ten in the same window. What should you do before changing prices?
Bank:10,Report:7
เทียบรหัสการจ่ายทีละรายการ~Compare payment IDs|รีบเพิ่มคูปอง~Offer coupons now
ลองวงรหัสที่มีอยู่ทั้งสองที่ก่อน จะเห็นว่าต้องไล่หาเหตุของอีกสามรายการตรงไหน คูปองไม่ช่วยให้รู้ว่าข้อมูลหายหรือยอดตกจริง|Match IDs across both sources first. Investigate the three unmatched records. A coupon cannot explain the discrepancy.
10,−7,=,3 ?
Diagnosis คือการไล่หาสาเหตุ เริ่มจากเช็กว่าตัวเลขวัดสิ่งที่คิดจริง แล้วค่อยแยกตามช่วงเวลา รุ่นแอป หรือขั้นตอนที่เกิดปัญหา|Diagnosis starts by validating the measurement. Then isolate where the change begins by time, version or step.
---
แอปค้างหลังจ่ายเงิน กดซ้ำเลยไหม|Payment screen stuck. Should we retry?
คุณกดจ่าย 80 บาท หน้าจอหมุนอยู่นานแล้วขึ้นว่าหมดเวลารอ ระบบร้านอาจหักเงินแล้วหรือยังไม่ได้หักก็ได้ ควรทำอะไรก่อน|You pay 80 and the app times out. The payment could have succeeded or failed. What comes first?
📱,80,→,🏦,?
ตรวจรายการเดิม~Check the existing payment|สร้างรายการใหม่ทันที~Make a fresh payment
ถ้ารายการแรกสำเร็จแต่ข้อความตอบกลับหาย การสร้างรายการใหม่อาจกลายเป็นจ่าย 160 บาท ตรวจด้วยรหัสเดิมก่อนจึงปลอดภัยกว่า|If only the reply was lost, another payment could bring the total to 160. Check the original ID.
#42,→,Paid ✓,→,80
Timeout บอกว่ารอเกินกำหนด ไม่ได้ยืนยันผลธุรกรรม เวลาจัดลำดับงาน ให้เริ่มจากหยุดสิ่งที่อาจทำให้ผู้ใช้เสียหายเพิ่ม|A timeout means the wait expired. It says nothing conclusive about the charge. Prioritize preventing further harm.
---
ลูกค้าต้องรอส่งอีเมลก่อนถึงจะสั่งสำเร็จไหม|Must an order wait for email?
ร้านรับออเดอร์แล้ว แต่อีเมลใบเสร็จใช้เวลา 30 วินาที คุณจะให้ระบบทำอะไรก่อนตอบลูกค้าว่า “รับออเดอร์แล้ว”|Receipt email takes 30 seconds. What must happen before promising the customer their order was accepted?
📱,→,🗒️,→,✉️
บันทึกออเดอร์และงานส่งอีเมล~Save order and pending email|แค่ขึ้นข้อความว่าสำเร็จ~Just show success
ถ้าแสดงว่าสำเร็จก่อนจดรายการแล้วระบบดับ ร้านอาจไม่รู้ว่าต้องทำอาหารให้ใคร จดทั้งออเดอร์และงานค้างไว้ก่อนจึงส่งอีเมลตามทีหลังได้|If the app crashes after an early success message the kitchen might never get the order. Persist both the order and pending work.
Order ✓,→,📱 ✓,→,✉️
Database เหมือนสมุดบันทึกที่เก็บถาวร Queue เหมือนถาดใบงานที่รอทำ Worker เหมือนพนักงานที่หยิบงานไปทำต่อ|The database is the durable record. A queue holds pending tasks. A worker picks them up.
---
เปลี่ยนแอปทั้งประเทศในครั้งเดียวดีไหม|Should everyone receive the new release at once?
สมมติมีไรเดอร์ 1,000 คน คุณอยากเช็กว่ารุ่นใหม่กดรับงานได้จริง หากเกิดปัญหา จะจำกัดจำนวนคนที่ได้รับผลรอบแรกอย่างไร|There are 1,000 riders. You want to test a new acceptance screen while limiting the impact of any failure.
1,000,×,5%,=,?
ลองกับ 50 คนก่อน~Try 50 first|ปล่อยให้ครบ 1,000 ก่อน~Release to all 1,000
5 จากทุก 100 รวม 50 คน ถ้ามีปัญหายังเหลืออีก 950 คนใช้รุ่นเดิม ต้องตรวจด้วยว่ากลุ่มทดลองกดรับงานสำเร็จจริง|Five per hundred gives fifty. The other 950 stay on the old version while you check real job acceptance.
New:50,Old:950
การปล่อยกลุ่มเล็กก่อนเรียกว่า Canary ถ้าผลแย่เกินเกณฑ์ให้หยุดขยาย การย้อนกลับไปรุ่นเดิมเรียกว่า Rollback|A canary exposes a small group first. Stop expanding if harm exceeds your threshold. Reverting is called rollback.
---
ร้านขอเสียงดังขึ้น ควรแก้ตรงไหน|The shop wants a louder alert. What next?
ร้านพลาดออเดอร์แล้วขอให้เพิ่มเสียงเตือน คุณยังไม่รู้ว่าเครื่องอยู่ไกล เสียงเบา หรือไม่มีใครอยู่หน้าเครื่อง จะเริ่มอย่างไร|A shop missing orders asks for louder alerts. You do not know whether the terminal is far away, quiet or unattended. Where do you start?
📱,→,🔔,→,?
ดูจังหวะที่ร้านพลาดจริง~Observe a missed order|เร่งเสียงให้ทุกร้าน~Raise volume for everyone
ถ้าพนักงานอยู่ในครัวไกลเครื่อง เพิ่มเสียงอาจรบกวนลูกค้าแต่ยังไม่ได้ยิน ลองเอาจอแจ้งเตือนไปใกล้คนทำอาหารแล้ววัดผล|If workers are in a distant kitchen, more noise may disturb diners without helping. Try a nearer display and measure the outcome.
📱,→,👩‍🍳,→,✓
Product discovery คือการค้นว่าผู้ใช้ติดอะไร ก่อนทุ่มแรงสร้างวิธีแก้ วัดผลจากออเดอร์ที่พลาดลดลง ไม่ใช่จำนวนครั้งที่เสียงดัง|Product discovery identifies the obstacle first. Measure fewer missed orders rather than louder alerts.
---
แอปเดาเวลาส่งได้อย่างไร|How can an app estimate delivery time?
ก่อนสั่งอาหาร แอปรู้ระยะทางและรู้ว่าฝนตกไหม แต่ยังไม่รู้ว่าอาหารจะถึงกี่โมง ถ้าจะสอนโปรแกรมจากออเดอร์เก่า สิ่งใดใช้ทายตอนสั่งได้จริง|At checkout the app knows distance and weather. Which information is available to predict arrival?
📍 3 km,🌧️,→,? min
ระยะทาง~Distance|เวลาที่ส่งถึงจริง~Actual handoff time
ระยะทางรู้แล้วตอนกดสั่ง เวลาส่งถึงจริงต้องรอจนส่งเสร็จ จึงเอาไว้ตรวจว่าที่เคยทายใกล้เคียงแค่ไหน|Distance is available immediately. Actual arrival is known later and can be used to check the prediction.
20 min,→,25 min,→,5 min
ข้อมูลที่ใช้ทายเรียกว่า Feature กฎที่เรียนจากตัวอย่างเรียกว่า Model ถ้าทาย 20 นาทีแล้วจริง ๆ ใช้ 25 นาที แปลว่าทายสั้นไป 5 นาที|An input is a feature. A model learns from examples. A 20-minute prediction against an actual 25 minutes is five minutes early.`.split('\n---\n').map(r=>r.split('\n').map(l=>l.split('|')))
const lessonsState={}
function teaching(k){return lessonsState[k]??={stage:0,pick:null,swap:Math.random()<.5}}
function sceneChange(k,changes){
 Object.assign(teaching(k),changes)
 document.querySelector('#scene').innerHTML=scene(k)
}
function sceneButton(k,label,changes,cl=''){
 return btn(label,'sceneChange('+k+','+JSON.stringify(changes).replaceAll('"',"'")+')',cl)
}
function picture(s){
 if(s.startsWith('tree')){
 const out=s==='treeOut'
 return `<svg class="treeintro" viewBox="0 0 300 160" role="img" aria-label="8 → 3 → 1"><path d="M145 25 82 80 26 136M82 80 135 136M145 25 220 80" fill="none" stroke="var(--line)" stroke-width="4"/>${out?'<path d="M145 25 82 80 26 136" fill="none" stroke="#1fa678" stroke-width="4"/>':''}${[[145,25,8],[82,80,3],[26,136,1],[135,136,6],[220,80,10]].map(([x,y,v])=>`<circle cx="${x}" cy="${y}" r="19" fill="${out&&v===1?'#087451':'var(--paper)'}" stroke="var(--g)" stroke-width="2"/><text x="${x}" y="${y+6}" fill="${out&&v===1?'white':'var(--ink)'}" text-anchor="middle">${v}</text>`).join('')}</svg>`
 }
 if(s.startsWith('pile'))return `<div class="compare"><div>${T('กองจาน','Plates')}<div class="plates">${(s==='pile'?['C','B','A']:['B','A']).map(v=>'<b>'+v+'</b>').join('')}</div></div><div>${T('หัวแถวอยู่ซ้าย','Front on left')}${boxes(s==='pile'?['A','B','C']:['B','C'],0)}</div></div>`
 const arr=s.split(',')
 if(arr[0].includes(':')&&arr.every(x=>x.includes(':'))){
 const top=Math.max(...arr.map(x=>+x.split(':')[1]))
 return bars(arr.map(x=>{const [label,val]=x.split(':');return [label,+val]}))
 }
 return '<div class="tiles">'+arr.map(v=>['→','=','＋'].includes(v)?'<span>'+v+'</span>':'<b>'+esc(v)+'</b>').join('')+'</div>'
}
function money(s){
 const n=s.stage,cmp=n===4
 function wallets(a,b,label){
  return `<div class="ledger"><small>${label}</small><div class="wallets">${[a,b].map((v,i)=>`<div><span>${i?T('เพื่อน','Friend'):T('คุณ','You')}</span><strong>${en?"THB ":"฿"}${v}</strong><div class="coins">${'<i></i>'.repeat(v/10)}</div></div>`).join('')}</div><p>${T('รวมสองบัญชี','Combined balance')} <b>${en?"THB ":"฿"}${a+b}</b></p></div>`
 }
 let before=wallets(100,20,T('ยอดก่อนโอน · เหรียญละ 10 บาท','Before transfer · 10 per coin'))
 return `<p>${T(...scenes[9][1])}</p>${n===0?before:n===1?wallets(70,20,T('ยอดที่ระบบกำลังคำนวณ · ยังไม่บันทึก','Uncommitted working balances')):n===2?wallets(70,50,T('โอนสำเร็จ · บันทึกแล้ว','Committed')):n===3?wallets(100,20,T('ยกเลิก · ยอดเดิมยังอยู่','Rolled back')):wallets(70,20,T('ถ้าแยกบันทึกแล้วล่มกลางทาง','Separate writes interrupted halfway'))+wallets(100,20,T('ถ้าผูกเป็นรายการเดียวแล้วล่มก่อนยืนยัน','One transaction interrupted before commit'))}
 ${n===1?'<div class="pending"><div class="coins"><i></i><i></i><i></i></div>'+T('30 บาทที่รอบวกให้เพื่อน','30 baht awaiting credit')+'</div><p class="mut">'+T('ยอดจริงยังเหมือนเดิม · คุณ 100 บาท และเพื่อน 20 บาท','Saved balances are unchanged · You 100, friend 20')+'</p>':''}
 ${n===0?'<p>'+T('ถ้าคุณจ่าย 30 บาท คุณควรเหลือ 70 และเพื่อนควรมี 50 ลองเริ่มโอนแล้วดูว่าเกิดอะไรขึ้นก่อน','You expect to keep 70 and your friend to have 50. Start the transfer to see the first change.')+'</p>'+sceneButton(9,T('เริ่มโอน 30 บาท','Transfer 30'),{stage:1},'primary'):
 n===1?'<p>'+T('เห็นไหมว่าตอนนี้รวมกันได้แค่ 90 บาท? ระบบหัก 30 ในขั้นคำนวณแล้ว แต่ยังไม่ได้บวกให้เพื่อน ถ้าบันทึกแค่นี้ เงินจะหายไป 30 บาท จึงต้องรอให้ทำครบก่อน','The draft debits 30, leaving 90 in the draft. The credit is pending. The saved balances are still 100 and 20.')+'</p><b>'+T('ลองเลือกว่าจะเกิดอะไรขึ้นต่อ','Choose what happens next')+'</b><div class="actions">'+sceneButton(9,T('เพิ่มให้เพื่อนสำเร็จ','Credit succeeds'),{stage:2},'primary')+sceneButton(9,T('ระบบล่มก่อนเพิ่มเงิน','Crash before credit'),{stage:3})+'</div>':
 '<p class="reveal">'+(cmp?T('ดูยอดรวมแถวแรก เงินหายไป 30 เพราะบันทึกแค่ครึ่งเดียว แถวสองยกเลิกส่วนที่ทำค้างไว้ คุณไม่ได้เสียเงินและเพื่อนไม่ได้รับเงิน','The first total loses 30 because only the debit persisted. In the second, incomplete work is discarded so neither balance changes.'):n===2?T('เพื่อนได้เพิ่ม 30 เท่าที่คุณเสียไป รวมกันยังเป็น 120 พอทำครบ ระบบจึงยืนยันยอดใหม่ทั้งคู่ เรียกขั้นยืนยันนี้ว่า COMMIT','Your friend gained exactly what you paid. The total is still 120. Saving both changes is called COMMIT.'):T('เมื่อฐานข้อมูลกู้คืน การโอนที่ยังไม่ยืนยันจะไม่ค้างอยู่แค่ครึ่งเดียว การยกเลิกการเปลี่ยนแปลงที่ยังไม่ยืนยันเรียกว่า ROLLBACK คุณจึงยังมี 100 บาท ไม่ต้องรอเพื่อนโอนคืน','On recovery the uncommitted transfer leaves no partial debit. Undoing uncommitted changes is called ROLLBACK. You still have 100 without needing a refund.'))+'</p><p>'+T('การหักกับการเพิ่มทำทีละขั้น แต่เรากำหนดให้บันทึกด้วยกันเป็นรายการเดียว เรียกทั้งรายการว่า Transaction คุณสมบัติที่ผลต้องครบทั้งคู่หรือไม่เหลือเลยเรียกว่า Atomicity','Debit and credit happen in sequence. We group them into one transaction. The all-or-nothing property is atomicity.')+'</p><div class="actions">'+sceneButton(9,T('ลองอีกกรณี','Try another outcome'),{stage:1})+(!cmp?sceneButton(9,T('เทียบกับการบันทึกแยก','Compare separate writes'),{stage:4}):'')+'</div>'}
 ${n>=2?'<details><summary>'+T('ถ้าโอนสำเร็จแล้วเครื่องดับล่ะ','What if the machine fails after commit?')+'</summary>'+T('ถ้าฐานข้อมูลยืนยันการโอนเรียบร้อยแล้ว เมื่อระบบกลับมาต้องเห็นยอด 70 กับ 50 คุณสมบัติที่ยอดที่ยืนยันแล้วไม่หายเรียกว่า Durability ถ้าแค่หน้าจอแอปดับ เราอาจยังไม่รู้ว่าโอนสำเร็จหรือไม่ ต้องตรวจรหัสรายการเดิมก่อน','After a durable commit, recovery preserves 70 and 50. This is durability. An app disconnect alone leaves the outcome unknown. Check the original ID before retrying.')+'</details>':''}`
}
function scene(k){
 const s=teaching(k),[title,story,pic,opts,why,after,concept]=scenes[k]
 if(k===9)return money(s)
 const order=s.swap?[1,0]:[0,1]
 return `<p>${T(...story)}</p><div class="stagepic">${picture(pic[0])}</div>
 <div class="actions">${order.map(j=>{const text=opts[j].split('~');return sceneButton(k,esc(text[en?1:0]||text[0]),{pick:j},s.pick===j?j?'bad':'ok':'')}).join('')}</div>
 ${s.pick===null?'<small>'+T('เลือกคำตอบเพื่อดูว่าเกิดอะไรขึ้น ลองผิดได้ ไม่คิดคะแนน','Choose to reveal what happens. This is ungraded.')+'</small>':
 `<div class="reveal" aria-live="polite"><b>${s.pick?T('ลองดูตรงนี้อีกที','Look at this detail'):T('ถูกแล้ว ลองดูเหตุผล','Correct. Here is why.')}</b><p>${T(...why)}</p>${picture(after[0])}</div><h3>${lessons[k][0]}</h3><p>${T(...concept)}</p>${sceneButton(k,T('ลองใหม่','Try again'),{pick:null},'link')}`}`
}
// IDs 0–55 repeat with different inputs. Other IDs identify individual cases.
const readingSkills = `0|สลับกฎทุกก้าว|Alternating rules|เขียนเครื่องหมายเหนือช่องว่างระหว่างตัวเลข ลองแยกก้าวที่ 1, 3, 5 ออกจากก้าวที่ 2, 4 เช่น 3 → 6 → 10 → 20 → 24 ใช้ ×2 แล้ว +4 สลับกัน หลังบวกจึงต้องคูณ ตรวจว่ากฎใช้ได้กับทุกคู่ก่อนตอบ|Label the gaps, then compare odd and even moves separately. In 3 → 6 → 10 → 20 → 24 the moves alternate ×2 and +4. After adding, double. Verify every gap.
1|ผลต่างสองชั้น|Second differences|หากบวกเพิ่มไม่เท่ากัน ให้เขียนผลต่างเป็นอีกแถว เช่น 1, 4, 9, 16 ห่างกัน 3, 5, 7 ช่องว่างโตทีละ 2 ช่องถัดไปจึงกว้าง 9 ต้องบวก 9 กับ 16 เพื่อหาพจน์ถัดไป|Write a second row of gaps. The gaps in 1, 4, 9, 16 are 3, 5, 7. They grow by 2, so the next gap is 9. Add it to 16 to get the next term.
2|ขึ้นแล้วลงด้วยเปอร์เซ็นต์เท่ากัน|Changing bases|เปอร์เซ็นต์คิดจากยอดก่อนเปลี่ยนแต่ละครั้ง จาก 100 ขึ้น 20% ได้ 120 พอลง 20% ต้องลบ 24 เพราะฐานกลายเป็น 120 จึงเหลือ 96 เขียนเป็นตัวคูณ 1.2 × 0.8 ได้เลย|Each rate uses the amount just before that change. A 20% rise takes 100 to 120. The next 20% costs 24, leaving 96. Multiply by 1.2 then 0.8.
3|ย้อนหาราคาก่อนลด|Reverse a discount|ลด 20% แปลว่าจ่าย 80 ส่วนจากเดิม 100 ส่วน ถ้าจ่าย 240 บาท หนึ่งส่วนคือ 240 ÷ 80 = 3 บาท ราคาเดิมจึงเป็น 300 บาท ลองลดกลับอีกครั้งเพื่อตรวจ|After 20% off you pay 80 parts out of 100. If 80 parts cost 240, one costs 3. All 100 cost 300. Apply the discount again to check.
4|จากงานต่อคนเป็นงานทั้งทีม|Team throughput|อ่านหน่วยก่อน ถ้า 1 คนทำได้ 3 งานต่อชั่วโมง คน 4 คนทำพร้อมกันได้ 12 งานต่อชั่วโมง ทำ 2 ชั่วโมงจึงได้ 24 งาน วิธีนี้สมมติว่ามีงานพอและไม่มีคอขวดร่วม|Start with units. Four people doing three jobs per hour each complete twelve per hour, or 24 in two hours, assuming enough work and no shared bottleneck.
5|เครื่องเร็วไม่เท่ากัน|Combined rates|นาทีต่อชุดบอกเวลารอหนึ่งชุด ต้องกลับเศษส่วนเป็นชุดต่อนาทีก่อนบวก เช่น 4 กับ 2 นาที ในเวลา 4 นาทีเครื่องแรกผลิต 1 ชุด อีกเครื่อง 2 ชุด รวม 3 ชุด จึงเฉลี่ย 3/4 ชุดต่อนาที|Convert minutes per batch to batches per minute. In four minutes a four-minute printer finishes one and a two-minute printer finishes two. Together they average 3/4 batch per minute.
6|หยิบสองครั้งโดยไม่ใส่คืน|Without replacement|คำว่า both ต้องสำเร็จทั้งสองครั้ง วาดตั๋วทอง 2 ใบกับตั๋วธรรมดา 4 ใบ เมื่อใบแรกเป็นทอง ให้ขีดทิ้งจริง ๆ จึงเหลือทอง 1 ใน 5 โอกาสรวมเท่ากับ 2/6 × 1/5 การหยิบครั้งหลังขึ้นกับครั้งแรก|Both draws must succeed. Cross out a gold ticket after the first success. From two gold among six, only one gold among five remains. Multiply 2/6 by 1/5 because the second chance depends on the first.
7|อย่างน้อยหนึ่งครั้ง|At least one|โจทย์นับทั้งพลาดครั้งเดียวและพลาดสองครั้ง วิธีสั้นคือหากรณีตรงข้ามที่ผ่านทุกครั้ง ถ้าแต่ละครั้งพลาด 20% และเป็นอิสระ โอกาสผ่านทั้งคู่คือ 0.8 × 0.8 แล้วนำไปลบจาก 1|At least one failure includes two failures. The opposite is two successes. For independent requests with 20% failure, multiply 0.8 by 0.8 and subtract from one.
8|นับคนซ้ำตรงกลาง|Overlap|วาดวง A กับ B ซ้อนกัน ใส่จำนวนคนใช้ทั้งคู่ตรงกลางก่อน แล้วลบออกจากยอดแต่ละวงเพื่อหาคนใช้บริการเดียว ถ้าถามคนใช้สักบริการ ให้รวมสามส่วนโดยนับตรงกลางครั้งเดียว|Fill the intersection first. Subtract it from each total to find each exclusive region. For either service, add the three regions with the middle counted once.
9|คนที่อยู่นอกทั้งสองวง|Neither group|รวม A + B แล้วลบส่วนซ้ำหนึ่งครั้ง จะได้ทุกคนที่อยู่ในวงอย่างน้อยหนึ่งวง เอาจำนวนนี้ไปลบออกจากประชากรทั้งหมดจึงจะได้คนที่ไม่ใช้เลย|Add A and B and subtract the overlap once. This counts everyone inside either circle. Subtract that union from the whole population to get neither.
10|อ่านเงื่อนไขก่อนและหลัง|Ordering constraints|A precedes B แปลว่า A อยู่ก่อน B ส่วน C follows B ให้เขียน B → C ต่อเป็นสายเดียว แล้วตรวจทุกลูกศรจากซ้ายไปขวา คำว่าก่อนยังอนุญาตให้มีตัวอื่นคั่น|A precedes B means A → B. C follows B means B → C. Combine the arrows and check that every arrow points forward. Other items can appear between them.
11|ย้อนจากสิ่งที่เกิดไม่ได้|Contrapositive|ถ้า A ทำงานแล้ว B ต้องทำงาน เมื่อรู้ว่า B ไม่ทำงาน จึงตัด A ได้ แต่เห็น B ทำงานอย่างเดียวยืนยัน A ไม่ได้ เพราะอย่างอื่นอาจทำให้ B ทำงานเช่นกัน|If A guarantees B, observing no B rules out A. Observing B alone cannot establish A because B might have another cause.
12 321|กองซ้อนกับการย้อนงาน|Stack and undo|วาดกองจากล่างขึ้นบน push วางบนยอด pop หยิบยอดออกหนึ่งตัว ทุกครั้งที่ย้อนการแก้ไขจะย้อนงานล่าสุดก่อน ถ้าถาม bottom ให้ดูชิ้นแรกที่ยังไม่ถูกหยิบออก|Draw a stack bottom to top. Push adds at the top and pop removes the top. Undo reverses the newest change first. Bottom means the earliest surviving item.
13 320|คิวและช่องว่างถัดไป|FIFO and circular queues|คิวเรียกคนที่รอนานที่สุดก่อน front คือช่องของคนแรก size คือจำนวนคน ให้ก้าวจาก front ไปข้างหน้า size ครั้งเพื่อหาช่องว่าง วนกลับด้วยเศษหารความจุ เช่น (8 + 3) % 10 = 1 ต้องเช็กว่าคิวยังไม่เต็มด้วย|Serve the oldest arrival first. From front, advance size slots to find the next insertion point. Wrap by capacity, e.g. (8 + 3) % 10 = 1. Check for a full queue before writing.
14|ค้นหาโดยตัดครึ่ง|Binary search|เมื่อข้อมูลเรียงแล้ว เทียบกับค่ากลางเพื่อตัดฝั่งที่เป็นไปไม่ได้ออก 16 → 8 → 4 → 2 → 1 มีลูกศร 4 อัน จึงหารครึ่ง 4 รอบ ค่านี้คือ log₂16 ถ้าถามจำนวนครั้งที่เทียบจริงต้องดูการตรวจตัวสุดท้ายด้วย|Sorted order lets you discard half after comparing the midpoint. Count arrows in 16 → 8 → 4 → 2 → 1. Four halvings equal log₂16. A final equality check may add a comparison.
15|ดูพจน์ที่โตเร็วที่สุด|Dominant term|Θ บอกขนาดการเติบโตเมื่อ n ใหญ่มาก เปรียบเทียบ 1, log n, n, n log n, n² ตามลำดับ เมื่อ n เพิ่มสองเท่า n² โตสี่เท่า จึงชนะ n log n ในระยะยาวแม้มีตัวคูณเล็กกว่า|Θ describes the growth rate for large inputs. In increasing order compare 1, log n, n, n log n and n². Doubling n quadruples n². Eventually it dominates n log n regardless of fixed coefficients.
322|หาเส้นทางที่ผ่านน้อยจุด|BFS by layers|ถ้าแต่ละเส้นมีค่าเท่ากัน ใช้คิวสำรวจเพื่อนบ้านระยะหนึ่งก้าวให้ครบก่อนสองก้าว ทำเครื่องหมายตอนเข้าคิว ครั้งแรกที่พบจุดหมายจึงใช้จำนวนเส้นน้อยสุด ถ้าน้ำหนักต่างกันเส้นน้อยอาจแพงกว่า|For equal edge costs, a queue visits all one-hop neighbors before two-hop neighbors. Mark vertices on enqueue. First discovery minimizes hops, which need not minimize cost with unequal weights.
323|ทำไมขยายอาร์เรย์แล้วยังเฉลี่ยเร็ว|Amortized append|อาร์เรย์เต็มต้องย้ายสมาชิกเก่าไปที่ใหม่ การเพิ่มครั้งนั้นอาจใช้เวลา Θ(n) แต่ถ้าขยายเป็นสองเท่า การโตจนจุ 8 คัดลอกเพียง 1 + 2 + 4 ตัว รวมงานเขียนใหม่ 8 ครั้งแล้วหารด้วย 8 จะเห็นว่าต้นทุนเฉลี่ยต่อครั้งมีขอบเขตคงที่|A resize copies the old elements and can cost Θ(n). Doubling up to capacity eight copies 1 + 2 + 4 elements over eight appends. The geometric sum stays linear, giving constant amortized cost per append.
16|แถวที่ไม่มีค่า|Counting NULLs|NULL แปลว่ายังไม่มีค่า ตารางมีคูปอง [A, NULL, A, 0] จะได้ COUNT(*) = 4 เพราะนับแถว แต่ COUNT(coupon) = 3 เพราะข้าม NULL ค่า 0 และค่าซ้ำยังถูกนับ|NULL represents a missing value. For [A, NULL, A, 0], COUNT(*) counts four rows while COUNT(coupon) skips NULL and counts three. Zero and duplicates still count.
17 324|จับคู่ข้อมูลสองตาราง|Matching rows|JOIN สร้างหนึ่งแถวต่อคู่ที่ตรงเงื่อนไข เมนู A และ B ต่างจับคู่กับรีวิว 1, 2, 3 ของร้านได้ จึงมี 6 คู่ หากร้านไม่มีรีวิว INNER JOIN จะตัดร้านนั้นออก ส่วน LEFT JOIN ที่ตั้งร้านไว้ซ้ายยังเก็บร้านไว้และเติม NULL ฝั่งขวา|JOIN emits one row per match. Dishes A and B each match reviews 1, 2, 3 for the shop, giving six pairs. INNER JOIN loses unmatched shops. Shops LEFT JOIN Reviews retains them with NULL review fields.
325|กรองแถวกับกรองกลุ่ม|Filtering groups|อยากหาร้านที่มีออเดอร์จ่ายแล้วเกิน 5 รายการ ใช้ WHERE เลือกเฉพาะรายการที่จ่ายแล้ว จากนั้น GROUP BY shop_id รวมตามร้าน แล้ว HAVING COUNT(*) > 5 คัดร้านหลังนับ|To find shops with over five paid orders, WHERE selects paid rows, GROUP BY shop_id forms shop groups, and HAVING COUNT(*) > 5 keeps groups after counting.
18 326|ถ้าระบบหยุดกลางทาง|Before and after commit|การโอนเงินต้องหักผู้ส่งและเพิ่มผู้รับในงานเดียว BEGIN เริ่มงาน หากเพิ่มไม่สำเร็จ ROLLBACK ย้อนยอดทั้งชุด คุณสมบัตินี้คือ Atomicity เมื่อ COMMIT สำเร็จแล้วระบบล่มและกู้ยอดที่บันทึกกลับมาได้ เรียก Durability|A transfer combines debit and credit. BEGIN starts the unit. If credit fails, ROLLBACK undoes the debit as well. That is atomicity. Recovering changes after a successful COMMIT and crash is durability.
19|ยอดที่ถูกเขียนทับ|Lost update|สองคนอ่านยอด 10 พร้อมกัน ต่างลบหนึ่งจากเลขเดิมแล้วเขียน 9 ทั้งคู่ ผลที่ควรได้คือ 8 จึงหายไปหนึ่งการลด หากทุกคนอ่านค่าเดิมแล้วเขียนทับ ให้เทียบยอดจริงกับยอดที่ทำทีละคน ใช้คำสั่งลดค่าในฐานข้อมูลโดยตรงหรือล็อกก่อนอ่านเพื่อป้องกัน|Two readers see 10 and each writes 9. Serial execution would leave 8, so one decrement was lost. Compare the stored value with the serial outcome. Use an atomic decrement or lock before reading.
327|รหัสนี้มีเจ้าของอยู่จริงไหม|Foreign keys|ตารางลูกค้ามีรหัส 1 และ 2 ออเดอร์ที่ใส่รหัส 99 มีค่าครบจึงผ่าน NOT NULL แต่ยังชี้ไปหาคนที่ไม่มีจริง Foreign key ตรวจรหัสกับตารางลูกค้าและปฏิเสธรายการนี้|With customer IDs 1 and 2, an order for 99 passes NOT NULL but points nowhere. A foreign key checks the referenced table and rejects that order.
20|หน่วยความจำแบ่งเป็นหน้าอย่างไร|Memory pages|Page คือพื้นที่ขนาดคงที่ ลองนึกถึงกล่องที่จุได้ 4 KiB เท่ากันทุกกล่อง โดย 1 KiB คือ 1,024 ไบต์ เมื่อเริ่มตรงต้นหน้า ให้หารขนาดข้อมูลด้วยขนาดหน้า ถ้าเหลือเศษแม้แต่ไบต์เดียวก็ต้องเปิดอีกหน้า จึงปัดขึ้นเสมอ|A page is a fixed-size block of memory. Think of boxes holding 4 KiB each, where 1 KiB is 1,024 bytes. Starting at a page boundary, divide data size by page size and round up. Even one leftover byte needs another page.
21|CPU ทำงานได้ทีละเท่าไร|One CPU core|งานที่ใช้ CPU ตลอดต้องใช้เวลาบนแกนประมวลผลจริง งานสองงานที่ต้องใช้ 3 ms เท่ากัน ถ้ามีแกนเดียวให้บวกเป็น 6 ms แม้สลับกันทำก็ยังใช้เวลารวมเท่าเดิมเมื่อไม่มีค่าเสียเวลาสลับงาน|CPU-bound jobs need actual processor time. Two jobs needing 3 ms each on one core consume 6 ms in total. Interleaving changes who finishes first but adds no time if switching is free.
329|ส่วนที่ใช้ร่วมกันและส่วนของใครของมัน|Processes and threads|Process คือโปรแกรมที่กำลังทำงานพร้อมพื้นที่ความจำของมัน ภายในอาจมีหลาย Thread หรือลำดับการทำงาน แต่ละตัวมี Stack เก็บการเรียกฟังก์ชันของตัวเอง ข้อมูลบน Heap เช่นยอดสินค้าอาจถูกอ่านและแก้ร่วมกัน จังหวะการเขียนจึงมีผล|A process is a running program with its own address space. Threads are paths of execution within it. Each has a call stack, but objects on the heap such as stock counts can be shared. The order of writes can affect the result.
328|รอกันจนไม่มีใครไปต่อได้|Deadlock|Lock เปรียบเหมือนกุญแจที่ถือได้ทีละคน A ถือกุญแจร้านและรอกุญแจคลัง B ถือกุญแจคลังและรอกุญแจร้าน หากทั้งคู่ไม่ปล่อยก็หยุดตลอดไป ต่างจาก race ที่งานเดินต่อแต่ผลขึ้นกับจังหวะ กำหนดให้ทุกคนขอกุญแจตามลำดับเดียวกันเพื่อตัดวงรอ|A lock grants exclusive access. A holds shop and waits for stock. B holds stock and waits for shop. Neither releases, so both stall. In a race, work proceeds but timing affects the result. A common lock order prevents this cycle.
22|รอผลก่อนส่งครั้งต่อไป|Sequential requests|RTT คือเวลาเดินทางไปและกลับหนึ่งรอบ ถ้าแยกเวลาประมวลผลของเซิร์ฟเวอร์ไว้ ให้บวกกับ RTT ก่อน เมื่อคำขอถัดไปต้องรอผลคำขอก่อนหน้า ให้วาดช่วงเวลาต่อท้ายกัน|RTT covers a round trip. Add server processing if listed separately. When each request waits for the previous result, draw the durations end to end and sum them.
23|เริ่มพร้อมกัน รอครบทุกตัว|Parallel requests|วาดเส้นเริ่มที่ศูนย์เดียวกัน ถ้าคำขอหนึ่งเสร็จที่ 20 ms อีกคำขอเสร็จที่ 50 ms ตอน 20 ms ยังขาดผลอีกหนึ่งชิ้น คำว่า all ready จึงใช้เวลาตัวที่ช้าที่สุด|Draw both timelines from zero. If one ends at 20 ms and one at 50 ms, the first result still leaves one outstanding. All ready means the latest finish.
330 331|จากชื่อเว็บถึงผลตอบกลับ|DNS and HTTP|DNS แปลงชื่อเว็บเป็นที่อยู่ IP เพื่อให้ติดต่อปลายทางได้ จากนั้น HTTP ส่งคำขอไปหาเซิร์ฟเวอร์ ถ้าได้ 404 แปลว่าติดต่อได้แต่หาเนื้อหาที่ร้องขอไม่เจอ ส่วน 403 คือไม่อนุญาตและ 500 คือเซิร์ฟเวอร์เกิดปัญหา|DNS resolves a hostname to an IP address. HTTP then requests a resource. A 404 means the server responded but the resource was not found. A 403 means forbidden and 500 indicates a server error.
24|เวลาเฉลี่ยของการอ่าน|Mean cache latency|Cache เก็บสำเนาใกล้ผู้ใช้ เจอสำเนาเรียก hit หาไม่เจอเรียก miss คิดเวลารวมของสองกลุ่มแล้วหารจำนวนครั้งทั้งหมด ถ้าโจทย์บอกเวลารวมของ miss แล้ว อย่าบวกเวลาเช็กซ้ำ|A cache keeps nearby copies. A hit finds one and a miss needs another source. Sum the time spent on hits and misses and divide by total reads. A stated total miss time already includes lookup.
25|ใครถูกเอาออกก่อน|LRU eviction|เรียงจากซ้ายสุดที่ไม่ได้ใช้นานที่สุดไปขวาสุดที่เพิ่งใช้ อ่านตัวเดิมก็ต้องย้ายไปขวา เช่น A B แล้วอ่าน A ได้ B A เมื่อเต็มและ C เข้ามาจึงเอา B ออก|Keep least recently used on the left and newest on the right. A hit also moves its key right. Reading A from A B gives B A, so adding C at capacity two evicts B.
332 333|สำเนาเก่าและคำขอพร้อมกัน|Expiry and coalescing|TTL กำหนดอายุสำเนา เก็บนานลดการโหลดใหม่แต่ราคาอาจเก่า เมื่อหมดอายุแล้วคนร้อยคนขอข้อมูลเดียวกันพร้อมกัน ให้คำขอแรกโหลดและให้ที่เหลือรอผลร่วมกัน เรียกว่า coalescing|TTL limits how long a copy is kept. Longer lifetimes can serve stale prices. If a hundred requests miss the same key at once, coalescing lets one fetch serve all waiting callers.
26 335|ตำแหน่งลูกใน Heap|Heap indexing|Heap เก็บต้นไม้ทีละชั้น เมื่อรากอยู่ช่อง 0 ลูกของตำแหน่ง i อยู่ที่ 2i+1 และ 2i+2 ตรวจว่าดัชนียังน้อยกว่าจำนวนสมาชิก Max heap วางค่ามากสุดที่ราก เอาออกแล้วเลื่อนตัวท้ายขึ้นมาจัดลำดับใหม่|Store the tree level by level. With root index 0, children are at 2i+1 and 2i+2 when below the array length. A max heap keeps the largest at the root. Replace it with the last item and sift down after removal.
27|นับเส้นเชื่อม|Tree edges|ต้นไม้เชื่อมถึงกันและไม่มีวง เริ่มจากรากหนึ่งจุดที่ไม่มีเส้น ทุกจุดใหม่ต้องต่อเข้ามาด้วยเส้นเดียวจึงไม่เกิดวง เมื่อนับ n จุดจึงได้ n−1 เส้น|A tree is connected and acyclic. Start with one root and no edges. Each additional vertex joins by exactly one edge to avoid cycles. Thus n vertices need n−1 edges.
334|เดิน BST ให้เรียงค่า|Inorder traversal|ในต้นไม้ค้นหาที่ไม่มีค่าซ้ำ ทุกค่าในกิ่งซ้ายเล็กกว่าราก ทุกค่าในกิ่งขวาใหญ่กว่า อ่านกิ่งซ้ายทั้งกิ่งก่อนรากแล้วจึงอ่านขวา ทำกฎนี้ซ้ำในทุกกิ่ง จึงได้ค่าจากน้อยไปมาก|In a BST with distinct keys the entire left subtree is smaller and the right larger. Apply left, root, right recursively at every node to emit sorted keys.
28|ชนิดที่ประกาศกับตัวจริง|Virtual dispatch|ตัวแปรชนิด Vehicle อาจชี้ไปยังวัตถุ Bike ถ้า fee เป็นเมธอดแบบ virtual และ Bike เขียนทับไว้ ให้ใช้ราคาของ Bike เพราะตอนเรียกจะดูชนิดของวัตถุจริง|A Vehicle reference may point to a Bike. If Bike overrides a virtual fee method, calling it dispatches to the actual Bike object.
29|ค่าร่วมของคลาส|Static fields|วาดช่องนับเพียงช่องเดียวเหนือวัตถุทุกตัวเมื่อเห็น static ส่วนค่าประจำตัวให้วาดแยก เมื่อสร้างวัตถุตัวใหม่แล้วเพิ่มตัวนับร่วม แม้ย้อนกลับไปถามตัวแรกก็จะเห็นยอดล่าสุด|Draw one shared box for a static counter and separate boxes for instance fields. Each construction updates the shared box, so even the first object observes the latest count.
336 337|ซ่อนข้อมูลหรือสลับวิธีทำ|Encapsulation and Strategy|ถ้ายอดเงินแก้ได้ผ่านคำสั่งถอนที่ตรวจยอดก่อนเท่านั้น นี่คือ encapsulation แต่ถ้าเลือกสูตรคิดค่าส่งหลายแบบผ่านคำสั่งเดียวกันโดยเปลี่ยนตัวคำนวณได้ นี่คือ Strategy|Encapsulation protects a balance behind a checked withdrawal method. Strategy lets a caller swap delivery pricing algorithms through one common method.
30|ตรวจขอบเขต|Boundary values|คำว่า inclusive รวมปลายทั้งสองด้วย ถ้ารับ 1 ถึง 20 ให้ลอง 0 กับ 1 ที่ขอบล่าง และ 20 กับ 21 ที่ขอบบน แต่ละคู่ต้องมีค่าที่รับได้กับค่าที่ถูกปฏิเสธ|Inclusive includes both endpoints. For 1 through 20, test 0 and 1 at the bottom and 20 and 21 at the top. Each pair straddles acceptance.
31|ส่งซ้ำโดยไม่จ่ายซ้ำ|Idempotency|ถ้าแอปไม่ได้รับคำตอบ อาจเป็นเพียงข้อความตอบกลับหาย ให้ส่งรหัสรายการเดิมซ้ำ เซิร์ฟเวอร์ตรวจผลที่บันทึกไว้และส่งผลเดิมกลับ นับจำนวนการหักเงินจริงแยกจากจำนวนครั้งที่ส่ง|A response can be lost after a successful charge. Retry with the same operation key so the server can return its saved result. Count actual charges separately from request attempts.
338 339|ทดสอบส่วนเดียวหรือทดสอบรอยต่อ|Test scope|ลองสูตรลดราคาด้วยตัวเลขที่กำหนดโดยไม่เชื่อมบริการอื่นคือ unit test ถ้าต้องตรวจว่า API กับฐานข้อมูลจริงส่งชนิดข้อมูลตรงกัน ต้องต่อทั้งคู่ในการทดสอบ integration|Testing a discount function alone is a unit test. To catch incompatible data types between an API and its database adapter, exercise both in an integration test.
32|ลูปบวกสะสม|Running totals|range(1, 4) เริ่มที่ 1 และหยุดก่อน 4 เครื่องหมาย += อ่านค่าเดิมมาบวกแล้วเขียนกลับ วาดสองคอลัมน์ j กับ s หลังจบรอบ จะได้ (1,1) (2,3) (3,6) เมื่อเริ่ม s ที่ 0|range(1, 4) stops before 4. The += operator adds to the previous value. Track j and s after every pass. Starting at zero gives (1,1), (2,3), (3,6).
33|นับรอบจนเงื่อนไขเป็นเท็จ|While and integer halving|ตรวจเงื่อนไขก่อนเข้าทุกรอบ สำหรับจำนวนเต็มบวก 5 หารสองแบบทิ้งเศษได้ 2 แล้ว 1 แล้ว 0 รอบที่กลายเป็น 0 ยังเพิ่มตัวนับก่อนกลับไปตรวจเงื่อนไข|Check the condition before each pass. Integer halving takes 5 to 2 to 1 to 0. The pass that produces zero still increments the counter before the next check.
34|สองชื่อชี้ของชิ้นเดียว|Array references|วาดกล่องอาร์เรย์เพียงกล่องเดียวหลัง let b = a แล้วลากลูกศรจากทั้งสองชื่อมาหากล่อง การเขียน b[0] เปลี่ยนช่องเดียวกับที่ a[0] อ่าน ต่างจากการสร้างอาร์เรย์ใหม่ด้วย [...a]|After let b = a, draw two arrows to one array. Writing b[0] changes the slot read through a[0]. Spreading into [...a] would make a new outer array.
35|แถวที่ใช้กล่องเดียวกัน|Repeated nested lists|Python ใช้ [[2]] * 3 สร้างทางเข้าถึงแถวเดียวกันสามทาง แก้สมาชิกข้างในครั้งเดียวจึงเห็น 3 ทั้งสามแถว เมื่อนำมาบวกยังอ่านครบสามครั้ง ใช้ [[2] for _ in range(3)] ถ้าต้องการแถวแยก|Python [[2]] * 3 repeats a reference to one row. Incrementing its item shows 3 through all three references, and sum reads it three times. A comprehension can create independent rows.
36|เรียกลงไปแล้วค่อยบวกกลับ|Unwinding recursion|มอง return t + f(t−2) เป็นงานบวกที่รอคำตอบ จด t ค้างไว้จนถึงเงื่อนไขหยุด แล้วแทนค่ากลับจากในสุด เช่น f(5) = 5 + (3 + f(1)) อ่านค่าฐานจากโค้ดทุกครั้ง|Treat t + f(t−2) as a pending addition. Keep each t until reaching the stopping condition. Substitute from inside out, as in f(5) = 5 + (3 + f(1)). Read the base case carefully.
37|แตกเป็นสองกิ่ง|Two recursive calls|ถ้าฟังก์ชันคืน f(t−1) + f(t−2) ให้คำนวณทั้งสองกิ่ง วิธีลัดคือจดตารางตั้งแต่ f(0) และ f(1) แล้วบวกสองช่องล่าสุดเพื่อสร้างช่องใหม่ แยกค่าที่คืนออกจากจำนวนครั้งที่เรียก|For f(t−1) + f(t−2), both branches contribute. Tabulate from f(0) and f(1), adding the previous two results. Returned value and number of calls differ.
38|ผลหารกับเศษ|Quotient and remainder|ใน C++ เมื่อทั้งสองฝั่งเป็นจำนวนเต็มบวก 17 / 3 ได้ 5 ส่วน 17 % 3 ได้ 2 ตรวจด้วย 17 = 3 × 5 + 2 คำนวณสองส่วนก่อนนำไปบวก|With positive integer operands in C++, 17 / 3 gives 5 and 17 % 3 gives 2. Check 17 = 3 × 5 + 2 before adding the results.
39|บวกเลขหรือต่อข้อความ|String concatenation|ใน JavaScript วงเล็บมาก่อน จากนั้นอ่านสายของ + จากซ้ายไปขวา ถ้ามีข้อความอยู่ฝั่งหนึ่งให้ต่อข้อความ เช่น "2" + 3 + 4 ได้ "234" แต่ "2" + (3 + 4) ได้ "27"|In JavaScript evaluate parentheses first, then chains of + left to right. A string operand triggers concatenation. "2" + 3 + 4 gives "234", while "2" + (3 + 4) gives "27".
40|เลือกบางช่องด้วย Slice|Slicing|a[start:stop:step] ให้เริ่มที่ดัชนี start กระโดดทีละ step และหยุดก่อน stop เมื่อก้าวเป็นบวก เช่น 1:7:2 เลือกช่อง 1, 3, 5 คำว่า len ถามจำนวนช่องที่เลือก|For a positive step, a[start:stop:step] starts at start, advances by step and stops before stop. The slice 1:7:2 selects indices 1, 3, 5. len counts selected items.
41 358|กรองก่อนรวม|Filter and reduce|filter เก็บเฉพาะค่าที่ผ่านเงื่อนไข เครื่องหมาย > ตัดค่าที่เท่ากันออก จากนั้น reduce เริ่มจากค่าตั้งต้นที่ระบุและรวมทีละตัว ถ้าเจอคู่ [status,n] ให้ตรวจสถานะแล้วบวกเฉพาะ n|filter retains matching values. Strict > excludes equality. reduce starts with its initial accumulator and folds in one item at a time. For [status,n] pairs, test the status and sum the count.
42 357|หยุดลูปไหน|Break|break ออกจากลูปชั้นในสุดที่ครอบคำสั่งนั้น บรรทัดก่อน break ในรอบนั้นทำไปแล้ว บรรทัดที่เหลือในลูปถูกข้าม ถ้าเพิ่มตัวนับก่อนตรวจสำเร็จ ต้องนับครั้งที่สำเร็จด้วย|break exits the innermost enclosing loop. Earlier statements in that pass have already run. A counter incremented before a success check includes the successful attempt.
43|ข้ามหนึ่งรอบ|Continue|continue ข้ามคำสั่งที่เหลือในรอบปัจจุบันแล้วไปทำรอบต่อไป ถ้าเจอ i % 2 == 0 แล้ว continue ก่อนบวก ให้ขีดเลขคู่ออกและรวมเฉพาะเลขคี่|continue skips the rest of this iteration. If i % 2 == 0 triggers it before addition, cross out the even numbers and sum only odd ones.
44|สร้างฟังก์ชันกับเรียกฟังก์ชัน|Closures|() => i เก็บวิธีอ่าน i ไว้ใช้ทีหลัง ในลูปที่ใช้ var ทุกฟังก์ชันอ้างถึง i ตัวเดียวกัน ดูว่า i มีค่าเท่าไรตอนเรียกหลังลูปจบ ส่วน let ในหัวลูปสร้างตัวแปรแยกต่อรอบ|An arrow function reading i runs later. With var all closures share one binding, so read i at invocation after the loop. A for loop with let creates per-iteration bindings.
45|สำเนากับชื่อแทนใน C++|Value and reference|int v รับสำเนา ส่วน int& w เป็นชื่อแทนตัวเดิม เมื่อส่ง a เข้าไปทั้งสองตำแหน่ง วาดช่อง v ใหม่แต่เขียน w ไว้ข้าง a การเปลี่ยน v ยังไม่กระทบ a จนกว่าจะเขียนผ่าน w|int v gets a copy while int& w aliases the caller’s variable. For f(a,a) draw a new slot for v but label the original a also w. Only writes through w change a directly.
46|ย้ายหัวไปท้าย|Rotating a queue|อ่านคำสั่งซ้อนจากในออกนอก dequeue หยิบหัวออกก่อน นำค่านั้นไปคำนวณแล้ว enqueue ต่อท้าย วาดคิวใหม่หลังจบแต่ละรอบ front อ่านหัวโดยไม่เอาออก|Evaluate inside out. Dequeue removes the head, transform that value and enqueue it at the tail. Redraw after each pass. Front reads the head without removing it.
47 356|ตรวจสมาชิกด้วย Set|Set membership|Set เก็บค่าไม่ซ้ำ ถ้าเช็กก่อนเพิ่ม จะรู้ว่าค่านี้เคยปรากฏหรือยัง สำหรับ [2,2,2] มีค่าใหม่ครั้งเดียว พบซ้ำสองครั้ง ดูว่าโจทย์ให้บวกค่าที่ซ้ำทุกครั้งหรือข้ามค่าซ้ำแล้วนับเฉพาะรายการใหม่|A set stores distinct values. Checking before insertion distinguishes new from repeated arrivals. In [2,2,2] there is one new value and two repeats. Check whether to sum repeats or skip them and count new values.
359|รอเพิ่มเป็นสองเท่าแบบมีเพดาน|Capped backoff|เขียนเวลาที่รอจริงก่อนคำนวณเวลารอบหน้า min เลือกค่าที่น้อยกว่า เมื่อชนเพดานแล้วรอบถัดไปจะรอเท่าเดิม คำว่ารวมต้องบวกเวลาทุกครั้งที่รอ|Record the current wait before computing the next one. min caps the doubled delay, so later waits stay at the cap. Sum the waits actually incurred.
48|หาอัตราจากจุดเริ่มที่ถูกต้อง|Funnel conversion|Funnel คือลำดับที่คนผ่าน เช่น เห็นร้าน 100 คน ใส่ตะกร้า 40 จ่าย 20 ถ้าถามจากผู้เห็นทั้งหมดให้หาร 20 ด้วย 100 แต่ถ้าถามจากผู้ใส่ตะกร้าให้หาร 20 ด้วย 40 วงคำที่ระบุกลุ่มเริ่มต้นก่อนคำนวณ|A funnel follows people through stages. Of 100 viewers, 40 add to cart and 20 pay. Divide 20 by 100 for overall conversion or by 40 for cart-to-paid. Circle the starting group.
49|หลุดกี่คนกับหลุดกี่เปอร์เซ็นต์|Drop-off|ลบจำนวนปลายช่วงออกจากต้นช่วงก่อน เช่น 100 → 60 → 30 เสีย 40 และ 30 คนตามลำดับ แต่คิดเป็น 40% และ 50% เมื่อหารด้วยคนที่เข้ามาแต่ละช่วง คำตอบจึงขึ้นกับหน่วยที่ถาม|Subtract adjacent counts. In 100 → 60 → 30 the losses are 40 and 30 people, but 40% and 50% of stage entrants. Check whether the question asks for counts or rates.
50|โตเท่าไรเมื่อเทียบฐานเดิม|Relative lift|จาก 20% ขึ้นเป็น 25% ส่วนที่เพิ่มคือ 5 จุดเปอร์เซ็นต์ ถ้าเทียบกับของเดิม 20 ส่วนที่เพิ่ม 5 คือหนึ่งในสี่ จึงโต 25% ใช้ (ใหม่ − เดิม) ÷ เดิม ถ้าฐานเป็นศูนย์จะหารไม่ได้|A change from 20% to 25% adds five percentage points. Five is one quarter of the original twenty, so relative lift is 25%. Divide the difference by the old rate only when nonzero.
51|ลบอัตราของสองกลุ่ม|Percentage points|เมื่อกลุ่มใหญ่ไม่เท่ากัน ให้หาอัตราแต่ละกลุ่มก่อน A สำเร็จ 10/50 คือ 20% ส่วน B สำเร็จ 25/100 คือ 25% ส่วนต่าง B − A คือ 5 จุดเปอร์เซ็นต์|Normalize unequal groups separately. A has 10/50 or 20% and B has 25/100 or 25%. Subtract rates to get a difference of five percentage points.
52|กลับมาจากกลุ่มเดิมกี่คน|Cohort retention|Cohort คือคนที่เริ่มในช่วงเดียวกัน เช่น สมัครวันจันทร์ จดรายชื่อชุดนั้นไว้ วันที่ 7 ตรวจว่าในรายชื่อเดิมมีใครกลับมาบ้าง แล้วหารด้วยขนาดกลุ่มเดิม คนสมัครใหม่ไม่อยู่ในรายชื่อนี้|A cohort is a fixed group such as Monday signups. On day seven count returning members of that original list and divide by its size. New signups are outside the cohort.
53|รวมกลุ่มขนาดต่างกัน|Weighted averages|แปลงอัตรากลับเป็นคน เช่น 10% ของ 100 และ 30% ของ 300 ได้ 10 และ 90 คน รวม 100 จาก 400 เท่ากับ 25% ถ้าเฉลี่ยอัตราตรง ๆ กลุ่มเล็กจะมีน้ำหนักเกินจริง|Convert rates to counts. Ten percent of 100 and thirty percent of 300 give 10 and 90. Together that is 100/400 or 25%. A simple mean would overweight the smaller group.
54|เงินที่เหลือจากยอดเพิ่ม|Incremental contribution|ยอดขายยังมีต้นทุน ให้ดูว่าตัวเลขต่อออเดอร์หักอะไรแล้ว หักเงินอุดหนุนที่ยังไม่รวมออกครั้งเดียว จากนั้นคูณเฉพาะออเดอร์ที่เพิ่มเพราะแคมเปญ|Check which costs the per-order figure already excludes. Deduct remaining subsidies once and multiply by orders caused by the campaign.
55|ต้นทุนต่อผู้ซื้อใหม่|Acquisition cost|นำค่าแคมเปญหารด้วยจำนวนลูกค้าใหม่ที่เข้าเกณฑ์ หน่วยเป็นบาทต่อคน คนเดียวซื้อหลายครั้งยังนับเป็นคนเดียว หากถามผลเพิ่มจริงต้องหักคนที่น่าจะซื้ออยู่แล้ว|Divide campaign spend by qualifying new buyers. The unit is money per person. Repeat purchases do not add buyers. For incremental acquisition exclude those who would have bought anyway.
280 281 282 283 284|ใครอาจเสียประโยชน์|Guardrails|Guardrail คือตัวเลขเฝ้าระวังผลข้างเคียง เริ่มจากถามว่าถ้าตัวเลขหลักดีขึ้น ใครอาจเดือดร้อน เช่น รวมเที่ยวช่วยลดระยะทางแต่อาหารอาจช้า จึงดูสัดส่วนส่งเกินเวลานัด หากเป็นฝั่งไรเดอร์ให้ตรวจรายได้สุทธิต่อชั่วโมงออนไลน์|A guardrail monitors unintended harm. Ask who could lose when the main metric improves. Batching saves distance but may cause lateness, so monitor the late share. For rider economics track net earnings per online hour.
285 286 287 288 289|วัดผลที่ผู้ใช้ต้องการ|Direct outcomes|เขียนเป้าหมายเป็นสิ่งที่สังเกตได้แล้วเลือกหน่วย เช่น อยากให้แก้ปัญหาจบ ดูคนที่กลับมาติดต่อเรื่องเดิม อยากได้เวลาถึงแม่น ดูขนาดความคลาดเคลื่อนโดยไม่หักล้างเครื่องหมาย หากถามผลจากแคมเปญให้เทียบกับกลุ่มที่ไม่ได้รับ|Translate goals into observable outcomes. Repeat contacts indicate unresolved issues. Absolute time errors measure ETA accuracy without cancellation. For campaign impact compare against an unexposed control.
290 291 292 295|ทำให้กลุ่มทดลองเทียบกันได้|Comparable groups|สุ่ม A และ B ในช่วงเดียวกันเพื่อลดผลของวัน ใช้รหัสบัญชีให้คนเดิมเห็นแบบเดิม ถ้าไรเดอร์แย่งงานกัน การเปลี่ยนให้คนหนึ่งกระทบอีกคน ให้แยกพื้นที่ทดลอง การเปิดให้อาสาเองอาจได้แต่ลูกค้าประจำ|Randomize concurrently to avoid day effects. Keep assignment stable by account. If riders compete for jobs, isolate service zones to reduce spillover. Volunteers may already be loyal.
293 294 299|ก่อนเชื่อว่าผลดีขึ้น|Experiment integrity|ถ้าตั้งใจแบ่งครึ่งแต่ได้ 90 ต่อ 10 ในกลุ่มใหญ่มาก ให้ตรวจการสุ่มและบันทึกก่อนอ่านผล การหยุดทันทีที่เห็นค่าดีหรือเลือกตัวเลขที่ชนะจากหลายสิบตัวเพิ่มโอกาสสรุปผิด ควรตั้งตัววัดและเกณฑ์หยุดล่วงหน้า|A huge 90/10 split in a planned 50/50 test calls for assignment and logging checks. Stopping at the first win or cherry-picking metrics invites false positives. Predefine metrics and stopping rules.
296 298|อ่านความไม่แน่นอน|Uncertainty|ช่วงประมาณผลต่างจาก −1 ถึง +5 จุดยังครอบคลุมทั้งผลเสีย ศูนย์ และผลดี ค่ากลางบวกอย่างเดียวจึงยังไม่พอ เมื่อยอดรวมดีแต่บางอุปกรณ์แย่ ให้ดูขนาดผลและความไม่แน่นอนของกลุ่มนั้นก่อนขยาย|An interval from −1 to +5 points includes harm, no effect and benefit. A positive estimate alone is inconclusive. Check effect and uncertainty for a hurt device segment before expanding.
297 353|ข้อมูล ณ เวลาทำนาย|Time leakage|ขีดเส้นตรงเวลาที่ระบบต้องทำนาย ข้อมูลที่เพิ่งรู้หลังเส้น เช่น เวลาส่งมอบจริง ใช้เป็นเฉลยได้แต่ป้อนเป็นข้อมูลตั้งต้นไม่ได้ ทดสอบด้วยช่วงเวลาหลังชุดฝึกเพื่อจำลองวันใช้งาน|Draw a line at prediction time. Actual handoff time becomes known later, so it can be a label but not an input. Train on earlier data and evaluate on later data.
300 301 307 309|ตรวจจุดที่ข้อมูลเริ่มผิด|Trace the discrepancy|เริ่มจากหลักฐานอิสระ จับคู่รหัสรายการกับระบบต้นทาง แล้วแยกตามเวอร์ชัน ธนาคาร หรือเวลาซิงก์ หาขั้นแรกที่กลุ่มมีปัญหาต่างจากกลุ่มปกติ จะช่วยแยกเหตุจริงออกจากการบันทึกตกหล่น|Match event IDs against independent records. Segment by version, bank or sync time. Find the earliest divergence from healthy traces to distinguish real failures from missing telemetry.
302 303 306|แยกขั้นที่ทำให้ช้า|Localize friction|ค่ากลางอาจปกติแม้คนกลุ่มท้ายรอนาน p99 คือเวลาที่ประมาณ 99% ของคำขอเสร็จภายในนั้น แยกเวลาเตรียมกับเวลาเดินทาง หรือดูสัดส่วนกรอกผิดในช่องที่คนออก เพื่อหาขั้นที่ควรแก้|A normal median can hide slow requests. About 99% finish by p99. Split kitchen and travel times, or check field errors per attempt, to locate friction.
304 305 308|เช็กตัวหารและส่วนผสม|Volume and mix|ถ้าคำร้องและออเดอร์เพิ่มสองเท่าพร้อมกัน อัตราร้องเรียนเท่าเดิม ถ้าแต่ละเมืองมีอัตราคงที่แต่เมืองอัตราต่ำมีคนมากขึ้น ค่าเฉลี่ยรวมลดได้ ส่วนกำไรต้องหักต้นทุนกับเงินช่วยต่อรายการก่อน|Doubling complaints and orders preserves their ratio. A low-converting city gaining traffic can lower the overall rate even with stable city rates. Profit also depends on cost and subsidy per order.
310 311 319|หยุดความเสียหายและตรวจสถานะจริง|Authoritative state|ถ้ารู้แน่ว่าหักซ้ำให้ปิดเส้นทางที่ทำให้เสียเงินก่อน หากแค่หมดเวลารอ ให้ตรวจสถานะด้วยรหัสเดิมก่อนลองใหม่ เวลาหมดโปรต้องให้เซิร์ฟเวอร์ตัดสินเพราะนาฬิกาบนเครื่องอาจคลาดเคลื่อน|Contain confirmed duplicate charges first. For an unknown timeout, query the original operation before retrying. Use server time for offer expiry because client clocks can drift.
312 313 315 316 318|ให้ผู้ใช้ควบคุมสถานการณ์ได้|User control|รักษาสิ่งที่ทำสำเร็จแล้วและเปิดทางเลือกสำรอง เช่น ร้านพักรับออเดอร์ชั่วคราว ลูกค้าปักหมุดเอง ไรเดอร์เห็นข้อมูลล่าสุดพร้อมเวลา หากเปลี่ยนเส้นทางหรือมีค่าธรรมเนียมต้องเห็นยอดก่อนยืนยัน|Preserve confirmed work and offer fallbacks such as a timed pause, manual pin or timestamped offline details. Show route changes and mandatory fees before confirmation.
314 317|เลือกลำดับและจำกัดความเสี่ยง|Prioritize and roll out|เทียบผลด้วยหน่วยเดียวกันก่อน เช่น นาทีที่ประหยัดต่อครั้งคูณจำนวนครั้งต่อวัน หากยังไม่รู้ผลและย้อนกลับได้ ให้ลองกลุ่มเล็กพร้อมกำหนดค่าที่ต้องหยุดก่อนปล่อยจริง|Compare like units such as minutes saved per use times daily uses. For uncertain reversible changes, start small and set stop thresholds before launch.
340 342|ส่งงานต่อโดยไม่ทำเงินซ้ำ|Reliable handoff|บันทึกออเดอร์กับรายการรอส่งข้อความในธุรกรรมเดียว เรียกว่า outbox หากล่มยังกลับมาส่งต่อได้ แต่ข้อความอาจถึงซ้ำ ปลายทางที่จ่ายเงินจริงจึงต้องบันทึกรหัสงานแบบไม่ซ้ำพร้อมผลการจ่าย|Commit the order and a pending message in one transaction, the outbox pattern. Delivery can resume after a crash but may repeat, so deduplicate durably at the payout boundary.
341 343|คิวค้างและหลายเครื่อง|Backlog and replicas|ทุกวินาทีที่งานเข้าเร็วกว่างานออก ส่วนเกินจะต่อท้ายคิว หากเริ่มว่างและอัตราคงที่ให้คูณส่วนเกินด้วยเวลา เมื่อมีหลายเครื่องรับงานแทนกัน ข้อมูลเซสชันต้องเข้าถึงได้จากทุกเครื่อง|When arrivals exceed completions, excess work queues up. For an empty queue and constant overload multiply the excess rate by duration. Replicas need common access to session state.
344|งบความผิดพลาด|Error budget|SLO คือเป้าระดับบริการ ถ้าต้องสำเร็จ 99.95% ส่วนที่พลาดได้คือ 0.05% แปลงเป็นทศนิยมโดยหาร 100 ก่อนคูณจำนวนคำขอที่อยู่ในเกณฑ์|An SLO sets a service target. At 99.95% success, 0.05% may fail. Divide that percentage by 100 before multiplying by eligible requests.
345 346 347|อัปเดตและกู้คืน|Safe releases|ช่วงเปลี่ยนรุ่นมีโค้ดเก่าและใหม่ทำงานพร้อมกัน เพิ่มช่องที่เว้นว่างได้ก่อนย้ายข้อมูล ค่อยถอดของเก่าเมื่อไม่มีผู้ใช้ ตรวจรอยต่อด้วย integration test และลองกู้สำเนาในระบบแยกเพื่อพิสูจน์ว่าใช้ได้|Old and new versions can coexist. Add optional fields first, migrate, then remove unused fields. Test interfaces together and prove recoverability by restoring in isolation.
348 349|ดูงานจริงของร้าน|Merchant workflows|สังเกตตอนร้านรับแจ้งเตือนจริงก่อนเดาสาเหตุ หากปุ่มพักร้านลดการยกเลิกแต่ยอดสำเร็จลดด้วย ให้ตรวจเวลาที่ร้านถูกปิด ร้านอาจหลีกเลี่ยงการยกเลิกด้วยการรับงานน้อยลง|Observe real alert handling before guessing why it fails. If pausing reduces cancellations and completions, check unavailable time. Fewer accepted orders may explain both.
350 351|เรียนรู้จากระบบงาน|Team improvement|ถ้าเครื่องมือมีเป้าหมายลดเวลารอ ให้จับเวลาตั้งแต่ขอจนใช้งานได้ หลังเหตุขัดข้องให้ไล่เหตุการณ์ หาช่องว่างของระบบและกำหนดผู้รับผิดชอบแก้ทีละจุด|Measure time from request to deployment for a tool meant to reduce waiting. After incidents, reconstruct contributing conditions and give each corrective action an owner.
352 355|ข้อมูลเปลี่ยนหรือหน่วยผิด|Input shifts|ถ้าระยะทางกระโดดพันเท่าหลังอัปเดต ให้ตรวจเมตรกับกิโลเมตรก่อน หากหน่วยถูกแต่สัดส่วนงานไกลเพิ่ม แสดงว่าการกระจายข้อมูลเข้าเปลี่ยน ต้องวัดผลแยกก่อนสรุปว่าโมเดลแย่ลง|A thousandfold jump suggests meters versus kilometers. A larger share of long trips with correct units indicates input drift. Measure performance separately before claiming degradation.
354|วัดความคลาดเคลื่อนเวลา|Mean absolute error|เวลาที่ทำนายเร็วไป 6 นาทีและช้าไป 6 นาทีหักล้างเป็นศูนย์ได้ ทั้งที่ผิดทั้งคู่ MAE จึงใช้ขนาดความผิดพลาดทุกครั้งโดยตัดเครื่องหมายลบออกก่อนบวก แล้วหารจำนวนตัวอย่าง|Being six minutes early and six late averages to zero signed error despite two misses. MAE takes absolute values before summing and dividing by the observation count.`.trim().split('\n').filter(Boolean).map(line=>{
 const [ids,th,enTitle,body,english]=line.split('|')
 return {ids:ids.split(' ').map(Number),title:[th,enTitle],text:[body,english]}
})
const bySkill=new Map(readingSkills.flatMap(c=>c.ids.map(id=>[id,c])))
const family=v=>v.id<280?v.id%56:v.id

function pageGrid(n){
 const full=Math.floor(n/4),extra=n%4,count=Math.ceil(n/4)
 return `<div class="pageCells">${Array.from({length:count},(_,i)=>{
 const used=Math.min(4,n-i*4)
 return `<div><span>${T('หน้า','Page')} ${i+1}</span><div>${[0,1,2,3].map(j=>'<i class="'+(j<used?'filled':'')+'"></i>').join('')}</div>${used}/4 KiB</div>`
 }).join('')}</div><strong>${n} ÷ 4 = ${n/4} → ${count} ${T('หน้า','pages')}</strong>
 <p>${T('เต็ม '+full+' หน้า'+(extra?' เหลือข้อมูล '+extra+' KiB จึงเปิดเพิ่มหนึ่งหน้า หน้าสุดท้ายเหลือที่ว่าง '+(4-extra)+' KiB':' พอดี จึงไม่ต้องเปิดหน้าเพิ่ม'),full+' full pages'+(extra?' and '+extra+' KiB left over. One more page is needed, leaving '+(4-extra)+' KiB unused.':' fit exactly. No extra page needed.'))}</p>`
}
function pageLab(){
 return `<div class="pageLab"><label>${T('ลองเลื่อนจาก 24 ไป 25 KiB · ช่องสีละ 1 KiB','Slide from 24 to 25 KiB · each filled cell holds 1 KiB')}
 <input type="range" min="1" max="32" value="25" oninput="this.parentElement.nextElementSibling.innerHTML=pageGrid(+this.value)"></label>
 <div aria-live="polite">${pageGrid(25)}</div></div>`
}
function readingExample(id){
 const v=bank[id],prompt=en?v.q:thaiPrompt(v)
 const calc=id<56&&!v.code?solution(v)[0]:''
 return `<div class="readingExample"><p>${esc(prompt)}</p>
 ${v.code?tracePanel(v,[0,1,2,3]):calc?'<pre>'+esc(calc)+'</pre>':''}
 <p><strong>${T('คำตอบ','Answer')} · ${esc(v.a[0])}</strong> &nbsp;${esc(v.w.split('|')[en?0:1])}</p></div>`
}
function teach(k,sequence){
 const c=casesByTopic[k],next=sequence[sequence.indexOf(k)+1]
 const skills=readingSkills.filter(item=>item.ids.some(id=>bank[id].k===k))
 const toc=skills.map((item,i)=>btn((i+1)+' · '+T(...item.title),"document.getElementById('read"+i+"').scrollIntoView()",'jump')).join('')
 const notes=skills.map((item,i)=>{
 const ids=item.ids.filter(id=>bank[id].k===k)
 return `<section class="reading" data-skill="${item.ids[0]}" id="read${i}"><h2><span>${i+1}</span>${T(...item.title)}</h2><p>${esc(T(...item.text))}</p>
 ${ids.includes(20)?pageLab():''}
 ${ids.map(readingExample).join('')}</section>`
 }).join('')
 const steps=c.slice(1,4).map(([math,th,eng],j)=>`<div class="worked"><b>${j+1}</b><div><pre>${esc(math.replaceAll(' / ','\n'))}</pre><p>${T(th,eng)}</p></div></div>`).join('')
 return `<article class="book" id="topic${k}"><div class="label">${names[sec]}</div>
 <h2>${lessons[k][0]}</h2><div class="readIndex">${toc}</div>
 ${foundation(k)}
 ${notes}
 <section class="reading"><h2>${T(...scenes[k][0])}</h2><div id="scene">${scene(k)}</div></section>
 <p>${T(...scenes[k][6])}</p>${visual(k)}
 <section class="reading"><h2>${T(...c[0])}</h2>${steps}<div class="strip">${T(...c[4])}</div></section>
 <section class="reading"><h2>${T('ลองตอบด้วยตัวเอง','Your turn')}</h2><small>${T('ไม่คิดคะแนน','Ungraded')}</small><div id="quick">${quick(k)}</div></section>
 <div class="lessonfoot">${btn(T('ฝึกเพิ่ม','More practice'),"start('practice',sec,"+k+")")}${next!==undefined?btn(lessons[next][0]+' →','openTopic('+next+')','primary'):goBtn(T('กลับหน้าหลัก','Home'),'home','primary')}</div></article>`
}
function reviewSkill(id){
 const v=bank[id],skill=bySkill.get(family(v))
 openTopic(v.k)
 document.querySelector('[data-skill="'+skill.ids[0]+'"]').scrollIntoView()
}
