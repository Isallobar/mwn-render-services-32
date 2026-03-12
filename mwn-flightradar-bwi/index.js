const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3465;
cache={feeds:{
bwi:'https://www.flightradar24.com/data/airports/bwi',
dca:'https://www.flightradar24.com/data/airports/dca',
iad:'https://www.flightradar24.com/data/airports/iad',
faa_atcscc:'https://www.fly.faa.gov/adv/adv_spt.jsp'},
_mwn_label:'Flight Tracking BWI/DCA/IAD'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-flightradar-bwi',status:'ok'}));
a.listen(P,()=>console.log('mwn-flightradar-bwi on '+P));
