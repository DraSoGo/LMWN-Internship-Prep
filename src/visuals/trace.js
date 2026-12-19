// Worked traces for the fixed bank templates, never execute supplied code.
function codeFrames(v){
 const lines=v.code.split('\n'), nums=i=>lines[i-1].match(/\d+/g).map(Number)
 const frames=[],family=v.id<280?v.id%56:v.id
 const f=(line,state,msg)=>frames.push({line,state:structuredClone(state),msg})
 const done=(line,state,val,expr)=>f(line,{...state,Output:String(val)},T('แสดงผลจาก ','Print the result of ')+expr+' → '+val)
 const init=T('ตั้งค่าเริ่มต้น','Initialize'), end=T('หมดรอบ ออกจากลูป','No iterations left. Exit the loop.')
 const read=T('อ่านค่าถัดไป','Read the next value'),skip=T('ข้ามส่วนที่เหลือของรอบนี้','Skip the rest of this iteration.')
 const plus=(a,b)=>a+' + '+b+' = '+(a+b)
 switch(family){
 case 32:{
  let s=0,j; const stop=nums(2)[1]
  f(1,{s},init)
  for(j=1;j<stop;j++){
   f(2,{s,j},T('range ไม่รวมขอบขวา ','range excludes ')+stop)
   f(3,{j,s:s+j},'s = '+plus(s,j));s+=j
  }
  f(2,{s,j:j-1},end);done(4,{s,j:j-1},s,'s');break
 }
 case 33:{
  let [a,b]=nums(1);f(1,{a,b},init)
  while(a>0){
   f(2,{a,b},a+' > 0 ✓')
   const old=a;a=Math.floor(a/2)
   f(3,{a,b},old+' ÷ 2 → '+a+T(' ตัดเศษเพราะเป็น int',' · integer division truncates'))
   b++;f(4,{a,b},T('นับการหารเพิ่มอีกหนึ่งครั้ง','Count the completed division.'))
  }
  f(2,{a,b},'0 > 0 ✕ · '+end);done(6,{a,b},b,'b');break
 }
 case 34:{
  const a=nums(1)
  f(1,{a},init);f(2,{a,b:a},T('b กับ a ชี้ array เดียวกัน ไม่มีการคัดลอก','Both names refer to the same array.'))
  const msg=plus(a[0],a[1]);a[0]+=a[1]
  f(3,{a,b:a},'b[0] = '+msg+' · a[0] = b[0]');done(4,{a,b:a},a[0],'a[0]');break
 }
 case 35:{
  const [x,n]=nums(1),a=Array(n).fill([x])
  f(1,{a},T('ทุกแถวชี้ list ชั้นในเดียวกัน','Each row refers to the same inner list.'))
  a[0][0]++;f(2,{a},T('เขียนครั้งเดียว ทุกแถวเห็นค่าใหม่','One write updates the shared row.'))
  let sum=0
  for(const r of a){f(3,{a,r,sum:sum+r[0]},plus(sum,r[0]));sum+=r[0]}
  done(3,{a},sum,'sum');break
 }
 case 36:case 37:{
  const fib=family===37, line=fib?5:4, arg=nums(line)[0],stack=[]
  f(1,{},T('นิยาม f ไว้ก่อน ยังไม่ทำงานในฟังก์ชัน','Define f. Its body runs only when called.'))
  f(line,{},T('ต้องหาค่า f ก่อนจึงจะพิมพ์ได้','Evaluate f before printing.'))
  function call(t){
   stack.push(t)
   const state=()=>({Stack:stack.map(x=>'f('+x+')').join(' → '),t})
   f(2,state(),t+(fib?' < 2':' ≤ 1')+(t<=1?' ✓':' ✕'))
   let value
   if(t<=1){
    value=fib?t:1
    f(3-(fib?0:1),{...state(),return:value},T('ถึงฐาน คืนค่าทันที','Base case. Return immediately.'))
   }else{
    const row=fib?4:3
    f(row,state(),T('พักงานนี้แล้วเรียก ','Suspend this call and evaluate ')+'f('+(t-(fib?1:2))+')')
    const a=fib?call(t-1):t
    if(fib)f(row,{...state(),left:a},T('จำผลซ้ายไว้ แล้วหาผลขวา ','Keep the left result and evaluate ')+'f('+(t-2)+')')
    const b=call(t-2);value=a+b
    f(row,{...state(),return:value},'f('+t+') = '+plus(a,b))
   }
   stack.pop();return value
  }
  const res=call(arg);done(line,{},res,'f('+arg+')');break
 }
 case 38:{
  const t=nums(1)[0],q=Math.floor(t/3),r=t%3
  f(1,{t},init);f(2,{t,'t / 3':q},T('หารจำนวนเต็ม ตัดเศษ','Integer division discards the fraction.'))
  f(2,{t,'t / 3':q,'t % 3':r},t+' − 3 × '+q+' = '+r)
  done(2,{t},q+r,q+' + '+r);break
 }
 case 39:{
  const a='"'+nums(1)[0]+'"',tmp=nums(1)[0]+'2'
  f(1,{a},T('เครื่องหมายคำพูดทำให้เป็นข้อความ','Quotes create a string.'))
  f(2,{a,'a + 2':'"'+tmp+'"'},T('ประเมินซ้ายก่อน จึงต่อข้อความ','Evaluate left to right. Concatenate text.'))
  done(2,{a},tmp+'3','"'+tmp+'" + 3');break
 }
 case 40:{
  const [start,stop,stride]=nums(2),selected=[]
  const a='[0, 1, …, '+(nums(1)[0]-1)+']'
  f(1,{a},T('สร้างรายการเริ่มจากศูนย์','Build the list starting at zero.'))
  for(let i=start;i<stop;i+=stride){selected.push(i);f(2,{a,index:i,slice:selected},i+' < '+stop+' ✓ · '+T('เก็บค่านี้แล้วขยับทีละ ','Keep this value and step by ')+stride)}
  done(2,{a,slice:selected},selected.length,'len(slice)');break
 }
 case 41:case 358:{
  const batch=family===358, raw=nums(1), a=batch?[[raw[0],raw[1]],[raw[2],raw[3]],[raw[4],raw[5]]]:raw
  const arr=batch?{batches:a}:{a},keep=[]
  f(1,arr,init)
  if(batch)f(2,arr,T('ส่งข้อมูลเข้า filter ก่อนพิมพ์','Start the chain before printing.'))
  for(const v of a){
   const ok=batch?v[0]===200:v>nums(2)[0]
   if(ok)keep.push(v)
   f(batch?3:2,{...arr,...(batch?{status:v[0]}:{v}),filter:keep},(batch?v[0]+' === 200':v+' > '+nums(2)[0])+(ok?T(' ✓ เก็บ',' ✓ keep'):T(' ✕ ตัดออก',' ✕ discard')))
  }
  let sum=0
  f(batch?4:3,{filter:keep,sum},T('เริ่มสะสมจาก 0','Start the accumulator at zero.'))
  for(const v of keep){const n=batch?v[1]:v;f(batch?4:3,{filter:keep,...(batch?{n}:{v}),sum:sum+n},plus(sum,n));sum+=n}
  done(2,{sum},sum,'reduce');break
 }
 case 42:case 43:{
  const nested=family===42,limit=nums(2)[1]
  let s=0;f(1,{s},init)
  for(let i=1;i<=limit;i++){
   f(2,{s,i},i+' ≤ '+limit+' ✓')
   if(nested){
    for(let j=1;j<=i;j++){
     f(3,{i,j,s},j+' ≤ '+i+' ✓')
     f(4,{i,j,s},j===2?T('j = 2 ออกจากวงในทันที','j = 2. Break out of the inner loop.'):'1 ≠ 2')
     if(j===2)break
     f(5,{i,j,s:s+i},plus(s,i));s+=i
     if(j===i)f(3,{i,j,s},end)
    }
   }else{
    f(3,{i,s},i+' % 2 = '+i%2+' · '+(i%2?T('เลขคี่ บวกได้','Odd, add it.'):skip))
    if(i%2){f(4,{i,s:s+i},plus(s,i));s+=i}
   }
  }
  f(2,{s},end);done(6,{s},s,'s');break
 }
 case 44:{
  const limit=nums(2)[1],fs=[]
  f(1,{fs},init)
  for(let i=0;i<limit;i++){
   f(2,{i,fs},i+' < '+limit+' ✓')
   fs.push('→ i');f(3,{i,fs},T('เก็บฟังก์ชันไว้ ยังไม่ได้อ่านค่า i','Save a function without reading i yet.'))
  }
  f(2,{i:limit,fs},limit+' < '+limit+' ✕')
  f(4,{i:limit,'fs[0]()':limit,'fs[1]()':limit},T('ทั้งสองอ่าน var เดียวกันหลังลูป','Both read the same var after the loop.'))
  done(4,{i:limit},2*limit,limit+' + '+limit);break
 }
 case 45:{
  let a=nums(1)[0],v=a
  f(1,{a},init);f(2,{a},T('ประกาศฟังก์ชัน ยังไม่เรียก','Define the function without invoking it.'))
  f(6,{a,v,w:a},T('v เป็นสำเนา ส่วน w อ้างถึง a','v is a copy and w refers to a.'))
  v+=3;f(3,{a,v,w:a},T('เพิ่มเฉพาะสำเนา a จึงเท่าเดิม','Only the copy changes.'))
  const msg=plus(a,v);a+=v;f(4,{a,v,w:a},'w = '+msg+' · a = w')
  done(7,{a},a,'a');break
 }
 case 46:{
  const q=[];f(1,{q},init)
  for(const i of [2,3]){q.push(nums(i)[0]);f(i,{q},T('เพิ่มที่ท้ายคิว','Append to the back.'))}
  for(let round=1;round<=nums(4)[0];round++){
   f(4,{q,round},T('อ่านหัวคิวทางซ้าย','Read the front on the left.'))
   const front=q.shift();f(5,{q,round,front},T('นำออกจากหัวก่อน','Dequeue first.'))
   q.push(front+2);f(5,{q,round},plus(front,2)+T(' แล้วต่อท้าย',' then enqueue.'))
  }
  done(6,{q},q[0],'front(q)');break
 }
 case 47:case 356:{
  const charge=family===356,a=nums(charge?3:1),seen=[],state=charge?{seen}:{a}
  let sum=0
  f(1,state,init)
  if(!charge){state.seen=seen;f(2,state,init)}
  const key=charge?'charges':'s',item=charge?'order':'v'
  state[key]=0;f(charge?2:3,state,init)
  for(const v of a){
   state[item]=v;f(charge?3:4,state,read)
   const has=seen.includes(v)
   f(charge?4:5,state,has?T('เคยพบแล้ว เงื่อนไขเป็นจริง','Already present. Condition true.'):T('ยังไม่พบ เงื่อนไขเป็นเท็จ','Not found. Condition false.'))
   if(charge&&has){f(5,state,skip);continue}
   if(!charge&&has){const msg=plus(sum,v);sum+=v;state.s=sum;f(5,state,msg)}
   if(!has)seen.push(v)
   f(6,state,has?T('Set ไม่เพิ่มค่าซ้ำ','A set ignores duplicate inserts.'):T('บันทึกค่าใหม่','Record a new value.'))
   if(charge){state.charges=++sum;f(7,state,T('คิดเงินหนึ่งครั้งสำหรับรหัสใหม่','Charge once for the new ID.'))}
  }
  f(charge?3:4,state,end);done(charge?8:7,state,sum,key);break
 }
 case 357:{
  let attempts=0;f(1,{attempts},init)
  for(const status of nums(2)){
   f(2,{status,attempts},read);attempts++;f(3,{status,attempts},T('นับครั้งนี้ก่อนตรวจผล','Count the attempt before testing.'))
   f(4,{status,attempts},status+' == 200 '+(status===200?'✓':'✕'))
   if(status===200){f(5,{status,attempts},T('สำเร็จแล้ว จึงออกก่อนรายการสุดท้าย','Break before the final entry.'));break}
  }
  done(6,{attempts},attempts,'attempts');break
 }
 case 359:{
  let delay=1,total=0;f(1,{delay},init);f(2,{delay,total},init)
  for(let round=1;round<=4;round++){
   f(3,{round,delay,total},round+' / 4')
   f(4,{round,delay,total:total+delay},plus(total,delay));total+=delay
   const next=Math.min(delay*2,4)
   f(5,{round,total,delay:next},'min('+delay*2+', 4) = '+next);delay=next
  }
  done(6,{delay,total},total,'total');break
 }
 }
 return frames
}

