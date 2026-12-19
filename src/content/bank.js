// Independent exercise families. The first option is the key before shuffling.
const bank=[]
function add(s,k,d,q,a,w,code='',lang=''){
 bank.push({id:bank.length,s,k,d,q,a:a.map(String),w,code,lang})
}
const nums=(v,t=1)=>[v,v+t,v-t,v+2*t]
for(let i=0;i<5;i++){
 const x=i+2,y=i+3,n=x*10,p=x*5, l=(...a)=>add(0,...a)
 l(0,0,`Continue the alternating rule. ${x}, ${2*x}, ${2*x+y}, ${4*x+2*y}, ${4*x+3*y}, ?`,nums(8*x+6*y,y),`Alternate ×2 and +${y}. Next double ${4*x+3*y}.|สลับคูณ 2 กับบวก ${y} รอบนี้เอา ${4*x+3*y} คูณ 2`)
 l(0,1,`The gaps grow by a constant. ${x}, ${x+y}, ${x+2*y+2}, ${x+3*y+6}, ?`,nums(x+4*y+12,2),`Gaps are ${y}, ${y+2}, ${y+4}, then ${y+6}.|ผลต่างเพิ่มทีละ 2 จาก ${y} เป็น ${y+2}, ${y+4} แล้วบวก ${y+6}`)
 l(1,1,`A THB 200 basket rises ${n}% then falls ${n}%. Final price?`,[200-2*x*x,200,200+2*x*x,200-2*x],`200 × (1 + ${n}/100) × (1 − ${n}/100) = ${200-2*x*x}.|ส่วนลดคิดจากราคาใหม่ THB ${200+2*n} จึงลบมากกว่าที่เพิ่ม ได้ THB ${200-2*x*x}`)
 l(1,0,`After a ${n}% discount the total is THB ${(100-n)*3}. Original price?`,[300,(100-n)*3+n,330,250],`Divide by the remaining ${100-n}%.|ราคาที่จ่ายคือ ${100-n}% ของราคาเดิม เอา ${(100-n)*3} หาร ${100-n} แล้วคูณ 100`)
 l(2,1,`${x} riders each finish 3 jobs per hour. How many jobs in ${y} hours at that rate?`,nums(x*3*y,3),`${x} × 3 × ${y} = ${3*x*y}.|ทั้งทีมทำได้ ${3*x} งานต่อชั่วโมง คูณเวลา ${y} ชั่วโมง`)
 l(2,2,`One printer needs ${2*x} minutes per batch, another ${x}. Working independently, how long for 6 batches together (min)?`,nums(4*x,x),`In ${2*x} minutes they finish 1 + 2 batches. Repeat twice.|ใน ${2*x} นาที เครื่องช้าทำ 1 เครื่องเร็วทำ 2 รวม 3 ชุด ต้องทำสองรอบ`)
 l(3,1,`Draw two of ${x+2} tickets without replacement. Two are gold. Chance both are gold?`,[1,2,3,4].map(j=>j+'/'+((x+2)*(x+1)/2)),`2/${x+2} × 1/${x+1}.|ครั้งแรกมีทอง 2 จาก ${x+2} ครั้งต่อไปเหลือ 1 จาก ${x+1} คูณความน่าจะเป็นสองครั้ง`)
 l(3,2,`Two independent requests each fail ${n}% of the time. Chance at least one fails?`,[100-(10-x)**2,x*x,n,2*n].map(j=>j+'%'),`Subtract both succeeding from 100% → 100 − ${(10-x)**2}.|เหตุการณ์ตรงข้ามคือสำเร็จทั้งคู่ เอา 100% ลบ ${100-n}% × ${100-n}%`)
 l(4,0,`${n+40} people use food, ${n} use rides, ${p} use both. How many use exactly one?`,nums(40+2*n-2*p,p),`Subtract the overlap twice. ${n+40} + ${n} − 2 × ${p}.|คนที่ใช้ทั้งสองถูกนับสองครั้งและต้องการตัดออกทั้งหมด จึงลบ ${p} สองรอบ`)
 l(4,1,`Of 150 users, ${n+30} tried A and ${n+10} tried B. ${p} tried both. How many tried neither?`,nums(110-2*n+p,5),`150 − (${n+30} + ${n+10} − ${p}).|รวมคนที่ลองอย่างน้อยหนึ่งโดยหักส่วนซ้ำ ${p} ครั้งเดียว แล้วลบจาก 150`)
 let [a,b,c,d]='ABCDE'.slice(i).concat('ABCDE').split('')
 l(5,1,`${a} precedes ${b}, ${c} follows ${b}, and ${d} precedes ${a}. Which order works?`,[d+a+b+c,a+d+b+c,d+b+a+c,d+a+c+b],`Chain the conditions → ${d} < ${a} < ${b} < ${c}.|ต่อเงื่อนไขจากตัวที่อยู่ก่อนสุด ${d} → ${a} → ${b} → ${c}`)
 l(5,2,`If ${a} runs then ${b} runs. If ${b} runs then ${c} stops. ${c} is running. What must hold?`,[`${a} stopped`,`${b} runs`,`${a} runs`,`${d} stopped`],`${c} running rules out ${b}, which rules out ${a}.|ไล่ย้อนจากผลที่ขัดกัน ถ้า ${c} ทำงาน แปลว่า ${b} ไม่ทำงาน ดังนั้น ${a} ก็ทำงานไม่ได้`)
 const f=(...a)=>add(1,...a)
 f(6,0,`Push ${x}, ${n}, ${y} onto a stack. Pop twice, then push ${p}. What is now at the bottom?`,[x,n,y,p],`LIFO removes ${y} then ${n}. The bottom remains ${x}.|เข้าใหม่ออกก่อน เอา ${y} และ ${n} ออก เหลือ ${x} ล่างสุด`)
 f(6,1,`A circular queue has capacity 10, front index ${x} and size 6. Next free tail index (zero-based)?`,nums((x+6)%10+10).map(v=>v%10),`(${x} + 6) mod 10.|เดินจากหัวไป 6 ช่องแล้วหารเอาเศษด้วย 10 เพื่อวนกลับ`)
 f(7,0,`Binary search halves ${2**(x+2)} candidates exactly each round. Rounds to reach one?`,nums(x+2),`2^${x+2} = ${2**(x+2)}.|นับจำนวนครั้งที่หารสองจนเหลือ 1 ได้ ${x+2} รอบ`)
 f(7,1,`Ignore lower-order terms. Which bound is tight for ${x}n² + ${n}n log n + 5?`,['Θ(n²)','Θ(n log n)','Θ(n³)','Θ(n)'],`n² dominates n log n for fixed coefficient ${n}.|เมื่อ n โตมาก n² โตเร็วกว่า n log n แม้พจน์หลังคูณ ${n}`)
 f(8,0,`Orders has ${n} rows. ${x} coupon values are NULL. What does SELECT COUNT(coupon) FROM Orders return?`,nums(n-x,x),`COUNT(column) skips NULL → ${n} − ${x}.|นับเฉพาะช่องที่มีค่า ต่างจาก COUNT(*) ที่นับทั้ง ${n} แถว`)
 f(8,2,`One shop has ${x} dishes and ${y} reviews. INNER JOIN both tables to this shop only on shop_id. Rows before grouping?`,nums(x*y,x),`Each dish pairs with all ${y} reviews → ${x} × ${y}.|จับคู่ทุกเมนูกับทุกรีวิวเพราะเชื่อมด้วยรหัสร้านเท่านั้น จึงคูณจำนวนแถว`)
 f(9,1,`A transfer of THB ${n} debits A, then crediting B fails. Which ACID property requires both changes or neither?`,['Atomicity','Consistency','Isolation','Durability'],`The debit must roll back with the failed credit.|งานโอน ${n} บาทเป็นก้อนเดียว ถ้าฝั่งรับล้มเหลวต้องย้อนการหักเงินด้วย`)
 f(9,2,`${x} transactions read stock = 10 at once and each writes its stale value minus one. How many decrements are lost?`,nums(x-1),`All write 9. Only one of ${x} updates survives.|ทุกคนเขียน 9 เหมือนกัน จาก ${x} ครั้งจึงเหลือผลครั้งเดียว`)
 f(10,0,`Page size is 4 KiB. How many pages cover ${4*x+1} KiB starting at a page boundary?`,nums(x+1),`Round ${4*x+1}/4 up.|ใช้ ${x} หน้าเต็มแล้วยังเหลือ 1 KiB เลยเพิ่มอีกหน้า`)
 f(10,1,`${x} CPU-bound jobs arrive together, each needs 3 ms. On one core with no overhead, when does the last finish (ms)?`,nums(3*x,3),`One core serializes ${x} × 3 ms of work.|มีแกนเดียวจึงต้องทำงานรวม ${x} × 3 ms แม้จะสลับงานกัน`)
 f(11,0,`${x} sequential requests each cost 40 ms round trip and 10 ms processing. Total time (ms)?`,nums(x*50,10),`Sequential calls add up to ${x} × (40 + 10).|ทีละคำขอจึงรวมเวลาไปกลับกับเวลาประมวลผลแล้วคูณ ${x}`)
 f(11,1,`${x} parallel requests start together. Their response times are ${Array.from({length:x},(_,j)=>20+j*10).reverse().join(', ')} ms. When are all ready (ms)?`,nums(10+x*10,10),`Wait for the slowest, ${10+x*10} ms.|เริ่มพร้อมกันจึงรอแค่ตัวช้าที่สุด ไม่ต้องบวกเวลา`)
 f(12,1,`A cache serves ${n} of 100 reads in 1 ms each. Remaining reads take 11 ms each. Mean latency (ms)?`,nums(11-x),`(${n} × 1 + ${100-n} × 11)/100.|ถ่วงน้ำหนักด้วยจำนวนครั้งที่เจอและไม่เจอข้อมูลใน cache`)
 f(12,2,`An empty LRU cache holds 2 keys. Read ${x}, ${y}, ${x}, ${n}. Which key is evicted?`,[y,x,n,'None'],`The second read of ${x} refreshes it, leaving ${y} oldest.|ก่อนใส่ ${n} เพิ่งอ่าน ${x} จึงต้องเอา ${y} ที่ไม่ได้ใช้นานสุดออก`)
 f(13,1,`A zero-based binary heap stores ${n} keys. Left child index of node ${x}?`,nums(2*x+1),`2 × ${x} + 1.|เริ่มนับที่ 0 ลูกซ้ายอยู่ที่ 2i + 1 ลูกขวา 2i + 2`)
 f(13,0,`A connected undirected tree has ${n} nodes. How many edges?`,nums(n-1),`Every node except the root has one parent → ${n} − 1.|เลือก root แล้วทุกตัวที่เหลือมีเส้นไปหาแม่หนึ่งเส้น จึงมี ${n-1} เส้น`)
 f(14,1,`A base fee() returns ${x}. A subclass overrides it to return ${n}. A base reference points to a subclass object. With virtual dispatch, what does fee() return?`,[n,x,n+x,0],`Runtime type selects the override returning ${n}.|virtual เลือก method จากชนิดจริงของ object จึงเรียกของลูก`)
 f(14,2,`Class Box has a shared static counter initially 0 and a separate value per instance. Each constructor increments the counter once. After ${x} constructions what counter does the first box see?`,nums(x),`All instances share the same ${x} increments.|static มีที่เก็บเดียวกันทั้งคลาส สร้าง ${x} กล่อง ตัวแรกจึงเห็นผลรวม`)
 f(15,0,`An API accepts integers 1 through ${n} inclusive. Which pair straddles the upper boundary?`,[n,n-1,n+1,n-2].map(v=>v+' / '+(v+1)),`${n} passes, ${n+1} fails.|ทดสอบขอบบนด้วยค่าสุดท้ายที่รับและค่าถัดไปที่ปฏิเสธ`)
 f(15,1,`One payment request reaches the server ${x} times with the same idempotency key. With correct deduplication and a successful first charge, how many charges?`,[1,0,x,x+1],`All ${x} deliveries represent one operation.|key เดิมแทนการจ่ายครั้งเดียว ระบบใช้ผลเดิมเมื่อได้รับคำขอซ้ำ`)
 const code=(k,d,lang,src,v,w,opts=nums(v))=>add(2,k,d,'What is printed?',opts,w,src,lang)
 code(16,0,'Python',`s = 0
for j in range(1, ${x+1}):
    s += j
print(s)`,x*(x+1)/2,`Sum 1 through ${x}. The stop value is excluded.|บวก 1 ถึง ${x} เพราะ range ไม่รวม ${x+1} ได้ ${x*(x+1)/2}`)
 code(16,1,'C++',`int a = ${n}, b = 0;
while (a > 0) {
  a /= 2;
  ++b;
}
cout << b;`,Math.floor(Math.log2(n))+1,`Integer division → ${Array.from({length:Math.floor(Math.log2(n))+2},(_,j)=>n>>j).join(' → ')}.|หารสองปัดลงจนถึง 0 นับจำนวนลูกศร ${Array.from({length:Math.floor(Math.log2(n))+2},(_,j)=>n>>j).join(' → ')}`)
 code(17,0,'JavaScript',`let a = [${x}, ${y}, ${n}];
let b = a;
b[0] += a[1];
console.log(a[0]);`,x+y,`b shares a’s array → ${x} + ${y}.|b อ้าง array เดียวกับ a การแก้ช่อง 0 จึงเห็นผลทั้งคู่`,[x+y,x,y,n])
 code(17,2,'Python',`a = [[${x}]] * ${y}
a[0][0] += 1
print(sum(r[0] for r in a))`,y*y,`All ${y} entries share one list containing ${y}.|คูณ list ทำให้ทุกแถวชี้ไปที่เดียวกัน พอแก้แล้วจึงรวม ${y} ทั้งหมด ${y} ครั้ง`,[y*y,x*y+1,x*y,y])
 code(18,1,'Pseudocode',`f(t):
  if t <= 1: return 1
  return t + f(t - 2)
print f(${x+3})`,Array.from({length:Math.floor((x+3)/2)},(_,j)=>x+3-j*2).reduce((a,b)=>a+b,1),`Expand by twos → ${Array.from({length:Math.floor((x+3)/2)},(_,j)=>x+3-j*2).join(' + ')} + 1.|ลดทีละ 2 และฐานคืน 1 แม้ t เป็น 0 รวม ${Array.from({length:Math.floor((x+3)/2)},(_,j)=>x+3-j*2).join(' + ')} + 1`)
 code(18,2,'Python',`def f(t):
    if t < 2:
        return t
    return f(t-1) + f(t-2)
print(f(${x+3}))`,[5,8,13,21,34][i],`Build from the base → ${[0,1,1,2,3,5,8,13,21,34].slice(0,x+4).join(', ')}.|เริ่มที่ดัชนี 0, 1 แล้วบวกสองตัวก่อนหน้า ได้ ${[0,1,1,2,3,5,8,13,21,34].slice(0,x+4).join(', ')}`)
 code(19,1,'C++',`int t = ${n+1};
cout << (t / 3 + t % 3);`,Math.floor((n+1)/3)+(n+1)%3,`Quotient ${Math.floor((n+1)/3)} plus remainder ${(n+1)%3}.|ผลหารเต็ม ${Math.floor((n+1)/3)} บวกเศษ ${(n+1)%3}`)
 code(19,0,'JavaScript',`let a = "${x}";
console.log(a + 2 + 3);`,0,`With a string on the left, append 2 then 3.|เริ่มด้วย string จึงต่อ 2 แล้วต่อ 3 ตามลำดับ`,[x+'23',x+'5',x+5,x*10+2])
 code(20,1,'Python',`a = list(range(${n}))
print(len(a[1:${2*x+1}:2]))`,x,`Indices ${Array.from({length:x},(_,j)=>2*j+1).join(', ')}.|เริ่มที่ 1 ข้ามทีละ 2 หยุดก่อน ${2*x+1} จึงเลือก ${x} ตัว`)
 code(20,1,'JavaScript',`const a = [${x}, ${y}, ${n}, ${p}];
console.log(a.filter(v => v > ${y})
  .reduce((s,v) => s+v, 0));`,n+p,`Only ${n} and ${p} pass the strict comparison.|มากกว่าเท่านั้นจึงไม่เอา ${y} เหลือ ${n} + ${p}`,[n+p,n+p+y,n,p])
 code(21,2,'Pseudocode',`s = 0
for i = 1 to ${x} inclusive:
  for j = 1 to i inclusive:
    if j == 2: break
    s = s + i
print s`,x*(x+1)/2,`Each i adds itself once before the inner break.|ทุก i บวกตัวเองครั้งเดียวเพราะ j ถึง 2 แล้วออกจากวงใน รวม 1 ถึง ${x}`)
 code(21,1,'C++',`int s = 0;
for(int i=1; i<=${2*x}; i++) {
  if(i%2 == 0) continue;
  s += i;
}
cout << s;`,x*x,`The first ${x} odd numbers sum to ${x}².|ข้ามเลขคู่ เหลือ ${Array.from({length:x},(_,j)=>2*j+1).join(' + ')}`)
 code(22,2,'JavaScript',`let fs = [];
for (var i=0; i<${x}; i++)
  fs.push(() => i);
console.log(fs[0]() + fs[1]());`,2*x,`Both closures read the final var i = ${x}.|var ใช้ตัวแปรเดียวกัน พอเรียกหลังจบ loop จึงได้ ${x} สองครั้ง`,[2*x,1,x,2*x+1])
 code(22,1,'C++',`int a = ${x};
auto f = [](int v, int& w){
  v += 3;
  w += v;
};
f(a, a);
cout << a;`,2*x+3,`v is a copy worth ${x+3} after addition. w aliases a.|v เป็นสำเนาที่เพิ่มเป็น ${x+3} ส่วน w เปลี่ยน a จริงเป็น ${x} + ${x+3}`)
 code(23,1,'Pseudocode',`q = empty FIFO queue
enqueue(q, ${x})
enqueue(q, ${y})
repeat ${x} times:
  enqueue(q, dequeue(q) + 2)
print front(q)`,2*x,`Front alternates between the two sequences starting at ${x}, ${y}, so it rises by one per step.|หัวคิวเริ่มที่ ${x} เลขสองตัวติดกัน พอย้ายตัวหน้าบวก 2 ไปท้าย หัวจึงเพิ่มทีละ 1 รวม ${x} รอบ`)
 code(23,2,'Pseudocode',`a = [${x}, ${y}, ${x}, ${n}, ${x}, ${y}]
seen = empty set
s = 0
for v in a:
  if v in seen: s = s + v
  insert v into seen
print s`,2*x+y,`Repeated visits add ${x}, ${x}, ${y}.|บวกเฉพาะเมื่อเคยเจอแล้ว จึงบวกตัวที่ 3, 5 และ 6 คือ ${x} + ${x} + ${y}`)
 const shop=['food delivery','grocery','ride booking','parcel','restaurant POS'][i]
 const event=['orders','baskets','trips','pickups','sales'][i]
 const prod=(k,d,q,a,w)=>add(3,k,d,`In a ${shop} app, `+q,a,w)
 prod(24,0,`of 200 users, ${n+50} start checkout and ${n} pay. Overall user-to-payer conversion?`,[p,n,n==50?40:p+25,p+5].map(v=>v+'%'),`Use all 200 users → ${n}/200.|โจทย์ถามตั้งแต่ผู้ใช้ทั้งหมด จึงหารด้วย 200 ไม่ใช่ ${n+50} ที่เริ่มจ่าย`)
 prod(24,1,`a funnel goes from 1,000 views to ${500+n} opens to ${n} paid ${event}. Which single transition loses the most users by count (one event per person)?`,['Open → paid','View → open','Equal losses','Missing data'],`Open loses 500, view loses ${500-n}.|เทียบจำนวนที่หายจริง ขั้นเปิดไปจ่ายหาย 500 มากกว่า ${500-n} ที่หายขั้นแรก`)
 prod(25,1,`conversion rises from ${n}% to ${n+p}%. Relative lift?`,['50%',p+'%',n+'%', '150%'].map((v,j)=>j==2&&(n==50||n==25)?'10%':v),`Gain ${p} percentage points divided by baseline ${n}.|เพิ่ม ${p} จุดเปอร์เซ็นต์ เทียบฐาน ${n} จึงเพิ่มครึ่งหนึ่ง`)
 prod(25,2,`A has ${n} successes in 100 and B has ${2*n+10} in 200. Observed advantage of B in percentage points?`,[5,10,15,n],`B = ${n+5}% vs A = ${n}%. This does not prove significance.|ทำฐานให้เท่ากัน B ได้ ${n+5}% ต่างจาก A ห้าจุด ยังสรุปนัยสำคัญไม่ได้`)
 prod(26,0,`day 1 has 100 signups. ${n} of those return on day 7, alongside ${p} new users. Day-7 retention?`,[n,p,n+p,100-n].map((v,j)=>j==3&&[n,p,n+p].includes(v)?'5%':v+'%'),`Count only original members returning → ${n}/100.|วัดคนกลุ่มเดิมที่กลับมา ${n} คน ไม่รวมคนใหม่ ${p} คน`)
 prod(26,2,`two signup cohorts have sizes 100 and 300. Their retention is ${n}% and ${n+20}%. Combined retention?`,nums(n+15,5).map(v=>v+'%'),`(${n} + 3 × ${n+20})/4.|กลุ่มหลังใหญ่สามเท่า ให้น้ำหนัก 1 ต่อ 3 ไม่เฉลี่ยตรง ๆ`)
 prod(27,1,`each of ${n} extra ${event} earns THB 20 after variable costs, before a THB 5 subsidy per extra transaction. Net extra contribution?`,nums(n*15,n*5),`${n} × (20 − 5).|หักเงินอุดหนุนก่อน เหลือ 15 บาทต่อรายการ คูณ ${n}`)
 prod(27,2,`a THB ${n*10} campaign brings ${n} first-time buyers and ${p} returning buyers. Cost per acquired buyer?`,[10,15,20,5],`Spend / new buyers = ${n*10}/${n}.|นับเฉพาะลูกค้าใหม่เป็นตัวหาร ลูกค้าเก่า ${p} คนไม่ทำให้ต้นทุนหาลูกค้าใหม่ลดลง`)
}
const cases=`A faster checkout raises completed orders. Which guardrail catches rushed mistakes?|Accidental order reports per order|Completed orders per visitor|Median time to submit a cart|Weekly app opens per buyer|Mistakes surface after checkout. Normalize by orders.|วัดข้อผิดพลาดหลังสั่งต่อออเดอร์ เพราะยอดรวมอาจเพิ่มตามจำนวนคนสั่ง
Batching deliveries reduces rider distance. Which guardrail protects promised arrival times?|Share delivered after promised ETA|Distance per completed batch|Orders per active rider hour|Average items in each basket|Compare delivery timestamps with the actual promise.|เทียบเวลาส่งจริงกับเวลาที่สัญญา ระยะทางสั้นลงไม่ได้แปลว่าตรงเวลา
Which metric best detects harm to merchants when dispatch sends riders earlier?|Store reports of pickup disruption per visit|Time spent by riders driving to the store|App sessions per active restaurant|Average delivery fee per district|Ask about disruption at pickup, where the merchant feels the change.|ร้านได้รับผลตอนรับสินค้า จึงวัดปัญหาหน้าร้านต่อครั้ง
A cheaper route increases acceptance. What guards rider economics?|Net earnings per online hour|Gross fares per completed ride|New riders recruited per week|Active customers per district|Net removes costs and online time includes waiting.|หักต้นทุนและรวมเวลารองาน จึงเห็นผลต่อรายได้จริงของคนขับ
Push reminders increase opens. Which guardrail captures notification fatigue?|Opt-outs per exposed user|Opens per notification sent|Messages sent per campaign|Time from send to first tap|Opt-outs reveal unwillingness to receive more.|การปิดแจ้งเตือนเป็นสัญญาณว่าผู้รับไม่อยากได้เพิ่ม
An ETA model is judged on accuracy, independent of early or late direction. Which measure avoids cancellation of errors?|Mean absolute time error|Mean signed time error|Median predicted duration|Mean recorded trip duration|Absolute values prevent early and late errors offsetting.|ใช้ค่าสัมบูรณ์เพื่อไม่ให้เร็ว 5 นาทีหักล้างช้า 5 นาที
A refund bot cuts ticket count. What detects unresolved problems?|Repeat contacts for the same issue|Total bot messages sent per day|Average time to close the window|Share opening the help screen|Returning for the same issue signals failed resolution.|กลับมาถามเรื่องเดิมสะท้อนว่าเคสอาจถูกปิดทั้งที่ยังแก้ไม่ได้
A new menu editor aims to reduce missing prices. Best direct metric?|Published items without a price / items published|Saved menu drafts per active merchant|Price edits per restaurant per month|Total revenue of edited restaurants|Inspect the published output against the stated defect.|วัดสัดส่วนเมนูที่เผยแพร่แล้วยังขาดราคาตรงกับเป้าหมาย
A search redesign aims to help users find available shops. Which metric captures that task?|Searches leading to an open shop view / searches|Searches with autocomplete shown / searches|Average characters typed per search|Search page visits per weekly user|Measure reaching an available result, not merely typing.|ดูว่าไปถึงร้านที่เปิดจริงได้กี่ครั้ง การพิมพ์น้อยลงยังสรุปไม่ได้
A coupon aims to bring back dormant customers. Best outcome against a holdout?|Incremental returning buyers per eligible user|Coupons claimed by existing active buyers|Total coupon impressions per campaign|Redemptions among all paying customers|Compare dormant eligible audiences with and without the offer.|เทียบการกลับมาของกลุ่มที่หายไปกับกลุ่มควบคุมที่มีสิทธิ์เหมือนกัน
A banner test shows A on weekdays and B on weekends. Best redesign?|Randomize users concurrently|Extend both slots by a week|Match total impression counts|Compare only repeat buyers|Day and variant are confounded.|วันมีผลต่อความต้องการ สุ่มในช่วงเดียวกันจึงแยกผลของป้ายได้
Users see different prices every refresh in a user-level experiment. Best assignment?|Stable assignment by account|Random assignment per load|Alternate variants by visit|Choose by last order value|A stable unit prevents crossover.|ผูกกลุ่มกับบัญชีเดิมเพื่อไม่ให้คนเดียวเจอทั้งสองราคา
Nearby riders compete for shared jobs. Which design reduces interference across test arms?|Randomize isolated service zones|Randomize each dispatch event|Split by rider phone model|Assign each customer at random|Independent zones reduce competition between groups.|แบ่งพื้นที่ที่ไม่แย่งงานกันเพื่อลดผลกระทบข้ามกลุ่ม
A 50/50 experiment logs 90/10 over a million users. First action?|Audit assignment and exposure logs|Declare the larger arm the winner|Weight results by revenue alone|Stop recording returning users|The unexpected split suggests assignment or logging bias.|จำนวนผิดสัดส่วนมาก ตรวจการสุ่มและบันทึกก่อนเชื่อผล
A team checks a fixed-sample test hourly and stops at the first positive significance. Best correction?|Use the planned sample and end rule|Choose the strongest hourly result|Ignore negative hourly results|Compare only the highest spenders|Repeated peeking increases false positives.|หยุดเมื่อผลถูกใจทำให้เจอผลบวกลวงง่ายขึ้น ใช้เกณฑ์เดิมที่กำหนดไว้
A loyalty program looks successful among volunteers. Main alternative explanation?|Loyal users self-selected|The app has two themes|Reward points are integers|All users saw the same logo|Pre-existing loyalty may drive both joining and return.|คนที่ซื้อบ่อยอยู่แล้วอาจสมัครเอง จึงยังสรุปเหตุไม่ได้
A checkout experiment reports +2 points with a 95% interval from −1 to +5. Defensible conclusion?|Both harm and benefit remain plausible|A positive effect has been proven|The true effect is exactly zero|Every segment improved equally|The interval crosses zero.|ช่วงคร่อมศูนย์ ข้อมูลยังสอดคล้องได้กับทั้งลดลงและเพิ่มขึ้น
A recommendation model must predict future orders. Which offline split best mimics deployment?|Train earlier, evaluate later|Shuffle future and past rows|Fit and evaluate on all orders|Evaluate only training buyers|Time ordering avoids using future outcomes to predict the past.|แยกตามเวลาเพื่อจำลองว่าตอนทำนายยังไม่เห็นอนาคต
A/B has a positive overall lift but desktop improves and mobile degrades. Before a mobile rollout?|Check mobile effect and uncertainty|Use the overall effect for mobile|Remove mobile from the analysis|Compare desktop clicks with mobile sales|The decision targets mobile specifically.|เจาะกลุ่มที่จะปล่อยจริงพร้อมดูความไม่แน่นอน ผลรวมอาจกลบมือถือ
Testing 30 metrics produces one barely significant unplanned win. Best next step?|Confirm it in a preplanned test|Launch on the single winning metric|Delete the other measurements|Round the effect before reporting|Many comparisons create chance wins.|ยิ่งลองหลายตัวชี้วัดยิ่งเจอผลบังเอิญ ควรทดสอบยืนยันแยก
Paid events drop just after analytics migration. Payment provider totals are stable. Check first?|Compare event IDs with provider records|Increase payment marketing spend|Reduce minimum basket prices|Recruit additional delivery riders|Stable external totals suggest tracking loss.|ยอดปลายทางคงเดิม ลองเทียบรหัสรายการเพื่อหาว่าข้อมูลหายตอนบันทึกไหม
Cancellations spike only on one app version. First diagnostic?|Compare cancellation traces by version|Average all versions for the month|Change delivery fees nationally|Survey only successful customers|The version boundary isolates a likely regression.|เริ่มจากจุดต่างของรุ่นที่มีปัญหา เทียบขั้นตอนก่อนยกเลิก
Median latency is flat but slowest users complain. Which view helps?|p99 latency by device class|Mean basket value per order|Median latency across devices|Total daily page impressions|The 99th percentile exposes the slow tail.|p99 คือจุดที่เวลาราว 99% ไม่เกิน ช่วยเห็นกลุ่มช้าที่ค่ากลางซ่อน
Delivery slows. Kitchen time rises while travel is flat. Target first?|Preparation estimates and pickup timing|Map tile loading during travel|Vehicle routing between districts|Post-delivery rating reminders|The extra delay appears before travel.|เวลาที่เพิ่มเกิดในครัว ควรดูการเตรียมและจังหวะรับอาหาร
Orders doubled and complaints doubled. What can we infer about complaints per order?|The rate stayed the same|The rate doubled as well|The rate dropped by half|The rate rose fourfold|Both numerator and denominator doubled.|ทั้งตัวตั้งและตัวหารคูณสอง อัตราจึงเท่าเดิม
A city with lower conversion gains traffic share. Both city rates are unchanged. Why does overall conversion fall?|The traffic mix shifted|Both cities lost quality|The sample size must shrink|The checkout must be broken|The overall rate is weighted by traffic.|สัดส่วนผู้ใช้ของเมืองที่ซื้อยากเพิ่ม ทำให้ค่าเฉลี่ยถ่วงน้ำหนักลด
New shoppers leave at address entry. Which observation most directly identifies input friction?|Field validation errors per attempt|Average rider wait per pickup|Weekly completed order volume|Payment approvals per bank|Look at the exact step where users leave.|ตรวจข้อผิดพลาดช่องที่อยู่ตรงจุดที่คนเลิกกรอก
Out-of-stock reports cluster just after POS sync failures. Check first?|Compare stock timestamps with orders|Compare photos across merchants|Measure average courier speed|Compare coupon designs by color|A stale stock snapshot can expose sold-out items.|เทียบเวลาสต็อกล่าสุดกับเวลาสั่งเพื่อตรวจข้อมูลค้าง
Revenue rises while profit drops. Best first breakdown?|Margin and subsidy per transaction|Total registered customer count|Average app session duration|Number of product page views|Revenue ignores rising variable costs.|ยอดขายไม่หักต้นทุน ตรวจส่วนต่างและส่วนลดที่จ่ายต่อรายการ
One bank has many timeouts while others are healthy. Most focused check?|Trace requests to that bank gateway|Count all customer service tickets|Review shop opening hours by city|Increase search result cache size|The failing integration is the shared variable.|สิ่งร่วมของรายการเสียคือช่องทางธนาคาร จึงไล่เวลาที่จุดเชื่อมต่อ
A release causes confirmed duplicate charges. First containment?|Disable the faulty charge path|Schedule a satisfaction survey|Add new checkout animations|Expand rollout for more samples|Stop new financial harm before investigating further.|หยุดการเรียกเก็บซ้ำก่อน แล้วค่อยตรวจและคืนเงินรายการเดิม
Payment status is unknown after a timeout. Safest next action?|Query status with the original ID|Charge again with a fresh ID|Show a confirmed success receipt|Mark the transaction refunded|Timeout is not proof of failure.|หมดเวลาแปลว่ายังไม่รู้ผล ตรวจรหัสเดิมก่อนเพื่อไม่ให้ตัดซ้ำ
A restaurant needs to pause orders during a rush without losing its menu. Best feature?|Timed order pause with auto-resume|Delete and recreate all menu items|Mark every item permanently sold out|Hide incoming alerts for an hour|Temporary availability matches a temporary constraint.|ปิดรับชั่วคราวแล้วเปิดคืนแก้ปัญหาตรงช่วงและรักษาเมนูไว้
Map location is denied. How can users still select a destination?|Allow manual address or pin entry|Require location to view any menu|Submit the previous address silently|Pick the nearest city automatically|Manual selection preserves control without permission.|ให้ผู้ใช้ระบุเองแทนการเดาที่อยู่หรือบังคับสิทธิ์
A new search ranker has uncertain impact and can be rolled back. Best first live launch?|Small rollout with stop thresholds|Full rollout with weekly review|Permanent switch for all users|Disable monitoring during launch|Limit exposure and predefine when to revert.|เริ่มกลุ่มเล็กและตั้งเกณฑ์ถอยกลับเพื่อลดจำนวนคนที่อาจเสียหาย
A user needs to correct a mistaken address before dispatch. Best action that preserves pricing accuracy?|Requote and confirm the new route|Change the pin but keep all fees|Send the old route to the rider|Cancel only after the ride ends|A new route can change cost and should be confirmed.|ระยะทางใหม่อาจเปลี่ยนราคา ต้องคำนวณแล้วให้ยืนยัน
A rider loses connectivity after accepting a job. What helps read the last confirmed pickup offline?|Cache confirmed details with timestamp|Refresh the map on every tap|Clear local state on disconnection|Request a fresh route every second|Local data remains readable and its age is visible.|เก็บข้อมูลยืนยันล่าสุดพร้อมเวลาเพื่อให้อ่านได้แม้เน็ตขาด
Two improvements have equal reach and confidence. A saves 4 min for 2 engineer-days, B saves 6 for 6. Best savings per engineer-day?|A at 2 minutes per day|B at 1 minute per day|A at 4 minutes per day|B at 6 minutes per day|4/2 is greater than 6/6.|หารผลลัพธ์ด้วยแรงที่ใช้ A ได้ 2 ส่วน B ได้ 1
A service fee is mandatory and known at cart time. Which design best prevents price surprise?|Show the itemized total in cart|Reveal the fee only on receipt|Put the fee in a help article|Display only the subtotal until paid|The user needs the complete price before committing.|แสดงยอดจริงและส่วนประกอบก่อนตัดสินใจจ่าย
A sale ends at midnight and a countdown is stale. Which check protects consistent eligibility?|Validate expiry on the server at checkout|Trust the phone clock at checkout|Rely on the cached banner time|Use the last app launch timestamp|Use one authoritative time at the decision point.|ใช้เวลาอ้างอิงเดียวของระบบตอนจ่าย แทนนาฬิกาแต่ละเครื่อง`
cases.split('\n').forEach((row,i)=>{
 let [q,...r]=row.split('|')
 add(3,28+Math.floor(i/10),[1,2,1,0][Math.floor(i/10)],q,r.slice(0,4),r.slice(4).join('|'))
})
const concepts=`Which structure serves the oldest waiting job first?|Queue|Stack|Max heap|Hash set|FIFO removes the earliest arrival.|คิวแบบ FIFO ส่งคนที่เข้าก่อนออกก่อน
Which structure naturally supports undoing the latest edit first?|Stack|Queue|Min heap|Hash map|Undo reverses insertion order.|ย้อนงานล่าสุดก่อนจึงใช้ stack แบบ LIFO
Which traversal gives minimum hops in an unweighted graph?|BFS|DFS|Preorder|Inorder|BFS explores one distance layer at a time.|BFS ไล่ทีละระยะทางจึงพบปลายทางครั้งแรกด้วยจำนวนเส้นน้อยสุด
What is the amortized cost of appending to a dynamic array that doubles capacity?|Θ(1)|Θ(log n)|Θ(n)|Θ(n²)|Geometric copying totals linear work over n appends.|ต้นทุนรวมการย้าย 1+2+4+… เป็นเชิงเส้น เฉลี่ยต่อครั้งคงที่
Which SQL operation keeps shops even with zero matching orders?|Shops LEFT JOIN Orders|Shops INNER JOIN Orders|Shops CROSS JOIN Orders|Orders LEFT JOIN Shops|The left input is preserved even when Orders is empty.|วางร้านทางซ้ายเพื่อรักษาแถวร้านแม้ไม่มีรายการ
Which SQL clause filters groups after aggregation?|HAVING|WHERE|ORDER BY|DISTINCT|HAVING can test COUNT after grouping.|HAVING ตรวจผลรวมหลังจัดกลุ่ม ส่วน WHERE คัดแถวก่อนรวม
Which ACID guarantee preserves committed changes after a crash?|Durability|Atomicity|Isolation|Consistency|Durability concerns persistence after commit.|เมื่อ commit สำเร็จแล้วข้อมูลต้องอยู่แม้ระบบล่ม
Which constraint prevents an order referencing a nonexistent customer in a relational database?|Foreign key|Default value|Unique index|Not null|A foreign key checks for a matching parent key.|Foreign key บังคับให้ค่าที่อ้างถึงมีอยู่จริงในตารางแม่
Two threads hold one lock each and wait forever for the other lock. What is this?|Deadlock|Starvation by priority|Context switching|Page replacement|Neither can release its lock while waiting for the other.|ต่างฝ่ายถือสิ่งที่อีกฝ่ายรอ เกิดวงจรรอไม่จบ
What do threads in the same process normally share?|Heap memory|Call stack|Program counter|CPU registers|Each thread has a stack but the process heap is shared.|แต่ละ thread มี stack ของตัวเอง แต่ใช้ heap ร่วมกัน
Which service resolves a domain name to an IP address?|DNS|TCP|SMTP|SSH|DNS maps names to records such as A and AAAA.|DNS ใช้ค้นระเบียนที่อยู่จากชื่อโดเมน
Which HTTP status best indicates a missing resource?|404|201|500|301|404 means not found. 500 indicates a server error.|404 คือไม่พบทรัพยากร ส่วน 500 คือระบบภายในผิดพลาด
What is a typical trade-off of a longer cache TTL?|More stale reads|More origin reads|Fewer cache hits|Faster invalidation|Entries can outlive updates at the source.|ยิ่งเก็บนานยิ่งมีโอกาสได้ข้อมูลเก่าหลังต้นทางเปลี่ยน
What best handles many simultaneous cache misses for the same key?|Coalesce requests|Retry immediately|Disable all caching|Shorten every TTL|Let one fetch supply all waiting callers.|รวมคำขอให้ดึงต้นทางครั้งเดียวแล้วแบ่งผลแก่ผู้รอ
In a BST with unique keys, which traversal yields increasing order?|Inorder|Postorder|Preorder|Level order|Left subtree, root, right subtree follows key order.|ซ้ายเล็กกว่า root ขวาใหญ่กว่า จึงอ่านซ้าย ราก ขวา
Which structure efficiently supports repeated extraction of the largest priority?|Max heap|FIFO queue|Plain stack|Hash set|The largest key sits at the root and removal restores heap order.|ค่าสูงสุดอยู่ราก ลบแล้วซ่อม heap ตามความสูง
Which pattern swaps pricing algorithms behind a common interface at runtime?|Strategy|Observer|Singleton|Builder|Strategy encapsulates alternative behaviors.|Strategy แยกวิธีคำนวณหลายแบบให้เรียกผ่าน interface เดียว
Which principle hides mutable fields behind controlled methods?|Encapsulation|Inheritance|Overloading|Recursion|Methods mediate access to internal state.|ห่อข้อมูลไว้และให้ method ตรวจเงื่อนไขก่อนแก้
Which test isolates a pure discount function without a network or database?|Unit test|End-to-end test|Load test|Integration test|One independent behavior is under test.|ทดสอบฟังก์ชันเดียวโดยตัดส่วนภายนอกออก
Which test catches an API contract mismatch with a real database adapter?|Integration test|Isolated UI test|Snapshot of CSS|Static formatting|Exercise the boundary between components together.|ให้ชิ้นส่วนทำงานร่วมกันจริงเพื่อตรวจรอยต่อ`
concepts.split('\n').forEach((r,i)=>{let [q,...a]=r.split('|');add(1,6+Math.floor(i/2),i%3,q,a.slice(0,4),a.slice(4).join('|'))})
// Append only. Stored runs refer to the original numeric question IDs.
const roleStart=bank.length
const roleItems=`32|Order creation must be durable, but receipts may arrive later. Which design reduces checkout waiting?|Commit order and outbox together|Send the receipt before each commit|Keep orders only in server memory|Wait for every notification retry|The durable event lets delivery run later without losing the order.|บันทึกงานที่ต้องส่งไว้พร้อมออเดอร์ จึงตอบได้ก่อนส่งใบเสร็จโดยไม่ทำงานหาย
32|A queue starts empty. Each second 150 jobs arrive and 120 finish for 20 seconds. Backlog?|600|2400|3000|30|Thirty extra jobs per second accumulate for twenty seconds.|ค้างวินาทีละ 30 งาน คูณ 20 วินาทีได้ 600
32|A worker may receive a payout event twice. Which mechanism prevents a second payout even across restarts?|Durable unique operation key at payout|Unique retry timestamp per attempt|Extra queue workers in each region|Longer timeout for the same event|The payout system must recognize the same operation across attempts.|เก็บรหัสงานเดิมที่ปลายทางแบบถาวรและตรวจซ้ำพร้อมทำรายการ แม้เริ่มระบบใหม่ก็ยังรู้ว่าเคยจ่าย
32|Any API replica should handle the next request. Where should shared session state live?|Shared session store|One process heap|One replica disk|Request debug logs|A different replica can retrieve the same session from shared storage.|ถ้าคำขอถัดไปไปอีกเครื่อง ต้องอ่านสถานะผู้ใช้จากแหล่งร่วมได้
33|With a 99.95% success SLO over 20,000 eligible requests, how many failures fit the budget?|10|5|20|100|The allowed fraction is 0.05%, or 0.0005 times 20,000.|ส่วนที่ยอมให้พลาดคือ 0.05% คูณ 20,000 ได้ 10 ครั้ง
33|A deployment changes an API and its database column. Old and new versions will overlap. Safest first migration?|Add a compatible optional column|Drop the old field before rollout|Rename the live field immediately|Require new values on every write|Compatibility keeps old instances working during rollout and rollback.|เพิ่มช่องที่รุ่นเก่าไม่ต้องกรอกก่อนเพื่อให้ระบบสองรุ่นทำงานร่วมกันได้
33|Which check demonstrates a database backup can actually recover the service?|Restore and verify in isolation|Count daily snapshots in storage|Inspect the backup job schedule|Check the newest file timestamp|A restore drill verifies the data can be reconstructed and used.|กู้ในระบบแยกแล้วตรวจข้อมูลจริง จึงรู้ว่าใช้สำรองได้เมื่อจำเป็น
33|Which CI step directly catches a broken contract between checkout and its payment adapter?|Run an integration test|Check formatting rules|Bundle frontend assets|Tag the release image|Test both sides of the interface together before merging.|ให้สองส่วนส่งข้อมูลหากันในชุดทดสอบเพื่อตรวจข้อตกลงของ API ก่อนรวมโค้ด
34|Restaurants report confusing order alerts. Before committing to a redesign, what best identifies the obstacle?|Observe merchants handling real alerts|Count all installs across the region|Compare competing app color palettes|Ask engineers to rank font choices|Observe the blocked task to distinguish missed sounds from unclear actions.|ดูร้านทำงานจริงเพื่อแยกว่าไม่ได้ยินเสียงหรือไม่เข้าใจว่าต้องกดอะไร
34|A pause button cuts cancellations by 60% but completed orders per shop halve. What should the team check first?|Time shops spend unavailable|Average menu image size|Merchant sign-up location|Notification icon color|Fewer accepted orders can reduce cancellations while harming the business.|ถ้าร้านปิดรับนานขึ้น ยอดยกเลิกและยอดขายอาจลดพร้อมกัน
34|Which measure best tests whether a self-service deployment tool saves engineering time?|Median time from request to deployment|Total number of tool page visits|Number of teams invited to training|Count of dashboard labels displayed|Measure the duration of the task the tool should shorten.|วัดเวลาทำงานตั้งแต่ต้นจนจบโดยตรง แล้วเฝ้าดูความล้มเหลวหลังปล่อยด้วย
34|After recovery, which action best supports a blameless incident review?|Document contributing gaps and assign fixes|Identify the last person who edited code|Close the issue once alerts turn green|Collect a list of individual mistakes|Focus on system conditions and follow-up responsibility.|เรียงเหตุการณ์ หาช่องโหว่ของกระบวนการและกำหนดคนรับผิดชอบแก้ไข
35|After an app release, reported ride distances jump roughly 1,000 times. First check?|Distance units at ingestion|Number of training epochs|Model parameter count|Daily marketing traffic|A factor of a thousand suggests metres may be interpreted as kilometres.|การเปลี่ยนพันเท่าชี้ไปที่เมตรกับกิโลเมตร ตรวจหน่วยก่อนฝึกใหม่
35|Which field leaks future information into a model predicting ETA at checkout?|Actual handoff time|Current order size|Shop location|Current rain level|Handoff occurs after prediction and is unavailable at checkout.|เวลาส่งมอบจริงเกิดหลังสั่งซื้อ จึงเป็นข้อมูลอนาคตที่ตอนใช้งานยังไม่รู้
35|ETA errors are −6, +4 and +2 minutes. Mean absolute error in minutes?|4|0|6|12|Average the magnitudes, (6 + 4 + 2) / 3.|เอาขนาดของความผิดพลาดมาบวกกันได้ 12 แล้วหาร 3 ได้ 4 นาที
35|Long-distance orders are now more common. Accuracy has not yet been measured. What follows?|The input distribution shifted|The model has become less accurate|The label quality has improved|The latest model should be reverted|The observed shift concerns inputs. Accuracy requires outcome data.|เห็นการเปลี่ยนสัดส่วนข้อมูลเข้า ต้องรู้ผลจริงก่อนจึงวัดความแม่นยำได้`
roleItems.split('\n').forEach((line,i)=>{
 const [k,q,a,b,c,d,en,th]=line.split('|')
 add(+k<34?1:3,+k,[0,1,2,1][i%4],q,[a,b,c,d],en+'|'+th)
})
add(2,23,1,'How many distinct orders are charged?',['3','4','5','2'],'IDs 9, 3 and 8 are new. The repeats contribute nothing.|เก็บรหัส 9, 3 และ 8 แต่ละครั้งที่เจอซ้ำจะข้ามการตัดเงิน',`seen = set()
charges = 0
for order in [9, 3, 9, 8, 3]:
    if order in seen:
        continue
    seen.add(order)
    charges += 1
print(charges)`,'Python')
add(2,21,1,'How many requests are attempted before stopping?',['3','2','4','1'],'The successful request counts because attempts increments before the break.|เพิ่มตัวนับก่อนเช็กผลสำเร็จ จึงนับครั้งที่สามที่ได้ 200 ด้วย',`attempts = 0
for status in [503, 503, 200, 200]:
    attempts += 1
    if status == 200:
        break
print(attempts)`,'Python')
add(2,20,1,'What is the sum of counts retained by this filter?',['7','10','3','8'],'Only the two successful responses pass. Add 2 and 5.|กรองเฉพาะสถานะ 200 เหลือจำนวน 2 กับ 5 รวมเป็น 7',`const batches = [[200,2],[500,3],[200,5]];
console.log(batches
  .filter(([status]) => status === 200)
  .reduce((sum, [,n]) => sum + n, 0));`,'JavaScript')
add(2,16,2,'What is the total delay before the final retry, in seconds?',['11','15','7','12'],'Waits are 1, 2, 4 and 4 because the delay is capped.|รอ 1, 2, 4 แล้วคงที่ 4 เพราะตั้งเพดานไว้ รวม 11 วินาที',`delay = 1
total = 0
repeat 4 times:
    total = total + delay
    delay = min(delay * 2, 4)
print total`,'Pseudocode')
