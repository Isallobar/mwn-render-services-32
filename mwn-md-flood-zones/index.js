const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3471;
cache={gis:{flood_hazard:'https://geodata.md.gov/imap/rest/services/Hydrology/MD_FloodHazardAreas/MapServer',
fema_nfhl:'https://hazards.fema.gov/gis/nfhl/rest/services/public/NFHL/MapServer',
nfhl_query:'https://hazards.fema.gov/gis/nfhl/rest/services/public/NFHL/MapServer/28/query?where=DFIRM_ID+LIKE+%2724%25%27&outFields=*&f=json&resultRecordCount=10'},
_mwn_label:'MD Flood Zone Maps'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-md-flood-zones',status:'ok'}));
a.listen(P,()=>console.log('mwn-md-flood-zones on '+P));