function answerFrames(v,order){
 if(v.code)return codeFrames(v)
 const [work,why]=solution(v),l=recapFor(v),reason=v.w.split('|')[en?0:1]
 const parts=work.split(' · ')
 const frames=[{msg:T(l[2],l[1]),title:l[0]}]
 if(v.id<280&&parts.length>1)frames.push({title:T('เริ่มจากอะไร','First move'),msg:parts.shift()})
 frames.push({title:T('ไล่ตามเงื่อนไข','Apply the conditions'),msg:parts.join(' · ')})
 for(const j of [...order.filter(Boolean),0]){
  frames.push({title:(j?'✕ ':'✓ ')+'ABCD'[order.indexOf(j)]+'. '+v.a[j],msg:j?why[j-1]:reason})
 }
 return frames
}
const traceFormat=x=>Array.isArray(x)?JSON.stringify(x):String(x)
function traceView(v,frames,i){
 const f=frames[i],prev=frames[i-1]?.state||{}
 if(!v.code)return `<div class="trace-note"><b>${esc(f.title)}</b><p>${esc(f.msg)}</p></div>`
 const values=Object.entries(f.state).map(([name,val])=>{
 const old=prev[name],changed=traceFormat(old)!==traceFormat(val)
 const fmt=x=>name==='seen'?'{'+x.join(', ')+'}':traceFormat(x)
 return `<div class="watch ${changed?'updated':''}"><b>${esc(name)}</b><span>${changed&&old!==undefined?'<del>'+esc(fmt(old))+'</del> → ':''}${esc(fmt(val))}</span></div>`
 }).join('')
 return `<div class="listing">${v.code.split('\n').map((l,j)=>`<div class="${j+1===f.line?'executing':''}"><span>${j+1}</span><code>${esc(l)}</code></div>`).join('')}</div>
 <div class="trace-note"><b>${T('บรรทัด','Line')} ${f.line}</b> · ${esc(f.msg)}</div>
 <div class="watchlist">${values||T('ยังไม่มีค่าที่ต้องติดตาม','No active values yet.')}</div>`
}
function tracePanel(v,order){
 const frames=answerFrames(v,order)
 return `<section class="trace" data-question="${v.id}" data-order="${order.join('')}" data-pos="0">
 <div class="spread"><b>${v.code?T('ไล่โค้ดทีละบรรทัด','Trace execution'):T('ไล่วิธีคิด','Walkthrough')}</b><small class="counter">1 / ${frames.length}</small></div>
 <div class="transport">
 ${btn('▶ Play',"operateTrace(this,'play')",'primary tracePlay')}
 ${btn('◀',"operateTrace(this,'prev')")}${btn('▶',"operateTrace(this,'next')")}${btn('↻',"operateTrace(this,'reset')")}
 <select aria-label="Speed" onchange="operateTrace(this,'speed')">${[0.5,1,1.5,2,4].map(n=>'<option value="'+n+'" '+(n===1?'selected':'')+'>'+n+'×</option>').join('')}</select></div>
 <input type="range" min="0" max="${frames.length-1}" value="0" aria-label="Trace step" oninput="operateTrace(this,'seek')">
 <div class="traceView" aria-live="polite">${traceView(v,frames,0)}</div></section>`
}
let runningTrace=null
function stopTrace(){
 if(!runningTrace)return
 const {panel,timer}=runningTrace
 clearTimeout(timer)
 panel.querySelector('.tracePlay').textContent='▶ Play'
 runningTrace=null
}
function operateTrace(el,action){
 const panel=el.closest('.trace'),playing=runningTrace?.panel===panel
 stopTrace()
 if(playing&&action==='play')return
 if(clockId)pauseFilm()
 const v=bank[+panel.dataset.question], order=Array.from(panel.dataset.order,Number)
 const frames=answerFrames(v,order),last=frames.length-1
 let i=+panel.dataset.pos
 if(action==='seek')i=+el.value
 if(action==='reset'||action==='play'&&i===last)i=0
 if(action==='prev')i=Math.max(0,i-1)
 if(action==='next')i=Math.min(last,i+1)
 const auto=action==='play'||action==='speed'&&playing
 function showFrame(){
  if(!panel.isConnected)return stopTrace()
  panel.dataset.pos=i
  panel.querySelector('.traceView').innerHTML=traceView(v,frames,i)
  panel.querySelector('.counter').textContent=(i+1)+' / '+frames.length
  panel.querySelector('input').value=i
  panel.querySelector('.tracePlay').textContent=i===last?T('↻ เล่นซ้ำ','↻ Replay'):auto?'Ⅱ Pause':'▶ Play'
  if(auto&&i<last)runningTrace={panel,timer:setTimeout(()=>{i++;showFrame()},2350/Number(panel.querySelector('select').value))}
  else runningTrace=null
 }
 showFrame()
}
