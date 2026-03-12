const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3477;const H={'User-Agent':'MWN/1.0'};
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const r=await fetch('https://api.weather.gov/alerts/active?area=AM&event=Small%20Craft%20Advisory,Gale%20Warning,Storm%20Warning,Special%20Marine%20Warning',{headers:H,cache:'no-store'});
const d=r.ok?await r.json():{features:[]};
cache={alerts:d.features?.slice(0,20)||[],products:{
chesapeake:'https://marine.weather.gov/MapClick.php?lat=38.93&lon=-76.38',
offshore:'https://www.weather.gov/phi/marine'},_mwn_label:'Marine Alerts Full'};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-nws-marine-full',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-marine-full on '+P));
