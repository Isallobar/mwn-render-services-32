const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3481;const H={'User-Agent':'MWN/1.0'};
let cache=null,lf=null,fc=0,ec=0;
const GAUGES=['PTOM2','BKDM2','CNWM2','BWIM2','FRPM2'];
async function poll(){try{const results=[];for(const g of GAUGES){try{
const r=await fetch(`https://api.water.noaa.gov/nwps/v1/gauges/${g}`,{headers:H,cache:'no-store'});
if(r.ok)results.push(await r.json());}catch(e){}}
cache=results;lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,900000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-nws-river-obs',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-river-obs on '+P));
