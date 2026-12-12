const {Positie}=require('./engine.js');
function perft(p,d){if(d===0)return 1;let n=0;for(const z of p.legaal())n+=perft(p.speel(z),d-1);return n}
const tests=[
['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',[20,400,8902,197281]],
['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',[48,2039,97862]],
['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',[14,191,2812,43238]],
['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1',[6,264,9467]],
['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8',[44,1486,62379]],
];
let ok=true;
for(const [f,v] of tests){const p=Positie.vanFEN(f);v.forEach((x,i)=>{const t=Date.now();const r=perft(p,i+1);const good=r===x;if(!good)ok=false;console.log((good?'OK  ':'FOUT'),'diepte',i+1,r,'verwacht',x,(Date.now()-t)+'ms')})}
console.log(ok?'ALLES JUIST':'ER ZIJN FOUTEN');
