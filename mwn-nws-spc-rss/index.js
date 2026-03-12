const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3460;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://www.spc.noaa.gov/products/spcwwrss.xml',{cache:'no-store'});
cache=r.ok?{xml:await r.text(),_mwn_label:'SPC Watch/Warning RSS'}:{};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,120000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-nws-spc-rss',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-spc-rss on '+P));
