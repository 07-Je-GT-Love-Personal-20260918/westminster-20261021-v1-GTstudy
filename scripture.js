/* Canonical references only: text remains unchanged; remote RCUV stays at its publisher-linked host. */
(()=>{
'use strict';
const raw=[
['GEN','创|創|创世记|創世記',50],['EXO','出|出埃及记|出埃及記',40],['LEV','利|利未记|利未記',27],['NUM','民|民数记|民數記',36],['DEU','申|申命记|申命記',34],['JOS','书|書|约书亚记|約書亞記',24],['JDG','士|士师记|士師記',21],['RUT','得|路得记|路得記',4],['1SA','撒上|撒母耳记上|撒母耳記上',31],['2SA','撒下|撒母耳记下|撒母耳記下',24],['1KI','王上|列王纪上|列王紀上',22],['2KI','王下|列王纪下|列王紀下',25],['1CH','代上|历代志上|歷代志上',29],['2CH','代下|历代志下|歷代志下',36],['EZR','拉|以斯拉记|以斯拉記',10],['NEH','尼|尼希米记|尼希米記',13],['EST','斯|以斯帖记|以斯帖記',10],['JOB','伯|约伯记|約伯記',42],['PSA','诗|詩|诗篇|詩篇',150],['PRO','箴|箴言',31],['ECC','传|傳|传道书|傳道書',12],['SNG','歌|雅歌',8],['ISA','赛|賽|以赛亚书|以賽亞書',66],['JER','耶|耶利米书|耶利米書',52],['LAM','哀|耶利米哀歌',5],['EZK','结|結|以西结书|以西結書',48],['DAN','但|但以理书|但以理書',12],['HOS','何|何西阿书|何西阿書',14],['JOL','珥|约珥书|約珥書',3],['AMO','摩|阿摩司书|阿摩司書',9],['OBA','俄|俄巴底亚书|俄巴底亞書',1],['JON','拿|约拿书|約拿書',4],['MIC','弥|彌|弥迦书|彌迦書',7],['NAM','鸿|鴻|那鸿书|那鴻書',3],['HAB','哈|哈巴谷书|哈巴谷書',3],['ZEP','番|西番雅书|西番雅書',3],['HAG','该|該|哈该书|哈該書',2],['ZEC','亚|亞|撒迦利亚书|撒迦利亞書',14],['MAL','玛|瑪|玛拉基书|瑪拉基書',4],['MAT','太|马太福音|馬太福音',28],['MRK','可|马可福音|馬可福音',16],['LUK','路|路加福音',24],['JHN','约|約|约翰福音|約翰福音',21],['ACT','徒|使徒行传|使徒行傳',28],['ROM','罗|羅|罗马书|羅馬書',16],['1CO','林前|哥林多前书|哥林多前書',16],['2CO','林后|林後|哥林多后书|哥林多後書',13],['GAL','加|加拉太书|加拉太書',6],['EPH','弗|以弗所书|以弗所書',6],['PHP','腓|腓立比书|腓立比書',4],['COL','西|歌罗西书|歌羅西書',4],['1TH','帖前|帖撒罗尼迦前书|帖撒羅尼迦前書',5],['2TH','帖后|帖後|帖撒罗尼迦后书|帖撒羅尼迦後書',3],['1TI','提前|提摩太前书|提摩太前書',6],['2TI','提后|提後|提摩太后书|提摩太後書',4],['TIT','多|提多书|提多書',3],['PHM','门|門|腓利门书|腓利門書',1],['HEB','来|來|希伯来书|希伯來書',13],['JAS','雅|雅各书|雅各書',5],['1PE','彼前|彼得前书|彼得前書',5],['2PE','彼后|彼後|彼得后书|彼得後書',3],['1JN','约一|約一|约翰一书|約翰一書',5],['2JN','约二|約二|约翰二书|約翰二書',1],['3JN','约三|約三|约翰三书|約翰三書',1],['JUD','犹|猶|犹大书|猶大書',1],['REV','启|啟|启示录|啟示錄',22]];
const aliases=new Map();for(const [id,names,max]of raw)for(const name of names.split('|'))aliases.set(name,{id,max});
const names=[...aliases.keys()].sort((a,b)=>b.length-a.length).join('|');
const num=String.raw`\d{1,3}(?:\s*[:：]\s*\d{1,3})?(?:\s*[-–—~～]\s*\d{1,3}(?:\s*[:：]\s*\d{1,3})?)?`;
const re=new RegExp('('+names+')\\s*('+num+'(?:\\s*[、,，;；]\\s*'+num+')*)','g');
function parse(text){const out=[];re.lastIndex=0;let m;while(m=re.exec(text)){
 const b=aliases.get(m[1]),first=m[2].match(/^\d+/),colon=/[:：]/.test(m[2]);if(!b||!first||(+first[0]>b.max&&!(b.max===1&&!colon)))continue;
 if(/[\dA-Za-z]/.test(text[m.index-1]||''))continue;
 const pieces=m[2].replace(/\s/g,'').replace(/[：]/g,':').replace(/[–—~～]/g,'-').split(/[、,，;；]/);
 let chapter=0,lastWasVerse=false;const refs=[];
 for(const p of pieces){const pair=p.split('-'),a=pair[0].split(':').map(Number),z=pair[1]?.split(':').map(Number);
 if(a.length===2){chapter=a[0];lastWasVerse=true;refs.push({chapter,start:a[1],end:z?.length===1?z[0]:z?.[1],endChapter:z?.length===2?z[0]:chapter})}
 else if(lastWasVerse){refs.push({chapter,start:a[0],end:z?.[0],endChapter:chapter})}
 else if(b.max===1&&a[0]>1){chapter=1;lastWasVerse=true;refs.push({chapter:1,start:a[0],end:z?.[0],endChapter:1})}
 else{chapter=a[0];refs.push({chapter,start:0,end:0,endChapter:z?.[0]||chapter})}}
 if(refs.some(r=>r.chapter<1||r.chapter>b.max||r.endChapter<r.chapter||r.endChapter>b.max||r.start>176||r.end>176||r.endChapter===r.chapter&&r.end&&r.end<r.start))continue;
 out.push({at:m.index,text:m[0],book:b.id,refs});
 }return out}
if(typeof module!=='undefined'&&module.exports){module.exports={parse};return}
const main=document.querySelector('main');if(!main)return;
const sheet=document.createElement('section');sheet.id='verseSheet';sheet.className='verse-sheet';sheet.hidden=true;sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','经文阅读卡');sheet.innerHTML='<div class="verse-head"><div><small>和合本修订版 · 2010 · 神版</small><h3 id="verseTitle"></h3></div><button id="closeVerse" aria-label="关闭经文">×</button></div><p class="verse-caption">在 Bible.com 在线阅读出版方提供的经文。再次点击同一经文可收起。外部推荐不属于本站释义。</p><div id="verseParts" class="verse-parts"></div><div id="verseFrame" class="verse-frame"></div><p id="verseNetwork" class="verse-caption" role="status"></p><a id="verseExternal" class="verse-external" target="_blank" rel="noopener">新窗口阅读该版本 ↗</a><p class="verse-copyright">《和合本2010（和合本修订版）》© 2010 香港圣经公会。经文由外部阅读页提供，不存储在本站。</p>';document.body.append(sheet);
let active=null,timer=null,frame=null,partNodes=[];
function close(focus=false){const old=active;active=null;sheet.hidden=true;old?.setAttribute('aria-expanded','false');clearTimeout(timer);frame?.remove();frame=null;if(focus)old?.focus()}
function load(book,r){clearTimeout(timer);frame?.remove();const usfm=book+'.'+r.chapter+(r.start?'.'+r.start+(r.endChapter===r.chapter&&r.end?'-'+r.end:''):'');const url='https://www.bible.com/bible/2625/'+usfm;document.querySelector('#verseExternal').href=url;
 const hint=document.querySelector('#verseNetwork');
 if(location.protocol!=='https:'){hint.textContent='本地文件或 HTTP 预览不能嵌入 HTTPS 经文站。请点击下方入口，在线正式站可在此卡内阅读。';return}
 hint.textContent='正在载入在线经文；若阅读区无法显示，请用下方直达入口。';
 frame=document.createElement('iframe');frame.title='和合本修订版2010 经文在线阅读';frame.referrerPolicy='strict-origin-when-cross-origin';frame.src=url;
 frame.onload=()=>{clearTimeout(timer);hint.textContent='在线阅读区已结束载入；如果为空白或被网络阻止，请用直达入口。'};
 document.querySelector('#verseFrame').replaceChildren(frame);timer=setTimeout(()=>hint.textContent='连接较慢；可以等待或在新窗口阅读。',8000)}
function place(){
 if(!active||sheet.hidden)return;const r=active.getBoundingClientRect(),header=document.querySelector('header')?.getBoundingClientRect().bottom||0;
 const above=Math.max(0,r.top-header-20),below=Math.max(0,innerHeight-r.bottom-20),space=Math.max(above,below);
 sheet.style.maxHeight=Math.min(innerHeight-100,Math.max(150,space))+'px';
 sheet.style.bottom='auto';sheet.style.top=(below>=above?r.bottom+10:Math.max(header+8,r.top-Math.min(above,innerHeight-100)-10))+'px';
}
window.addEventListener('resize',place,{passive:true});
function open(b){if(active===b&&!sheet.hidden){close();return}active?.setAttribute('aria-expanded','false');active=b;b.setAttribute('aria-expanded','true');sheet.hidden=false;document.querySelector('#verseTitle').textContent=b.textContent;const item=JSON.parse(b.dataset.verse);const nav=document.querySelector('#verseParts');nav.replaceChildren();let first;
 for(const r of item.refs){for(let c=r.chapter;c<=r.endChapter;c++){const rr={...r,chapter:c,start:c===r.chapter?r.start:0,endChapter:c,end:c===r.endChapter?r.end:0},button=document.createElement('button');button.textContent=c+'章'+(rr.start?' '+rr.start+(rr.end?'-'+rr.end:'')+'节':'');button.onclick=()=>{partNodes.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));load(item.book,rr)};nav.append(button);if(!first)first=button}}
 partNodes=[...nav.children];first?.click();place()}
