import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
const src = ['lessons','bank','app'].map(f=>readFileSync(f+'.js','utf8')).join('\n')
const {bank, lessons, mock, mark, question, wrong} = runInNewContext(src+'\nen=true;({bank,lessons,mock,mark,question,wrong})',{
 setInterval(){},matchMedia:()=>({matches:false}), document:{documentElement:{classList:{toggle(){},contains(){}}}, querySelector:()=>({})}
})
assert.equal(bank.length,340)
assert.equal(lessons.length,32)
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
