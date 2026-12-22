/* Spiellogik ohne Oberfläche (auch in Node testbar): Rollen, Verteilung, Nacht, Tag, Sieg. */
'use strict';
const ROLES={
 werwolf:{n:'Werwolf',pl:'Werwölfe',team:'wolf',bal:-6,when:'Jede Nacht',k:'Frisst nachts mit dem Rudel eine Person.',t:'Ihr kennt euch untereinander. Einigt euch jede Nacht lautlos auf ein Opfer und gebt euch am Tag als brave Dorfbewohner aus.'},
 dorfbewohner:{n:'Dorfbewohner',pl:'Dorfbewohner',team:'dorf',bal:1,when:'Nie',k:'Sucht am Tag nach den Werwölfen.',t:'Du hast keine besondere Kraft. Hör genau zu, stell Fragen und stimme klug ab.'},
 seherin:{n:'Seherin',team:'dorf',bal:7,when:'Jede Nacht',k:'Sieht jede Nacht die Karte einer Person.',t:'Zeig nachts auf eine Person. Die Spielleitung verrät dir ihre Rolle. Pass auf, dass die Werwölfe dich nicht erkennen.'},
 hexe:{n:'Hexe',team:'dorf',bal:4,when:'Jede Nacht',k:'Hat einen Heiltrank und einen Gifttrank.',t:'Du erfährst, wen die Werwölfe angreifen. Jeden Trank darfst du einmal im Spiel benutzen: einen zum Retten, einen zum Töten.'},
 jaeger:{n:'Jäger',team:'dorf',bal:3,when:'Wenn er stirbt',k:'Nimmt beim Sterben eine Person mit.',t:'Scheidest du aus, darfst du mit deinem letzten Schuss eine andere Person treffen.'},
 amor:{n:'Amor',team:'dorf',bal:-3,when:'Erste Nacht',k:'Verliebt zwei Personen ineinander.',t:'Wähle in der ersten Nacht zwei Personen, auch dich selbst. Stirbt eine, stirbt die andere mit.'},
 leibwaechter:{n:'Leibwächter',team:'dorf',bal:3,when:'Jede Nacht',k:'Schützt nachts eine Person vor den Werwölfen.',t:'Wähle jede Nacht eine Person, auch dich selbst. Zweimal hintereinander dieselbe geht nicht.'},
 maedchen:{n:'Kleines Mädchen',team:'dorf',bal:2,when:'Bei den Werwölfen',k:'Darf nachts heimlich blinzeln.',t:'Während die Werwölfe wach sind, darfst du vorsichtig blinzeln. Lass dich nicht erwischen.'},
 alte:{n:'Der Alte',team:'dorf',bal:1,when:'Nie',k:'Überlebt den ersten Angriff der Werwölfe.',t:'Der erste Angriff der Werwölfe schadet dir nicht. Tötet dich aber das Dorf, verlieren alle Dorf-Sonderrollen ihre Kräfte.'},
 dieb:{n:'Dieb',team:'dorf',bal:-1,when:'Erste Nacht',k:'Darf seine Karte gegen eine von zweien tauschen.',t:'In der ersten Nacht siehst du zwei übrige Karten. Du darfst eine davon nehmen. Sind beide Werwölfe, musst du tauschen.'},
 floetenspieler:{n:'Flötenspieler',team:'solo',bal:-2,when:'Jede Nacht',k:'Verzaubert jede Nacht zwei Personen.',t:'Du spielst allein. Du gewinnst, sobald alle anderen Lebenden verzaubert sind.'},
 suendenbock:{n:'Sündenbock',team:'dorf',bal:-1,when:'Bei Gleichstand',k:'Stirbt, wenn die Abstimmung unentschieden ist.',t:'Bei Gleichstand trifft es dich. Dafür bestimmst du, wer am nächsten Tag abstimmen darf.'},
 dorfdepp:{n:'Dorfdepp',team:'dorf',bal:1,when:'Nie',k:'Überlebt eine Verurteilung.',t:'Verurteilt dich das Dorf, erkennt es seinen Irrtum: Du lebst weiter, darfst aber nicht mehr abstimmen.'},
 hauptmann:{n:'Hauptmann',team:'amt',bal:0,when:'Wahl am ersten Tag',k:'Seine Stimme zählt doppelt.',t:'Das ist ein Amt zusätzlich zur eigenen Rolle. Das Dorf wählt es am ersten Tag. Beim Sterben bestimmt der Hauptmann einen Nachfolger.'}
};
const TEAM={wolf:'Werwölfe',dorf:'Dorf',solo:'Einzelgänger',amt:'Amt'};
/* Reihenfolge = Vorrang, falls nicht alle eingeschalteten Rollen Platz haben */
const PRIO=['seherin','hexe','jaeger','amor','leibwaechter','maedchen','alte','dieb','floetenspieler','suendenbock','dorfdepp'];
const ORDER=['dieb','amor','liebe','seherin','leibwaechter','werwolf','hexe','floetenspieler','zauber'];
const MIN=5,MAX=40;
let rnd=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]/4294967296};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wolfN=n=>n<9?1:n<12?2:n<16?3:n<24?4:n<30?5:n<35?6:7;
const wolfMax=n=>Math.max(1,Math.floor((n-1)/2));
function mix(n,on,ws){
  const W=Math.min(ws||wolfN(n),wolfMax(n)),free=Math.max(0,n-W),want=PRIO.filter(r=>on[r]),use=want.slice(0,free),V=free-use.length;
  return{W,V,use,drop:want.slice(free),bal:-6*W+V+use.reduce((s,r)=>s+ROLES[r].bal,0)};
}
const balTxt=b=>b>4?'Vorteil Dorf':b<-4?'Vorteil Werwölfe':'Ausgeglichen';
/* Rollen passend zur Gruppengröße: Summe nahe 0, bei gleicher Güte lieber mehr Abwechslung */
function suggest(n){
  const pool=PRIO.filter(r=>r!=='seherin'&&(n>=10||!['dieb','floetenspieler'].includes(r)));let best=null,bs=1e9;
  for(let m=0;m<1<<pool.length;m++){
    const on={seherin:true};pool.forEach((r,i)=>{if(m>>i&1)on[r]=true});
    const c=Object.keys(on).length;if(c>Math.max(2,Math.floor((n-wolfN(n))*.75)))continue;
    const s=Math.abs(mix(n,on).bal)-c*.2+rnd()*1.2;if(s<bs){bs=s;best=on}
  }
  return best;
}
const P=(G,id)=>G.players.find(p=>p.id===id);
const alive=G=>G.players.filter(p=>p.a);
const withRole=(G,r)=>G.players.filter(p=>p.r===r);
function newGame(players,on,ws,reveal){
  const n=players.length,m=mix(n,on,ws);
  let deck=[...Array(m.W).fill('werwolf'),...m.use,...Array(m.V).fill('dorfbewohner')],extra=[];
  if(m.use.includes('dieb')){
    const rest=shuffle([...deck.filter(r=>r!=='dieb'),'dorfbewohner','dorfbewohner']);
    do{extra=shuffle(rest).slice(0,2)}while(extra.filter(r=>r==='werwolf').length>=m.W);
    extra.forEach(r=>rest.splice(rest.indexOf(r),1));deck=['dieb',...rest];
  }
  deck=shuffle(deck);
  return{phase:'karten',round:0,reveal:reveal!==false,cap:null,wantCap:!!on.hauptmann,capDone:false,nop:false,lastProt:null,hx:{heal:true,gift:true},alteHit:false,
    extra,step:-1,stage:0,nt:{},res:null,pend:[],sub:'',vote:null,voteN:0,onlyVote:null,win:null,
    players:players.map((p,i)=>({id:p.id,uid:p.uid||'',n:p.n,a:true,r:deck[i],r0:deck[i],love:false,ch:false,nv:false}))};
}
/* ---------- Nacht ---------- */
const VILLAGE=['seherin','leibwaechter','hexe'];
const called=(G,r)=>withRole(G,r).some(p=>p.a)||(!G.reveal&&withRole(G,r).length>0);
function valid(G,s){
  if(s==='dieb'||s==='amor')return G.round===1&&withRole(G,s).length>0;
  if(s==='liebe')return G.round===1&&G.players.some(p=>p.love);
  if(s==='zauber')return withRole(G,'floetenspieler').some(p=>p.a)&&alive(G).some(p=>p.ch);
  if(VILLAGE.includes(s))return called(G,s)&&(!G.nop||!G.reveal);
  return called(G,s);
}
const stepKey=G=>ORDER[G.step];
/* Rolle ist tot oder ohne Kraft: nur zum Schein aufrufen, damit niemand Rückschlüsse zieht */
const ghost=G=>{const s=stepKey(G);if(s==='liebe'||s==='zauber')return false;return!withRole(G,s).some(p=>p.a)||(G.nop&&VILLAGE.includes(s))};
function startNight(G){G.phase='nacht';G.round++;G.nt={prot:null,wolf:null,heal:false,gift:null,see:null};G.res=null;G.vote=null;G.step=-1;return nextStep(G)}
function nextStep(G){
  do{G.step++}while(G.step<ORDER.length&&!valid(G,ORDER[G.step]));
  G.stage=0;if(G.step>=ORDER.length)dawn(G);return G;
}
/* Wie viele Personen dürfen gewählt werden und welche? */
function choice(G){
  const s=stepKey(G),A=alive(G),me=withRole(G,s).map(p=>p.id);
  if(ghost(G))return{min:0,max:0,list:[]};
  if(s==='amor')return{min:2,max:2,list:A};
  if(s==='seherin')return{min:1,max:1,list:A.filter(p=>!me.includes(p.id))};
  if(s==='leibwaechter')return{min:1,max:1,list:A.filter(p=>p.id!==G.lastProt)};
  if(s==='werwolf')return{min:0,max:1,list:A.filter(p=>p.r!=='werwolf')};
  if(s==='floetenspieler'){const l=A.filter(p=>!p.ch&&!me.includes(p.id));return{min:Math.min(2,l.length),max:Math.min(2,l.length),list:l}}
  return{min:0,max:0,list:[]};
}
function act(G,sel,x){
  const s=stepKey(G);x=x||{};let fx=null;
  if(!ghost(G)){
    if(s==='dieb'&&x.take!=null&&G.extra[x.take]){const d=withRole(G,'dieb')[0];d.r=G.extra[x.take]}
    if(s==='amor')sel.forEach(id=>P(G,id).love=true);
    if(s==='amor')fx={t:'liebe',p:sel};
    if(s==='seherin')G.nt.see=sel[0];
    if(s==='leibwaechter'){G.nt.prot=sel[0];G.lastProt=sel[0]}
    if(s==='werwolf'){G.nt.wolf=sel[0]||null;if(sel[0])fx={t:G.nt.prot===sel[0]?'schutz':'biss',p:sel}}
    if(s==='hexe'){
      if(x.heal&&G.hx.heal&&G.nt.wolf){G.nt.heal=true;G.hx.heal=false;fx={t:'heil',p:[G.nt.wolf]}}
      if(x.gift&&G.hx.gift&&P(G,x.gift)&&P(G,x.gift).a){G.nt.gift=x.gift;G.hx.gift=false;fx=fx||{t:'gift',p:[x.gift]}}
    }
    if(s==='floetenspieler')sel.forEach(id=>P(G,id).ch=true);
  }
  if(s==='leibwaechter'&&ghost(G))G.lastProt=null;
  nextStep(G);return fx;
}
/* Tod mit Folgen: Liebespaar, Jäger, Hauptmann, Der Alte */
function kill(G,id,c,out){
  const p=P(G,id);if(!p||!p.a)return;
  p.a=false;out.push({p:id,c});
  if(p.r==='alte'&&['dorf','gift','jaeger'].includes(c))G.nop=true;
  if(p.r==='jaeger'&&!G.nop)G.pend.push({t:'jaeger',p:id});
  if(G.cap===id)G.pend.push({t:'hauptmann',p:id});
  if(p.love)G.players.filter(q=>q.love&&q.a).forEach(q=>kill(G,q.id,'liebe',out));
}
function dawn(G){
  const N=G.nt,D=[],S=[];G.pend=[];
  if(N.wolf){
    const w=P(G,N.wolf);
    if(N.prot===N.wolf)S.push({p:N.wolf,by:'schutz'});
    else if(N.heal)S.push({p:N.wolf,by:'heil'});
    else if(w.r==='alte'&&!G.alteHit&&!G.nop){G.alteHit=true;S.push({p:N.wolf,by:'alte'})}
    else kill(G,N.wolf,'wolf',D);
  }
  if(N.gift)kill(G,N.gift,'gift',D);
  G.phase='ergebnis';G.res={when:'morgen',deaths:D,saved:S,shown:false,note:''};
}
/* ---------- Folgen abarbeiten ---------- */
function cleanPend(G){G.pend=G.pend.filter(x=>x.t==='hauptmann'?alive(G).length>0:x.t==='jaeger'?alive(G).length>0:alive(G).length>0)}
function doPend(G,sel){
  const x=G.pend.shift();if(!x)return;
  if(x.t==='jaeger'&&sel[0])kill(G,sel[0],'jaeger',G.res.deaths);
  if(x.t==='hauptmann')G.cap=sel[0]||null;
  if(x.t==='suendenbock')G.onlyVote=sel.slice();
  /* Nachfolger kann durch spätere Folgen selbst gestorben sein */
  if(G.cap&&!P(G,G.cap).a&&!G.pend.some(y=>y.t==='hauptmann'))G.pend.push({t:'hauptmann',p:G.cap});
  cleanPend(G);
}
function winner(G){
  const A=alive(G),W=A.filter(p=>p.r==='werwolf'),F=A.find(p=>p.r==='floetenspieler');
  if(!A.length)return'niemand';
  if(A.length===2&&A.every(p=>p.love)&&W.length===1)return'liebe';
  if(F&&A.length>1&&A.every(p=>p===F||p.ch))return'floetenspieler';
  if(!W.length)return'dorf';
  if(W.length===A.length)return'wolf';
  return null;
}
const wolvesLead=G=>{const A=alive(G),w=A.filter(p=>p.r==='werwolf').length;return w>0&&w*2>=A.length};
function endGame(G,w){G.phase='ende';G.win=w;G.vote=null}
function goOn(G){
  if(G.pend.length)return;
  const w=winner(G);if(w)return endGame(G,w);
  if(G.res.when==='morgen'){G.phase='tag';G.sub=G.wantCap&&!G.capDone?'wahl':'reden'}
  else startNight(G);
}
/* ---------- Tag ---------- */
function mayVote(G,p){return p.a&&!p.nv&&(!G.onlyVote||G.onlyVote.includes(p.id))}
function openVote(G){G.voteN++;G.sub='stimme';G.vote={id:G.voteN,open:true,hand:{}}}
function tally(G,V){
  const c={};let given=0,can=0;
  G.players.forEach(p=>{if(!mayVote(G,p)||!p.uid)return;can++;const v=V[p.uid];if(!v||!G.vote||v.id!==G.vote.id)return;given++;
    if(v.v!=='-'&&P(G,v.v)&&P(G,v.v).a)c[v.v]=(c[v.v]||0)+(G.cap===p.id?2:1)});
  if(G.vote)for(const k in G.vote.hand)if(G.vote.hand[k]>0)c[k]=(c[k]||0)+G.vote.hand[k];
  const top=Math.max(0,...Object.values(c)),lead=Object.keys(c).filter(k=>c[k]===top&&top>0);
  return{c,given,can,lead};
}
function condemn(G,id,tie){
  const D=[],S=[];G.pend=[];G.vote=null;G.onlyVote=null;let note='';
  const p=id&&P(G,id);
  if(!p)note='Das Dorf hat niemanden verurteilt.';
  else if(p.r==='dorfdepp'&&!p.nv&&!G.nop&&!tie){p.nv=true;p.seen=true;S.push({p:id,by:'depp'});if(G.cap===id)G.cap=null}
  else{
    if(tie&&p.r==='suendenbock')G.pend.push({t:'suendenbock',p:id});
    kill(G,id,tie?'bock':'dorf',D);
    cleanPend(G);
  }
  G.phase='ergebnis';G.sub='';G.res={when:'abend',deaths:D,saved:S,shown:true,note};
}
const bock=G=>G.nop?null:alive(G).find(p=>p.r==='suendenbock')||null;
if(typeof module!=='undefined')module.exports={ROLES,PRIO,ORDER,mix,suggest,newGame,startNight,nextStep,choice,act,stepKey,ghost,doPend,goOn,winner,openVote,tally,condemn,alive,P,withRole,mayVote,bock,wolfN,setRnd:f=>rnd=f};