document.querySelector('#closeVerse').onclick=()=>close(true);
document.addEventListener('click',e=>{const b=e.target.closest('.verse-ref');if(b&&!getSelection()?.toString()){e.stopPropagation();open(b)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden){e.preventDefault();close(true)}});
window.addEventListener('pagehide',()=>close());
const skip='a,button,script,style,svg,textarea,select,code,pre,.reader-dock,.note-panel,.note-toolbar,.verse-sheet';
const pending=new Set();let scheduled=false;
const idle=fn=>window.requestIdleCallback?requestIdleCallback(fn,{timeout:450}):setTimeout(()=>fn({timeRemaining:()=>4}),20);
function scan(el){if(!el||!main.contains(el)||el.closest(skip))return;
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest(skip)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;const nodes=[];while(n=walker.nextNode())if(n.textContent.length<18000)nodes.push(n);
 for(const node of nodes){const text=node.textContent,matches=parse(text);if(!matches.length)continue;const frag=document.createDocumentFragment();let at=0;for(const m of matches){frag.append(document.createTextNode(text.slice(at,m.at)));const b=document.createElement('button');b.type='button';b.className='verse-ref';b.textContent=m.text;b.dataset.verse=JSON.stringify({book:m.book,refs:m.refs});b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','verseSheet');b.setAttribute('title','阅读《和合本修订版2010》：'+m.text);frag.append(b);at=m.at+m.text.length}frag.append(document.createTextNode(text.slice(at)));node.replaceWith(frag)}
}
const observer=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){const el=n.nodeType===1?n:n.parentElement;if(el&&!el.closest(skip)){const block=el.closest('p,li,td,th,h3,h4,small,.clean-text,.confession-summary');pending.add(block||el)}}run()});
function tick(deadline){observer.disconnect();let i=0;while(pending.size&&i++<24){const el=pending.values().next().value;pending.delete(el);scan(el);if(deadline.timeRemaining()<1)break}observer.observe(main,{childList:true,subtree:true});scheduled=false;if(pending.size)run();else window.dispatchEvent(new Event('gt-text-changed'))}
function run(){if(scheduled||!pending.size)return;scheduled=true;idle(tick)}
for(const el of main.querySelectorAll('p,li,td,th,h3,h4,small,.clean-text,.confession-summary'))pending.add(el);run();
window.addEventListener('gt-atlas-city',()=>{const el=document.querySelector('#cityStory');if(el){pending.add(el);run()}});
})();
