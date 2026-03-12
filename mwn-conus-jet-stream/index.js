const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3467;
cache={products:{
jet_300mb:'https://www.spc.noaa.gov/exper/mesoanalysis/new/300mb.gif',
jet_250mb:'https://www.spc.noaa.gov/exper/mesoanalysis/new/250mb.gif',
jet_500mb:'https://www.spc.noaa.gov/exper/mesoanalysis/new/500mb.gif',
jet_850mb:'https://www.spc.noaa.gov/exper/mesoanalysis/new/850mb.gif',
tropopause:'https://www.spc.noaa.gov/exper/mesoanalysis/new/ttop.gif',
upper_air:'https://www.spc.noaa.gov/obswx/maps/'},
_mwn_label:'Jet Stream/Upper Air Analysis'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-conus-jet-stream',status:'ok'}));
a.listen(P,()=>console.log('mwn-conus-jet-stream on '+P));
