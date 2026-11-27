/* sh54: mirror STOOPIDS 2a88017 (PR102): multi-opponent Copy reads 'A v N Stoops' (one opponent keeps the name); Tally gone from the Bets sub-tab row, still in More.
   HOOPS-noNFL: Stoopid Bet sub-tab back (sh53 order), no NFL tab, no ESPN NFL fetch.
   SYNTHETIC league, mock store, shoops1- keys only, TEST names. 390 mobile.
   NODE_PATH=/tmp/node_modules node tests/e2e_sh54.js */
const { chromium } = require('playwright-core');const path=require('path'),fs=require('fs');const { spawn } = require('child_process');
const HROOT=path.join(__dirname,'..'),OUT='/workspace/screens-sh54',HP=+(process.env.HP||9995),BUILD=process.env.BUILD||'2026-11-27sh54',NOW='2026-11-23T05:00:00Z';
fs.mkdirSync(OUT,{recursive:true});
function srv(a,re){return new Promise((res,rej)=>{const c=spawn(a[0],a.slice(1));let b='';const on=d=>{b+=d;if(re.test(b))res(c)};c.stdout.on('data',on);c.stderr.on('data',on);setTimeout(()=>rej(new Error(b)),9000)})}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let nf=0;const ok=(n,c,x)=>{if(!c)nf++;console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' :: '+JSON.stringify(x):''))};
(async()=>{const mock=await srv([process.execPath,path.join(HROOT,'tools/mock_textdb.js'),String(HP),HROOT,String(HP+1)],/API origin on[\s\S]*app origin on|app origin on[\s\S]*API origin on/);
 const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
 try{const {seed}=require(path.join(HROOT,'tests/seed_league.js'));const API=`http://127.0.0.1:${HP+1}/api/data/`;
  const NAMES=[['Ana','TEST Aces','🏀'],['Ben','TEST Blazers','🔥'],['Cy','TEST Comets','⭐'],['Dee','TEST Dunkers','🦅'],['Eli','TEST Eagles','🐻'],['Fay','TEST Flyers','🚀']];
  const id=await seed(API,{managers:6,rounds:5,name:'TEST SYNTHETIC sh42',names:NAMES});const M=seed.info.managers;
  const at='2026-11-23T01:00:00.000Z',base={amt:5,created_at:at,postedAt:at,status:'open',settled_at:null,wk:'game',backer:'Ana',other:'Ben',postedBy:'Ana'};
  const bets={v:1,bets:[Object.assign({id:'v25t54a',n:1,odds:{a:1,b:1},text:'Charlotte -3.5 vs Atlanta, Nov 28',rd:{k:'spread',t:'Charlotte',o:'Atlanta',l:-3.5,sp:'mcbb',d:'2026-11-28'}},base,{other:'Ben',opponents:['Ben','Cy','Dee']}),
    Object.assign({id:'v25t54b',n:2,odds:{a:1,b:1},text:'Charlotte -3.5 vs Atlanta, Nov 28',rd:{k:'spread',t:'Charlotte',o:'Atlanta',l:-3.5,sp:'mcbb',d:'2026-11-28'}},base)]};
  await fetch(API+'shoops1-'+id.toLowerCase()+'-bets-2627',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(bets)});
  const c=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,timezoneId:'America/New_York'});
  await c.clock.install({time:new Date(NOW)});const nflReq=[];c.on('request',q=>{if(/football\/nfl|\/nfl\b/i.test(q.url()))nflReq.push(q.url())});await c.route(/textdb\.dev|espn\.com/,r=>r.abort());
  await c.addInitScript(o=>{localStorage.setItem('shoops.store','/api/data/');localStorage.setItem('shoops.me.'+o.id,JSON.stringify(o.me));window.__cp=[];const w=t=>{window.__cp.push(t);return Promise.resolve()};try{Object.defineProperty(navigator,'clipboard',{value:{writeText:w},configurable:true})}catch(e){}},{id,me:{mid:M[0].id,k:M[0].k}});
  const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(`http://127.0.0.1:${HP}/league.html?l=${id}#bets`);
  await p.waitForFunction(()=>typeof U!=='undefined'&&U.state==='ok'&&b27Who()&&U.doc&&U.doc.bets&&U.doc.bets.length,{timeout:40000});await p.evaluate(()=>obView('all'));await sleep(900);
  ok('build is '+BUILD,(await p.evaluate(()=>window.FBN_BUILD))===BUILD);
  const r=await p.evaluate(()=>({multi:b27ClipText(U.doc.bets.find(x=>x.n===1)),one:b27ClipText(U.doc.bets.find(x=>x.n===2)),
    subs:[...document.querySelectorAll('#main>.tabs.ob-seg')].filter(x=>x.getBoundingClientRect().height>0).flatMap(t=>[...t.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim()))}));
  console.log('MULTI>>>\n'+r.multi+'\n<<<\nONE>>>\n'+r.one+'\n<<<\nSUBTABS',JSON.stringify(r.subs));
  ok("multi-opponent Copy line 1 'Ana v 3 Stoops'",/^\uD83D\uDCA5 \$5 Ana v 3 Stoops \uD83D\uDCA5 · #1$/.test(r.multi.split('\n')[0]),r.multi.split('\n')[0]);
  ok('one opponent keeps the name',/^\uD83D\uDCA5 \$5 Ana v Ben \uD83D\uDCA5 · #2$/.test(r.one.split('\n')[0]),r.one.split('\n')[0]);
  ok('Tally gone from the Bets sub-tab row',r.subs.length>=3&&!r.subs.some(x=>/tally/i.test(x)),r.subs);
  ok('mobile Bets row = Request · Write it Up · All Bets · Stoopid Bet',JSON.stringify(r.subs)===JSON.stringify(['Request','Write it Up','All Bets','Stoopid Bet']),r.subs);
  const nfl=await p.evaluate(()=>({btn:[...document.querySelectorAll('[data-ob="nfl"],#b27Ob_nfl')].length,txt:[...document.querySelectorAll('button')].filter(b=>/^NFL$/i.test(b.textContent.trim())).length,word:b27IsViewWord('nfl'),reading:typeof nflReading}));
  ok('no NFL tab, #nfl not a view word, nflReading gone',!nfl.btn&&!nfl.txt&&!nfl.word&&nfl.reading==='undefined',nfl);
  await p.locator('#main>.tabs.ob-phone button:visible',{hasText:'Stoopid Bet'}).click();await sleep(1200);
  const sb=await p.evaluate(()=>({v:OB_VIEW,on:(document.querySelector('#main>.tabs.ob-phone button.on')||{}).textContent,len:(document.getElementById('main')||{}).innerText.length,sb:typeof sbView}));
  ok('Stoopid Bet tab opens',sb.v==='stoopid'&&sb.on==='Stoopid Bet'&&sb.sb==='function'&&sb.len>200,sb);
  await p.evaluate(()=>obView('all'));await sleep(600);
  await p.evaluate(()=>window.scrollTo(0,0));await sleep(300);await p.screenshot({path:`${OUT}/sh54-bets-mobile.png`});console.log('shot',`${OUT}/sh54-bets-mobile.png`);
  await p.locator('button:visible',{hasText:/More/}).first().click();await sleep(700);
  const more=await p.evaluate(()=>[...document.querySelectorAll('button,a')].filter(x=>x.offsetParent&&/^\W*Tally\W*$/i.test(x.textContent.trim())).map(x=>x.textContent.trim()));
  ok('Tally still in More',more.length>0,more);
  ok('no page errors',!errs.length,errs);ok('no ESPN NFL requests',!nflReq.length,nflReq);await c.close();
 }catch(e){nf++;console.log('ERR',e.message)}finally{await br.close();mock.kill()}console.log(nf?'FAILED '+nf:'ALL PASS');process.exit(nf?1:0)})();
