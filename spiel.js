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
 /* Düsterwald-Erweiterungen */
 grosserwolf:{n:'Großer böser Wolf',set:2,team:'wolf',wolf:1,bal:-9,min:12,when:'Jede Nacht',k:'Frisst eine zweite Person.',t:'Du jagst mit dem Rudel. Solange noch kein Werwolf ausgeschieden ist, wachst du danach allein auf und frisst ein zweites Opfer.'},
 urwolf:{n:'Urwolf',set:2,team:'wolf',wolf:1,bal:-9,min:12,when:'Jede Nacht',k:'Macht einmal aus einem Opfer einen Werwolf.',t:'Du jagst mit dem Rudel. Einmal im Spiel darfst du das Opfer anstecken: Es stirbt nicht, sondern wird selbst zum Werwolf.'},
 weisserwolf:{n:'Weißer Werwolf',set:2,team:'solo',wolf:1,bal:-4,min:12,when:'Jede Nacht',k:'Will als Einziger übrig bleiben.',t:'Du jagst mit dem Rudel, spielst aber für dich allein. Jede zweite Nacht darfst du einen Werwolf töten. Du gewinnst nur, wenn du als Letzter lebst.'},
 wolfshund:{n:'Wolfshund',set:2,team:'wechsel',bal:-2,min:8,when:'Erste Nacht',k:'Wählt: Dorf oder Werwölfe?',t:'In der ersten Nacht entscheidest du dich für immer: Bleibst du beim Dorf oder jagst du mit den Werwölfen?'},
 wildeskind:{n:'Wildes Kind',set:2,team:'wechsel',bal:-2,min:8,when:'Erste Nacht',k:'Wählt ein Vorbild.',t:'Du gehörst zum Dorf, solange dein Vorbild lebt. Stirbt es, wirst du zum Werwolf.'},
 gaukler:{n:'Gaukler',set:2,team:'dorf',bal:3,min:10,when:'Jede Nacht',k:'Leiht sich jede Nacht eine andere Kraft.',t:'Drei besondere Rollen liegen für dich bereit. Jede Nacht darfst du eine davon spielen, danach ist sie verbraucht.'},
 magd:{n:'Ergebene Magd',set:2,team:'dorf',bal:1,min:8,when:'Bei einer Verurteilung',k:'Darf die Rolle eines Verurteilten übernehmen.',t:'Wird jemand verurteilt, darfst du dich melden und seine Rolle heimlich übernehmen. Ab dann spielst du sie weiter. Bist du verliebt, geht das nicht.'},
 reineseele:{n:'Reine Seele',set:2,team:'dorf',bal:3,min:8,when:'Nie',k:'Alle wissen: Sie ist unschuldig.',t:'Du hast keine Kraft, aber das ganze Dorf weiß von Anfang an, dass du kein Werwolf bist.'},
 schwester:{n:'Zwei Schwestern',one:'Schwester',set:2,size:2,team:'dorf',bal:4,min:10,when:'Erste Nacht',k:'Zwei, die sich kennen.',t:'In der ersten Nacht erkennt ihr euch. Ihr wisst also sicher, dass die andere zum Dorf gehört.'},
 bruder:{n:'Drei Brüder',one:'Bruder',set:2,size:3,team:'dorf',bal:7,min:14,when:'Erste Nacht',k:'Drei, die sich kennen.',t:'In der ersten Nacht erkennt ihr euch. Ihr wisst also sicher, dass die anderen beiden zum Dorf gehören.'},
 fuchs:{n:'Fuchs',set:2,team:'dorf',bal:5,min:8,when:'Jede Nacht',k:'Wittert Werwölfe unter drei Nachbarn.',t:'Zeig auf drei Personen, die nebeneinander sitzen. Du erfährst, ob ein Werwolf dabei ist. Ist keiner dabei, verlierst du deine Kraft.'},
 baerenfuehrer:{n:'Bärenführer',set:2,team:'dorf',bal:4,min:8,when:'Am Morgen',k:'Der Bär brummt neben Werwölfen.',t:'Sitzt morgens direkt neben dir ein lebender Werwolf, dann brummt der Bär. Alle hören es.'},
 richter:{n:'Stotternder Richter',set:2,team:'dorf',bal:1,min:8,when:'Erste Nacht',k:'Erzwingt einmal eine zweite Abstimmung.',t:'In der ersten Nacht vereinbarst du mit der Spielleitung ein geheimes Zeichen. Gibst du es am Tag, stimmt das Dorf sofort noch einmal ab.'},
 ritter:{n:'Ritter der rostigen Klinge',set:2,team:'dorf',bal:3,min:8,when:'Wenn er gefressen wird',k:'Vergiftet den nächsten Werwolf.',t:'Fressen dich die Werwölfe, verletzt du den ersten Werwolf links von dir. Er stirbt in der nächsten Nacht.'},
 greis:{n:'Verbitterter Greis',set:2,team:'solo',bal:-2,min:10,when:'Nie',k:'Hasst die andere Hälfte des Dorfes.',t:'Das Dorf wird in Gruppe A und B geteilt. Du gewinnst allein, wenn alle aus der anderen Gruppe ausgeschieden sind und du noch lebst.'},
 engel:{n:'Engel',set:2,team:'solo',bal:-1,min:8,when:'Nie',k:'Will sofort ausscheiden.',t:'Du gewinnst, wenn du in der ersten Nacht stirbst oder am ersten Tag verurteilt wirst. Danach bist du ein normaler Dorfbewohner.'},
 rabe:{n:'Rabe',set:2,team:'dorf',bal:2,min:8,when:'Jede Nacht',k:'Gibt jemandem zwei Stimmen extra.',t:'Zeig nachts auf eine verdächtige Person. Bei der nächsten Abstimmung hat sie schon zwei Stimmen gegen sich.'},
 /* Weitere Rollen (Ultimate Werewolf) */
 auraseherin:{n:'Aura-Seherin',set:3,team:'dorf',bal:3,min:8,when:'Jede Nacht',k:'Spürt besondere Rollen.',t:'Zeig nachts auf eine Person. Du erfährst, ob sie eine besondere Rolle hat, aber nicht, welche.'},
 lehrling:{n:'Seher-Lehrling',set:3,team:'dorf',bal:4,min:8,when:'Nach dem Tod der Seherin',k:'Wird die nächste Seherin.',t:'Stirbt die Seherin, übernimmst du ihre Aufgabe und siehst ab der nächsten Nacht Karten.'},
 ermittler:{n:'Paranormaler Ermittler',set:3,team:'dorf',bal:3,min:8,when:'Jede Nacht, bis benutzt',k:'Prüft einmal drei Nachbarn.',t:'Einmal im Spiel zeigst du auf eine Person. Du erfährst, ob sie oder jemand direkt neben ihr ein Werwolf ist.'},
 priester:{n:'Priester',set:3,team:'dorf',bal:3,min:8,when:'Jede Nacht, bis benutzt',k:'Segnet einmal eine Person.',t:'Einmal im Spiel segnest du eine Person. Der nächste nächtliche Angriff auf sie schlägt fehl.'},
 prinz:{n:'Prinz',set:3,team:'dorf',bal:3,min:8,when:'Nie',k:'Überlebt die erste Verurteilung.',t:'Verurteilt dich das Dorf, zeigst du deine Krone und lebst weiter. Beim zweiten Mal hilft sie nicht mehr.'},
 bursche:{n:'Harter Bursche',set:3,team:'dorf',bal:3,min:8,when:'Nie',k:'Hält eine Nacht länger durch.',t:'Greifen dich die Werwölfe an, stirbst du erst in der Nacht darauf. Einen Tag lang kannst du noch mitreden.'},
 aussaetzige:{n:'Aussätzige',set:3,team:'dorf',bal:3,min:8,when:'Nie',k:'Verdirbt den Werwölfen den Appetit.',t:'Fressen dich die Werwölfe, können sie in der nächsten Nacht niemanden fressen.'},
 maertyrerin:{n:'Märtyrerin',set:3,team:'dorf',bal:3,min:8,when:'Bei einer Verurteilung',k:'Darf sich für andere opfern.',t:'Wird jemand verurteilt, darfst du an seiner Stelle sterben.'},
 vettel:{n:'Alte Vettel',set:3,team:'dorf',bal:1,min:8,when:'Jede Nacht',k:'Schickt jemanden für einen Tag weg.',t:'Zeig nachts auf eine andere Person. Sie macht am nächsten Tag nicht mit und kann nicht verurteilt werden.'},
 beschwoererin:{n:'Beschwörerin',set:3,team:'dorf',bal:1,min:8,when:'Jede Nacht',k:'Lässt jemanden schweigen.',t:'Zeig nachts auf eine Person. Sie darf am nächsten Tag nicht sprechen, aber abstimmen.'},
 unruhe:{n:'Unruhestifterin',set:3,team:'dorf',bal:2,min:8,when:'Jede Nacht, bis benutzt',k:'Sorgt einmal für zwei Verurteilungen.',t:'Einmal im Spiel stiftest du Unruhe. Am nächsten Tag verurteilt das Dorf zwei Personen nacheinander.'},
 geist:{n:'Geist',set:3,team:'dorf',bal:2,min:8,when:'Stirbt in der ersten Nacht',k:'Gibt Hinweise aus dem Jenseits.',t:'Du stirbst in der ersten Nacht. Danach darfst du jeden Tag einen Buchstaben als Hinweis zeigen, aber keine Namen und nicht sprechen.'},
 altermann:{n:'Alter Mann',set:3,team:'dorf',bal:0,min:8,when:'Nie',k:'Seine Zeit läuft ab.',t:'Du stirbst, sobald die Nummer der Nacht größer ist als die Zahl der lebenden Werwölfe. Bei zwei Werwölfen also in Nacht 3.'},
 heisssporn:{n:'Heißsporn',set:3,team:'dorf',bal:1,min:8,when:'Nie',k:'Stimmt immer für eine Verurteilung.',t:'Du musst bei jeder Abstimmung jemanden wählen. Enthalten darfst du dich nicht.'},
 pazifistin:{n:'Pazifistin',set:3,team:'dorf',bal:-1,min:8,when:'Nie',k:'Stimmt nie für eine Verurteilung.',t:'Du musst dich bei jeder Abstimmung enthalten. Verrate den anderen nicht, warum.'},
 lykanthropin:{n:'Lykanthropin',set:3,team:'dorf',bal:-1,min:8,when:'Nie',k:'Sieht für die Seherin wie ein Werwolf aus.',t:'Du gehörst zum Dorf. Schaut die Seherin dich an, sieht sie aber einen Werwolf.'},
 verfluchter:{n:'Verfluchter',set:3,team:'wechsel',bal:-3,min:8,when:'Nie',k:'Wird beim Angriff zum Werwolf.',t:'Du gehörst zum Dorf. Greifen dich die Werwölfe an, stirbst du nicht, sondern wirst einer von ihnen.'},
 doppel:{n:'Doppelgängerin',set:3,team:'wechsel',bal:-2,min:8,when:'Erste Nacht',k:'Übernimmt die Rolle eines Toten.',t:'In der ersten Nacht wählst du eine Person. Stirbt sie in einer Nacht, übernimmst du heimlich ihre Rolle.'},
 trunkenbold:{n:'Trunkenbold',set:3,team:'wechsel',bal:-3,min:8,when:'Dritte Nacht',k:'Erfährt seine Rolle erst später.',t:'Du bist noch nicht ganz wach. In der dritten Nacht erfährst du, wer du wirklich bist. Das kann auch ein Werwolf sein.'},
 guenstling:{n:'Günstling',set:3,team:'wolf',bal:-6,min:10,when:'Erste Nacht',k:'Hilft heimlich den Werwölfen.',t:'Du bist kein Werwolf, gewinnst aber mit ihnen. In der ersten Nacht erfährst du, wer sie sind.'},
 zaubermeisterin:{n:'Zaubermeisterin',set:3,team:'wolf',bal:-3,min:10,when:'Jede Nacht',k:'Sucht die Seherin für die Werwölfe.',t:'Du gewinnst mit den Werwölfen, kennst sie aber nicht. Zeig jede Nacht auf eine Person und erfahre, ob sie die Seherin ist.'},
 wolfsjunges:{n:'Wolfsjunges',set:3,team:'wolf',wolf:1,bal:-8,min:12,when:'Jede Nacht',k:'Sein Tod macht das Rudel wütend.',t:'Du jagst mit dem Rudel. Stirbst du, dürfen die Werwölfe in der nächsten Nacht zwei Personen fressen.'},
 gerber:{n:'Gerber',set:3,team:'solo',bal:-1,min:8,when:'Nie',k:'Will ausscheiden.',t:'Du gewinnst nur, wenn du vor dem Ende ausscheidest. Lass dir nichts anmerken. Das Spiel geht danach für alle weiter.'},
 kult:{n:'Kultführer',set:3,team:'solo',bal:-2,min:10,when:'Jede Nacht',k:'Sammelt Anhänger.',t:'Jede Nacht nimmst du heimlich eine Person in deinen Kult auf. Du gewinnst, wenn alle Lebenden dazugehören.'},
 strolch:{n:'Strolch',set:3,team:'solo',bal:0,min:8,when:'Erste Nacht',k:'Will zwei Personen loswerden.',t:'In der ersten Nacht wählst du zwei Personen. Du gewinnst mit, wenn am Ende beide ausgeschieden sind und du noch lebst.'},
 hauptmann:{n:'Hauptmann',team:'amt',bal:0,when:'Wahl am ersten Tag',k:'Seine Stimme zählt doppelt.',t:'Das ist ein Amt zusätzlich zur eigenen Rolle. Das Dorf wählt es am ersten Tag. Beim Sterben bestimmt der Hauptmann einen Nachfolger.'}
};
const TEAM={wolf:'Werwölfe',dorf:'Dorf',solo:'Einzelgänger',wechsel:'Kann die Seite wechseln',amt:'Amt'};
const isW=r=>!!(ROLES[r]&&ROLES[r].wolf)||r==='werwolf';
/* Reihenfolge = Vorrang, falls nicht alle eingeschalteten Rollen Platz haben */
const BASIS=['seherin','hexe','jaeger','amor','leibwaechter','maedchen','alte','dieb','floetenspieler','suendenbock','dorfdepp'];
const SETS=[['Grundspiel und Neumond',['werwolf','dorfbewohner',...BASIS,'hauptmann']],['Weitere aus Düsterwald',Object.keys(ROLES).filter(r=>ROLES[r].set===2)],['Weitere Rollen',Object.keys(ROLES).filter(r=>ROLES[r].set===3)]];
const PRIO=[...BASIS,...SETS[1][1],...SETS[2][1]];
const ORDER=['gaukler','dieb','amor','liebe','wolfshund','wildeskind','doppel','strolch','schwester','bruder','guenstling','richter','trunkenbold','seherin','auraseherin','fuchs','ermittler','priester','leibwaechter','werwolf','urwolf','grosserwolf','weisserwolf','zaubermeisterin','hexe','rabe','vettel','beschwoererin','unruhe','floetenspieler','zauber','kult'];
const MIN=5,MAX=40;
let rnd=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]/4294967296};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wolfN=n=>n<9?1:n<12?2:n<16?3:n<24?4:n<30?5:n<35?6:7;
const wolfMax=n=>Math.max(1,Math.floor((n-1)/2));
function mix(n,on,ws){
  const W=Math.min(ws||wolfN(n),wolfMax(n)),want=PRIO.filter(r=>on[r]),sw=want.filter(isW).slice(0,W),use=[];let free=Math.max(0,n-W);
  want.filter(r=>!isW(r)).forEach(r=>{const z=ROLES[r].size||1;if(z<=free){use.push(r);free-=z}});
  return{W,V:free,sw,use,drop:want.filter(r=>!use.includes(r)&&!sw.includes(r)),bal:-6*(W-sw.length)+free+[...sw,...use].reduce((s,r)=>s+ROLES[r].bal,0)};
}
const balTxt=b=>b>4?'Vorteil Dorf':b<-4?'Vorteil Werwölfe':'Ausgeglichen';
/* Rollen passend zur Gruppengröße: viele zufällige Mischungen, die ausgewogenste gewinnt */
function suggest(n){
  const W=Math.min(wolfN(n),wolfMax(n)),lim=r=>ROLES[r].min||(['dieb','floetenspieler'].includes(r)?10:0),pool=PRIO.filter(r=>r!=='seherin'&&n>=lim(r)),max=Math.max(2,Math.floor((n-W)*.7));let best={seherin:true},bs=1e9;
  for(let i=0;i<600;i++){
    const on={seherin:true},c=1+Math.floor(rnd()*max);shuffle(pool).slice(0,c).forEach(r=>on[r]=true);
    const m=mix(n,on);if(m.drop.length||m.sw.length>Math.max(1,W-1)||m.use.filter(r=>ROLES[r].team==='solo').length>1+(n>=20))continue;
    const s=Math.abs(m.bal)-Math.min(m.use.length,max)*.25+rnd();if(s<bs){bs=s;best=on}
  }
  return best;
}
const P=(G,id)=>G.players.find(p=>p.id===id);
const alive=G=>G.players.filter(p=>p.a);
const withRole=(G,r)=>G.players.filter(p=>p.r===r);
/* Werwolf ist, wer eine Wolfskarte hat oder verwandelt wurde (w) */
const wolf=p=>p.w||isW(p.r);
const helper=p=>!wolf(p)&&ROLES[p.r].team==='wolf';
/* So sieht die Seherin eine Person */
const look=p=>wolf(p)&&!isW(p.r)||p.r==='lykanthropin'?'werwolf':p.r;
const special=p=>!['dorfbewohner','werwolf'].includes(p.r);
const GK=['seherin','leibwaechter','fuchs','rabe','vettel','beschwoererin','auraseherin'];
function newGame(players,on,ws,reveal){
  const n=players.length,m=mix(n,on,ws);
  let deck=[...m.sw,...Array(m.W-m.sw.length).fill('werwolf'),...m.use.flatMap(r=>Array(ROLES[r].size||1).fill(r)),...Array(m.V).fill('dorfbewohner')],extra=[];
  if(m.use.includes('dieb')){
    const rest=shuffle([...deck.filter(r=>r!=='dieb'),'dorfbewohner','dorfbewohner']);
    do{extra=shuffle(rest).slice(0,2)}while(extra.filter(isW).length>=m.W||extra.some(r=>ROLES[r].size));
    extra.forEach(r=>rest.splice(rest.indexOf(r),1));deck=['dieb',...rest];
  }
  deck=shuffle(deck);
  const x={},free=shuffle(GK.filter(r=>!m.use.includes(r)));
  if(m.use.includes('gaukler'))x.gkCards=free.slice(0,3);
  if(m.use.includes('trunkenbold')){const q=shuffle(['seherin','hexe','jaeger','leibwaechter','prinz','priester'].filter(r=>!m.use.includes(r)&&!(x.gkCards||[]).includes(r)));x.trunk=rnd()<.35?'werwolf':q[0]||'dorfbewohner'}
  const gr=m.use.includes('greis')?shuffle(players.map((p,i)=>1+i%2)):null;
  return{phase:'karten',round:0,reveal:reveal!==false,cap:null,wantCap:!!on.hauptmann,capDone:false,nop:false,lastProt:null,hx:{heal:true,gift:true},alteHit:false,x,
    extra,step:-1,stage:0,nt:{},res:null,pend:[],sub:'',vote:null,voteN:0,onlyVote:null,win:null,
    players:players.map((p,i)=>({id:p.id,uid:p.uid||'',n:p.n,a:true,r:deck[i],r0:deck[i],love:false,ch:false,nv:false,g:gr?gr[i]:0,...(deck[i]==='reineseele'?{seen:true}:{})}))};
}
/* ---------- Nachzügler ---------- */
/* Bis zum Ende des ersten Tages: Wer später käme, hätte zu viel verpasst und wäre durch das Zuschauen im Vorteil */
const canAdd=G=>G.phase!=='ende'&&G.round<=1;
/* Diese Rollen brauchen eine Vorbereitung beim Austeilen oder kommen zu mehreren */
const NOADD=['dieb','gaukler','greis','trunkenbold','schwester','bruder'];
/* Diese wirken nur, wenn ihr Aufruf in der ersten Nacht noch kommt */
const ONCE=['amor','wolfshund','wildeskind','doppel','strolch','guenstling','richter','engel','geist'];
function addRole(G,on,ws){
  const n=G.players.length+1,m=mix(n,on,ws),seen=[...G.players.map(p=>p.r0),...G.extra,...(G.x.gkCards||[]),G.x.trunk],i=r=>ORDER.indexOf(r);
  const ok=r=>!seen.includes(r)&&!NOADD.includes(r)&&(G.phase==='karten'||!ONCE.includes(r)||(G.phase==='nacht'&&(i(r)<0||i(r)>G.step)));
  if(G.players.filter(p=>isW(p.r0)).length<m.W)return m.sw.find(ok)||'werwolf';
  return m.use.find(ok)||'dorfbewohner';
}
function addPlayer(G,q,on,ws){
  const r=addRole(G,on,ws),a=G.players.filter(p=>p.g===1).length,b=G.players.filter(p=>p.g===2).length;
  const p={id:'p'+(1+Math.max(...G.players.map(p=>+p.id.slice(1)))),uid:q.uid||'',n:q.n,a:true,r,r0:r,love:false,ch:false,nv:false,g:a+b?(a>b?2:1):0};
  if(r==='reineseele')p.seen=true;
  /* Ist das Rudel schon wach gewesen, wird der neue Wolf beim nächsten Aufruf leise angetippt */
  if(isW(r)&&G.phase!=='karten'&&(G.phase!=='nacht'||G.step>=ORDER.indexOf('werwolf')))p.nw=true;
  G.players.push(p);return p;
}
/* ---------- Nacht ---------- */
/* Kräfte, die verloren gehen, wenn das Dorf den Alten tötet */
const VILLAGE=['gaukler','seherin','auraseherin','fuchs','ermittler','priester','leibwaechter','hexe','rabe','vettel','beschwoererin','unruhe'];
const INFO=['liebe','zauber','schwester','bruder','guenstling','richter','trunkenbold'];
const FIRST=['wolfshund','wildeskind','doppel','strolch'];
/* Wer handelt bei diesem Aufruf? */
function actors(G,s){
  const A=alive(G);
  if(s==='liebe')return A.filter(p=>p.love);
  if(s==='zauber')return A.filter(p=>p.ch);
  if(s==='trunkenbold')return A.filter(p=>p.tk);
  if(s==='werwolf')return A.filter(wolf);
  if(s==='seherin'){const l=A.filter(p=>p.r==='seherin'||(p.r==='gaukler'&&G.x.gk==='seherin'));return l.length?l:A.filter(p=>p.r==='lehrling')}
  return A.filter(p=>p.r===s||(p.r==='gaukler'&&G.x.gk===s));
}
const called=(G,s)=>actors(G,s).length>0||(!G.reveal&&withRole(G,s).length>0);
function valid(G,s){
  const x=G.x,here=actors(G,s).length>0;
  if(['dieb','amor','schwester','bruder','richter'].includes(s))return G.round===1&&here;
  if(FIRST.includes(s))return here&&(G.round===1||x.fresh===s);
  if(s==='liebe')return G.round===1&&here;
  if(s==='guenstling')return here&&(G.round===1||x.fresh===s);
  if(s==='trunkenbold')return here;
  if(s==='zauber')return here&&withRole(G,'floetenspieler').some(p=>p.a);
  if(s==='gaukler')return here&&(x.gkCards||[]).length>0&&!(G.nop&&G.reveal);
  if(s==='fuchs'&&x.foxOff&&x.gk!=='fuchs')return false;
  if((s==='ermittler'&&x.ermUsed)||(s==='priester'&&x.prUsed)||(s==='unruhe'&&x.unUsed))return false;
  if(s==='urwolf')return here&&!x.urUsed&&!!G.nt.wolf&&!(P(G,G.nt.wolf).r==='alte'&&G.alteHit);
  if(s==='grosserwolf')return here&&!x.wolfDead&&!G.nt.starve;
  if(s==='weisserwolf')return here&&G.round%2===0;
  if(VILLAGE.includes(s))return called(G,s)&&(!G.nop||!G.reveal);
  return called(G,s);
}
const stepKey=G=>ORDER[G.step];
/* Rolle ist tot oder ohne Kraft: nur zum Schein aufrufen, damit niemand Rückschlüsse zieht */
const ghost=G=>{const s=stepKey(G);if(INFO.includes(s))return false;return!actors(G,s).length||(G.nop&&VILLAGE.includes(s))};
function startNight(G){
  const x=G.x;G.phase='nacht';G.round++;G.nt={prot:null,wolf:null,wolf2:null,big:null,white:null,inf:false,heal:null,gift:null,starve:!!x.skip,cub:!!x.cub};
  x.skip=x.cub=x.two=false;x.gk=x.rabe=x.away=x.mute=null;x.growl=false;
  if(G.round>=3)withRole(G,'trunkenbold').filter(p=>p.a).forEach(p=>{takeOver(G,p,x.trunk||'dorfbewohner');x.trunk=null;p.tk=true});
  G.res=null;G.vote=null;G.step=-1;return nextStep(G)}
