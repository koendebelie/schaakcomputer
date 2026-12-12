const {Positie,Brein,naam}=require('./engine.js');
const B=new Brein();
function test(t,f,ms){const p=Positie.vanFEN(f);const r=B.denk(p,ms);console.log(t,':',p.san(r.zet,p.legaal()),'diepte',r.diepte,'knopen',r.knopen)}
test('mat in 1 (Dxf7#)','r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4',1500);
test('mat in 2 (Dxh7+? / Te8#)','6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',1500);
test('sla dame','rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',1500);
test('mat in 2 Dame offer','r1b2k1r/ppp1bppp/8/1B1Q4/5q2/2P5/PPP2PPP/R3R1K1 w - - 1 0',3000);
// zelfspel
let p=Positie.vanFEN('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),zetten=[];
for(let i=0;i<30;i++){const al=p.legaal();if(!al.length)break;const r=B.denk(p,700);zetten.push(p.san(r.zet,al));p=p.speel(r.zet)}
console.log(zetten.join(' '));
