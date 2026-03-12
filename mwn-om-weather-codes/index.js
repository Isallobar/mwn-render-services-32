const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3479;
const WMO={0:'Clear',1:'Mainly clear',2:'Partly cloudy',3:'Overcast',45:'Fog',48:'Rime fog',51:'Light drizzle',53:'Moderate drizzle',55:'Dense drizzle',56:'Light freezing drizzle',57:'Dense freezing drizzle',61:'Slight rain',63:'Moderate rain',65:'Heavy rain',66:'Light freezing rain',67:'Heavy freezing rain',71:'Slight snow',73:'Moderate snow',75:'Heavy snow',77:'Snow grains',80:'Slight showers',81:'Moderate showers',82:'Violent showers',85:'Slight snow showers',86:'Heavy snow showers',95:'Thunderstorm',96:'T-storm w/ slight hail',99:'T-storm w/ heavy hail'};
cache={wmo_codes:WMO,_mwn_label:'WMO Weather Code Interpreter'};
a.get('/',(q,r)=>r.json(cache));a.get('/decode/:code',(q,r)=>{const c=parseInt(q.params.code);r.json({code:c,description:WMO[c]||'Unknown'});});
a.get('/status',(q,r)=>r.json({service:'mwn-om-weather-codes',status:'ok'}));
a.listen(P,()=>console.log('mwn-om-weather-codes on '+P));
