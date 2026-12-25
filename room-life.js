// Clock and daylight are tied to Barra Mansa, independent of the visitor's timezone.
const ROOM_ZONE='America/Sao_Paulo';
const ROOM_LAT=-22.54,ROOM_LNG=-44.17;
const roomClockFormat=new Intl.DateTimeFormat('pt-BR',{timeZone:ROOM_ZONE,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function roomSunAltitude(date){
 const d=new Date(date),y=d.getUTCFullYear();
 const day=1+Math.floor((Date.UTC(y,d.getUTCMonth(),d.getUTCDate())-Date.UTC(y,0,1))/86400000);
 const utc=d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600;
 const fraction=2*Math.PI/(y%4===0&&(y%100!==0||y%400===0)?366:365)*(day-1+(utc-12)/24);
 const equation=229.18*(0.000075+0.001868*Math.cos(fraction)-0.032077*Math.sin(fraction)-0.014615*Math.cos(2*fraction)-0.040849*Math.sin(2*fraction));
 const decl=.006918-.399912*Math.cos(fraction)+.070257*Math.sin(fraction)-.006758*Math.cos(2*fraction)+.000907*Math.sin(2*fraction)-.002697*Math.cos(3*fraction)+.00148*Math.sin(3*fraction);
 const solarMinutes=((utc*60+equation+4*ROOM_LNG)%1440+1440)%1440;
 const h=(solarMinutes/4-180)*Math.PI/180,lat=ROOM_LAT*Math.PI/180;
 return Math.asin(Math.sin(lat)*Math.sin(decl)+Math.cos(lat)*Math.cos(decl)*Math.cos(h))*180/Math.PI;
}
function roomLifeState(date=new Date()){
 const parts=Object.fromEntries(roomClockFormat.formatToParts(date).map(x=>[x.type,x.value]));
 const hour=Number(parts.hour),altitude=roomSunAltitude(date);
 const day=altitude>=-.833,twilight=altitude<8&&altitude>=-.833;
 const moment=hour<6?'sleep':hour<8?'stretch':hour<11?'coffee':hour<16?'play':hour<20?'read':'cuddle';
 return {clock:parts.hour+':'+parts.minute,hour,day,twilight,moment,altitude};
}
if(typeof module!=='undefined')module.exports={roomSunAltitude,roomLifeState};
