const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3474;
cache={products:{day3_otlk:'https://www.spc.noaa.gov/products/outlook/day3otlk.gif',
day3_prob:'https://www.spc.noaa.gov/products/outlook/day3prob.gif'},
_mwn_label:'SPC Day 3 Outlook'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-spc-day3-outlook',status:'ok'}));
a.listen(P,()=>console.log('mwn-spc-day3-outlook on '+P));
