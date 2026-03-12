const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3475;
cache={products:{
day4:'https://www.spc.noaa.gov/products/exper/day4-8/day4prob.gif',
day5:'https://www.spc.noaa.gov/products/exper/day4-8/day5prob.gif',
day6:'https://www.spc.noaa.gov/products/exper/day4-8/day6prob.gif',
day7:'https://www.spc.noaa.gov/products/exper/day4-8/day7prob.gif',
day8:'https://www.spc.noaa.gov/products/exper/day4-8/day8prob.gif'},
_mwn_label:'SPC Day 4-8 Outlook'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-spc-day48-outlook',status:'ok'}));
a.listen(P,()=>console.log('mwn-spc-day48-outlook on '+P));
