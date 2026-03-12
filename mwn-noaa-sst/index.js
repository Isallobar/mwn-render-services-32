const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3462;
cache={products:{
daily_sst:'https://www.ospo.noaa.gov/Products/ocean/sst/contour/global_small.cf.gif',
anomaly:'https://www.ospo.noaa.gov/Products/ocean/sst/anomaly/global_small.cf.gif',
atlantic:'https://www.ospo.noaa.gov/Products/ocean/sst/contour/natlant_small.cf.gif',
mdt_atlantic:'https://www.ospo.noaa.gov/Products/ocean/sst/anomaly_new/natlant.cf.gif',
chesapeake:'https://coastwatch.noaa.gov/cw_html/Chesapeake.html'},
_mwn_label:'NOAA Sea Surface Temperatures'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-noaa-sst',status:'ok'}));
a.listen(P,()=>console.log('mwn-noaa-sst on '+P));
