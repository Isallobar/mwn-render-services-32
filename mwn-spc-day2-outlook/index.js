const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3473;
cache={products:{
day2_otlk:'https://www.spc.noaa.gov/products/outlook/day2otlk.gif',
day2_prob_torn:'https://www.spc.noaa.gov/products/outlook/day2probotlk_torn.gif',
day2_prob_wind:'https://www.spc.noaa.gov/products/outlook/day2probotlk_wind.gif',
day2_prob_hail:'https://www.spc.noaa.gov/products/outlook/day2probotlk_hail.gif'},
_mwn_label:'SPC Day 2 Outlook'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-spc-day2-outlook',status:'ok'}));
a.listen(P,()=>console.log('mwn-spc-day2-outlook on '+P));
