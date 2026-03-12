const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3469;const H={'User-Agent':'MWN/1.0'};
let cache={},lf=null,fc=0,ec=0;
const WFOS=['LWX','PHI','AKQ','RNK','CTP'];
async function poll(){try{for(const wfo of WFOS){try{
const r=await fetch(`https://api.weather.gov/products/types/HWO/locations/${wfo}`,{headers:H,cache:'no-store'});if(!r.ok)continue;
const d=await r.json();const latest=d['@graph']?.[0];
if(latest?.['@id']){const r2=await fetch(latest['@id'],{headers:H});if(r2.ok){const t=await r2.json();cache[wfo]={issued:t.issuanceTime,text:t.productText?.substring(0,4000)};}}}catch(e){}}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-nws-hwo-all',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-hwo-all on '+P));
