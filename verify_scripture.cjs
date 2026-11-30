const assert=require('node:assert/strict');
const {parse}=require('./scripture');
const samples=[
['（罗9:11）','ROM',9,11],
['创世记 1–3','GEN',1,0],
['约翰福音 1:1–3、14','JHN',1,1],
['来9:11–10:18','HEB',9,11],
['提后3:16–17','2TI',3,16],
['羅 5:12；8:1','ROM',5,12],
['犹24–25','JUD',1,24],
['启21:1–4','REV',21,1],
['林前15:1–8','1CO',15,1],
['创12、15、17','GEN',12,0]
];
for(const [text,book,ch,start] of samples){const r=parse(text)[0];assert.ok(r,text);assert.equal(r.book,book,text);assert.equal(r.refs[0].chapter,ch,text);assert.equal(r.refs[0].start,start,text)}
assert.equal(parse('2026年11月30日；告白第9章；多特III/IV.16').length,0);
assert.equal(parse('约99:1').length,0);
assert.deepEqual(parse('约1:1–3、14')[0].refs.map(x=>x.start),[1,14]);
assert.deepEqual(parse('创12、15、17')[0].refs.map(x=>x.chapter),[12,15,17]);
assert.equal(parse('来9:11–10:18')[0].refs[0].endChapter,10);
console.log('Reference grammar: 15 checks passed');
