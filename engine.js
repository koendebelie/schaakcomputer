// ===== Schaakcomputer van Claude - zelf geschreven, geen bibliotheken =====
// Bord: 10x12 "mailbox". Veld = 21 + kolom + 10*rij (rij 0 = rij 8 bovenaan).
const OFF=' ',LEEG='.';
const N=-10,S=10,E=1,Wd=-1;
const PAARD=[-21,-19,-12,-8,8,12,19,21];
const LOPER=[-11,-9,9,11],TOREN=[-10,-1,1,10],ALLE=[...LOPER,...TOREN];
const WAARDE={P:100,N:320,B:330,R:500,Q:900,K:0};
function sqv(r,c){return 21+c+10*r}
function isWit(p){return p>='A'&&p<='Z'}
function isZwart(p){return p>='a'&&p<='z'}
function eigen(p,kant){return kant==='w'?isWit(p):isZwart(p)}
function vijand(p,kant){return kant==='w'?isZwart(p):isWit(p)}
const FL='abcdefgh';
function naam(s){const r=Math.floor((s-21)/10),c=(s-21)%10;return FL[c]+(8-r)}
function vanNaam(n){return sqv(8-(+n[1]),FL.indexOf(n[0]))}

class Positie{
  constructor(bord,kant,rokade,ep,half,nr){this.b=bord;this.kant=kant;this.rok=rokade;this.ep=ep;this.half=half;this.nr=nr}
  static vanFEN(f){
    const [plaats,kant,rok,ep,half,nr]=f.split(' ');
    const b=Array(120).fill(OFF);
    const rijen=plaats.split('/');
    for(let r=0;r<8;r++){let c=0;for(const ch of rijen[r]){if(/\d/.test(ch)){for(let i=0;i<+ch;i++)b[sqv(r,c++)]=LEEG}else b[sqv(r,c++)]=ch}}
    return new Positie(b,kant,rok==='-'?'':rok,ep==='-'?null:vanNaam(ep),+(half||0),+(nr||1));
  }
  sleutel(){return this.b.join('')+this.kant+this.rok+(this.ep||'')}
  koning(kant){const k=kant==='w'?'K':'k';return this.b.indexOf(k)}
  // wordt veld s aangevallen door kleur 'door'?
  aangevallen(s,door){
    const b=this.b,w=door==='w';
    if(w){if(b[s+9]==='P'||b[s+11]==='P')return true}else{if(b[s-9]==='p'||b[s-11]==='p')return true}
    const Pd=w?'N':'n',Kg=w?'K':'k',Lp=w?'B':'b',Tr=w?'R':'r',Dm=w?'Q':'q';
    for(const d of PAARD)if(b[s+d]===Pd)return true;
    for(const d of ALLE)if(b[s+d]===Kg)return true;
    for(const d of LOPER){let t=s+d;while(b[t]===LEEG)t+=d;if(b[t]===Lp||b[t]===Dm)return true}
    for(const d of TOREN){let t=s+d;while(b[t]===LEEG)t+=d;if(b[t]===Tr||b[t]===Dm)return true}
    return false;
  }
  inSchaak(){return this.aangevallen(this.koning(this.kant),this.kant==='w'?'b':'w')}
  // alle zetten (nog zonder te kijken of eigen koning schaak staat)
  pseudo(enkelSlagen=false){
    const z=[],b=this.b,k=this.kant,w=k==='w',tegen=w?'b':'w';
    for(let s=21;s<99;s++){
      const p=b[s];if(p===OFF||p===LEEG||!eigen(p,k))continue;
      const t=p.toUpperCase();
      if(t==='P'){
        const vooruit=w?N:S,start=w?(s>=81&&s<=88):(s>=31&&s<=38),laatste=w?(x=>x<=28):(x=>x>=91);
        const voeg=(van,naar)=>{if(laatste(naar)){for(const pr of 'QRBN')z.push([van,naar,w?pr:pr.toLowerCase()])}else z.push([van,naar,''])};
        if(!enkelSlagen&&b[s+vooruit]===LEEG){voeg(s,s+vooruit);if(start&&b[s+2*vooruit]===LEEG)z.push([s,s+2*vooruit,''])}
        for(const d of [vooruit-1,vooruit+1]){const q=s+d;if(vijand(b[q],k)||q===this.ep)voeg(s,q)}
        if(enkelSlagen&&b[s+vooruit]===LEEG&&laatste(s+vooruit))voeg(s,s+vooruit);
      }else if(t==='N'||t==='K'){
        for(const d of (t==='N'?PAARD:ALLE)){const q=s+d;if(b[q]===OFF||eigen(b[q],k))continue;if(enkelSlagen&&b[q]===LEEG)continue;z.push([s,q,''])}
      }else{
        const ds=t==='B'?LOPER:t==='R'?TOREN:ALLE;
        for(const d of ds){let q=s+d;while(b[q]!==OFF){if(eigen(b[q],k))break;if(b[q]!==LEEG){z.push([s,q,'']);break}if(!enkelSlagen)z.push([s,q,'']);q+=d}}
      }
    }
    if(!enkelSlagen){ // rokade
      if(w&&b[95]==='K'){
        if(this.rok.includes('K')&&b[96]===LEEG&&b[97]===LEEG&&b[98]==='R'&&!this.aangevallen(95,tegen)&&!this.aangevallen(96,tegen)&&!this.aangevallen(97,tegen))z.push([95,97,'']);
        if(this.rok.includes('Q')&&b[94]===LEEG&&b[93]===LEEG&&b[92]===LEEG&&b[91]==='R'&&!this.aangevallen(95,tegen)&&!this.aangevallen(94,tegen)&&!this.aangevallen(93,tegen))z.push([95,93,'']);
      }
      if(!w&&b[25]==='k'){
        if(this.rok.includes('k')&&b[26]===LEEG&&b[27]===LEEG&&b[28]==='r'&&!this.aangevallen(25,tegen)&&!this.aangevallen(26,tegen)&&!this.aangevallen(27,tegen))z.push([25,27,'']);
        if(this.rok.includes('q')&&b[24]===LEEG&&b[23]===LEEG&&b[22]===LEEG&&b[21]==='r'&&!this.aangevallen(25,tegen)&&!this.aangevallen(24,tegen)&&!this.aangevallen(23,tegen))z.push([25,23,'']);
      }
    }
    return z;
  }
  speel([van,naar,promo]){
    const b=this.b.slice(),p=b[van],t=p.toUpperCase(),w=this.kant==='w';
    let ep=null,half=this.half+1;
    if(t==='P'||b[naar]!==LEEG)half=0;
    if(t==='P'&&naar===this.ep)b[naar+(w?S:N)]=LEEG;          // en passant
    if(t==='P'&&Math.abs(naar-van)===20)ep=(van+naar)/2;        // dubbele pionzet
    if(t==='K'&&Math.abs(naar-van)===2){                         // rokade: toren mee
      if(naar===97){b[98]=LEEG;b[96]='R'}if(naar===93){b[91]=LEEG;b[94]='R'}
      if(naar===27){b[28]=LEEG;b[26]='r'}if(naar===23){b[21]=LEEG;b[24]='r'}
    }
    b[naar]=promo||p;b[van]=LEEG;
    let rok=this.rok;
    const weg=(ch)=>{rok=rok.replace(ch,'')};
    if(van===95||naar===95){weg('K');weg('Q')}if(van===25||naar===25){weg('k');weg('q')}
    if(van===98||naar===98)weg('K');if(van===91||naar===91)weg('Q');
    if(van===28||naar===28)weg('k');if(van===21||naar===21)weg('q');
    return new Positie(b,w?'b':'w',rok,ep,half,this.nr+(w?0:1));
  }
  legaal(enkelSlagen=false){
    const uit=[];for(const z of this.pseudo(enkelSlagen)){const n=this.speel(z);if(!n.aangevallen(n.koning(this.kant),n.kant))uit.push(z)}return uit;
  }
  onvoldoendeMateriaal(){
    const st=this.b.filter(p=>p!==OFF&&p!==LEEG&&p.toUpperCase()!=='K');
    if(st.length===0)return true;
    if(st.length===1&&'NBnb'.includes(st[0]))return true;
    return false;
  }
  san(z,alle,NL){ // notatie zoals e4, Pf3, Lxe5 ... (letters per taal)
    const [van,naar,promo]=z,p=this.b[van],t=p.toUpperCase(),slag=this.b[naar]!==LEEG||(t==='P'&&naar===this.ep);
    NL=NL||{N:'P',B:'L',R:'T',Q:'D',K:'K'};
    let s='';
    if(t==='K'&&Math.abs(naar-van)===2)s=naar%10===7?'O-O':'O-O-O';
    else if(t==='P'){s=(slag?naam(van)[0]+'x':'')+naam(naar)+(promo?'='+NL[promo.toUpperCase()]:'')}
    else{
      s=NL[t];
      const anderen=alle.filter(a=>a[1]===naar&&a[0]!==van&&this.b[a[0]]===p);
      if(anderen.length){if(anderen.every(a=>a[0]%10!==van%10))s+=naam(van)[0];else if(anderen.every(a=>Math.floor(a[0]/10)!==Math.floor(van/10)))s+=naam(van)[1];else s+=naam(van)}
      s+=(slag?'x':'')+naam(naar);
    }
    const n=this.speel(z);if(n.inSchaak())s+=n.legaal().length?'+':'#';
    return s;
  }
}

