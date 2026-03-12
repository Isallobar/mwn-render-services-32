const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3478;
cache={stations:{iad:'72403',wal:'72402',pit:'72520',buf:'72528'},
url_template:'https://www.spc.noaa.gov/exper/soundings/LATEST/STATION.gif',
iad_latest:'https://www.spc.noaa.gov/exper/soundings/LATEST/72403.gif',
wal_latest:'https://www.spc.noaa.gov/exper/soundings/LATEST/72402.gif',
_mwn_label:'Upper Air Soundings'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-conus-soundings',status:'ok'}));
a.listen(P,()=>console.log('mwn-conus-soundings on '+P));
