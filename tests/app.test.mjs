import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
const entry = new URL('../index.html', import.meta.url)
const html = readFileSync(entry, 'utf8')
const sources = Array.from(html.matchAll(/<script src="([^"]+)"><\/script>/g), ([, path]) => path)
const src = sources.map(path => readFileSync(new URL(path, entry), 'utf8')).join('\n')
const {bank, lessons, mock, mark, question, wrong} = runInNewContext(src+'\nen=true;({bank,lessons,mock,mark,question,wrong})',{
 structuredClone,clearTimeout, setInterval(){},matchMedia:()=>({matches:false}), document:{getElementById:()=>null,documentElement:{classList:{toggle(){},contains(){}}}, querySelector:()=>({})}
})
assert.equal(bank.length,360)
assert.equal(lessons.length,36)
for(const item of bank){
 assert.equal(new Set(item.a).size,4)
 assert.equal(item.a.length,4)
 assert.ok(item.w.split('|')[1])
 assert.equal(lessons[item.k].length,4)
 assert.doesNotMatch(question({ids:[item.id],orders:[[0,1,2,3]],ans:{}},0,true),/[ก-๙]/)
}
for(let i=0;i<100;i++){
 const a=mock()
 assert.deepEqual([0,1,2,3].map(s=>a.filter(v=>v.s===s).length),[6,10,8,8])
 assert.equal(new Set(a.map(v=>v.k)).size,32)
}
const first=mock()
first.forEach(v=>mark(v,1))
assert.equal(wrong().length,32)
assert.ok(mock().every(v=>!first.includes(v)))
first.forEach(v=>mark(v,0))
assert.equal(wrong().length,0)
console.log('Question structure, EN output, sampling and retries passed')
runInNewContext(src + `
assert.equal(methodHints.length,56)
assert.equal(reasoning.length,80)
for (en of [false,true]) for(const v of bank){
 const [step,why]=solution(v)
 assert.equal(why.length,3)
 for(const value of [step,...why]){
  assert.ok(value)
  assert.doesNotMatch(value,/undefined|NaN|Infinity/)
 }
 for(let offset=0;offset<4;offset++){
  const order=[0,1,2,3].map(j=>(j+offset)%4)
  const html=question({ids:[v.id],orders:[order],ans:{0:order[1]}},0,true)
  for(let j=0;j<4;j++){
   const letter='ABCD'[order.indexOf(j)]
   const part=html.split('class="choicewhy ')[order.indexOf(j)+1]
   assert.ok(part.includes(letter+'. '+esc(v.a[j])))
   assert.ok(part.includes(esc(j?why[j-1]:v.w.split('|')[en?0:1])))
  }
  assert.ok(!question({ids:[v.id],orders:[order],ans:{}},0,false).includes('choicewhy'))
 }
}
`,{assert,structuredClone,clearTimeout,setInterval(){},matchMedia:()=>({matches:false}),document:{getElementById:()=>null,documentElement:{classList:{toggle(){},contains(){}}},querySelector:()=>({})}})
console.log('Checked explanations in both languages and all four answer positions')
runInNewContext(src+`
for(en of [true,false])for(const v of bank){
 const frames=answerFrames(v,[3,2,0,1])
 assert.ok(frames.length>=3)
 for(const f of frames){
  assert.ok(f.msg)
  if(v.code)assert.ok(v.code.split('\\n')[f.line-1].trim())
  if(en)assert.doesNotMatch(f.msg,/[ก-๙]/)
 }
 if(v.code)assert.equal(frames.at(-1).state.Output,v.a[0])
 const r={ids:[v.id],ans:{0:1},orders:[[3,2,0,1]]}
 assert.ok(!question(r,0,false).includes('tracePlay'))
 assert.ok(question(r,0,true).includes('tracePlay'))
}
`,{assert,structuredClone,clearTimeout,setInterval(){},matchMedia:()=>({matches:false}),document:{getElementById:()=>null,documentElement:{classList:{toggle(){},contains(){}}},querySelector:()=>({})}})
console.log('All walkthroughs, code outputs and mock concealment passed')
runInNewContext(src+`
assert.equal(fixedThai.length,80)
for(const v of bank){
 const th=thaiPrompt(v)
 assert.match(th,/[ก-๙]/)
 const explanation=detailed(v,[3,0,2,1],0)
 assert.ok(explanation.includes(translation(v)+String.fromCharCode(10)+" <h3>เทียบทีละตัวเลือก</h3>"))
 assert.doesNotMatch(th,/undefined|NaN/)
 const r={ids:[v.id],orders:[[1,0,3,2]],ans:{0:1}}
 assert.ok(question(r,0,true).includes(esc(th)))
 assert.ok(!question(r,0,false).includes('class="translation"'))
}
`,{assert,structuredClone,clearTimeout,setInterval(){},matchMedia:()=>({matches:false}),document:{getElementById:()=>null,documentElement:{classList:{toggle(){},contains(){}}},querySelector:()=>({})}})
runInNewContext(src+`
const ids=readingSkills.flatMap(item=>item.ids)
assert.equal(new Set(ids).size,ids.length)
for(en of [false,true]){
 for(let k=0;k<lessons.length;k++){
  sec=bank.find(v=>v.k===k).s
  const html=teach(k,[k])
  assert.doesNotMatch(html,/class="phases"|>undefined<|NaN/)
  for(const v of bank.filter(q=>q.k===k)){
   const skill=bySkill.get(family(v))
   assert.ok(html.includes('data-skill="'+skill.ids[0]+'"'))
   assert.ok(html.includes(esc(T(...skill.text))))
   assert.ok(html.includes(esc(en?bank[family(v)].q:thaiPrompt(bank[family(v)]))))
  }
 }
}
assert.ok(pageGrid(24).includes('→ 6 '))
assert.ok(pageGrid(25).includes('→ 7 '))
console.log(readingSkills.length+' concepts mapped to 360 questions')
`,{assert,structuredClone,clearTimeout,setInterval(){},matchMedia:()=>({matches:false}),document:{getElementById:()=>null,documentElement:{classList:{toggle(){},contains(){}}},querySelector:()=>({})}})
