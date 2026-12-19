const names=['Logic & Aptitude','Fundamentals','Code Reasoning','Product Judgement'], counts=[6,10,8,8],icons=['◈','▤','</>','↗']
const main=document.querySelector('main'), key='prep-route-v1'
let db={}
try{db=JSON.parse(localStorage.getItem(key))||{}}catch{}
db.hist??={};db.done??={};db.runs??=[]
let en=db.en||false,page='home',sec=0,level=-1,only=false,step=0,review=null
const T=(th,english)=>en?english:th, esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{document.querySelector('footer')?.replaceChildren(T('บันทึกในเครื่องไม่ได้','Storage unavailable'))}}
function btn(label,act,cl=''){return `<button class="${cl}" onclick="${act}">${label}</button>`}
const goBtn=(label,p,cl='')=>btn(label,`go('${p}')`,cl)
function go(p,s=sec){page=p;if(p==='result')selectedReview=0;sec=s;step=0;level=-1;only=false;render();scrollTo(0,0)}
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
function practicePool(section,topic=-1){
 return group(section).filter(v=>(level<0||v.d===level)&&(topic<0||v.k===topic))
}
function setName(mode,ids){
 if(mode==='mock')return T('สอบจำลอง','Mock exam')
 if(mode==='role')return T('โจทย์จาก JD','Role-based practice')
 if(mode==='retry')return T('ฝึกข้อผิด','Retry missed')
 const first=bank[ids[0]]
 return ids.every(id=>bank[id].k===first.k)?lessons[first.k][0]:names[first.s]
}
function start(mode,section=sec,topic=-1,requestedCount){
 let pool
 if(mode==='role')pool=pick(bank.slice(roleStart),bank.length-roleStart)
 else if(mode==='mock')pool=mock()
 else if(mode==='retry')pool=shuffle(wrong())
 else {
  const available=practicePool(section,topic)
  const count=requestedCount??(topic<0?counts[section]:available.length)
  if(!Number.isInteger(count)||count<1)return
  pool=pick(available,count)
 }
 if(!pool.length)return
 const ids=pool.map(v=>v.id)
 if(db.run){
  const current=setName(db.run.mode,db.run.ids)
  const next=setName(mode,ids)
  const replace=confirm(T(
   `เริ่มชุด ${next} ${ids.length} ข้อ และออกจากชุด ${current} ที่ทำค้างไว้ไหม?`,
   `Start ${next} with ${ids.length} questions and discard the unfinished ${current} set?`
  ))
  if(!replace)return
 }
 db.run={mode,ids,orders:pool.map(()=>shuffle([0,1,2,3])),ans:{},at:0,end:mode==='mock'?Date.now()+3600000:0}
 save();go('play',section)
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
function finish(destination='result'){
 const r=db.run;if(!r)return
 if(r.end)r.ids.forEach((id,i)=>mark(bank[id],r.ans[i]))
 review=r;db.runs.unshift(r);db.runs.length=Math.min(12,db.runs.length);delete db.run;save();go(destination)
}
function tick(){
 if(!db.run?.end)return
 const t=Math.ceil((db.run.end-Date.now())/1000)
 if(t<=0)return finish(page==='home'?'home':'result')
 const el=document.querySelector('#timer')
 if(el)el.textContent=[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')
}
setInterval(tick,500)
const tabs=()=>'<div class="row">'+names.map((name,s)=>btn(name,`go('${page}',${s})`,sec==s?'on':'')).join('')+'</div>'
const glyphs={
 home:'M3 10 12 3l9 7v10H3Z M9 20v-7h6v7',
 learn:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 practice:'M4 16 17 3l4 4L8 20l-5 1z M14 6l4 4',
 mock:'M9 2h6m-3 0v3m6 2 2-2M12 9v5l3 1M21 14a9 8 0 1 1-18 0 9 8 0 1 1 18 0',
 stats:'M4 19V9m8 10V4m8 15v-7',
 plan:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 15l3 3 5-5',
 arrow:'M4 12h16m-6-6 6 6-6 6',
 logic:'M3 3h7v7H3zm11 11h7v7h-7zm-11 0h7v7H3zm14-12 5 5-5 5-5-5z',
 core:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 product:'M10 3a9 9 0 1 0 11 11H10zM14 2v8h8a10 10 0 0 0-8-8z',
 moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
}
function ico(k){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" class="glyph"><path d="${glyphs[k]}"/></svg>`}
function cards(p){
 return '<div class="grid">'+names.map((name,s)=>{
 const a=group(s),done=a.filter(v=>db.hist[v.id]).length
 return btn(`<div class="spread"><span class="icon c${s}">${ico(['logic','core','code','product'][s])}</span>${ico('arrow')}</div><h3>${name}</h3><small>${['Patterns, probability, logic','SQL, OS, networks, OOP','Loops, recursion, output','Metrics, UX, experiments'][s]}</small><progress value="${done}" max="${a.length}"></progress><div class="spread"><small>${done} / ${a.length} ${T('ข้อ','tried')}</small><small>${counts[s]} ${T('ข้อสอบ','in mock')}</small></div>`,`go('${p}',${s})`,'card')
 }).join('')+'</div>'
}
function home(){
 const tried=bank.filter(v=>db.hist[v.id]).length,runs=db.runs.filter(r=>r.end),pct=Math.round(100*tried/bank.length)
 const correct=Object.values(db.hist).reduce((a,x)=>a+x.hits,0),attempts=Object.values(db.hist).reduce((a,x)=>a+x.seen,0)
 return `<section class="billboard">
 <div class="intro">${db.run?.end?'<span id="timer"></span>':''}<span class="cohort">LINE MAN Wongnai · CEDT 2027</span>
 <h1>Software Engineer<br>Internship Prep</h1>
 <div class="facts">${ico('practice')} 32 ${T('ข้อ','questions')}<i></i>${ico('core')} 4 ${T('หมวด','sections')}<i></i>${ico('mock')} 60 ${T('นาที','min')}</div>
 <div class="actions">${db.run?goBtn(T('ทำชุดเดิมต่อ','Resume')+ico('arrow'),'play','start'):goBtn(T('เริ่มสอบจำลอง','Take a mock')+ico('arrow'),'mock','start')}${goBtn(ico('plan')+T('แผนอ่าน 3 วัน','3-day plan'),'plan','outline')}</div></div></section>
 <div class="dashline"><div class="meter" style="--pct:${pct}%"><b>${pct}%</b></div><div class="tried"><small>${T('ความคืบหน้า','Progress')}</small><b>${tried} / ${bank.length} ${T('ข้อ','tried')}</b></div><div><small>${T('ความแม่นยำ','Accuracy')}</small><b>${attempts?Math.round(correct*100/attempts)+'%':'—'}</b></div><div><small>${T('สอบจำลองล่าสุด','Latest mock')}</small><b>${runs.length?total(runs[0])+' / 32':'—'}</b></div><div><small>${T('ข้อที่ต้องทวน','To review')}</small><b>${wrong().length}</b></div>${wrong().length?btn(T('ฝึกข้อผิด','Retry')+ico('arrow'),"start('retry')"):goBtn(T('ดูสถิติ','Stats')+ico('arrow'),'stats')}</div>
 <div class="spread heading"><h2>${T('ฝึกแยกหมวด','Practice by section')}</h2>${goBtn(ico('learn')+T('บทเรียนทั้งหมด','All lessons')+' ('+lessons.length+')','learn','link')}</div>${cards('practice')}
 <article class="workshop"><div class="spread"><div><small>Product Builder</small><h2>${T('จากออเดอร์แรกถึงระบบจริง','From checkout to production')}</h2></div>${btn(T('ฝึก 20 ข้อจาก JD','20 role-based questions')+ico('arrow'),"start('role')",'primary')}</div>
 <p class="mut">${T('โจทย์เสริมจากหน้าที่ในประกาศรับสมัคร หัวข้อสอบจริงยังไม่ยืนยัน','Practice based on role responsibilities. Test topics remain unconfirmed.')}</p>
 <div class="row">${lessons.slice(32).map(([title],i)=>btn(title,'openTopic('+(32+i)+')')).join('')}</div></article>
 <details><summary>${T('ที่มาของแนวฝึกและกติกา','Practice scope and rules')}</summary>${rules()}</details>`}
function rules(){return `<p>${T('อีเมลเชิญยืนยันจำนวนข้อ หมวด และเวลาเท่านั้น เนื้อหาย่อย ระดับ และคะแนนในเว็บเป็นแบบฝึกที่ออกแบบเอง รวมโจทย์แปรค่า ข้อสอบจริงต้องทำภายใน 3 วันนับจากได้รับอีเมล','The invitation specifies timing and section counts. Subtopics, difficulty and scoring here are independent practice choices, including parameterized variants. Complete the real test within three days of receiving the email.')}</p>
<p>${T('ก่อนสอบจริง ใช้อีเมลที่สมัคร เตรียมกระดาษ ปากกา อินเทอร์เน็ต กล้องและแชร์หน้าจอ ใช้จอเดียว ปิดเว็บนี้ AI และแหล่งข้อมูลอื่น ห้ามเครื่องคิดเลขและ Excel ส่งคำตอบก่อนหมดเวลา','For the actual test use your application email, paper, pen, reliable internet, camera and screen sharing. Use one screen. Close this site, AI and other resources. No calculator or Excel. Submit before time expires.')}</p>
<a href="https://careers.lmwn.com/junior-2027-summer-internship/1925-junior-2027-software-engineer">LMWN · Software Engineer 2027</a> · <a href="https://medium.com/@weerawong.v/what-its-like-to-interview-and-work-at-line-man-wongnai-60177bbe4755">${T('ประสบการณ์ Backend Intern ปี 2025','2025 backend intern experience')}</a>`}
function practiceControls(section,topic=-1){
 const available=practicePool(section,topic).length
 if(!available)return T('ไม่มีโจทย์ระดับนี้','No questions at this level')
 const defaultCount=topic<0?Math.min(counts[section],available):available
 const name=topic<0?names[section]:lessons[topic][0]
 const options=Array.from({length:available},(_,i)=>{
  const count=i+1
  const label=count===available?T(`ทั้งหมด (${count} ข้อ)`,`All (${count})`):count
  return `<option value="${count}" ${count===defaultCount?'selected':''}>${label}</option>`
 }).join('')
 return `<form class="practice-controls" onsubmit="event.preventDefault();start('practice',${section},${topic},+this.elements.count.value)">
 <label>${T('จำนวนข้อ','Questions')} <select name="count" aria-label="${T('จำนวนข้อ','Question count')} · ${name}">${options}</select></label>
 <button type="submit" class="${topic<0?'primary':''}">${topic<0?T('สุ่มฝึกทั้งหมวด','Start section practice'):T('ฝึกหัวข้อนี้','Start topic practice')}</button></form>`
}
function practice(){
 const available=practicePool(sec)
 const topics=[...new Set(available.map(v=>v.k))].sort((a,b)=>a-b)
 return `<h1>${T('ฝึกทำโจทย์','Practice')}</h1>${tabs()}
 <article><h3>${names[sec]}</h3><p>${T('โจทย์ภาษาอังกฤษ เลือกแล้วดูเฉลยไทยทันที กด EN เพื่ออ่านเฉลยอังกฤษ','English questions and instant explanations. Switch to TH for Thai explanations.')}</p>
 <div class="row">${[T('ทุกระดับ','All levels'),...difficulty()].map((label,i)=>btn(label,`level=${i-1};render()`,level===i-1?'on':'')).join('')}</div>
 <div class="actions">${practiceControls(sec)}${goBtn(T('อ่านบทเรียน','Lessons'),'learn')}</div></article>`+
 topics.map(topic=>`<div class="strip spread"><b>${lessons[topic][0]} · ${available.filter(v=>v.k===topic).length}</b>${practiceControls(sec,topic)}</div>`).join('')
}
function flow(k){return '<div class="flow">'+lessons[k][3].split(' → ').map(v=>'<span class="step">'+esc(v)+'</span>').join(' → ')+'</div>'}
const chosen={},checks={}
function openTopic(k){
 const s=bank.find(v=>v.k===k).s
 chosen[s]=k;go('learn',s)
}
function checkAnswer(k,j){
 const r=checks[k];r.ans[0]=j
 document.querySelector('#quick').innerHTML=quick(k)
}
function quick(k){
 if(!checks[k]){
 const v=shuffle(bank.filter(v=>v.k===k))[0]
 checks[k]={ids:[v.id],orders:[shuffle([0,1,2,3])],ans:{}}
 }
 const r=checks[k]
 return question(r,0,0 in r.ans).replaceAll('onclick="choose(','onclick="checkAnswer('+k+',').replace(/<button class="link"[^]*?<\/button>/,'')+(0 in r.ans?btn(T('สุ่มอีกข้อ','Try another'),`stopTrace();delete checks[${k}];document.querySelector('#quick').innerHTML=quick(${k})`):'')
}
function learn(){
 const keys=[...new Set(group(sec).map(v=>v.k))].sort((a,b)=>a-b)
 const sequence=names.flatMap((_,s)=>[...new Set(group(s).map(v=>v.k))].sort((a,b)=>a-b))
 const k=chosen[sec]??keys[0],i=keys.indexOf(k),c=casesByTopic[k],l=lessons[k]

 return `<h1>${T('บทเรียน','Learn')}</h1>${tabs()}
 <div class="reader"><div class="contents"><select aria-label="Topic" onchange="openTopic(+this.value)">${keys.map((j,n)=>`<option value="${j}" ${j===k?'selected':''}>${n+1}. ${lessons[j][0]}</option>`).join('')}</select>
 ${keys.map((j,n)=>btn((n+1)+'. '+lessons[j][0],`openTopic(${j})`,j==k?'on':'')).join('')}</div>
 <div class="chapter">${teach(k,sequence)}</div></div>`
}
function funnel(n){return `<p>Cart → Paid · ${n}/80 = ${n*1.25}%</p><progress value="${n}" max="80"></progress><p>Views → Paid · ${n}/200 = ${n/2}%</p><progress value="${n}" max="200"></progress>`}
function question(r,i,show){
const v=bank[r.ids[i]],ans=r.ans[i],L=lessons[v.k]
return `<article><div class="spread label"><span>${i+1} / ${r.ids.length} · ${names[v.s]}</span>${v.lang||''}</div><h3 class="q">${esc(v.q)}</h3>${show?translation(v):''}${show&&v.code?tracePanel(v,r.orders[i]):v.code?'<pre>'+esc(v.code)+'</pre>':''}
${r.orders[i].map((j,t)=>`<button class="option ${show&&j==0?'ok':j==ans?show?'bad':'on':''}" ${show?'disabled':'onclick="choose('+j+')"'}><b>${'ABCD'[t]}</b> ${esc(v.a[j])} ${show&&j==0?'✓':show&&j==ans?'✕':''}</button>`).join('')}
${show&&!v.code?tracePanel(v,r.orders[i]):''}${show?detailed(v,r.orders[i],ans):''}</article>`
}
function play(){
 const r=db.run,i=r.at,n=r.ids.length,answered=Object.keys(r.ans).length
 return `<div class="narrow"><div class="spread"><b>${setName(r.mode,r.ids)} · ${answered}/${n}</b><span id="timer"></span>${btn(T('ออกจากชุดนี้','Exit set'),"if(confirm(T('ลบชุดที่กำลังทำอยู่?','Discard current set?'))){delete db.run;save();go('home')}",'link')}</div>
 <progress max="${n}" value="${answered}"></progress>${question(r,i,!r.end&&i in r.ans)}
 <div class="actions">${i?btn(T('ย้อนกลับ','Previous'),`move(${i-1})`):''}${i<n-1?btn(T('ถัดไป','Next'),`move(${i+1})`,'primary'):''}
 ${btn(T('ส่งคำตอบ','Submit'),`if(confirm(T('ส่งคำตอบ · เว้นไว้ ${n-answered} ข้อ','Submit · ${n-answered} unanswered?')))finish()`,i==n-1?'primary':'')}</div>
 <div class="jump">${r.ids.map((_,j)=>btn((i==j?'• ':'')+(j+1),`move(${j})`,(j in r.ans?'on':'')+(j===i?' current':''))).join('')}</div></div>`
}
const total=r=>Object.values(r.ans).filter(v=>v===0).length
let selectedReview=0
function reviewItem(i){
 selectedReview=i;stopTrace()
 const host=document.querySelector('#reviewPane')
 host.innerHTML=reviewPane(review)
 host.scrollIntoView({block:'start'})
}
function reviewPane(r){
 const rows=r.ids.map((_,i)=>i).filter(i=>!only||r.ans[i]!==0)
 if(!rows.length)return '<article>'+T('ถูกครบทุกข้อ','All correct!')+'</article>'
 if(!rows.includes(selectedReview))selectedReview=rows[0]
 const pos=rows.indexOf(selectedReview)
 const nav='<div class="spread">'+(pos?btn('← '+T('ก่อนหน้า','Previous'),'reviewItem('+rows[pos-1]+')'):'<span></span>')+'<b>'+(pos+1)+' / '+rows.length+'</b>'+(pos+1<rows.length?btn(T('ถัดไป','Next')+' →','reviewItem('+rows[pos+1]+')','primary'):'<span></span>')+'</div>'
 return '<div class="jump">'+rows.map(i=>btn(i+1+(r.ans[i]===0?' ✓':r.ans[i]==null?' –':' ✕'),'reviewItem('+i+')',(r.ans[i]===0?'ok':r.ans[i]==null?'':'bad')+(i===selectedReview?' current':''))).join('')+'</div>'+nav+question(r,selectedReview,true)+'<br>'+nav
}
function result(){
 const r=review
 return `<div class="narrow"><div class="spread"><h1>${T('ผลการฝึก','Results')}</h1><div class="score">${total(r)} / ${r.ids.length}</div></div>${names.map((v,s)=>{
 const a=r.ids.map((id,i)=>bank[id].s===s?Number(r.ans[i]===0):-1).filter(j=>j>=0)
 return a.length?`<div class="spread"><b>${v}</b><span>${a.filter(Boolean).length} / ${a.length}</span></div><progress value="${a.filter(Boolean).length}" max="${a.length}"></progress>`:''}).join('')}
 <div class="actions">${btn(T('เฉพาะข้อผิดและเว้น','Missed only'),'only=!only;render()',only?'on':'')}${goBtn(T('ดูจุดอ่อน','Weak areas'),'stats')}${goBtn(T('กลับหน้าหลัก','Home'),'home')}</div>
 <div id="reviewPane">${reviewPane(r)}</div></div>`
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
 stopTrace()
 stopFilm()
 document.documentElement.lang=en?'en':'th'
 document.documentElement.classList.toggle('dark',db.dark??matchMedia('(prefers-color-scheme:dark)').matches)
 document.querySelector('nav').innerHTML=['home','learn','practice','mock','stats'].map((p,i)=>goBtn(ico(p)+[T('หน้าหลัก','Home'),T('บทเรียน','Learn'),T('ฝึกโจทย์','Practice'),T('สอบจำลอง','Mock'),T('สถิติ','Stats')][i],p,(page==p||page=='play'&&p==(db.run?.end?'mock':'practice')||page=='result'&&p=='stats')?'on':'')).join('')
 document.querySelector('aside').innerHTML=btn(en?'TH':'EN','db.en=en=!en;save();render()')+btn(ico(document.documentElement.classList.contains('dark')?'sun':'moon')+'<span class=sr>'+T('เปลี่ยนธีม','Switch theme')+'</span>',"db.dark=!document.documentElement.classList.contains('dark');save();render()")
 main.className='wrap screen-'+page
 main.innerHTML=(db.run&&page!='play'&&page!='home'?`<div class="spread strip">${goBtn(T('กลับไปทำชุดเดิม','Resume current set'),'play','primary')}<span id="timer"></span></div>`:'')+({home,learn,practice,mock:mockPage,play,result,stats,plan}[page])()+
 `<footer>${T('แบบฝึกอิสระสำหรับเตรียมตัวก่อนสอบ · เก็บผลในเบราว์เซอร์นี้เท่านั้น','Independent prep only · Results saved in this browser only')}</footer>`
 tick()
}
render()
function mockPage(){return `<div class="narrow"><h1>${T('สอบจำลอง','Mock exam')}</h1><article>${names.map((v,i)=>`<div class="spread"><b>${v}</b><span>${counts[i]} ${T('ข้อ','questions')}</span></div><progress max="32" value="${counts[i]}"></progress>`).join('')}<h3>32 MCQ · 60 min</h3><p>${T('ทำรวดเดียว เวลาเดินต่อเมื่อปิดหน้าและตรวจอัตโนมัติเมื่อหมดเวลา กดตัวเลือกซ้ำเพื่อล้างคำตอบ เฉลยหลังส่งเท่านั้น แบบฝึกคิดถูกข้อละ 1 ผิดหรือเว้นได้ 0 ไม่มีเกณฑ์ผ่านอย่างเป็นทางการในอีเมล','One sitting. Time continues when closed and the mock auto-grades at expiry. Click again to deselect. Explanations after submission. Practice scoring gives 1 per correct answer and 0 otherwise. No official cutoff was provided.')}</p>${btn(T('เริ่มจับเวลา 60 นาที','Start 60-minute timer'),"start('mock')",'primary')}</article><details><summary>${T('เตรียมตัวสอบจริง','Real assessment checklist')}</summary>${rules()}</details></div>`}