function nextStep(G){
  do{G.step++}while(G.step<ORDER.length&&!valid(G,ORDER[G.step]));
  G.stage=0;if(G.step>=ORDER.length)dawn(G);return G;
}
const victims=G=>G.nt.inf?[G.nt.wolf2,G.nt.big].filter(Boolean):[G.nt.wolf,G.nt.wolf2,G.nt.big].filter(Boolean);
/* Wie viele Personen dürfen gewählt werden und welche? only = erlaubte Anzahlen */
function choice(G){
  const s=stepKey(G),A=alive(G),me=actors(G,s).map(p=>p.id),oth=A.filter(p=>!me.includes(p.id)),c=(min,max,list,only)=>({min:Math.min(min,list.length),max:Math.min(max,list.length),list,only});
  if(ghost(G)||INFO.includes(s))return c(0,0,[]);
  switch(s){
    case'amor':return c(2,2,A);
    case'strolch':return c(2,2,oth);
    case'seherin':case'auraseherin':case'zaubermeisterin':case'wildeskind':case'doppel':case'vettel':return c(1,1,oth);
    case'fuchs':case'ermittler':return A.length<3?c(0,0,[]):c(0,3,A,[0,3]);
    case'leibwaechter':return c(1,1,A.filter(p=>p.id!==G.lastProt));
    case'priester':case'rabe':case'beschwoererin':return c(0,1,A);
    case'werwolf':return G.nt.starve?c(0,0,[]):c(0,G.nt.cub?2:1,A.filter(p=>!wolf(p)));
    case'grosserwolf':return c(0,1,A.filter(p=>!wolf(p)&&p.id!==G.nt.wolf&&p.id!==G.nt.wolf2));
    case'weisserwolf':return c(0,1,oth.filter(wolf));
    case'floetenspieler':return c(2,2,oth.filter(p=>!p.ch));
    case'kult':return c(1,1,oth.filter(p=>!p.cu));
  }
  return c(0,0,[]);
}
function act(G,sel,o){
  const s=stepKey(G),x=G.x,N=G.nt;o=o||{};let fx=null;
  if(!ghost(G)){const me=actors(G,s)[0];
    switch(s){
      case'gaukler':x.gk=null;if(o.take!=null&&x.gkCards[o.take])x.gk=x.gkCards.splice(o.take,1)[0];break;
      case'dieb':if(o.take!=null&&G.extra[o.take])me.r=G.extra[o.take];if(me.r==='reineseele')me.seen=true;break;
      case'amor':sel.forEach(id=>P(G,id).love=true);fx={t:'liebe',p:sel};break;
      case'wolfshund':if(o.yes)me.w=true;break;
      case'wildeskind':x.vorbild=sel[0];if(!P(G,sel[0]).a)me.w=true;break;
      case'doppel':x.dop=sel[0];break;
      case'strolch':x.strolch=sel.slice(0,2);break;
      case'trunkenbold':G.players.forEach(p=>delete p.tk);break;
      case'fuchs':if(sel.length&&me.r==='fuchs'&&!sel.some(id=>wolf(P(G,id))))x.foxOff=true;break;
      case'ermittler':if(sel.length)x.ermUsed=true;break;
      case'priester':if(sel.length){x.prUsed=true;x.bless=sel[0]}break;
      case'leibwaechter':N.prot=sel[0]||null;G.lastProt=sel[0]||null;break;
      case'werwolf':N.wolf=sel[0]||null;N.wolf2=sel[1]||null;G.players.forEach(p=>delete p.nw);if(sel[0])fx={t:N.prot===sel[0]?'schutz':'biss',p:N.prot===sel[0]?[sel[0]]:sel};break;
      case'urwolf':if(o.yes){x.urUsed=true;N.inf=true;fx={t:'biss',p:[N.wolf],r:'urwolf'}}break;
      case'grosserwolf':N.big=sel[0]||null;if(sel[0])fx={t:N.prot===sel[0]?'schutz':'biss',p:sel,r:N.prot===sel[0]?null:'grosserwolf'};break;
      case'weisserwolf':N.white=sel[0]||null;if(sel[0])fx={t:'biss',p:sel,r:'weisserwolf'};break;
      case'hexe':
        if(o.heal&&G.hx.heal&&victims(G).includes(o.heal)){N.heal=o.heal;G.hx.heal=false;fx={t:'heil',p:[o.heal]}}
        if(o.gift&&G.hx.gift&&P(G,o.gift)&&P(G,o.gift).a){N.gift=o.gift;G.hx.gift=false;fx=fx||{t:'gift',p:[o.gift]}}break;
      case'rabe':x.rabe=sel[0]||null;break;
      case'vettel':x.away=sel[0]||null;break;
      case'beschwoererin':x.mute=sel[0]||null;break;
      case'unruhe':if(o.yes)x.unUsed=x.two=true;break;
      case'floetenspieler':sel.forEach(id=>P(G,id).ch=true);break;
      case'kult':sel.forEach(id=>P(G,id).cu=true);break;
    }
  }
  if(s==='leibwaechter'&&ghost(G))G.lastProt=null;
  nextStep(G);return fx;
}
/* Rolle übernehmen (Magd, Doppelgängerin, Trunkenbold): Kräfte sind wieder frisch */
function takeOver(G,p,r){
  const x=G.x;p.r=r;x.fresh=r;
  if(r==='hexe')G.hx={heal:true,gift:true};
  if(r==='urwolf')x.urUsed=false;if(r==='fuchs')x.foxOff=false;if(r==='ermittler')x.ermUsed=false;if(r==='priester')x.prUsed=false;if(r==='unruhe')x.unUsed=false;if(r==='richter')x.judge=false;
  if(r==='alte')G.alteHit=false;if(r==='leibwaechter')G.lastProt=null;if(r==='reineseele')p.seen=true;
  if(isW(r))p.nw=true;
}
/* Tod mit Folgen: Liebespaar, Jäger, Hauptmann, Der Alte, Wildes Kind, Doppelgängerin … */
function kill(G,id,c,out){
  const p=P(G,id),x=G.x,night=G.phase==='nacht';if(!p||!p.a)return;
  p.a=false;out.push({p:id,c});
  if(wolf(p))x.wolfDead=true;
  if(p.r==='wolfsjunges')x.cub=true;
  if(p.r==='alte'&&['dorf','gift','jaeger'].includes(c))G.nop=true;
  if(p.r==='jaeger'&&!G.nop)G.pend.push({t:'jaeger',p:id});
  if(p.r==='ritter'&&c==='wolf'&&!G.nop)G.pend.push({t:'ritter',p:id});
  if(p.r==='aussaetzige'&&c==='wolf')x.skip=true;
  if(p.r==='engel'&&G.round===1&&(night||c==='dorf'))x.engel=true;
  if(p.r==='gerber')x.gerber=id;
  if(G.cap===id)G.pend.push({t:'hauptmann',p:id});
  if(x.vorbild===id)G.players.filter(q=>q.a&&q.r==='wildeskind'&&!q.w).forEach(q=>{q.w=true;q.nw=true});
  if(x.dop===id&&night){x.dop=null;const d=G.players.find(q=>q.a&&q.r==='doppel');if(d)takeOver(G,d,p.r)}
  if(p.love)G.players.filter(q=>q.love&&q.a).forEach(q=>kill(G,q.id,'liebe',out));
}
function dawn(G){
  const N=G.nt,x=G.x,D=[],S=[],due=x.tough,rust=x.rust,nw=alive(G).filter(wolf).length;G.pend=[];x.tough=x.rust=x.fresh=null;
  const turn=(p,by)=>{p.w=true;p.nw=true;S.push({p:p.id,by})};
  if(N.inf&&N.wolf)turn(P(G,N.wolf),'inf');
  if(due)kill(G,due,'hart',D);
  if(rust)kill(G,rust,'rost',D);
  victims(G).forEach(v=>{
    const w=P(G,v);if(!w.a||wolf(w))return;
    if(N.prot===v)S.push({p:v,by:'schutz'});
    else if(N.heal===v)S.push({p:v,by:'heil'});
    else if(x.bless===v){x.bless=null;S.push({p:v,by:'segen'})}
    else if(w.r==='verfluchter')turn(w,'fluch');
    else if(w.r==='alte'&&!G.alteHit&&!G.nop){G.alteHit=true;S.push({p:v,by:'alte'})}
    else if(w.r==='bursche'){x.tough=v;S.push({p:v,by:'hart'})}
    else kill(G,v,'wolf',D);
  });
  if(N.white)kill(G,N.white,'weiss',D);
  if(N.gift){if(x.bless===N.gift){x.bless=null;S.push({p:N.gift,by:'segen'})}else kill(G,N.gift,'gift',D)}
  alive(G).filter(p=>p.r==='altermann'&&G.round>nw).forEach(p=>kill(G,p.id,'alter',D));
  if(G.round===1)alive(G).filter(p=>p.r==='geist').forEach(p=>kill(G,p.id,'geist',D));
  const b=alive(G).find(p=>p.r==='baerenfuehrer');
  if(b&&!G.nop){if(wolf(b))x.growl=true;else G.pend.push({t:'baer',p:b.id})}
  if(x.away&&!P(G,x.away).a)x.away=null;if(x.mute&&!P(G,x.mute).a)x.mute=null;if(x.rabe&&!P(G,x.rabe).a)x.rabe=null;
  G.phase='ergebnis';G.res={when:'morgen',deaths:D,saved:S,shown:false,note:''};cleanPend(G);
}
/* ---------- Folgen abarbeiten ---------- */
function pendList(G){
  const q=G.pend[0];if(!q)return[];
  if(q.t==='ritter')return alive(G).filter(wolf);
  if(q.t==='baer')return alive(G).filter(p=>p.id!==q.p);
  if(q.t==='maertyrerin'||q.t==='magd')return[];
  return alive(G);
}
function cleanPend(G){
  G.pend=G.pend.filter(q=>q.t==='ritter'?alive(G).some(wolf):q.t==='baer'?P(G,q.p).a&&alive(G).length>1:alive(G).length>0);
  G.pend=[...G.pend.filter(q=>q.t!=='baer'),...G.pend.filter(q=>q.t==='baer')];
}
function exec(G){const id=G.x.cond;G.x.cond=null;if(id)kill(G,id,'dorf',G.res.deaths)}
function doPend(G,sel,yes){
  const q=G.pend.shift(),x=G.x;if(!q)return;
  if(q.t==='jaeger'&&sel[0])kill(G,sel[0],'jaeger',G.res.deaths);
  if(q.t==='hauptmann')G.cap=sel[0]||null;
  if(q.t==='suendenbock')G.onlyVote=sel.slice();
  if(q.t==='ritter')x.rust=sel[0]||null;
  if(q.t==='baer'){x.nb=sel.slice(0,2);x.growl=sel.some(id=>wolf(P(G,id)))}
  if(q.t==='maertyrerin'){if(yes){G.pend=G.pend.filter(y=>y.t!=='magd');G.res.saved.push({p:x.cond,by:'opfer'});x.cond=null;kill(G,q.p,'opfer',G.res.deaths)}else if(!G.pend.some(y=>y.t==='magd'))exec(G)}
  if(q.t==='magd'){
    if(yes){const m=P(G,q.p),c=P(G,x.cond),r=c.r;c.r='magd';m.ch=m.cu=m.nv=false;if(G.cap===m.id)G.cap=null;takeOver(G,m,r);if(r!=='reineseele')delete m.seen;x.magdDone=true}
    exec(G);
  }
  /* Nachfolger kann durch spätere Folgen selbst gestorben sein */
  if(G.cap&&!P(G,G.cap).a&&!G.pend.some(y=>y.t==='hauptmann'))G.pend.push({t:'hauptmann',p:G.cap});
  cleanPend(G);
}
function winner(G){
  const A=alive(G),W=A.filter(wolf),x=G.x,F=A.find(p=>p.r==='floetenspieler'),K=A.find(p=>p.r==='kult'),O=A.find(p=>p.r==='greis');
  if(x.engel)return'engel';
  if(!A.length)return'niemand';
  if(A.length===2&&A.every(p=>p.love)&&W.length===1)return'liebe';
  if(F&&A.length>1&&A.every(p=>p===F||p.ch))return'floetenspieler';
  if(K&&A.length>1&&A.every(p=>p===K||p.cu))return'kult';
  if(O&&O.g&&!wolf(O)&&!A.some(p=>p.g!==O.g))return'greis';
  if(A.length===1&&A[0].r==='weisserwolf')return'weisserwolf';
  if(!W.length)return'dorf';
  if(A.every(p=>wolf(p)||helper(p)))return A.some(p=>p.r==='weisserwolf')?null:'wolf';
  return null;
}
const wolvesLead=G=>{const A=alive(G),w=A.filter(wolf).length;return w>0&&w*2>=A.length};
function endGame(G,w){
  G.phase='ende';G.win=w;G.vote=null;const x=G.x,co=[];
  const s=alive(G).find(p=>p.r==='strolch');if(s&&x.strolch&&x.strolch.length&&x.strolch.every(id=>!P(G,id).a))co.push(s.id);
  if(x.gerber)co.push(x.gerber);x.co=co;
}
function goOn(G){
  if(G.pend.length)return;
  const w=winner(G);if(w)return endGame(G,w);
  if(G.res.when==='morgen'){G.phase='tag';G.sub=G.wantCap&&!G.capDone?'wahl':'reden'}
  else if(G.x.two){G.x.two=false;G.phase='tag';G.sub='reden';G.res=null}
  else startNight(G);
}
/* Stotternder Richter: gleich noch eine Abstimmung */
const judge=G=>!G.nop&&!G.x.judge&&!G.x.two&&G.res&&G.res.when==='abend'&&alive(G).find(p=>p.r==='richter')||null;
/* ---------- Tag ---------- */
function mayVote(G,p){return p.a&&!p.nv&&G.x.away!==p.id&&(!G.onlyVote||G.onlyVote.includes(p.id))}
const cands=G=>alive(G).filter(p=>p.id!==G.x.away);
function openVote(G,cap){G.voteN++;G.sub='stimme';G.vote={id:G.voteN,open:true,hand:{},...(cap?{cap:true}:{})}}
function tally(G,V){
  const c={};let given=0,can=0;const ok=id=>{const p=P(G,id);return p&&p.a&&G.x.away!==id};
  G.players.forEach(p=>{if(!mayVote(G,p)||!p.uid)return;can++;const v=V[p.uid];if(!v||!G.vote||v.id!==G.vote.id)return;given++;
    if(v.v!=='-'&&ok(v.v)&&(G.vote.cap||p.r!=='pazifistin'))c[v.v]=(c[v.v]||0)+(G.cap===p.id?2:1)});
  if(G.vote)for(const k in G.vote.hand)if(G.vote.hand[k]>0)c[k]=(c[k]||0)+G.vote.hand[k];
  if(G.x.rabe&&ok(G.x.rabe)&&!(G.vote&&G.vote.cap))c[G.x.rabe]=(c[G.x.rabe]||0)+2;
  const miss=G.vote?G.players.filter(p=>p.uid&&mayVote(G,p)&&!(V[p.uid]&&V[p.uid].id===G.vote.id)).map(p=>p.id):[];
  const top=Math.max(0,...Object.values(c)),lead=Object.keys(c).filter(k=>c[k]===top&&top>0);
  return{c,given,can,lead,miss};
}
function condemn(G,id,tie){
  const D=[],S=[],x=G.x;G.pend=[];G.vote=null;G.onlyVote=null;x.rabe=null;x.cond=null;let note='';
  G.phase='ergebnis';G.sub='';G.res={when:'abend',deaths:D,saved:S,shown:true,note:''};
  const p=id&&P(G,id);
  if(!p)G.res.note='Das Dorf hat niemanden verurteilt.';
  else if(p.r==='dorfdepp'&&!p.nv&&!G.nop&&!tie){p.nv=true;p.seen=true;S.push({p:id,by:'depp'});if(G.cap===id)G.cap=null}
  else if(p.r==='prinz'&&!p.seen&&!G.nop&&!tie){p.seen=true;S.push({p:id,by:'prinz'})}
  else if(tie){if(p.r==='suendenbock')G.pend.push({t:'suendenbock',p:id});kill(G,id,'bock',D)}
  else{
    x.cond=id;
    if(!G.nop){const m=alive(G).find(q=>q.r==='maertyrerin'&&q!==p),d=alive(G).find(q=>q.r==='magd'&&q!==p&&!q.love);
      if(m)G.pend.push({t:'maertyrerin',p:m.id});if(d)G.pend.push({t:'magd',p:d.id})}
    if(!G.pend.length)exec(G);
  }
  cleanPend(G);
}
const bock=G=>G.nop?null:alive(G).find(p=>p.r==='suendenbock')||null;
if(typeof module!=='undefined')module.exports={canAdd,addPlayer,addRole,ROLES,PRIO,ORDER,INFO,SETS,mix,suggest,newGame,startNight,nextStep,choice,act,stepKey,ghost,actors,victims,doPend,pendList,goOn,judge,winner,openVote,tally,condemn,alive,cands,P,withRole,wolf,look,mayVote,bock,wolfN,endGame,wolvesLead,setRnd:f=>rnd=f};
