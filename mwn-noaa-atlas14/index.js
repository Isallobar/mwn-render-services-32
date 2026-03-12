const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3472;
a.get('/',async(q,r)=>{const lat=q.query.lat||39.29,lon=q.query.lon||-76.61;
try{const url=`https://hdsc.nws.noaa.gov/cgi-bin/hdsc/new/cgi_readH5.py?lat=${lat}&lon=${lon}&type=pf&data=depth&units=english&series=pds`;
const f=await fetch(url);r.json(await f.json());}catch(e){r.status(500).json({error:e.message});}});
a.get('/status',(q,r)=>r.json({service:'mwn-noaa-atlas14',status:'ok',_mwn_label:'NOAA Atlas 14 Precip Freq'}));
a.listen(P,()=>console.log('mwn-noaa-atlas14 on '+P));
