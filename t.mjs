import {webkit} from 'playwright';import http from 'http';import fs from 'fs';
const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('.'+q.url.split('#')[0]))}).listen(8099);
const b=await webkit.launch();for(const n of['old-nan','new-nan','old-inf','new-inf']){const c=await b.newContext({viewport:{width:428,height:780},deviceScaleFactor:3,isMobile:true,hasTouch:true});const p=await c.newPage();p.on('pageerror',e=>console.log(n,'ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(n,'CON',m.text().slice(0,300)));
await p.addInitScript(x=>{if(x)window.__pr=1;window.__raf=0;const f=()=>{window.__raf++;requestAnimationFrame(f)};requestAnimationFrame(f)},n.endsWith('-p'));
await p.goto('http://localhost:8099/'+n+'.html#s6');await p.waitForTimeout(1000);await p.tap('#go');const t0=Date.now(),f0=await p.evaluate(()=>window.__raf);await p.waitForTimeout(5000);
const r=await p.evaluate(()=>{const g=document.createElement('canvas').getContext('webgl2'),e=g&&g.getExtension('WEBGL_debug_renderer_info');return{cls:document.body.className,frames:window.__fr,badFrames:window.__bad||0,badPixels:window.__px||0,gpu:g&&g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER),raf:window.__raf,ac:typeof AudioContext}});console.log(n,JSON.stringify(r),'fps',((r.raf-f0)/((Date.now()-t0)/1000)).toFixed(1));
const s=await p.screenshot({type:'jpeg',quality:45,scale:'css'});console.log('IMG '+n+' '+s.toString('base64'));await c.close()}
await b.close();srv.close();
