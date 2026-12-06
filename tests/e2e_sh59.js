/* sh59: HOOPS-monthly — Recap tab heading and empty state say Monthly write-ups.
   Keeps sh57 coverage (pin 90408da, HOOPS-allStoops / HOOPS-noNFL, PR107/109/110/112).
   SYNTHETIC league, mock store, shoops1- keys only, TEST names. 390 mobile Recap shot of the real league is read-only (GET only).
   NODE_PATH=/tmp/node_modules node tests/e2e_sh59.js */
const { chromium } = require('playwright-core');const path=require('path'),fs=require('fs');const { spawn } = require('child_process');
const HROOT=path.join(__dirname,'..'),OUT='/workspace/screens-sh59',HP=+(process.env.HP||9995),BUILD=process.env.BUILD||'2026-12-06sh59',NOW='2026-11-23T05:00:00Z';
fs.mkdirSync(OUT,{recursive:true});
function srv(a,re){return new Promise((res,rej)=>{const c=spawn(a[0],a.slice(1));let b='';const on=d=>{b+=d;if(re.test(b))res(c)};c.stdout.on('data',on);c.stderr.on('data',on);setTimeout(()=>rej(new Error(b)),9000)})}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let nf=0;const ok=(n,c,x)=>{if(!c)nf++;console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' :: '+JSON.stringify(x):''))};
const NAMES=[['Ana','TEST Aces','🏀'],['Ben','TEST Blazers','🔥'],['Cy','TEST Comets','⭐'],['Dee','TEST Dunkers','🦅'],['Eli','TEST Eagles','🐻'],['Fay','TEST Flyers','🚀'],['Gus','TEST Gators','🐊'],['Hal','TEST Hawks','🦅']];
const RD={k:'spread',t:'Charlotte',o:'Atlanta',l:-3.5,sp:'mcbb',d:'2026-11-28'},TXT='Charlotte -3.5 vs Atlanta, Nov 28',AT='2026-11-23T01:00:00.000Z';
function baseBet(n,id,opps){return {id,n,odds:{a:1,b:1},text:TXT,rd:Object.assign({},RD),amt:5,created_at:AT,postedAt:AT,status:'open',settled_at:null,wk:'game',backer:'Ana',other:opps[0],opponents:opps,postedBy:'Ana'}}
function line1(t){return String(t||'').split('\n')[0]}
(async()=>{const mock=await srv([process.execPath,path.join(HROOT,'tools/mock_textdb.js'),String(HP),HROOT,String(HP+1)],/API origin on[\s\S]*app origin on|app origin on[\s\S]*API origin on/);
 const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
 try{const {seed}=require(path.join(HROOT,'tests/seed_league.js'));const API=`http://127.0.0.1:${HP+1}/api/data/`;
  async function seedBets(nMgr,bets){
    const id=await seed(API,{managers:nMgr,rounds:5,name:'TEST SYNTHETIC sh59 '+nMgr,names:NAMES.slice(0,nMgr)});
    const M=seed.info.managers;
    await fetch(API+'shoops1-'+id.toLowerCase()+'-bets-2627',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({v:1,bets})});
    return {id,M};
  }
  const b6=[baseBet(1,'v25t57a',['Ben']),baseBet(2,'v25t57b',['Ben','Cy']),baseBet(3,'v25t57f',['Ben','Cy','Dee','Eli']),baseBet(4,'v25t57c',['Ben','Cy','Dee','Eli','Fay'])];
  const L6=await seedBets(6,b6);
  const b5=[baseBet(1,'v25t57d',['Ben','Cy','Dee','Eli']),baseBet(2,'v25t57g',['Ben','Cy','Dee'])];
  const L5=await seedBets(5,b5);
  const b8=[baseBet(1,'v25t57e',['Ben','Cy','Dee','Eli','Fay','Gus','Hal'])];
  const L8=await seedBets(8,b8);

  const c=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,timezoneId:'America/New_York'});
  const nflReq=[];c.on('request',q=>{if(/football\/nfl|\/nfl\b/i.test(q.url()))nflReq.push(q.url())});
  await c.clock.install({time:new Date(NOW)});await c.route(/textdb\.dev|espn\.com/,r=>r.abort());
  await c.addInitScript(ids=>{localStorage.setItem('shoops.store','/api/data/');ids.forEach(o=>localStorage.setItem('shoops.me.'+o.id,JSON.stringify(o.me)));window.__cp=[];const w=t=>{window.__cp.push(t);return Promise.resolve()};try{Object.defineProperty(navigator,'clipboard',{value:{writeText:w},configurable:true})}catch(e){}},[L6,L5,L8].map(L=>({id:L.id,me:{mid:L.M[0].id,k:L.M[0].k}})));
  const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  async function openLeague(L){
    await p.goto(`http://127.0.0.1:${HP}/league.html?l=${L.id}#bets`);
    await p.waitForFunction(()=>typeof U!=='undefined'&&U.state==='ok'&&b27Who()&&U.doc&&U.doc.bets&&U.doc.bets.length,{timeout:40000});
    await p.evaluate(()=>obView('all'));await sleep(800);
  }
  function headOf(t){return line1(t)}
  async function copies(){
    return p.evaluate(()=>{
      const bets=(U.doc.bets||[]).slice().sort((a,b)=>a.n-b.n);
      const bet=bets.map(b=>({n:b.n,opps:(b.opponents||[b.other]).length,clip:b27ClipText(b),open:typeof s29eOpenCopy==='function'?s29eOpenCopy(b):''}));
      const rqOf=(opps,slots)=>RQ&&RQ.copyText?RQ.copyText({by:'Ana',to:opps,amt:5,odds:[1,1],slots:slots,txt:'Charlotte -3.5 vs Atlanta, Nov 28',lab:'Charlotte -3.5 vs Atlanta, Nov 28',rd:{k:'spread',t:'Charlotte',o:'Atlanta',l:-3.5,sp:'mcbb',d:'2026-11-28'}},'new'):'';
      const roster=typeof stoopRoster==='function'?stoopRoster():[];
      return {bet,rq:{one:rqOf(['Ben']),two:rqOf(['Ben','Cy']),three:rqOf(['Ben','Cy','Dee']),four:rqOf(['Ben','Cy','Dee','Eli']),all:rqOf(roster.filter(n=>n!=='Ana')),taker:rqOf(['Ben','Cy'],1),allTaker:rqOf(roster.filter(n=>n!=='Ana'),1)},roster,build:window.FBN_BUILD,
        subs:[...document.querySelectorAll('#main>.tabs.ob-seg')].filter(x=>x.getBoundingClientRect().height>0).flatMap(t=>[...t.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim()))};
    });
  }

  await openLeague(L6);
  ok('build is '+BUILD,(await p.evaluate(()=>window.FBN_BUILD))===BUILD);
  const r6=await copies();
  console.log('6MGR ROSTER',JSON.stringify(r6.roster));
  r6.bet.forEach(b=>console.log('6MGR BET#'+b.n+' opps='+b.opps+' >>>\n'+b.clip+'\n<<<'));
  console.log('6MGR RQ one>>>\n'+r6.rq.one+'\n<<< two>>>\n'+r6.rq.two+'\n<<< all>>>\n'+r6.rq.all+'\n<<<');
  const h6=Object.fromEntries(r6.bet.map(b=>[b.n,headOf(b.clip)]));
  ok("6mgr 1 opp keeps the name",/^\uD83D\uDCA5 \$5 Ana v Ben \uD83D\uDCA5 · #1$/.test(h6[1]),h6[1]);
  ok("6mgr 2 opps = '2 Stoops'",/^\uD83D\uDCA5 \$5 Ana v 2 Stoops \uD83D\uDCA5 · #2$/.test(h6[2]),h6[2]);
  ok("6mgr 4 opps = '4 Stoops'",/^\uD83D\uDCA5 \$5 Ana v 4 Stoops \uD83D\uDCA5 · #3$/.test(h6[3]),h6[3]);
  ok("6mgr all 5 others = 'All Stoops'",/^\uD83D\uDCA5 \$5 Ana v All Stoops \uD83D\uDCA5 · #4$/.test(h6[4]),h6[4]);
  ok("6mgr Request 1 opp keeps the name",/Ana v Ben/.test(headOf(r6.rq.one))&&!/Stoops/.test(headOf(r6.rq.one)),headOf(r6.rq.one));
  ok("6mgr Request 2 opps = '2 Stoops'",/Ana v 2 Stoops/.test(headOf(r6.rq.two)),headOf(r6.rq.two));
  ok("6mgr Request 4 opps = '4 Stoops'",/Ana v 4 Stoops/.test(headOf(r6.rq.four)),headOf(r6.rq.four));
  ok("6mgr Request all 5 others = 'Anyone' (PR109, same as the card)",/Ana v Anyone/.test(headOf(r6.rq.all))&&!/All Stoops/.test(headOf(r6.rq.all)),headOf(r6.rq.all));
  ok("6mgr Request 2 opps one-spot = '· 1 taker'",/Ana v 2 Stoops · 1 taker/.test(headOf(r6.rq.taker)),headOf(r6.rq.taker));
  ok("6mgr Request all others one-spot = 'Anyone · 1 taker'",/Ana v Anyone · 1 taker/.test(headOf(r6.rq.allTaker)),headOf(r6.rq.allTaker));
  ok('mobile Bets row = Request · Write it Up · All Bets · Stoopid Bet',JSON.stringify(r6.subs)===JSON.stringify(['Request','Write it Up','All Bets','Stoopid Bet']),r6.subs);
  ok('Tally gone from the Bets sub-tab row',!r6.subs.some(x=>/tally/i.test(x)),r6.subs);
  const nfl=await p.evaluate(()=>({btn:[...document.querySelectorAll('[data-ob="nfl"],#b27Ob_nfl')].length,txt:[...document.querySelectorAll('button')].filter(b=>/^NFL$/i.test(b.textContent.trim())).length,word:typeof b27IsViewWord==='function'&&b27IsViewWord('nfl'),reading:typeof nflReading}));
  ok('no NFL tab, #nfl not a view word, nflReading gone',!nfl.btn&&!nfl.txt&&!nfl.word&&nfl.reading==='undefined',nfl);
  await p.locator('#main>.tabs.ob-phone button:visible',{hasText:'Stoopid Bet'}).click();await sleep(1200);
  const sb=await p.evaluate(()=>({v:OB_VIEW,on:(document.querySelector('#main>.tabs.ob-phone button.on')||{}).textContent,len:(document.getElementById('main')||{}).innerText.length,sb:typeof sbView}));
  ok('Stoopid Bet tab opens',sb.v==='stoopid'&&sb.on==='Stoopid Bet'&&sb.sb==='function'&&sb.len>200,sb);
  await p.evaluate(()=>obView('all'));await sleep(700);
  // Selected yellow winner pill (PR107), then screenshot.
  // Game bets that are not due hide Who won; a date-settle bet keeps the picks under Details.
  await p.evaluate(()=>{const b=(U.doc.bets||[]).find(x=>x.n===1);if(b){b.wk='date';b.est='2026-12-15';b.cov='date'}if(typeof render==='function')render()});await sleep(500);
  await p.evaluate(()=>{document.querySelectorAll('details.b27-early').forEach(x=>x.open=true)});await sleep(400);
  const hand=p.locator('.b27-act [data-hand-pick="backer"]').first();
  await hand.waitFor({state:'visible',timeout:15000});
  await hand.click();await sleep(400);
  await p.evaluate(()=>document.querySelectorAll('details.b27-early').forEach(x=>x.open=true));await sleep(300);
  const pill=await p.evaluate(()=>{const btn=document.querySelector('.b27-act [data-hand-pick].on')||document.querySelector('.b27-act [data-hand-pick][aria-pressed="true"]');if(!btn)return {ok:false,n:document.querySelectorAll('[data-hand-pick]').length};const cs=getComputedStyle(btn);btn.scrollIntoView({block:'center'});return {ok:true,on:btn.classList.contains('on'),pressed:btn.getAttribute('aria-pressed'),bg:cs.backgroundColor,color:cs.color,text:btn.textContent.trim()}});
  console.log('PILL',JSON.stringify(pill));
  ok('selected winner pill is yellow (#FFD400)',!!(pill&&pill.on&&pill.pressed==='true'&&/255,\s*212,\s*0/.test(pill.bg||'')),pill);
  await sleep(200);
  await p.screenshot({path:`${OUT}/sh59-bets-mobile.png`});console.log('shot',`${OUT}/sh59-bets-mobile.png`);
  await p.locator('button:visible',{hasText:/More/}).first().click();await sleep(700);
  const more=await p.evaluate(()=>[...document.querySelectorAll('button,a')].filter(x=>x.offsetParent&&/^\W*Tally\W*$/i.test(x.textContent.trim())).map(x=>x.textContent.trim()));
  ok('Tally still in More',more.length>0,more);

  await openLeague(L5);
  const r5=await copies();
  console.log('5MGR ROSTER',JSON.stringify(r5.roster));
  r5.bet.forEach(b=>console.log('5MGR BET#'+b.n+' opps='+b.opps+' >>>\n'+b.clip+'\n<<<'));
  console.log('5MGR RQ all>>>\n'+r5.rq.all+'\n<<<');
  ok("5mgr all 4 others = 'All Stoops'",/Ana v All Stoops/.test(headOf(r5.bet[0].clip)),headOf(r5.bet[0].clip));
  ok("5mgr 3 opps = '3 Stoops'",/Ana v 3 Stoops/.test(headOf(r5.bet[1].clip)),headOf(r5.bet[1].clip));
  ok("5mgr Request all 4 others = 'Anyone' (PR109)",/Ana v Anyone/.test(headOf(r5.rq.all)),headOf(r5.rq.all));
  ok("5mgr Request 3 opps = '3 Stoops'",/Ana v 3 Stoops/.test(headOf(r5.rq.three)),headOf(r5.rq.three));

  await openLeague(L8);
  const r8=await copies();
  console.log('8MGR ROSTER',JSON.stringify(r8.roster),'BET >>>\n'+r8.bet[0].clip+'\n<<< RQ >>>\n'+r8.rq.all+'\n<<<');
  ok("8mgr all 7 others = 'All Stoops' (PR104's implemented case)",/Ana v All Stoops/.test(headOf(r8.bet[0].clip)),headOf(r8.bet[0].clip));
  ok("8mgr Request all 7 others = 'Anyone' (PR109)",/Ana v Anyone/.test(headOf(r8.rq.all)),headOf(r8.rq.all));

  // PR112: Open ends the team name; a saved "Lakers Open" still matches the Lakers
  const open=await p.evaluate(()=>{
    const created='2026-11-23T05:00:00.000Z';
    const texts=['Lakers -4 vs Celtics Open to 2 Stoops','Los Angeles Lakers -4 vs Boston Celtics Open to 2 Stoops'];
    const parsed=texts.map(t=>{let r=null;try{r=S25.parse(t,created)}catch(e){return {t,err:String(e)}}return {t,k:r&&r.k,team:r&&r.t,opp:r&&r.o,l:r&&r.l,sp:r&&r.sp}});
    const lakers={location:'Los Angeles',shortDisplayName:'Lakers',nickname:'Lakers',abbreviation:'LAL',displayName:'Los Angeles Lakers',name:'Lakers'};
    const celtics={location:'Boston',shortDisplayName:'Celtics',nickname:'Celtics',abbreviation:'BOS',displayName:'Boston Celtics',name:'Celtics'};
    const sb={events:[{competitions:[{competitors:[{team:lakers},{team:celtics}],status:{type:{completed:true,state:'post'}}}]}]};
    const saved=[{t:'Lakers Open',o:'Celtics',k:'spread',l:-4,sp:'nba',d:'2026-11-23'},{t:'Lakers',o:'Celtics Open',k:'spread',l:-4,sp:'nba',d:'2026-11-23'}];
    const hits=saved.map(r=>{const m=S25.match(sb,r);return {t:r.t,o:r.o,ok:!!m,sides:m&&m.sides}});
    return {parsed,hits};
  });
  console.log('OPEN',JSON.stringify(open));
  ok("parse drops trailing Open ('Lakers -4 vs Celtics Open to 2 Stoops')",open.parsed[0]&&/lakers/i.test(open.parsed[0].team||'')&&/celtics/i.test(open.parsed[0].opp||'')&&!/open/i.test(open.parsed[0].opp||''),open.parsed[0]);
  ok("already-saved 'Lakers Open' still matches the Lakers",open.hits[0]&&open.hits[0].ok,open.hits[0]);
  ok("already-saved 'Celtics Open' still matches the Celtics",open.hits[1]&&open.hits[1].ok,open.hits[1]);

  // PR110: desktop All Bets pane keeps its own scroll across a redraw
  await p.setViewportSize({width:1100,height:800});
  await p.evaluate(()=>obView('all'));await sleep(600);
  const sc=await p.evaluate(()=>{
    document.body.classList.add('hdr-away');
    const m=document.getElementById('main');
    if(!m)return {ok:false,why:'no main'};
    m.style.setProperty('overflow-y','auto','important');
    m.style.setProperty('max-height','220px','important');
    m.style.setProperty('height','220px','important');
    // pad so the pane can actually scroll
    if(m.scrollHeight<=m.clientHeight){const pad=document.createElement('div');pad.style.height='600px';pad.setAttribute('data-sh59-pad','1');m.appendChild(pad)}
    m.scrollTop=140;
    if(m.scrollTop<20)return {ok:false,why:'could not scroll',sh:m.scrollHeight,ch:m.clientHeight,ov:getComputedStyle(m).overflowY};
    const before=m.scrollTop;
    const k=(typeof njTake==='function')?njTake():null;
    if(typeof render==='function')render();
    if(k&&typeof njPut==='function')njPut(k);
    const after=m.scrollTop;
    return {before,after,k:!!k,desk:typeof njDeskMain==='function'?!!njDeskMain():false,away:document.body.classList.contains('hdr-away')};
  });
  console.log('SCROLL',JSON.stringify(sc));
  ok('desktop All Bets pane kept its scroll on redraw',!!(sc&&sc.before>20&&Math.abs(sc.after-sc.before)<40),sc);

  // Recap tab (synthetic: empty state uses monthly wording)
  await p.setViewportSize({width:390,height:844});
  await p.goto(`http://127.0.0.1:${HP}/league.html?l=${L8.id}#recap`);
  await p.waitForFunction(()=>document.querySelector('.rcw h2'),{timeout:40000});
  await sleep(600);
  const rec=await p.evaluate(()=>{const h=document.querySelector('.rcw h2');const empty=document.querySelector('.rcnone');return {h2:h&&h.textContent.trim(),empty:empty&&empty.textContent.trim(),weekly:[...document.querySelectorAll('h2')].filter(x=>/Weekly write-ups/.test(x.textContent)).map(x=>x.textContent.trim())}});
  console.log('RECAP',JSON.stringify(rec));
  ok('Recap heading is Monthly write-ups',rec.h2==='📰 Monthly write-ups',rec.h2);
  ok('Recap empty state uses monthly wording',!!(rec.empty&&/^No monthly write-ups yet/.test(rec.empty)),rec.empty);
  ok('no Weekly write-ups heading left',rec.weekly.length===0,rec.weekly);

  ok('no page errors',!errs.length,errs);
  ok('no ESPN NFL requests',!nflReq.length,nflReq);
  await c.close();

 }catch(e){nf++;console.log('ERR',e&&e.stack||e.message)}finally{await br.close();mock.kill()}

  // Real STOOP HOOPS Recap tab, read-only (block non-GET to remote). 390 mobile screenshot.
  const httpSrv=spawn('python3',['-m','http.server','9873','--bind','127.0.0.1'],{cwd:HROOT});
  await new Promise(r=>setTimeout(r,1200));
  const br2=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
  try{
    const c2=await br2.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,timezoneId:'America/New_York'});
    const blocked=[];
    await c2.route(/.*/,r=>{const q=r.request();if(q.method()!=='GET'&&!q.url().startsWith('http://127.0.0.1')){blocked.push(q.method()+' '+q.url());return r.abort()}r.continue()});
    const p2=await c2.newPage();const errs2=[];p2.on('pageerror',e=>errs2.push(e.message));
    await p2.goto('http://127.0.0.1:9873/league.html?l=CABMTCKF3H94Y8SA#recap');
    await p2.waitForFunction(()=>{const s=document.querySelector('.rcw');return s&&/Monthly write-ups/.test(s.innerText)},{timeout:60000});
    await sleep(800);
    const g=await p2.$('text=Just watching');if(g){await g.click();await sleep(800)}
    const txt=await p2.evaluate(()=>{const s=document.querySelector('.rcw');return s&&s.innerText});
    console.log('LIVE RECAP',String(txt||'').slice(0,240));
    ok('real league Recap shows Monthly heading and November recap',!!(txt&&/Monthly write-ups/.test(txt)&&/Three-Way Tie/.test(txt)),String(txt||'').split('\n').slice(0,4));
    ok('no page errors on real Recap',!errs2.length,errs2);
    const extra=blocked.filter(x=>!/stoopids-presence/.test(x));
    ok('remote writes aborted (presence ping only, never sent)',!extra.length,blocked);
    await p2.evaluate(()=>{const s=document.querySelector('.rcw');s&&s.scrollIntoView({block:'start'});window.scrollBy(0,-70)});
    await sleep(500);
    const shot=`${OUT}/sh59-recap-390.png`;
    await p2.screenshot({path:shot});
    console.log('shot',shot);
    await c2.close();
  }catch(e){nf++;console.log('ERR recap shot',e&&e.stack||e.message)}finally{await br2.close();httpSrv.kill()}

console.log(nf?'FAILED '+nf:'ALL PASS');process.exit(nf?1:0)})();
