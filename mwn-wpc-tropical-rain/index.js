const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3476;
cache={products:{
tropical_qpf:'https://www.wpc.ncep.noaa.gov/tropical/rain/tcs_rain.html',
tropical_discussion:'https://www.wpc.ncep.noaa.gov/tropical/rain/tcsdiscuss.shtml',
tropical_fcst:'https://www.wpc.ncep.noaa.gov/tropical/rain/tcqpf.shtml'},
_mwn_label:'WPC Tropical Rainfall'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-wpc-tropical-rain',status:'ok'}));
a.listen(P,()=>console.log('mwn-wpc-tropical-rain on '+P));
