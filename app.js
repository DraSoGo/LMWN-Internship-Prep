const names=['Logic & Aptitude','Fundamentals','Code Reasoning','Product Judgement'], counts=[6,10,8,8],icons=['◈','▤','</>','↗']
const main=document.querySelector('main'), key='prep-route-v1'
let db={}
try{db=JSON.parse(localStorage.getItem(key))||{}}catch{}
db.hist??={};db.done??={};db.runs??=[]
let en=db.en||false,page=db.run?'play':'home',sec=0,level=-1,only=false,step=0,review=null
const T=(th,english)=>en?english:th, esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{document.querySelector('footer')?.replaceChildren(T('บันทึกในเครื่องไม่ได้','Storage unavailable'))}}
function btn(label,act,cl=''){return `<button class="${cl}" onclick="${act}">${label}</button>`}
const goBtn=(label,p,cl='')=>btn(label,`go('${p}')`,cl)
function go(p,s=sec){page=p;sec=s;step=0;level=-1;only=false;render();scrollTo(0,0)}
const shuffle=a=>{let b=a.slice();for(let j=b.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const group=s=>bank.filter(v=>v.s==s),wrong=()=>bank.filter(v=>db.hist[v.id]?.miss)
const difficulty=()=>[T('พื้นฐาน','Basic'),T('ประยุกต์','Applied'),T('ท้าทาย','Challenge')]
function pick(pool,n){
 const a=shuffle(pool).sort((x,y)=>(db.hist[x.id]?.seen||0)-(db.hist[y.id]?.seen||0))
 const used=new Set(),out=[]
 for(const v of a)if(!used.has(v.k)){used.add(v.k);out.push(v)}
 return out.concat(a.filter(v=>!out.includes(v))).slice(0,n)
}
function mock(){return counts.flatMap((n,s)=>pick(group(s),n))}
function start(mode,s=sec,k=-1){
 if(db.run){go('play');return}
 let pool=mode=='mock'?mock():mode=='retry'?shuffle(wrong()):pick(group(s).filter(v=>(level<0||v.d==level)&&(k<0||k==v.k)),k<0?counts[s]:5)
 if(!pool.length)return
 db.run={mode,ids:pool.map(v=>v.id),orders:pool.map(()=>shuffle([0,1,2,3])),ans:{},at:0,end:mode=='mock'?Date.now()+3600000:0}
 save();go('play')
}
function move(i){db.run.at=i;save();go('play')}
function mark(v,a){let h=db.hist[v.id]??={seen:0,hits:0};h.seen++;h.hits+=Number(a===0);h.miss=a!==0}
function choose(a){
 const r=db.run
 if(r.end&&Date.now()>=r.end)return finish()
 if(!r.end&&r.at in r.ans)return
 if(r.ans[r.at]===a)delete r.ans[r.at]
 else r.ans[r.at]=a
 if(!r.end)mark(bank[r.ids[r.at]],a)
 save();render()
}
function finish(){
 const r=db.run;if(!r)return
 if(r.end)r.ids.forEach((id,i)=>mark(bank[id],r.ans[i]))
 review=r;db.runs.unshift(r);db.runs.length=Math.min(12,db.runs.length);delete db.run;save();go('result')
}
function tick(){
 if(!db.run?.end)return
 const t=Math.ceil((db.run.end-Date.now())/1000)
 if(t<=0)return finish()
 const el=document.querySelector('#timer')
 if(el)el.textContent=[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')
}
setInterval(tick,500)
const tabs=()=>'<div class="row">'+names.map((name,s)=>btn(name,`go('${page}',${s})`,sec==s?'on':'')).join('')+'</div>'
function cards(p){
 return '<div class="grid">'+names.map((name,s)=>{
 let a=group(s),done=a.filter(v=>db.hist[v.id]).length
 return btn(`<div class="spread"><span class="icon c${s}">${esc(icons[s])}</span><small>${counts[s]} ${T('ข้อ / ชุด','per mock')}</small></div><h3>${name}</h3><small>${[T('ลำดับ อัตราส่วน และตรรกะ','Patterns, rates and deductions'),'SQL, OS, Network, OOP','C++, Python, JS, Pseudocode','Metrics, A/B tests, UX'][s]}</small><progress value="${done}" max="${a.length}"></progress><div class="spread"><small>${done} / ${a.length} ${T('ข้อ','tried')}</small> ↗</div>`,`go('${p}',${s})`,'card')
 }).join('')+'</div>'
}
function home(){return `<section class="hero"><div><div class="label">LINE MAN Wongnai · CEDT 2027</div><h1>Software Engineer<br>Internship Prep</h1><p>${T('32 ข้อ · 4 หมวด · 60 นาที','32 questions · 4 sections · 60 min')}</p><div class="actions">${goBtn(T('เริ่มสอบจำลอง','Take a mock'),'mock','primary')}${goBtn(T('แผนอ่าน 3 วัน','3-day plan'),'plan')}</div></div><div class="map"></div></section>
 <div class="spread"><h2>${T('ฝึกแยกหมวด','Practice by section')}</h2><small>${bank.length} ${T('ข้อในคลัง','questions')}</small></div>${cards('practice')}
 <div class="strip spread"><div><b>${T('ทบทวนข้อที่พลาด','Review mistakes')} · ${wrong().length}</b><p class="mut">${T('ทำถูกแล้วข้อนั้นจะออกจากรายการ','Answer correctly to clear each item.')}</p></div>${wrong().length?btn(T('ลองอีกครั้ง','Retry'),"start('retry')"):goBtn(T('ดูผลการฝึก','View stats'),'stats')}</div>
 <details><summary>${T('ที่มาของแนวฝึกและกติกา','Practice scope and rules')}</summary>${rules()}</details>`}
function rules(){return `<p>${T('อีเมลเชิญยืนยันจำนวนข้อ หมวด และเวลาเท่านั้น เนื้อหาย่อย ระดับ และคะแนนในเว็บเป็นแบบฝึกที่ออกแบบเอง รวมโจทย์แปรค่า ข้อสอบจริงต้องทำภายใน 3 วันนับจากได้รับอีเมล','The invitation specifies timing and section counts. Subtopics, difficulty and scoring here are independent practice choices, including parameterized variants. Complete the real test within three days of receiving the email.')}</p>
<p>${T('ก่อนสอบจริง ใช้อีเมลที่สมัคร เตรียมกระดาษ ปากกา อินเทอร์เน็ต กล้องและแชร์หน้าจอ ใช้จอเดียว ปิดเว็บนี้ AI และแหล่งข้อมูลอื่น ห้ามเครื่องคิดเลขและ Excel ส่งคำตอบก่อนหมดเวลา','For the actual test use your application email, paper, pen, reliable internet, camera and screen sharing. Use one screen. Close this site, AI and other resources. No calculator or Excel. Submit before time expires.')}</p>
<a href="https://careers.lmwn.com/junior-2027-summer-internship/1925-junior-2027-software-engineer">LMWN · Software Engineer 2027</a> · <a href="https://medium.com/@weerawong.v/what-its-like-to-interview-and-work-at-line-man-wongnai-60177bbe4755">${T('ประสบการณ์ Backend Intern ปี 2025','2025 backend intern experience')}</a>`}
function practice(){let a=group(sec).filter(v=>level<0||v.d==level)
return `<h1>${T('ฝึกทำโจทย์','Practice')}</h1>${tabs()}<article><h3>${names[sec]}</h3><p>${T('โจทย์ภาษาอังกฤษ เลือกแล้วดูเฉลยไทยทันที กด EN เพื่ออ่านเฉลยอังกฤษ','English questions and instant explanations. Switch to TH for Thai explanations.')}</p><div class="row">${[T('ทุกระดับ','All levels'),...difficulty()].map((v,i)=>btn(v,`level=${i-1};render()`,level==i-1?'on':'')).join('')}</div><div class="actions">${a.length?btn(T('สุ่มฝึก ','Practice ')+Math.min(a.length,counts[sec])+T(' ข้อ',' questions'),`start('practice')`,'primary'):T('ไม่มีโจทย์ระดับนี้','No questions at this level')}${goBtn(T('อ่านบทเรียน','Lessons'),'learn')}</div></article>`+
 lessons.map(([name],k)=>{let b=a.filter(v=>v.k==k);return b.length?`<div class="strip spread"><b>${name} · ${b.length}</b>${btn(T('ฝึกหัวข้อนี้','Drill'),`start('practice',sec,${k})`)}</div>`:''}).join('')}
function flow(k){return '<div class="flow">'+lessons[k][3].split(' → ').map(v=>'<span class="step">'+esc(v)+'</span>').join(' → ')+'</div>'}
function learn(){return `<h1>${T('บทเรียน','Learn')}</h1>${tabs()}<article><div class="spread"><h3>${T('ลองทีละขั้น','Step through')} · ${['Percent','LRU cache','Python','Funnel'][sec]}</h3>${btn('↻', 'step=0;render()')}</div>${lab()}</article>`+lessons.map(([name,eng,th],k)=>bank.find(v=>v.k==k).s==sec?`<article id="topic${k}"><h3>${name}</h3><p>${T(th,eng)}</p>${flow(k)}${btn(T('ลองทำโจทย์','Try questions'),`start('practice',sec,${k})`)}</article>`:'').join('')}
function lab(){
const data=[
 [['THB 100','+20%','−20%','THB 96'],['100','100 × 1.2 = 120','120 × 0.8 = 96','96 − 100 = −4%']],
 [['A','B','A','C'],['[ A ]','[ A, B ]','[ B, A ]','[ A, C ]']],
 [['s = 0','i = 1','i = 2','i = 3'],['s = 0','0 + 1 = 1','1 + 2 = 3','3 + 3 = 6']],
 [['Views','Cart','Paid','Overall'],['200','80 / 200 = 40%','40 / 80 = 50%','40 / 200 = 20%']]
][sec]
return `<p>${[T('เพิ่มแล้วลด 20% จะกลับมาเท่าเดิมไหม','Does +20% then −20% cancel out?'),T('เก็บได้ 2 ตัว ล่าสุดอยู่ขวา ดูว่าใครถูกแทนที่','Capacity 2. Most recent on the right. Who gets evicted?'),'for i in range(1, 4) → s += i',T('ลองเปลี่ยนตัวหารตามขั้นที่ถาม','Watch how the denominator changes.')][sec]}</p><div class="row">${data[0].map((v,i)=>btn((i+1)+'. '+v,`step=${i};render()`,step==i?'on':'')).join('')}</div><pre>${data[1][step]}</pre>${btn(T('ขั้นต่อไป','Next step'),'step=(step+1)%4;render()')}` }
function mockPage(){return `<div class="narrow"><h1>${T('สอบจำลอง','Mock exam')}</h1><article>${names.map((v,i)=>`<div class="spread"><b>${v}</b><span>${counts[i]} ${T('ข้อ','questions')}</span></div><progress max="32" value="${counts[i]}"></progress>`).join('')}<h3>32 MCQ · 60 min</h3><p>${T('ทำรวดเดียว เวลาเดินต่อเมื่อปิดหน้าและตรวจอัตโนมัติเมื่อหมดเวลา กดตัวเลือกซ้ำเพื่อล้างคำตอบ เฉลยหลังส่งเท่านั้น แบบฝึกคิดถูกข้อละ 1 ผิดหรือเว้นได้ 0 ไม่มีเกณฑ์ผ่านอย่างเป็นทางการในอีเมล','One sitting. Time continues when closed and the mock auto-grades at expiry. Click again to deselect. Explanations after submission. Practice scoring gives 1 per correct answer and 0 otherwise. No official cutoff was provided.')}</p>${btn(T('เริ่มจับเวลา 60 นาที','Start 60-minute timer'),"start('mock')",'primary')}</article><details><summary>${T('เตรียมตัวสอบจริง','Real assessment checklist')}</summary>${rules()}</details></div>`}
function question(r,i,show){
const v=bank[r.ids[i]],ans=r.ans[i],L=lessons[v.k]
return `<article><div class="spread label"><span>${i+1} / ${r.ids.length} · ${names[v.s]}</span>${v.lang||''}</div><h3 class="q">${esc(v.q)}</h3>${v.code?'<pre>'+esc(v.code)+'</pre>':''}
${r.orders[i].map((j,t)=>`<button class="option ${show&&j==0?'ok':j==ans?show?'bad':'on':''}" ${show?'disabled':'onclick="choose('+j+')"'}><b>${'ABCD'[t]}</b> ${esc(v.a[j])} ${show&&j==0?'✓':show&&j==ans?'✕':''}</button>`).join('')}
${show?`<div class="strip"><h3>${ans===0?T('ถูกต้อง','Correct'):ans==null?T('เว้นว่าง','Skipped'):T('ยังไม่ถูก','Incorrect')} · ${esc(v.a[0])}</h3><p>${esc(v.w.split('|')[en?0:1])}</p><b>${L[0]}</b><p>${T(L[2],L[1])}</p>${flow(v.k)}${btn(T('อ่านบทเรียนนี้','View lesson'),`go('learn',${v.s});document.getElementById('topic${v.k}').scrollIntoView()`,'link')}</div>`:''}</article>`
}
function play(){
 const r=db.run,i=r.at,n=r.ids.length,answered=Object.keys(r.ans).length
 return `<div class="narrow"><div class="spread"><b>${r.end?T('สอบจำลอง','Mock exam'):T('ฝึกทำโจทย์','Practice')} · ${answered}/${n}</b><span id="timer"></span>${btn(T('ออกจากชุดนี้','Exit set'),"if(confirm(T('ลบชุดที่กำลังทำอยู่?','Discard current set?'))){delete db.run;save();go('home')}",'link')}</div>
 <progress max="${n}" value="${answered}"></progress>${question(r,i,!r.end&&i in r.ans)}
 <div class="actions">${i?btn(T('ย้อนกลับ','Previous'),`move(${i-1})`):''}${i<n-1?btn(T('ถัดไป','Next'),`move(${i+1})`,'primary'):''}
 ${btn(T('ส่งคำตอบ','Submit'),`if(confirm(T('ส่งคำตอบ · เว้นไว้ ${n-answered} ข้อ','Submit · ${n-answered} unanswered?')))finish()`,i==n-1?'primary':'')}</div>
 <div class="jump">${r.ids.map((_,j)=>btn((i==j?'• ':'')+(j+1),`move(${j})`,j in r.ans?'on':'')).join('')}</div></div>`
}
const total=r=>Object.values(r.ans).filter(v=>v===0).length
function result(){
 const r=review
 return `<div class="narrow"><div class="spread"><h1>${T('ผลการฝึก','Results')}</h1><div class="score">${total(r)} / ${r.ids.length}</div></div>${names.map((v,s)=>{
 const a=r.ids.map((id,i)=>bank[id].s===s?Number(r.ans[i]===0):-1).filter(j=>j>=0)
 return a.length?`<div class="spread"><b>${v}</b><span>${a.filter(Boolean).length} / ${a.length}</span></div><progress value="${a.filter(Boolean).length}" max="${a.length}"></progress>`:''}).join('')}
 <div class="actions">${btn(T('เฉพาะข้อผิดและเว้น','Missed only'),'only=!only;render()',only?'on':'')}${goBtn(T('ดูจุดอ่อน','Weak areas'),'stats')}${goBtn(T('กลับหน้าหลัก','Home'),'home')}</div>
 ${r.ids.map((_,i)=>only&&r.ans[i]===0?'':question(r,i,true)).join('')||T('ถูกครบทุกข้อ','All correct!')}</div>`
}
function stats(){
 const a=lessons.map(([name],k)=>{let b=bank.filter(v=>v.k==k),h=b.map(v=>db.hist[v.id]).filter(Boolean);return {name,k,s:b[0].s,n:h.reduce((t,v)=>t+v.seen,0),c:h.reduce((t,v)=>t+v.hits,0)}}).filter(x=>x.n).sort((a,b)=>a.c/a.n-b.c/b.n)
 return `<h1>${T('ผลการฝึก','Progress')}</h1><div class="actions">${wrong().length?btn(T('ฝึกข้อผิด','Retry missed')+' · '+wrong().length,"start('retry')",'primary'):goBtn(T('เริ่มฝึก','Practice'),'practice','primary')}</div><div class="two"><div><h2>${T('เรียงจากความแม่นยำน้อยสุด','Lowest accuracy first')}</h2>${a.map(v=>`<div class="strip"><div class="spread"><b>${v.name}</b>${btn(v.c+' / '+v.n+' ↗',`level=-1;start('practice',${v.s},${v.k})`)}</div><progress max="${v.n}" value="${v.c}"></progress></div>`).join('')||T('ทำโจทย์เพื่อดูผลรายหัวข้อ','Try a question to see topic stats.')}</div><div><h2>${T('ประวัติ 12 ชุดล่าสุด','Last 12 sets')}</h2>${db.runs.map((r,i)=>`<div class="strip spread"><b>${r.end?'Mock':'Practice'} · ${total(r)}/${r.ids.length}</b>${btn(T('ดูเฉลย','Review'),`review=db.runs[${i}];go('result')`)}</div>`).join('')||T('ยังไม่มีชุดที่ส่งแล้ว','No submitted sets yet.')}</div></div>`
}
function plan(){
 const days=[
 [T('วัดพื้นฐาน','Baseline'),T('45 นาที · ทวน SQL, data structures, network และ OOP','45 min · Review SQL, data structures, networks and OOP'),T('30 นาที · ฝึกอัตราส่วน ลำดับ และความน่าจะเป็นด้วยกระดาษ','30 min · Solve rates, sequences and probability on paper'),T('60 นาที · ทำ Mock แรกแล้วจดหัวข้อที่พลาด','60 min · Take a baseline mock and note weak areas')],
 [T('ฝึกแก้จุดอ่อน','Target gaps'),T('45 นาที · ไล่ค่าตัวแปรทีละรอบทั้งสี่ภาษา','45 min · Trace variables in all four languages'),T('40 นาที · ฝึก Funnel, A/B test และผลกระทบกับร้านค้า','40 min · Practice funnels, A/B tests and merchant impact'),T('30 นาที · ทำข้อผิดซ้ำแล้วอธิบายเหตุผลเอง','30 min · Retry mistakes and explain each answer aloud')],
 [T('ซ้อมก่อนสอบ','Final rehearsal'),T('60 นาที · ทำ Mock ไม่เปิดเฉลยหรือเครื่องมือช่วย','60 min · Sit a mock without outside help'),T('20 นาที · ทวนเฉพาะจุดที่ยังผิด','20 min · Review remaining mistakes'),T('เช็กเวลาปิดตามอีเมล เผื่อสอบจริงอย่างน้อย 60 นาทีและเวลาเตรียมระบบ','Check the email deadline. Leave at least 60 minutes plus setup time for the real test.')]]
 return `<div class="narrow"><h1>${T('แผนอ่าน 3 วัน','3-day plan')}</h1>${days.map(([title,...list],i)=>`<article><h3>${T('วันที่ ','Day ')}${i+1} · ${title}</h3>${list.map((v,j)=>`<label><input type="checkbox" ${db.done[i*3+j]?'checked':''} onchange="db.done[${i*3+j}]=this.checked;save()">${v}</label>`).join('')}${goBtn(T('เริ่ม','Start'),['learn','practice','mock'][i])}</article>`).join('')}<article>${rules()}</article></div>`
}
function render(){
 document.documentElement.lang=en?'en':'th'
 document.documentElement.classList.toggle('dark',db.dark??matchMedia('(prefers-color-scheme:dark)').matches)
 document.querySelector('nav').innerHTML=['home','learn','practice','mock','stats'].map((p,i)=>goBtn([T('หน้าหลัก','Home'),T('บทเรียน','Learn'),T('ฝึกโจทย์','Practice'),T('สอบจำลอง','Mock'),T('สถิติ','Stats')][i],p,page==p?'on':'')).join('')
 document.querySelector('aside').innerHTML=btn(en?'TH':'EN','db.en=en=!en;save();render()')+btn(document.documentElement.classList.contains('dark')?'☀':'☾',"db.dark=!document.documentElement.classList.contains('dark');save();render()")
 main.innerHTML=(db.run&&page!='play'?`<div class="spread strip">${goBtn(T('กลับไปทำชุดเดิม','Resume current set'),'play','primary')}<span id="timer"></span></div>`:'')+({home,learn,practice,mock:mockPage,play,result,stats,plan}[page])()+
 `<footer>${T('แบบฝึกอิสระสำหรับเตรียมตัวก่อนสอบ · เก็บผลในเบราว์เซอร์นี้เท่านั้น','Independent prep only · Results saved in this browser only')}</footer>`
 tick()
}
render()
