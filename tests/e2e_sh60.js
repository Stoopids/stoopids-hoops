/* sh60: pin 5b72136 (request id kept; 2-1/3-1 chips). NFL in Games sub-tabs (STOOPIDS). HOOPS-abbr, HOOPS-postedET, HOOPS-monthly.
   Keeps sh57/sh59 coverage (HOOPS-allStoops, Monthly write-ups, PR107/109/110/112).
   SYNTHETIC league, mock store, shoops1- keys only, TEST names. 390 mobile.
   NODE_PATH=/tmp/node_modules node tests/e2e_sh60.js */
const { chromium } = require('playwright-core');const path=require('path'),fs=require('fs');const { spawn } = require('child_process');
const HROOT=path.join(__dirname,'..'),OUT='/workspace/screens-sh60',HP=+(process.env.HP||9995),BUILD=process.env.BUILD||'2026-12-06sh60',NOW='2026-11-23T05:00:00Z';
fs.mkdirSync(OUT,{recursive:true});
function srv(a,re){return new Promise((res,rej)=>{const c=spawn(a[0],a.slice(1));let b='';const on=d=>{b+=d;if(re.test(b))res(c)};c.stdout.on('data',on);c.stderr.on('data',on);setTimeout(()=>rej(new Error(b)),9000)})}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let nf=0;const ok=(n,c,x)=>{if(!c)nf++;console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?' :: '+JSON.stringify(x):''))};
async function reveal(page,sel){
  await page.evaluate(sel=>{
    const el=typeof sel==='string'?document.querySelector(sel):null;
    const node=el||(window.__revealEl||null);
    if(!node)return;
    node.scrollIntoView({block:'center'});
    let n=node;
    while(n&&n!==document.documentElement){
      const st=getComputedStyle(n);
      if(/(auto|scroll)/.test((st.overflowY||'')+' '+(st.overflow||''))&&n.scrollHeight>n.clientHeight+4){
        const r=node.getBoundingClientRect(), nr=n.getBoundingClientRect();
        n.scrollTop+=r.top-nr.top-(n.clientHeight-r.height)/2;
      }
      n=n.parentElement;
    }
  },sel);
}
const NAMES=[['Ana','TEST Aces','🏀'],['Ben','TEST Blazers','🔥'],['Cy','TEST Comets','⭐'],['Dee','TEST Dunkers','🦅'],['Eli','TEST Eagles','🐻'],['Fay','TEST Flyers','🚀'],['Gus','TEST Gators','🐊'],['Hal','TEST Hawks','🦅']];
const RD={k:'spread',t:'Charlotte',o:'Atlanta',l:-3.5,sp:'mcbb',d:'2026-11-28'},TXT='Charlotte -3.5 vs Atlanta, Nov 28',AT='2026-11-23T01:00:00.000Z';
function baseBet(n,id,opps){return {id,n,odds:{a:1,b:1},text:TXT,rd:Object.assign({},RD),amt:5,created_at:AT,postedAt:AT,status:'open',settled_at:null,wk:'game',backer:'Ana',other:opps[0],opponents:opps,postedBy:'Ana'}}
function line1(t){return String(t||'').split('\n')[0]}
(async()=>{const mock=await srv([process.execPath,path.join(HROOT,'tools/mock_textdb.js'),String(HP),HROOT,String(HP+1)],/API origin on[\s\S]*app origin on|app origin on[\s\S]*API origin on/);
 const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
 try{const {seed}=require(path.join(HROOT,'tests/seed_league.js'));const API=`http://127.0.0.1:${HP+1}/api/data/`;
  async function seedBets(nMgr,bets){
    const id=await seed(API,{managers:nMgr,rounds:5,name:'TEST SYNTHETIC sh60 '+nMgr,names:NAMES.slice(0,nMgr)});
    const M=seed.info.managers;
    await fetch(API+'shoops1-'+id.toLowerCase()+'-bets-2627',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({v:1,bets})});
    return {id,M};
  }
  const POSTED_AT='2026-11-12T01:30:00.000Z';
  const b6=[baseBet(1,'v25t57a',['Ben']),baseBet(2,'v25t57b',['Ben','Cy']),baseBet(3,'v25t57f',['Ben','Cy','Dee','Eli']),baseBet(4,'v25t57c',['Ben','Cy','Dee','Eli','Fay']),
    Object.assign(baseBet(5,'v25t60p',['Ben']),{created_at:POSTED_AT,postedAt:POSTED_AT,text:'Posted-date check vs Atlanta, Nov 11'}),
    {id:'v25t60pool',n:6,kind:'pool',backer:'Ana',parts:['Ana','Ben','Cy','Dee','Eli','Fay'],amt:50,text:'TEST season pool',created_at:POSTED_AT,postedAt:POSTED_AT,postedBy:'Ana',status:'open',wk:'season',sid:'2026-27'},
    Object.assign(baseBet(7,'v25t60req',['Ben']),{req:'rqabcde12345678',backer:'Ana',postedBy:'Ben',other:'Ben',text:'Accepted-request check vs Atlanta, Nov 28'})];
  const L6=await seedBets(6,b6);
  const b5=[baseBet(1,'v25t57d',['Ben','Cy','Dee','Eli']),baseBet(2,'v25t57g',['Ben','Cy','Dee'])];
  const L5=await seedBets(5,b5);
  const b8=[baseBet(1,'v25t57e',['Ben','Cy','Dee','Eli','Fay','Gus','Hal'])];
  const L8=await seedBets(8,b8);

  const c=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,timezoneId:'America/New_York'});
  const nflFix=fs.readFileSync(path.join(__dirname,'nfl-scoreboard.json'));
  const nflReq=[];c.on('request',q=>{if(/football\/nfl\/scoreboard/i.test(q.url()))nflReq.push(q.url())});
  await c.clock.install({time:new Date(NOW)});
  await c.route(/textdb\.dev/,r=>r.abort());
  await c.route(/espn\.com/,r=>{const u=r.request().url();if(/football\/nfl\/scoreboard/i.test(u))return r.fulfill({status:200,contentType:'application/json',body:nflFix});return r.continue()});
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
      const bets=(U.doc.bets||[]).filter(b=>b.kind!=='pool').slice().sort((a,b)=>a.n-b.n);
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
  ok("6mgr Request all 5 others drops v Anyone, shows (5 Stoops) (STOOPIDS 5b72136)",/Ana \(5 Stoops\)/.test(headOf(r6.rq.all))&&!/v Anyone/.test(headOf(r6.rq.all)),headOf(r6.rq.all));
  ok("6mgr Request 2 opps one-spot = '(1 Stoop)' (STOOPIDS 5b72136)",/Ana v 2 Stoops \(1 Stoop\)/.test(headOf(r6.rq.taker)),headOf(r6.rq.taker));
  ok("6mgr Request all others one-spot = '(1 Stoop)', no v Anyone (STOOPIDS 5b72136)",/Ana \(1 Stoop\)/.test(headOf(r6.rq.allTaker))&&!/v Anyone/.test(headOf(r6.rq.allTaker)),headOf(r6.rq.allTaker));
  ok('mobile Bets row = Request · Write it Up · All Bets · Tally (same as STOOPIDS 5b72136)',JSON.stringify(r6.subs)===JSON.stringify(['Request','Write it Up','All Bets','💰 Tally']),r6.subs);
    const rowX=await p.evaluate(()=>({tally:[...document.querySelectorAll('#main>.tabs.ob-phone button')].filter(b=>/Tally/i.test(b.textContent)).map(b=>b.textContent.trim()),stoopid:[...document.querySelectorAll('#main>.tabs.ob-phone button')].filter(b=>/Stoopid Bet|^NFL$/i.test(b.textContent.trim())).length,nflOnBets:[...document.querySelectorAll('#main>.tabs.ob-phone button')].filter(b=>/^NFL$/i.test(b.textContent.trim())).length}));
  ok('Tally is on the Bets row (STOOPIDS 5b72136)',rowX.tally.length>0,rowX);
  ok('Stoopid Bet and NFL are not on the Bets row',rowX.stoopid===0&&rowX.nflOnBets===0,rowX);
  await p.screenshot({path:`${OUT}/sh60-bets-row-390.png`});console.log('shot',`${OUT}/sh60-bets-row-390.png`);

  // Accepted-request card: req id kept, label "Requested by X, accepted by Y"
  const reqCard=await p.evaluate(()=>{
    const b=(U.doc.bets||[]).find(x=>x.id==='v25t60req');
    const kept=!!(b&&b.req==='rqabcde12345678');
    const line=b&&typeof b27PostedLine==='function'?b27PostedLine(b):'';
    const tmp=document.createElement('div');tmp.innerHTML=line;const vis=tmp.textContent;
    const el=[...document.querySelectorAll('.b27-c')].find(c=>/Bet #7/.test(c.innerText));
    if(el){el.scrollIntoView({block:'center'});const m=document.getElementById('main');if(m){const r=el.getBoundingClientRect(),mr=m.getBoundingClientRect();m.scrollTop+=r.top-mr.top-24}}
    return {kept,vis,has: /Requested by Ana, accepted by Ben/.test(vis||''),posted:/Posted by /.test(vis||'')};
  });
  console.log('REQ CARD',JSON.stringify(reqCard));
  ok('accepted-request keeps req id on the saved bet',reqCard.kept,reqCard);
  ok('accepted-request card says Requested by Ana, accepted by Ben',reqCard.has&&!reqCard.posted,reqCard.vis);
  await sleep(400);
  await p.screenshot({path:`${OUT}/sh60-requested-390.png`});console.log('shot',`${OUT}/sh60-requested-390.png`);

  // 3-1 chip selected on Write it Up; 1.5-1 stays Custom
  await p.evaluate(()=>{tab='bets27';if(typeof obView==='function')obView('form');U.kind='bet';U.odds=[3,1];U.custom=false;U.customTxt='';if(typeof render==='function')render()});
  await sleep(700);
  const chips=await p.evaluate(()=>{
    const grab=()=>{const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/^(Even|2-1|3-1|4-1|Custom)$/.test(b.textContent.trim()));
      return {all:btns.map(b=>({t:b.textContent.trim(),on:b.classList.contains('on')||b.getAttribute('aria-pressed')==='true'})),on:btns.filter(b=>b.classList.contains('on')||b.getAttribute('aria-pressed')==='true').map(b=>b.textContent.trim())}};
    const c31=grab();
    U.odds=[1.5,1];U.custom=![[1,1],[2,1],[3,1],[4,1]].some(([a,c])=>a===+U.odds[0]&&c===+U.odds[1]);U.customTxt=U.custom?'1.5-1':'';
    if(typeof render==='function')render();
    const c15=grab();
    U.odds=[3,1];U.custom=false;U.customTxt='';if(typeof render==='function')render();
    return {c31,c15};
  });
  await sleep(400);
  console.log('CHIPS',JSON.stringify(chips));
  ok('3-1 moneyline selects the 3-1 chip, not Custom',chips.c31.on.includes('3-1')&&!chips.c31.on.includes('Custom'),chips.c31);
  ok('1.5-1 stays on Custom',chips.c15.on.includes('Custom')&&!chips.c15.on.includes('3-1')&&!chips.c15.on.includes('2-1'),chips.c15.on);
  await p.evaluate(()=>{
    const btn=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&b.textContent.trim()==='3-1');
    window.__revealEl=btn||null;
  });
  await reveal(p,null);
  await sleep(200);
  await p.screenshot({path:`${OUT}/sh60-odds-390.png`});console.log('shot',`${OUT}/sh60-odds-390.png`);

  // NFL lives under Games sub-tabs (STOOPIDS 5b72136)
  await p.evaluate(()=>{tab='games';gMode='nfl';if(typeof render==='function')render()});
  await p.waitForFunction(()=>typeof NFL!=='undefined'&&(NFL.st==='ok'||NFL.st==='err'),{timeout:30000});
  await sleep(800);
  const nfl=await p.evaluate(()=>({tab,mode:typeof gMode!=='undefined'?gMode:null,st:NFL.st,n:(NFL.list||[]).length,txt:(document.querySelector('#main')||{}).innerText,pills:[...document.querySelectorAll('[data-gm],.rkseg-b')].filter(b=>b.offsetParent).map(b=>b.textContent.trim())}));
  console.log('NFL TAB',JSON.stringify({tab:nfl.tab,mode:nfl.mode,st:nfl.st,n:nfl.n,pills:nfl.pills,head:String(nfl.txt||'').slice(0,180)}));
  ok('NFL opens under Games (Upcoming / Past Games / NFL)',nfl.tab==='games'&&nfl.mode==='nfl'&&nfl.pills.includes('NFL'),nfl.pills);
  ok('NFL tab shows games',nfl.st==='ok'&&nfl.n>0&&/Lions|Falcons|Chiefs|Rams|Jaguars|NFL/i.test(nfl.txt||''),{st:nfl.st,n:nfl.n});
  await p.screenshot({path:`${OUT}/sh60-nfl-390.png`});console.log('shot',`${OUT}/sh60-nfl-390.png`);
  await p.evaluate(()=>{tab='bets27';if(typeof obView==='function')obView('all')});await sleep(700);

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
  await p.screenshot({path:`${OUT}/sh60-bets-mobile.png`});console.log('shot',`${OUT}/sh60-bets-mobile.png`);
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
  ok("5mgr Request all 4 others drops v Anyone, shows (4 Stoops) (STOOPIDS 5b72136)",/Ana \(4 Stoops\)/.test(headOf(r5.rq.all))&&!/v Anyone/.test(headOf(r5.rq.all)),headOf(r5.rq.all));
  ok("5mgr Request 3 opps = '3 Stoops'",/Ana v 3 Stoops/.test(headOf(r5.rq.three)),headOf(r5.rq.three));

  await openLeague(L8);
  const r8=await copies();
  console.log('8MGR ROSTER',JSON.stringify(r8.roster),'BET >>>\n'+r8.bet[0].clip+'\n<<< RQ >>>\n'+r8.rq.all+'\n<<<');
  ok("8mgr all 7 others = 'All Stoops' (PR104's implemented case)",/Ana v All Stoops/.test(headOf(r8.bet[0].clip)),headOf(r8.bet[0].clip));
  ok("8mgr Request all 7 others drops v Anyone, shows (7 Stoops) (STOOPIDS 5b72136)",/Ana \(7 Stoops\)/.test(headOf(r8.rq.all))&&!/v Anyone/.test(headOf(r8.rq.all)),headOf(r8.rq.all));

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
    if(m.scrollHeight<=m.clientHeight){const pad=document.createElement('div');pad.style.height='600px';pad.setAttribute('data-sh60-pad','1');m.appendChild(pad)}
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

  // HOOPS-abbr: a live/final card with no official short name shows the ESPN 3-letter code
  await p.setViewportSize({width:390,height:844});
  await p.goto(`http://127.0.0.1:${HP}/league.html?l=${L6.id}#games`);
  await p.waitForFunction(()=>typeof D!=='undefined'&&D&&D.games&&D.games.length,{timeout:40000});
  await sleep(700);
  const gues=await p.$('text=Just watching');if(gues){await gues.click();await sleep(500)}
  const abbr=await p.evaluate(()=>{
    const g=(D.games||[]).find(x=>x&&x.status==='final'&&x.home&&x.away&&D.teams[x.home.id]&&D.teams[x.home.id].abbr);
    if(!g)return {ok:false,why:'no final'};
    const tid=g.home.id,t=D.teams[tid],code=String(t.abbr||'').toUpperCase();
    t.short='';
    (D.games||[]).forEach(g=>{[g.home,g.away].forEach(s=>{if(s&&String(s.id)===String(tid))s.short=''})});
    if(typeof gMode!=='undefined')gMode='scores';
    if(typeof gAll!=='undefined')gAll=true;
    if(typeof render==='function')render();
    const chip=[...document.querySelectorAll('.gside .chip, .gm .chip')].find(c=>c.getAttribute('data-tid')===String(tid));
    const cn=chip&&chip.querySelector('.cn');
    const label=cn?cn.textContent.trim():(chip?chip.textContent.trim():'');
    window.__revealEl=chip||null;
    if(chip){
      chip.scrollIntoView({block:'center'});
      let n=chip;
      while(n&&n!==document.documentElement){
        const st=getComputedStyle(n);
        if(/(auto|scroll)/.test((st.overflowY||'')+' '+(st.overflow||''))&&n.scrollHeight>n.clientHeight+4){
          const r=chip.getBoundingClientRect(), nr=n.getBoundingClientRect();
          n.scrollTop+=r.top-nr.top-(n.clientHeight-r.height)/2;
        }
        n=n.parentElement;
      }
    }
    return {ok:true,tid,code,label,name:t.name,card:!!chip};
  });
  console.log('ABBR',JSON.stringify(abbr));
  ok('game card falls back to ESPN 3-letter code when short is missing',!!(abbr&&abbr.ok&&abbr.code&&abbr.label===abbr.code),abbr);
  await p.evaluate(()=>{
    if(typeof LV!=='undefined')LV.paused=true;
    const tid=String((D.teams['8']&&D.teams['8'].abbr)==='DET'||(D.teams['8']&&String(D.teams['8'].abbr).toUpperCase()==='DET')?'8':'');
    const id=tid||Object.keys(D.teams||{}).find(k=>String((D.teams[k]||{}).abbr||'').toUpperCase()==='DET');
    const t=D.teams[id];
    if(t)t.short='';
    (D.games||[]).forEach(g=>{[g.home,g.away].forEach(s=>{if(s&&String(s.id)===String(id))s.short=''})});
    if(typeof gMode!=='undefined')gMode='scores';
    if(typeof gAll!=='undefined')gAll=true;
    if(typeof gQ!=='undefined')gQ=(t&&t.name)||'Pistons';
    if(typeof render==='function')render();
    const chip=[...document.querySelectorAll('.gside .chip, .gm .chip')].find(c=>c.getAttribute('data-tid')===String(id));
    window.__revealEl=chip||null;
    if(chip){
      chip.scrollIntoView({block:'center'});
      let n=chip;
      while(n&&n!==document.documentElement){
        const st=getComputedStyle(n);
        if(/(auto|scroll)/.test((st.overflowY||'')+' '+(st.overflow||''))&&n.scrollHeight>n.clientHeight+4){
          const r=chip.getBoundingClientRect(), nr=n.getBoundingClientRect();
          n.scrollTop+=r.top-nr.top-(n.clientHeight-r.height)/2;
        }
        n=n.parentElement;
      }
    }
  });
  await sleep(150);
  await p.screenshot({path:`${OUT}/sh60-abbr-390.png`});console.log('shot',`${OUT}/sh60-abbr-390.png`);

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

  // HOOPS-postedET: a record saved at 01:30 UTC on Nov 12 is Nov 11 ET (would be Nov 12 in Jakarta)
  const cJ=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,timezoneId:'Asia/Jakarta'});
  await cJ.route(/textdb\.dev/,r=>r.abort());
  await cJ.route(/espn\.com/,r=>r.abort());
  await cJ.addInitScript(o=>{localStorage.setItem('shoops.store','/api/data/');localStorage.setItem('shoops.me.'+o.id,JSON.stringify(o.me))},{id:L6.id,me:{mid:L6.M[0].id,k:L6.M[0].k}});
  const pJ=await cJ.newPage();const errsJ=[];pJ.on('pageerror',e=>errsJ.push(e.message));
  await pJ.goto(`http://127.0.0.1:${HP}/league.html?l=${L6.id}#bets`);
  await pJ.waitForFunction(()=>typeof U!=='undefined'&&U.state==='ok'&&U.doc&&U.doc.bets&&U.doc.bets.length,{timeout:40000});
  await pJ.evaluate(()=>obView('all'));await sleep(800);
  const gJ=await pJ.$('text=Just watching');if(gJ){await gJ.click();await sleep(500)}
  const post=await pJ.evaluate(()=>{
    const b=(U.doc.bets||[]).find(x=>x.id==='v25t60p');
    const pool=(U.doc.bets||[]).find(x=>x.id==='v25t60pool');
    const when=typeof s25dWhen==='function'?s25dWhen('2026-11-12T01:30:00.000Z'):'';
    const day=typeof b27Day==='function'?b27Day(Date.parse('2026-11-12T01:30:00.000Z')):'';
    const pday=typeof b27PoolPostedDay==='function'?b27PoolPostedDay(Date.parse('2026-11-12T01:30:00.000Z')):'';
    const line=b&&typeof b27PostedLine==='function'?b27PostedLine(b):'';
    const tmp=document.createElement('div');tmp.innerHTML=line;const vis=tmp.textContent;
    const el=[...document.querySelectorAll('.b27-c')].find(c=>/Bet #5/.test(c.innerText));
    window.__revealEl=el||null;
    if(el){
      el.scrollIntoView({block:'center'});
      let n=el;
      while(n&&n!==document.documentElement){
        const st=getComputedStyle(n);
        if(/(auto|scroll)/.test((st.overflowY||'')+' '+(st.overflow||''))&&n.scrollHeight>n.clientHeight+4){
          const r=el.getBoundingClientRect(), nr=n.getBoundingClientRect();
          n.scrollTop+=r.top-nr.top-(n.clientHeight-r.height)/2;
        }
        n=n.parentElement;
      }
    }
    const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
    return {when,day,pday,vis,tz,card:el&&el.innerText,hasNov11:/Nov 11/.test(vis||''),hasNov12:/Nov 12/.test(vis||'')};
  });
  console.log('POSTED',JSON.stringify(post));
  ok('s25dWhen of 2026-11-12T01:30:00.000Z is Nov 11, 8:30 PM ET',post.when==='Nov 11, 8:30 PM',post.when);
  ok('b27Day (pool header) is Nov 11, 2026',post.day==='Nov 11, 2026',post.day);
  ok('b27PoolPostedDay is Nov 11',post.pday==='Nov 11',post.pday);
  ok('bet card Posted/Placed line shows Nov 11, not Nov 12',!!(post.hasNov11&&!post.hasNov12&&/Placed Nov 11/.test(post.vis||'')),post.vis);
  ok('Jakarta context is Asia/Jakarta (so a local date would have been Nov 12)',post.tz==='Asia/Jakarta',post.tz);
  ok('no page errors on Posted card',!errsJ.length,errsJ);
  await reveal(pJ,null);
  await sleep(300);
  await pJ.screenshot({path:`${OUT}/sh60-posted-390.png`});console.log('shot',`${OUT}/sh60-posted-390.png`);
  await cJ.close();

  ok('no page errors',!errs.length,errs);
  ok('NFL scoreboard was fetched (mocked)',nflReq.length>0,nflReq.slice(0,3));
  await c.close();


 }catch(e){nf++;console.log('ERR',e&&e.stack||e.message)}finally{await br.close();mock.kill()}



console.log(nf?'FAILED '+nf:'ALL PASS');process.exit(nf?1:0)})();
