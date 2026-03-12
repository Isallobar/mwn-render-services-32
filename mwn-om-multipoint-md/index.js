const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3463;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const CITIES=[{n:'Baltimore',lat:39.29,lon:-76.61},{n:'Annapolis',lat:38.98,lon:-76.49},{n:'Frederick',lat:39.41,lon:-77.41},{n:'Hagerstown',lat:39.64,lon:-77.72},{n:'Cumberland',lat:39.65,lon:-78.76},{n:'Oakland',lat:39.41,lon:-79.41},{n:'Salisbury',lat:38.36,lon:-75.60},{n:'Ocean City',lat:38.34,lon:-75.08},{n:'Easton',lat:38.77,lon:-76.08},{n:'Cambridge',lat:38.56,lon:-76.08},{n:'La Plata',lat:38.53,lon:-76.97},{n:'Lexington Park',lat:38.27,lon:-76.45},{n:'Columbia',lat:39.20,lon:-76.86},{n:'College Park',lat:38.98,lon:-76.94},{n:'Bel Air',lat:39.54,lon:-76.35},{n:'Westminster',lat:39.58,lon:-76.99},{n:'Elkton',lat:39.61,lon:-75.83},{n:'Rockville',lat:39.08,lon:-77.15},{n:'Waldorf',lat:38.63,lon:-76.89},{n:'Towson',lat:39.40,lon:-76.60}];
async function poll(){try{
const lats=CITIES.map(c=>c.lat).join(',');const lons=CITIES.map(c=>c.lon).join(',');
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=${lats}&longitude=${lons}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York&forecast_days=7&models=gfs_seamless`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({city:CITIES[i]?.n||'Unknown',...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-om-multipoint-md',lastFetch:lf,fetchCount:fc,errorCount:ec,cities:cache?.length||0}));
a.listen(P,()=>console.log('mwn-om-multipoint-md on '+P));
