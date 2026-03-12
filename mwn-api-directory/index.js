const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3480;
const SERVICES=[];for(let p=3001;p<=3480;p++)SERVICES.push(p);
a.get('/',async(q,r)=>{const results=[];const check=q.query.check==='true';
if(check){for(const p of SERVICES){try{const f=await fetch(`http://127.0.0.1:${p}/status`,{signal:AbortSignal.timeout(2000)});
if(f.ok){const d=await f.json();results.push({port:p,name:d.service||'unknown',status:'online'});}else{results.push({port:p,status:'error'});}}catch(e){results.push({port:p,status:'offline'});}}}
r.json({total_services:SERVICES.length,port_range:'3001-3480',online:check?results.filter(r=>r.status==='online').length:'use ?check=true',services:check?results:undefined});});
a.get('/status',(q,r)=>r.json({service:'mwn-api-directory',total:SERVICES.length}));
a.listen(P,()=>console.log('mwn-api-directory on '+P));
