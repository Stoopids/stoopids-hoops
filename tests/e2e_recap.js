/* sh58 recap check: real league page, all non-GET to remote blocked (read-only), Recap tab at 390px. */
const {chromium}=require('playwright-core');const {spawn}=require('child_process');
(async()=>{const srv=spawn('python3',['-m','http.server','9872','--bind','127.0.0.1'],{cwd:__dirname+'/..'});await new Promise(r=>setTimeout(r,1200));
const br=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const c=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await c.route(/.*/,r=>{const q=r.request();if(q.method()!=='GET'&&!q.url().startsWith('http://127.0.0.1'))return r.abort();r.continue()});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://127.0.0.1:9872/league.html?l=CABMTCKF3H94Y8SA#recap');await p.waitForTimeout(6000);const g=await p.$('text=Just watching');if(g){await g.click();await p.waitForTimeout(800)}
const ok=await p.evaluate(()=>{const s=document.querySelector('.rcw');return s&&s.innerText});console.log((ok||'NO SECTION').slice(0,300));
await p.evaluate(()=>{const s=document.querySelector('.rcw');s&&s.scrollIntoView({block:'start'});window.scrollBy(0,-70)});await p.waitForTimeout(500);await p.screenshot({path:'/workspace/screens-recap/recap-390.png'});
console.log('errs',errs);await br.close();srv.kill();process.exit(ok&&ok.includes('Three-Way Tie')&&!errs.length?0:1)})();
