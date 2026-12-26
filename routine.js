/* All times are fixed to Barra Mansa, RJ, wherever the visitor is.
   The solar altitude is calculated locally (no location permission or API). */
const RoomRoutine=(()=>{
 const zone='America/Sao_Paulo',lat=-22.544,lng=-44.171;
 const fmt=new Intl.DateTimeFormat('pt-BR',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const periods=[
  {from:0,to:6,pose:5,label:'Dormindo juntinhas',line:'Boa noite, meu amor.'},
  {from:6,to:9,pose:0,label:'Acordando',line:'Bom dia, amor!' },
  {from:9,to:12,pose:1,label:'Café da manhã',line:'Café com você é melhor.'},
  {from:12,to:17,pose:2,label:'Lendo HQs',line:'Vamos ler mais um capítulo?'},
  {from:17,to:21,pose:3,label:'Jogando juntas',line:'Só mais uma partida!'},
  {from:21,to:24,pose:4,label:'Carinho antes de dormir',line:'Meu lugar favorito é com você.'}
 ];
 const D=Math.PI/180;
 function sunAltitude(date){
   // NOAA fractional-year approximation, using UTC solar time.
   const day=Math.floor((Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate())-Date.UTC(date.getUTCFullYear(),0,1))/86400000)+1;
   const h=date.getUTCHours()+date.getUTCMinutes()/60+date.getUTCSeconds()/3600;
   const g=2*Math.PI/365*(day-1+(h-12)/24);
   const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
   const decl=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
   const ha=((h*60+eq+4*lng)/4-180)*D;
   return Math.asin(Math.sin(lat*D)*Math.sin(decl)+Math.cos(lat*D)*Math.cos(decl)*Math.cos(ha))/D;
 }
 function at(date=new Date()){
   const parts=fmt.formatToParts(date),hour=Number(parts.find(x=>x.type==='hour').value),minute=Number(parts.find(x=>x.type==='minute').value);
   const period=periods.find(x=>hour>=x.from&&hour<x.to)||periods[0],alt=sunAltitude(date);
   const morning=hour<12;
   const sky=alt< -6?'night':alt<-.833?(morning?'dawn':'dusk'):alt<8?(morning?'sunrise':'sunset'):'day';
   return {hour,minute,clock:fmt.format(date),...period,sky,alt,daylight:alt>=-.833};
 }
 return {at,sunAltitude,periods,zone};
})();
