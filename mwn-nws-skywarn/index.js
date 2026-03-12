const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3468;const H={'User-Agent':'MWN/1.0'};
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://api.weather.gov/products/types/PNS/locations/LWX',{headers:H,cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const items=d['@graph']?.slice(0,5)||[];const results=[];
for(const item of items){try{const r2=await fetch(item['@id'],{headers:H});if(r2.ok){const t=await r2.json();results.push({id:t.id,issued:t.issuanceTime,text:t.productText?.substring(0,3000)});}}catch(e){}}
cache=results;lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-nws-skywarn',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-skywarn on '+P));
