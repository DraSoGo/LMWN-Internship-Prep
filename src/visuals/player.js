// Each caption explains the transition into the corresponding state.
function scriptFor(k){
 const lines={
 32:['ส่งรหัสเดิมเมื่อลองใหม่ ป้องกันออเดอร์ซ้ำ|Reuse K1 on retry to prevent duplicate orders.','บันทึกออเดอร์กับงานส่งใบเสร็จพร้อมกัน งานจึงไม่หาย|Store the order and event together to avoid losing work.','Worker รับงานต่อ ลูกค้าไม่ต้องรอบริการส่งใบเสร็จ|A worker sends the receipt without blocking checkout.'],
 33:['ดูอัตราผิดพลาดเดิมไว้เปรียบเทียบ|Measure the original error rate for comparison.','รุ่นใหม่ผิดพลาดเกิน 1% จึงหยุดขยาย|Stop expansion because errors exceed the 1% threshold.','ย้อนรุ่นแล้วตรวจว่าผู้ใช้กลับมาทำงานสำเร็จ|Revert and confirm users can complete their task again.'],
 34:['เทียบสัดส่วนเพื่อหาช่วงที่ยกเลิกบ่อย|Compare rates to identify when cancellations spike.','เมื่อพบว่าครัวเต็ม ลองหยุดรับชั่วคราว|Pilot a short pause to relieve kitchen overload.','ตรวจยอดสำเร็จและเวลาเปิดรับ ป้องกันการลดการยกเลิกด้วยการปิดร้าน|Check completions and availability so closure cannot masquerade as success.'],
 35:['ตรวจหน่วยให้ตรงกันก่อนวิเคราะห์โมเดล|Check units before diagnosing the model.','เฉลี่ยขนาดความผิดพลาดสองครั้งได้ 4 นาที|Average both absolute errors to get four minutes.','ตรวจข้อมูลย้อนหลังแล้วทดสอบผลกับผู้ใช้จริงกลุ่มเล็ก|Evaluate offline before a small controlled user test.'],
 5:['จ่ายและมีใบเสร็จ ตรงตามกฎ|Payment produced the promised receipt.','ไม่จ่ายก็อาจมีใบเสร็จ กฎไม่ได้ห้าม|A receipt without payment is allowed.','เมื่อไม่ได้จ่าย กฎไม่ได้บังคับว่าต้องออกใบเสร็จ|Without payment a receipt is optional.','จ่ายแต่ไม่มีใบเสร็จ กรณีเดียวที่ขัดกับกฎ|Paid without a receipt violates the rule.'],
 9:['เริ่มโอน 30 ยอดรวมต้องคงที่ 120|Begin transferring 30. The total must remain 120.','หัก A เหลือ 70 แต่ยังไม่ยืนยันเพราะ B ยังไม่ได้รับเงิน|Debit A to 70. Wait to commit until B receives the funds.','โอนเข้า B ล้มเหลว จึงย้อน A กลับเป็น 100|Credit failed. Roll back the debit to restore A to 100.','ลองใหม่ทั้งชุดสำเร็จ จึงยืนยัน ยอดรวมกลับมา 120|Both writes succeed on retry. Commit the total of 120.'],
 10:['เริ่มที่ 5 ถ้าลดสองครั้งควรเหลือ 3|Two decrements should take 5 to 3.','ทั้งคู่เห็น 5 เพราะยังไม่มีใครเขียน|Both read 5 before either write.','T1 เขียน 5 − 1 ได้ 4|T1 stores 5 − 1 = 4.','T2 ใช้ค่าเก่า 5 จึงเขียน 4 ทับ แทนที่จะลดเหลือ 3|T2 also subtracts from stale 5 and overwrites 4. One decrement is lost.'],
 14:['สร้างคันแรก ตัวนับร่วมเพิ่มเป็น 1|The first instance increments the shared counter.','สร้างอีกคัน ทั้งสองเห็น count เดียวกันเป็น 2|Both instances now see the shared count of two.','คันแรกขับ 5 กม. เปลี่ยนแค่ระยะของตัวเอง|Only the first instance travels 5 km.','คันสองขับ 7 กม. ไม่มีการสร้างใหม่ count จึงยังเป็น 2|Bike two travels 7 km. No new instance means count stays two.'],
 15:['0 ต่ำกว่าขั้นต่ำหนึ่งหน่วย จึงไม่ผ่าน|Zero is just below the minimum.','1 ผ่านเพราะรวมค่าขอบล่าง|One passes at the inclusive lower bound.','500 ผ่านเพราะใช้ ≤|500 passes the inclusive upper bound.','501 เกินขอบบนหนึ่งหน่วย จึงไม่ผ่าน|501 is one above the maximum.'],
 16:['ตั้งผลรวมเป็น 0 ก่อนเข้าลูป|Initialize the running sum before the loop.','เริ่ม i ที่ 2 จึงบวก 2 ลงในผลรวม|Start at 2 and add it to zero.','เพิ่ม i ทีละ 3 ได้ 5 เอาไปบวกกับผลเดิม 2|Advance by three to 5. Add it to the previous 2.','บวก 8 ได้ 15 รอบถัดไปเป็น 11 เกินขอบ 9 จึงหยุด|Add 8 to get 15. Next comes 11, beyond the stop at 9.'],
 17:['คูณ list ซ้ำจึงมีสองตำแหน่งชี้ไปที่ X เดียวกัน|Repetition creates two references to X.','แก้ข้างใน X ทั้งสองแถวจึงเห็น 7|Mutating X changes what both rows see.','แทนช่องแรกด้วย Y ช่องที่สองยังชี้ X|Rebinding the first slot leaves the second pointing to X.'],
 18:['เริ่ม f(6) ยังคืนค่าไม่ได้|Start f(6). Its result is pending.','เก็บ 6 ไว้รอ แล้วเรียก f(4) เพราะลดทีละ 2|Keep 6 pending and call f(4).','เก็บ 4 ไว้รอผล f(2)|Suspend 4 while evaluating f(2).','ถึง f(0) เข้าเงื่อนไขหยุด คืน 1|The base case f(0) returns 1.','ย้อนกลับ f(2) ได้ 2 + 1 = 3|Return 2 + 1 = 3 from f(2).','แทนผล f(2) ด้วย 3 ได้ 4 + 3 = 7|Substitute 3 into f(4) to obtain 7.','เหลือรอบนอกสุด 6 + 7 = 13|Finish the outer call with 6 + 7 = 13.'],
 19:['สังเกตเครื่องหมายคำพูดรอบ 2 เป็นข้อความ|Quotes make 2 a string.','เริ่มจากซ้าย คู่แรกมีข้อความ จึงต่อ 3 ท้าย 2|The left pair contains a string, so append 3.','ผลเดิมยังเป็นข้อความ ต่อ 4 จึงได้ 234|The result is still text. Append 4 to obtain 234.'],
 20:['เริ่มนับตำแหน่งจาก 0|Number the positions starting at zero.','เริ่มช่อง 1 ข้ามสองช่องทุกครั้ง เลือกดัชนี 1, 3, 5|Start at index 1 with stride two. Select indices 1, 3 and 5.','เก็บเฉพาะค่ามากกว่า 5 จึงตัด 5 ออก|Strictly greater than five excludes five itself.','สะสมจาก 0 บวก 8 แล้วบวก 9 ได้ 17|Reduce from zero by adding 8 then 9.'],
 22:['ฟังก์ชันแรกเก็บทางอ้างถึง i ยังไม่ได้อ่านค่า|The first closure references i without reading it yet.','ตัวที่สองอ้าง var ตัวเดิม ตอนนี้ i เป็น 1|The second closure shares the same variable, now 1.','ตัวที่สามยังอ้างช่องเดียวกัน|The third closure also references the same slot.','เรียกหลังจบลูป i เป็น 3 ทุกตัวจึงอ่านได้ 3|All three read the final value 3 after the loop.','เปลี่ยนเป็น let จะมีช่องใหม่แต่ละรอบ จึงได้ 0, 1, 2|With let each iteration has a separate binding.'],
 23:['เพิ่งเจอ 2 จึงเก็บไว้ ยังไม่บวก|Insert the first 2 without adding it.','3 ก็เป็นตัวใหม่ ผลรวมยังเป็น 0|Three is also new. Leave the sum at zero.','พบ 2 ใน Set แล้ว จึงบวก 2|Two is present, so add it.','พบ 2 อีกครั้งจึงบวกอีก 2 แต่ Set ไม่เพิ่มสมาชิก|Add 2 again without growing the set.','3 เคยเจอแล้ว บวกอีก 3 ได้ 7|Three is present. Add it to finish at 7.'],
 31:['หมดเวลารอ ยังสรุปไม่ได้ว่าการตัดเงินล้มเหลว|Timeout leaves the charge outcome unknown.','ตรวจรหัสเดิม ยังรอผล จึงไม่สร้างการจ่ายใหม่|Query the same ID while pending to avoid a duplicate.','พบว่าชำระแล้ว จึงใช้ผลเดิม|The original payment succeeded. Reuse it.','แสดงใบเสร็จจากรายการเดิม เก็บเงินครั้งเดียว|Show the original receipt for one charge.']
 }
 if(k===21)return Array.from({length:8},(_,n)=>{
 const i=1+(n>>2),j=n%4+1
 return j===2?T('j = 2 เจอ continue จึงข้ามการบวก','Continue skips addition at j = 2.'):j===4?T(i===1?'break ออกจากลูปใน เริ่ม i = 2 โดยไม่ล้าง s':'break ออกจากลูปใน รอบนอกหมดแล้ว จบที่ 12',i===1?'Break exits only the inner loop. Keep s for i = 2.':'Break ends the final inner loop. The sum is 12.'):T('ผ่านทั้งสองเงื่อนไข บวก ','Neither condition triggers. Add ')+i+' × '+j+' = '+i*j
 })
 if(lines[k])return lines[k].map(x=>T(...x.split('|')))
}
function chartCaption(k,n){
 const x=n+1
 return ({
 0:T('คูณตัวก่อนหน้าด้วย 2 แล้วบวก 1','Double the previous value and add one')+' → '+(3*2**x-1),
 1:T('ลดจากราคาเดิม 250 ทุก 10% จึงลดอีก 25 เหลือ ','Each 10% discount removes 25 from 250. Remaining price ')+(250-25*n),
 2:T('เครื่อง A ทำได้ 1/6 เครื่อง B ทำได้ 1/3 รวมครึ่งงานต่อนาที ผ่านไป ','Their rates sum to half a job per minute. Minutes elapsed ')+x+' → '+x/2,
 3:T('จาก 10 คู่ ตัดคู่ที่ไม่มีทองออก ','Of ten pairs, exclude all-plain pairs ')+(5-x)*(4-x)/2+' → '+(100-(5-x)*(4-x)*5)+'%',
 4:T('กลุ่มซ้ำถูกนับสองครั้ง ลบออกครั้งเดียว ','Subtract the overlap once because it was counted twice. ')+'60 + 35 − '+5*n+' = '+(95-5*n),
 7:T('ทุกครั้งที่ข้อมูลเพิ่มเท่าตัว จำนวนรอบหารสองเพิ่ม 1 แต่จำนวนคู่เพิ่มสี่เท่า','Doubling n adds one halving but quadruples the number of ordered pairs.'),
 8:T('แต่ละรีวิวจับคู่กับทั้งสองเมนู จึงมี ','Each review matches both dishes, producing ')+2*x+T(' แถว',' rows.'),
 11:T('งานขนานรอตัวช้าสุด งานต่อกันต้องรอทั้งสอง รวม ','Parallel waits for the slower call. Sequential adds both waits to ')+(120+40*x)+' ms',
 24:T('คนจ่ายกลุ่มเดียวกัน หารด้วย 80 ได้อัตราจากตะกร้า หารด้วย 200 ได้อัตรารวม','Divide the same buyers by 80 for cart conversion or by 200 for overall conversion.'),
 25:T('เพิ่ม ','Gain ')+5*n+T(' จุด หารด้วยฐานเดิม 20% ได้ lift ',' points. Relative to 20%, the lift is ')+25*n+'%',
 26:T('นับเฉพาะคนเดิมที่กลับมา ตัดคนใหม่ 50 คนออกจากการคำนวณ','Only returning members count. Exclude all 50 new users.'),
 27:T('หลังลดเหลือ 15 บาทต่อรายการ ต้องขายถึง 167 รายการจึงทันยอดเดิม','At 15 per order, it takes at least 167 orders to recover the baseline.'),
 28:T('คืนเงิน ','Refunds ')+x+'% '+(x>2?T('เกิน 2% จึงหยุดขยายผล','exceed 2%. Pause expansion.'):T('ยังไม่เกินเกณฑ์ 2%','remain within the 2% limit.')),
 29:T('ช่วงกว้างขึ้นเมื่อความไม่แน่นอนสูง ถ้าแตะศูนย์ยังตัดโอกาสไม่มีผลไม่ได้','Wider intervals reflect uncertainty. Touching zero leaves no effect plausible.'),
 30:T('ธนาคารและ Android คงเดิม ส่วนต่าง ','Bank and Android totals stay fixed. The gap of ')+n*100+T(' รายการมาจากฝั่ง iOS',' comes from iOS.')
 })[k]
}
let film=null,clockId=null,pace=1
function pauseFilm(){
 clearTimeout(clockId);clockId=null
 const b=document.getElementById('togglePlay')
 if(b)b.textContent=film&&film.i===film.frames.length-1?T('↻ เล่นซ้ำ','↻ Replay'):'▶ Play'
}
function stopFilm(){pauseFilm();film=null}
function tour(k){
 const frames=[],s=fresh(),add=caption=>frames.push({state:structuredClone(s),caption})
 if(k===6){
  s.stack=[];s.queue=[]
  add(T('เริ่มจากว่างทั้งคู่ หัวคิวอยู่ช่อง 3 จากทั้งหมด 5 ช่อง','Both start empty. The queue starts at slot 3 of 5.'))
  for(const v of 'ABC'){
   s.stack.push(v);s.queue.push(v)
   add(T('วาง '+v+' บนสุดของ Stack และต่อท้าย Queue ที่ช่อง ','Push '+v+' on top and enqueue it at slot ')+(s.front+s.queue.length-1)%5+(v==='C'?T(' เพราะผ่านช่อง 4 แล้ววนกลับ 0',' because the buffer wraps after slot 4.'):''))
  }
  for(let i=0;i<3;i++){
   const a=s.stack.pop(),b=s.queue.shift();s.front=(s.front+1)%5
   s.log.unshift('Pop ↗ '+a+' · Dequeue ↗ '+b)
   add(T('Stack เอาตัวล่าสุดออกคือ '+a+' ส่วน Queue เอาตัวเก่าสุดออกคือ '+b,'Pop removes the latest item '+a+'. Dequeue removes the oldest item '+b+'.'))
  }
 }else if(k===12){
  add(T('เริ่มจาก cache ว่าง เก็บได้สองตัว ขวาสุดคือใช้ล่าสุด','Start empty. Capacity is two and the newest access goes on the right.'))
  ;[... 'ABAC'].forEach((v,i)=>{s.log.push(v);add([T('A ยังไม่มี จึงดึงจากต้นทาง','A misses. Fetch it from the source.'),T('B ยังไม่มีและมีที่ว่าง จึงวางต่อจาก A','B misses and fills the free slot.'),T('A มีอยู่แล้ว เลื่อน A ไปขวา ตอนนี้ B เก่าสุด','A hits and moves right. B is now least recent.'),T('C เข้ามาตอนเต็ม เอา B ออกเพราะ A เพิ่งถูกใช้','C misses in a full cache. Evict B because A was refreshed.')][i])})
 }else if(k===13){
  Object.assign(s,structuredClone(sim(k)),{pos:0,path:[],note:'',focus:null})
  const root=buildTree(s.keys)
  function visit(n){
   if(!n)return
   s.focus=n.v
   if(s.mode!=='Preorder'&&(n.l||n.r))add(T('มาถึง '+n.v+' แต่ยังไม่จด ต้องไปต้นย่อยก่อน','Reach '+n.v+' but defer recording until the required subtree is visited.'))
   function record(reason){s.focus=n.v;s.pos++;add(T('จด ','Record ')+n.v+' · '+reason)}
   if(s.mode==='Preorder')record(T('จดรากก่อนลงหาลูก','Record the root before either child.'))
   if(s.mode==='BFS'){record(T('นำหัวคิวออก จดทีละชั้น','Take the front of the queue in level order.'));return}
   visit(n.l)
   if(s.mode==='Inorder')record(T('ฝั่งซ้ายครบแล้ว จดรากก่อนดูขวา','Left is complete. Record the root before the right subtree.'))
   visit(n.r)
   if(s.mode==='Postorder')record(T('ลูกทั้งสองฝั่งครบแล้ว','Both subtrees are complete.'))
  }
  if(!root)add(T('ต้นไม้ว่าง ลอง Insert ก่อน','Empty tree. Insert a key first.'))
  else if(s.mode==='BFS'){const q=[root];for(const n of q){visit(n);q.push(...[n.l,n.r].filter(Boolean))}}
  else visit(root)
 }else{
  const script=scriptFor(k)
  for(let i=0;i<(script?.length??5);i++){s.n=i;s.slider=i;s.paid=i*20;add(script?script[i]:chartCaption(k,i))}
 }
 return frames
}
function player(k){
 return `<div class="transport"><button id="togglePlay" class="primary" onclick="toggleFilm(${k})">▶ Play</button><button onclick="seekFilm(${k},-1)" aria-label="Previous step">◀</button><button onclick="seekFilm(${k},1)" aria-label="Next step">▶</button><select aria-label="Speed" onchange="pace=+this.value;if(clockId)scheduleFilm()">${[.5,1,1.5,2,4].map(v=>'<option '+(pace===v?'selected':'')+' value="'+v+'">'+v+'×</option>').join('')}</select></div>
 <div id="explain" aria-live="polite">${T('กด Play เพื่อดูทีละขั้น หรือใช้ลูกศรเพื่อควบคุมเอง','Press Play for a guided example or step through with the arrows.')}</div>
 <input id="scrub" type="range" min="0" max="${tour(k).length-1}" value="0" aria-label="Step" oninput="seekFilm(${k},0,+this.value)">`
}
function scheduleFilm(){
 clearTimeout(clockId)
 if(film.i>=film.frames.length-1)return pauseFilm()
 document.querySelector('#togglePlay').textContent='Ⅱ Pause'
 clockId=setTimeout(()=>{film.i++;paintFilm();scheduleFilm()},3200/pace)
}
function toggleFilm(k){
 stopTrace()
 if(clockId)return pauseFilm()
 if(!film)film={k,i:0,frames:tour(k)}
 else if(film.i===film.frames.length-1)film.i=0
 paintFilm();scheduleFilm()
}
function seekFilm(k,dir,target){
 pauseFilm()
 if(!film)film={k,i:-1,frames:tour(k)}
 film.i=Math.max(0,Math.min(film.frames.length-1,target??film.i+dir))
 paintFilm();pauseFilm()
}
function paintFilm(){
 const {i,k,frames}=film,frame=frames[i],d=document.querySelector('#demo')
 const prev=[...d.querySelectorAll('.bar i')].map(el=>el.style.width)
 sims[k]=structuredClone(frame.state)
 d.innerHTML=demo(k)
 const scrub=document.querySelector('#scrub');scrub.max=frames.length-1;scrub.value=i
 document.querySelector('#explain').innerHTML='<b>'+(i+1)+' / '+frames.length+'</b> '+esc(frame.caption)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const time=480/pace
 d.querySelectorAll('.bar i').forEach((el,j)=>el.animate([{width:prev[j]||'0%'},{width:el.style.width}],time))
 d.querySelectorAll('.hot,svg circle[fill="#087451"]').forEach(el=>el.animate([{opacity:.25,transform:'translateY(-10px)'},{opacity:1,transform:'translateY(0)'}],time))
 }
}
function manual(k){
 stopFilm()
 document.querySelector('#scrub').max=tour(k).length-1
 document.querySelector('#scrub').value=0
 document.querySelector('#explain').textContent=T('กำลังทดลองเอง · กด Play เพื่อเริ่มสาธิต','Manual mode · Press Play for a walkthrough.')
}
function treeMovie(before,after,v,op){
 const frames=[],path=after.path.slice()
 if(op===0&&after.keys.length>before.keys.length)path.pop()
 path.forEach((key,i)=>{
 const caption=v===key?T('เจอค่าที่ต้องการ ','Found ')+v:v<key?v+' < '+key+T(' ไปซ้าย',' → left'):v+' > '+key+T(' ไปขวา',' → right')
 frames.push({state:{...before,value:v,pos:0,focus:key,path:path.slice(0,i+1),note:''},caption})
 })
 frames.push({state:after,caption:after.note+(op===0&&after.keys.length>before.keys.length?T(' · ถึงช่องว่างที่รักษาลำดับ BST',' · The free slot preserves BST ordering.'):'')})
 film={k:13,i:0,frames};paintFilm();scheduleFilm()
}
