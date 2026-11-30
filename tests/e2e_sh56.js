/* sh56: sh55 + HOOPS-allStoops: 'All Stoops' when opponents = managers-1 at any league size; 2..managers-2 = 'N Stoops'; 1 = name.
   Request copy uses the same fold. HOOPS-noNFL kept (PR103 NFL pill CSS is inert). Tally in More only.
   SYNTHETIC league, mock store, shoops1- keys only, TEST names. 390 mobile.
   NODE_PATH=/tmp/node_modules node tests/e2e_sh56.js */
const { chromium } = require('playwright-core');const path=require('path'),fs=require('fs');const { spawn } = require('child_process');
const HROOT=path.join(__dirname,'..'),OUT='/workspace/screens-sh56',HP=+(process.env.HP||9995),BUILD=process.env.BUILD||'2026-11-30sh56',NOW='2026-11-23T05:00:00Z';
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
    const id=await seed(API,{managers:nMgr,rounds:5,name:'TEST SYNTHETIC sh56 '+nMgr,names:NAMES.slice(0,nMgr)});
    const M=seed.info.managers;
    await fetch(API+'shoops1-'+id.toLowerCase()+'-bets-2627',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({v:1,bets})});
    return {id,M};
  }
  const b6=[baseBet(1,'v25t56a',['Ben']),baseBet(2,'v25t56b',['Ben','Cy']),baseBet(3,'v25t56f',['Ben','Cy','Dee','Eli']),baseBet(4,'v25t56c',['Ben','Cy','Dee','Eli','Fay'])];
  const L6=await seedBets(6,b6);
  const b5=[baseBet(1,'v25t56d',['Ben','Cy','Dee','Eli']),baseBet(2,'v25t56g',['Ben','Cy','Dee'])];
  const L5=await seedBets(5,b5);
  const b8=[baseBet(1,'v25t56e',['Ben','Cy','Dee','Eli','Fay','Gus','Hal'])];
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
      const rqOf=opps=>RQ&&RQ.copyText?RQ.copyText({by:'Ana',to:opps,amt:5,odds:[1,1],txt:'Charlotte -3.5 vs Atlanta, Nov 28',lab:'Charlotte -3.5 vs Atlanta, Nov 28',rd:{k:'spread',t:'Charlotte',o:'Atlanta',l:-3.5,sp:'mcbb',d:'2026-11-28'}},'new'):'';
      const roster=typeof stoopRoster==='function'?stoopRoster():[];
      return {bet,rq:{one:rqOf(['Ben']),two:rqOf(['Ben','Cy']),three:rqOf(['Ben','Cy','Dee']),four:rqOf(['Ben','Cy','Dee','Eli']),all:rqOf(roster.filter(n=>n!=='Ana'))},roster,build:window.FBN_BUILD,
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
  ok("6mgr Request all 5 others = 'All Stoops'",/Ana v All Stoops/.test(headOf(r6.rq.all)),headOf(r6.rq.all));
  ok('mobile Bets row = Request · Write it Up · All Bets · Stoopid Bet',JSON.stringify(r6.subs)===JSON.stringify(['Request','Write it Up','All Bets','Stoopid Bet']),r6.subs);
  ok('Tally gone from the Bets sub-tab row',!r6.subs.some(x=>/tally/i.test(x)),r6.subs);
  const nfl=await p.evaluate(()=>({btn:[...document.querySelectorAll('[data-ob="nfl"],#b27Ob_nfl')].length,txt:[...document.querySelectorAll('button')].filter(b=>/^NFL$/i.test(b.textContent.trim())).length,word:typeof b27IsViewWord==='function'&&b27IsViewWord('nfl'),reading:typeof nflReading}));
  ok('no NFL tab, #nfl not a view word, nflReading gone',!nfl.btn&&!nfl.txt&&!nfl.word&&nfl.reading==='undefined',nfl);
  await p.locator('#main>.tabs.ob-phone button:visible',{hasText:'Stoopid Bet'}).click();await sleep(1200);
  const sb=await p.evaluate(()=>({v:OB_VIEW,on:(document.querySelector('#main>.tabs.ob-phone button.on')||{}).textContent,len:(document.getElementById('main')||{}).innerText.length,sb:typeof sbView}));
  ok('Stoopid Bet tab opens',sb.v==='stoopid'&&sb.on==='Stoopid Bet'&&sb.sb==='function'&&sb.len>200,sb);
  await p.evaluate(()=>obView('all'));await sleep(700);
  // Copy the 2-opponent bet so the screenshot shows the multi-opponent card + copy toast
  const copyBtn=p.locator('.b27-card, .card, #main').locator('button:visible',{hasText:/^Copy$/}).nth(1);
  // Bet #3 is all-5 (listed maybe after #2 depending on sort). Click Copy on the "2 Stoops" / Ben, Cy card if we can find it.
  await p.evaluate(()=>{const b=(U.doc.bets||[]).find(x=>x.n===4);if(!b)return;const btn=[...document.querySelectorAll('button')].find(el=>(el.getAttribute('onclick')||'').includes(b.id)&&/^Copy$/i.test(el.textContent.trim()));s27CopyBet(b.id,btn)});
  await sleep(400);console.log('CLIPBOARD (bet #4) >>>\n'+(await p.evaluate(()=>(window.__cp||[]).slice(-1)[0]))+'\n<<<');
  await p.evaluate(()=>window.scrollTo(0,0));await sleep(200);
  await p.screenshot({path:`${OUT}/sh56-bets-mobile.png`});console.log('shot',`${OUT}/sh56-bets-mobile.png`);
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
  ok("5mgr Request all 4 others = 'All Stoops'",/Ana v All Stoops/.test(headOf(r5.rq.all)),headOf(r5.rq.all));
  ok("5mgr Request 3 opps = '3 Stoops'",/Ana v 3 Stoops/.test(headOf(r5.rq.three)),headOf(r5.rq.three));

  await openLeague(L8);
  const r8=await copies();
  console.log('8MGR ROSTER',JSON.stringify(r8.roster),'BET >>>\n'+r8.bet[0].clip+'\n<<< RQ >>>\n'+r8.rq.all+'\n<<<');
  ok("8mgr all 7 others = 'All Stoops' (PR104's implemented case)",/Ana v All Stoops/.test(headOf(r8.bet[0].clip)),headOf(r8.bet[0].clip));
  ok("8mgr Request all 7 others = 'All Stoops'",/Ana v All Stoops/.test(headOf(r8.rq.all)),headOf(r8.rq.all));

  ok('no page errors',!errs.length,errs);
  ok('no ESPN NFL requests',!nflReq.length,nflReq);
  await c.close();
 }catch(e){nf++;console.log('ERR',e&&e.stack||e.message)}finally{await br.close();mock.kill()}console.log(nf?'FAILED '+nf:'ALL PASS');process.exit(nf?1:0)})();
