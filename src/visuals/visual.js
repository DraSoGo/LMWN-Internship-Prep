const sims={}
function fresh(){return {stack:['A','B','C'],queue:['A','B','C'],front:3,next:4,keys:[8,3,10,1,6],mode:'Inorder',pos:0,path:[],log:[],n:0}}
function sim(k){return sims[k]??=fresh()}
function redraw(k){manual(k);document.getElementById('demo').innerHTML=demo(k)}
function cell(x,on=false){return `<span class="vc ${on?'hot':''}">${esc(x)}</span>`}
function boxes(arr,index=-1){return '<div class="vrow">'+arr.map((v,i)=>cell(v,index===i)).join('')+'</div>'}
function controls(labels,fn){return '<div class="vrow">'+labels.map((v,i)=>btn(v,fn(i))).join('')+'</div>'}
function mutate(op){
 const s=sim(6),a=s.stack,q=s.queue,val=document.querySelector('#val').value.trim().slice(0,3)||String(s.next)
 let out=[]
 if(op%2===0)s.next++
 for(const [i,b] of [a,q].entries()){
  if(op<4&&Math.floor(op/2)!==i)continue
  const action=['Push','Pop','Enqueue','Dequeue'][2*i+op%2]
  if(op%2){
   if(!b.length){out.push(action+' · '+T('ว่าง','empty'));continue}
   out.push(action+' ↗ '+(i?b.shift():b.pop()))
   if(i)s.front=(s.front+1)%5
  }else if(b.length===5)out.push(action+' · '+T('เต็ม','full'))
  else{b.push(val);out.push(action+' ↘ '+val)}
 }
 s.log.unshift(out.join('  ·  '));redraw(6)
}
function structures(s){
 const a=s.stack,q=s.queue,f=s.front
 return `<p>${T('ลองกดนำออกทั้งคู่ ดูว่า C กับ A ออกจากด้านไหน แล้วใส่ D กลับเข้าไป','Remove from both. Watch where C and A leave, then insert D.')}</p>
 <div class="vrow"><input id="val" aria-label="Value" maxlength="3" placeholder="${s.next===4?'D':s.next}" value="${s.next===4?'D':''}">${btn(T('ใส่ทั้งคู่','Add both'),'mutate(4)')}${btn(T('นำออกทั้งคู่','Remove both'),'mutate(5)','primary')}</div>
 <div class="duo"><section><b>Stack · LIFO</b>
 <div class="pile">${Array.from({length:5},(_,j)=>cell(a[4-j]??'·',a.length===5-j)).join('')}</div>
 <small>Top ↑ ${esc(a.at(-1)??'–')} · ${a.length}/5</small>${controls(['Push','Pop'],i=>'mutate('+i+')')}</section>
 <section><b>Queue · FIFO</b><p>← Front · Back ←</p>${boxes(Array.from({length:5},(_,i)=>q[i]??'·'),q.length?0:-1)}
 <small>Front = ${esc(q[0]??'–')} · Back = ${esc(q.at(-1)??'–')}</small>${controls(['Enqueue','Dequeue'],i=>'mutate('+(i+2)+')')}
 <b>Circular buffer</b><div class="vrow">${Array.from({length:5},(_,i)=>`<div><small>${i}</small>${cell(q[(i-f+5)%5]??'·',i===f&&q.length)}</div>`).join('')}</div>
 <small>${q.length<5?'Next = ('+f+' + '+q.length+') % 5 = '+(f+q.length)%5:T('เต็มแล้ว ต้องนำออกก่อน','Full · dequeue first')}</small></section></div>
 <div aria-live="polite">${s.log.slice(0,3).map((m,i)=>'<div class="'+(i?'mut':'label')+'">'+esc(m)+'</div>').join('')}</div>`
}
function buildTree(keys){
 let root
 for(const v of keys){
  let n=root
  if(!n){root={v};continue}
  while(n.v!==v){const dir=v<n.v?'l':'r';if(!n[dir]){n[dir]={v};break}n=n[dir]}
 }
 return root
}
function walk(node,mode){
 if(!node)return []
 if(mode==='BFS'){const q=[node];for(const n of q)q.push(...[n.l,n.r].filter(Boolean));return q.map(n=>n.v)}
 const a=walk(node.l,mode),b=walk(node.r,mode)
 return mode==='Preorder'?[node.v,...a,...b]:mode==='Inorder'?[...a,node.v,...b]:[...a,...b,node.v]
}
function editTree(op){
 const s=sim(13),v=document.querySelector('#key').valueAsNumber
 if(!Number.isInteger(v)||v<0||v>99)return document.querySelector('#key').reportValidity()
 const before=structuredClone(s);s.focus=null;const root=buildTree(s.keys);s.pos=0;s.path=[];s.value=v
 let n=root
 while(n){s.path.push(n.v);if(n.v===v)break;n=n[v<n.v?'l':'r']}
 s.note=n?T('พบค่า','Found'):T('ไม่พบค่า','Missing')
 if(op===0){
  if(n)s.note=T('มีค่านี้แล้ว','Duplicate')
  else if(s.keys.length>=12)s.note=T('ตัวอย่างจำกัด 12 จุด','Demo limit is 12 nodes')
  else{s.keys.push(v);s.path.push(v);s.note=T('เพิ่มแล้ว','Inserted')}
 }
 if(op===1&&n){
  s.note=T('ลบแล้ว','Deleted')
  function remove(t,x){
   if(t.v!==x){const d=x<t.v?'l':'r';t[d]=remove(t[d],x);return t}
   if(!t.l||!t.r)return t.l||t.r
   let u=t.r;while(u.l)u=u.l
   s.note=T('แทนด้วยค่าน้อยสุดของต้นขวา ','Replaced by right subtree minimum ')+u.v
   t.v=u.v;t.r=remove(t.r,u.v);return t
  }
  s.keys=walk(remove(root,v),'Preorder')
 }
 treeMovie(before,structuredClone(s),v,op)
}
function tree(s){
 const root=buildTree(s.keys),order=walk(root,s.mode),all=walk(root,'Inorder'),visited=order.slice(0,s.pos)
 let edges='',dots='',height=90,width=Math.max(320,all.length*48)
 function draw(n,d,p){
  if(!n)return
  const x=(all.indexOf(n.v)+.5)*width/all.length,y=28+d*57
  height=Math.max(height,y+28)
  if(p)edges+=`<line x1="${p.x}" y1="${p.y}" x2="${x}" y2="${y}" stroke="var(--mut)" stroke-width="2"/>`
  const active=(s.focus??visited.at(-1))===n.v,seen=visited.includes(n.v)||s.path.includes(n.v)
  dots+=`<g transform="translate(${x} ${y})"><circle r="18" stroke="var(--g)" stroke-width="2" fill="${active?'#087451':seen?'#b2f4d0':'var(--paper)'}"/><text y="5" text-anchor="middle" fill="${active?'white':seen?'#16372a':'var(--ink)'}">${n.v}</text></g>`
  draw(n.l,d+1,{x,y});draw(n.r,d+1,{x,y})
 }
 draw(root,0)
 return `<p>${T('เริ่มเทียบที่ราก ค่าน้อยไปซ้าย มากไปขวา ลองเพิ่ม 4 แล้วลบ 3','Compare from the root. Smaller goes left, larger right. Insert 4 then delete 3.')}</p>
 <div class="vrow"><input aria-label="Key" type="number" id="key" min="0" max="99" required value="${s.value??4}">${['Insert','Delete','Find'].map((x,i)=>btn(x,'editTree('+i+')')).join('')}</div>
 <div style="overflow:auto"><svg style="display:block;margin:auto;width:${width}px;max-width:none" viewBox="0 0 ${width} ${height}">${edges+dots}</svg></div>
 <div class="label">${s.path.length||s.note?s.path.join(' → ')+' · '+s.note:''}</div>
 <div class="vrow">${['Preorder','Inorder','Postorder','BFS'].map(m=>btn(m,`sim(13).mode='${m}';advance(0)`,s.mode===m?'on':'')).join('')}</div>
 ${btn('▶ '+s.mode,'stopFilm();toggleFilm(13)','primary')}
 <p>${({Preorder:'Root → Left → Right',Inorder:'Left → Root → Right',Postorder:'Left → Right → Root',BFS:T('ทีละชั้นจากบนลงล่าง','Level by level')})[s.mode]}</p>
 ${boxes(order.map((x,i)=>i<s.pos?x:'·'),s.pos-1)}
 ${controls(['←',T('จดค่าถัดไป','Visit next')+' →',T('ดูครบ','Show all')],i=>'advance('+[Math.max(0,s.pos-1),s.pos===order.length?1:s.pos+1,order.length][i]+')')}`
}
function advance(pos){Object.assign(sim(13),{pos,focus:null,path:[],note:''});redraw(13)}
function bars(rows){
 const max=Math.max(1,...rows.map(r=>Math.abs(r[1])))
 return rows.map(([label,v],i)=>`<div class="bar"><small>${label}</small><div><i style="width:${100*Math.abs(v)/max}%;background:${v<0?'#df705c':i%2?'#4995de':'#13aa78'}"></i></div><b>${+v.toFixed(2)}</b></div>`).join('')
}
function diagram(k,n){
 const x=n+1
 const demos={
 0:['×2 + 1','Sequence',...Array.from({length:x+1},(_,j)=>['#'+(j+1),3*2**j-1])],
 1:['Discount %','250 × '+(100-n*10)+'%',['Original',250],['Discount',25*n],['Paid',250-25*n]],
 2:['Minutes','A + B = '+x+'/2',['A',x/6],['B',x/3],['Total',x/2]],
 3:['Gold','P(≥1) = '+(100-(5-x)*(4-x)*5)+'%',['Gold',x],['Plain',5-x],['Pairs with gold',10-(5-x)*(4-x)/2],['All pairs',10]],
 4:['Overlap','A ∪ B = '+(95-n*5),['A only',60-n*5],['Both',n*5],['B only',35-n*5],['Neither',5+n*5]],
 7:['n','n = '+2**x,['log₂ n',x],['n',2**x],['n²',4**x]],
 8:['Reviews','2 × '+x+' = '+2*x,['Dishes',2],['Reviews',x],['JOIN rows',2*x]],
 11:['Review time (ms)','MAX vs SUM',['Menu',120],['Reviews',40*x],['Serial',120+40*x],['Parallel',Math.max(120,40*x)]],
 25:['B %','A = 20%',['B %',20+5*n],['Δ pp',5*n],['Lift %',25*n]],
 26:['Returning','D7 / D0 = '+10*x+'%',['D0',100],['D7 return',10*x],['D7 new',50]],
 27:['Orders','THB · Δ = '+(15*(100+20*n)-2500),['Before',2500],['After',15*(100+20*n)]],
 28:['Refunds','Limit 2% · '+(x>2?'Pause':'≤ 2%'),['Per 1000',10*x],['Limit',20]],
 29:['± pp','95% CI = ['+(2-x)+', '+(2+x)+'] pp · '+(x>=2?T('รวมศูนย์','Includes zero'):T('บวกทั้งช่วง','Positive range')),['Low',2-x],['Estimate',2],['High',2+x]],
 30:['iOS loss','Missing = '+100*n,['Android',500],['iOS',500-100*n],['Bank',1000],['Dashboard',1000-100*n]]
 }
 const [label,formula,...rows]=demos[k]
 return '<b>'+label+' · '+formula+'</b>'+bars(rows)
}
function demo(k){
 const s=sim(k),n=s.n
 if(k===6)return structures(s)
 if(k===13)return tree(s)
 if(k===24)return `<p>${T('เลื่อนจำนวนคนจ่าย แล้วเทียบผลเมื่อใช้คนละฐาน','Change the buyer count and compare denominators.')}</p><input type="range" min="0" max="80" value="${s.paid??40}" aria-label="Paid" oninput="sim(24).paid=+this.value;this.nextElementSibling.innerHTML=funnel(+this.value)"><div>${funnel(s.paid??40)}</div>`
 if(k===12){
 let a=[],hits=0
 for(let v of s.log){if(a.includes(v)){a.splice(a.indexOf(v),1);hits++}else if(a.length===2)a.shift();a.push(v)}
 return T('เลือกอ่าน A B A C แล้วดูตัวที่ถูกแทนที่','Read A B A C and watch which entry leaves')+controls(['A','B','C','D'],i=>`sim(12).log.push('${'ABCD'[i]}');redraw(12)`)+boxes(s.log.slice(-10))+'LRU → MRU'+boxes([a[0]??'·',a[1]??'·'],a.length-1)+'Hit '+hits+' · Miss '+(s.log.length-hits)
 }
 const traces={
 32:['Checkout','API,K1|POST','Order,Outbox|Commit','Worker,Receipt|Async'],
 33:['Canary','v1,0.1%|Baseline','v2,4%|Stop > 1%','v1,Check SLI|Rollback'],
 34:['Merchant','Noon 20%,Other 5%|Compare','Kitchen full,Pause 15 min|Pilot','Completed,Open time|Measure'],
 35:['ETA','2.4 km,2400 m|Validate','5 min,3 min,MAE 4|Evaluate','Offline,A/B|Pilot'],
 5:['P ⇒ R','P ✓,R ✓|✓','P ✕,R ✓|✓','P ✕,R ✕|✓','P ✓,R ✕|✕'],
 9:['Transfer 30','A 100,B 20|BEGIN','A 70,B 20|DEBIT','A 100,B 20|ROLLBACK','A 70,B 50|RETRY + COMMIT'],
 10:['Race condition','stock 5|Start','T1 ← 5,T2 ← 5|Read','T1 → 4,stock 4|Write','T2 → 4,stock 4|Lost update'],
 14:['Static count','Bike 1,count 1|new','Bike 1,Bike 2,count 2|new','1 → 5 km,2 → 0 km,count 2|Move 1','1 → 5 km,2 → 7 km,count 2|Move 2'],
 15:['1 ≤ amount ≤ 500','0,✕|Min − 1','1,✓|Min','500,✓|Max','501,✕|Max + 1'],
 16:['range(2,9,3)','s = 0|Start','i = 2,0 + 2,s = 2|1','i = 5,2 + 5,s = 7|2','i = 8,7 + 8,s = 15|3'],
 17:['a = [[0]] * 2','a[0] → X,a[1] → X,X = [0]|Init','a[0] → X,a[1] → X,X = [7]|a[0][0] = 7','a[0] → Y = [3],a[1] → X = [7]|a[0] = [3]'],
 18:['Call stack','f(6)|Call','f(6),f(4)|Call','f(6),f(4),f(2)|Call','f(6),f(4),f(2),f(0)|Base = 1','f(6),f(4),3|Return','f(6),7|Return','13|Done'],
 19:['JavaScript','"2",3,4|Start','"23",4|+ 3','"234"|+ 4'],
 20:['Slice → Filter → Reduce','3,8,6,5,4,9|Input','8,5,9|1:6:2','8,9|> 5','17|Sum'],
 21:['Nested loops',...Array.from({length:8},(_,j)=>'i='+Math.ceil((j+1)/4)+',j='+(j%4+1)+',s='+[1,1,4,4,6,6,12,12][j]+'|'+['Add','Continue','Add','Break'][j%4])],
 22:['Closure','f0 → i,i=0|var','f0 → i,f1 → i,i=1|var','f0 → i,f1 → i,f2 → i,i=2|var','3,3,3|var · call','0,1,2|let · call'],
 23:['Set · 2 3 2 2 3','{2},s=0|2','{2 3},s=0|3','{2 3},s=2|+2','{2 3},s=4|+2','{2 3},s=7|+3'],
 31:['Payment #42','POST,Timeout|?','Check #42,Pending|…','Check #42,Paid|✓','Receipt,1 charge|Done']
 }
 if(traces[k]){
 const [title,...frames]=traces[k], [data,op]=frames[n].split('|'),arr=data.split(',')
 return '<b>'+esc(title)+'</b>'+boxes(arr,arr.length-1)+'<div class="label">'+esc(op)+'</div><div class="vrow">'+btn('←','sim('+k+').n='+Math.max(0,n-1)+';redraw('+k+')')+(n+1)+' / '+frames.length+btn(n===frames.length-1?'↻':T('ขั้นถัดไป →','Next →'),'sim('+k+').n='+(n+1)%frames.length+';redraw('+k+')','primary')+'</div>'
 }
 return `<input aria-label="Adjust" type="range" min="0" max="4" value="${s.slider??2}" oninput="sim(${k}).slider=+this.value;this.nextElementSibling.innerHTML=diagram(${k},+this.value)"><div>${diagram(k,s.slider??2)}</div>`
}
function visual(k){return `<section class="visual"><div class="spread"><b>${T('ทดลองด้วยตัวเอง','Try it yourself')}</b>${btn('↻ '+T('เริ่มใหม่','Reset'),`delete sims[${k}];redraw(${k})`,'link')}</div>${player(k)}<div id="demo" onpointerdown="pauseFilm()" oninput="manual(${k})">${demo(k)}</div></section>`}
