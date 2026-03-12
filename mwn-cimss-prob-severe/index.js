const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3461;
cache={products:{
prob_severe:'https://cimss.ssec.wisc.edu/severe_conv/pscbrt.html',
latest_conus:'https://cimss.ssec.wisc.edu/severe_conv/training/ProbSevere_CONUS_latest.png',
realtime:'https://cimss.ssec.wisc.edu/severe_conv/'},
_mwn_label:'CIMSS ProbSevere'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-cimss-prob-severe',status:'ok'}));
a.listen(P,()=>console.log('mwn-cimss-prob-severe on '+P));
