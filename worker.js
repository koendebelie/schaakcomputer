// Het brein rekent hier, apart van het bord, zodat het scherm niet bevriest.
importScripts('engine.js');
const maak=d=>new Positie(d.b,d.kant,d.rok,d.ep,d.half,d.nr);
onmessage=e=>{
  const d=e.data,br=new Brein();
  if(d.type==='denk'){const r=br.denk(maak(d.pos),d.ms,d.max,d.ruis);postMessage({type:'denk',id:d.id,...r});return}
  if(d.type==='analyse'){ // hoe goed was de zet van de speler?
    const voor=maak(d.pos);
    const best=br.denk(voor,d.ms,20,0);
    const na=voor.speel(d.zet);
    const antw=new Brein().denk(na,d.ms,Math.max(1,best.diepte-1),0);
    postMessage({type:'analyse',id:d.id,beste:best.zet,besteScore:best.score,gespeeld:-antw.score});
  }
};