// ===== Het brein =====
const PST={
P:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
N:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
B:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
R:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
Q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
K:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
KE:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]};
function evaluatie(pos){ // vanuit de kant die aan zet is
  let s=0,mat=0;const b=pos.b;
  for(let s2=21;s2<99;s2++){const p=b[s2];if(p!==OFF&&p!==LEEG&&p.toUpperCase()!=='K'&&p.toUpperCase()!=='P')mat+=WAARDE[p.toUpperCase()]}
  const eindspel=mat<=1600;
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const p=b[sqv(r,c)];if(p===LEEG)continue;const t=p.toUpperCase();
    const i=isWit(p)?r*8+c:(7-r)*8+c;
    const v=WAARDE[t]+((t==='K'&&eindspel)?PST.KE[i]:PST[t][i]);
    s+=isWit(p)?v:-v;
  }
  return pos.kant==='w'?s:-s;
}
function ordeWaarde(pos,z){const d=pos.b[z[1]];let v=0;if(d!==LEEG)v=10*WAARDE[d.toUpperCase()]-WAARDE[pos.b[z[0]].toUpperCase()]+10000;if(z[2])v+=8000;return v}
function orden(pos,zetten,beste){return zetten.map(z=>[z,(beste&&z[0]===beste[0]&&z[1]===beste[1]&&z[2]===beste[2])?1e9:ordeWaarde(pos,z)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
const MAT=100000;
class Brein{
  constructor(){this.knopen=0;this.stop=false}
  rustig(pos,a,b,diepte){ // alleen slagen uitrekenen, zodat hij geen stukken weggeeft
    this.knopen++;
    const sp=evaluatie(pos);if(sp>=b)return b;if(sp>a)a=sp;if(diepte>6)return a;
    for(const z of orden(pos,pos.legaal(true))){const v=-this.rustig(pos.speel(z),-b,-a,diepte+1);if(v>=b)return b;if(v>a)a=v}
    return a;
  }
  zoek(pos,d,a,b,ply){
    this.knopen++;
    if((this.knopen&1023)===0&&Date.now()>this.einde)this.stop=true;
    if(this.stop)return 0;
    if(pos.half>=100)return 0;
    const zetten=pos.legaal();
    if(!zetten.length)return pos.inSchaak()?-MAT+ply:0;
    if(d<=0)return this.rustig(pos,a,b,0);
    for(const z of orden(pos,zetten)){const v=-this.zoek(pos.speel(z),d-1,-b,-a,ply+1);if(v>=b)return b;if(v>a)a=v}
    return a;
  }
  denk(pos,ms,maxDiepte=20,ruis=0){
    this.einde=Date.now()+ms;this.stop=false;this.knopen=0;
    let alle=pos.legaal(),beste=alle[0],diepte=0,score=0;
    if(!alle.length)return {zet:null,diepte:0,knopen:0,score:pos.inSchaak()?-MAT:0};
    for(let d=1;d<=maxDiepte;d++){
      let a=-Infinity,best=null;
      for(const z of orden(pos,alle,beste)){
        const v=-this.zoek(pos.speel(z),d-1,-Infinity,-a,1)+(ruis?Math.random()*ruis-ruis/2:0);
        if(this.stop)break;
        if(v>a){a=v;best=z}
      }
      if(this.stop&&d>1)break;
      if(best){beste=best;diepte=d;score=a}
      if(a>MAT-100)break;
      if(Date.now()>this.einde)break;
    }
    return {zet:beste,diepte,knopen:this.knopen,score};
  }
}
if(typeof module!=='undefined')module.exports={Positie,Brein,naam,vanNaam,evaluatie,WAARDE};
