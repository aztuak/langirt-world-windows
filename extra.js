const DEFAULT_SERVER='wss://langirt-world.onrender.com/play'
let P={gold:100,gems:2,xp:0,wins:0,games:0,goals:0,cups:0,round:0,season:1,gamesL:0,pts:0,titles:0,name:'Mavi',kit:0,skin:0,theme:0,items:[],staff:0,pass:0,claim:[],control:0,sens:4,sound:true}
try{Object.assign(P,JSON.parse(localStorage.lw2||'{}'))}catch{}
let kind='free',socket=null,role=-1,netTime=0,ctx,live=false
const panel=$('panel'),kits=[blue,0x80ff38,0xb994ff,0xffae23],skins=[0xffee68,white,0xff70da],controls=['Manuel','Yarı otomatik','Joystick','Güç ve falso']
const day=()=>new Date().toDateString()
function save(){
 $('stats').textContent='SV '+(1+Math.floor(P.xp/100))+'   •   '+P.gold+' altın   ◆ '+P.gems+'   •   '+P.xp+' XP'
 try{localStorage.lw2=JSON.stringify(P)}catch{$('statusText').textContent='Kayıt alanı kullanılamıyor'}
}
function look(){
 for(let b of rows)if(!b.t)b.g.children.forEach(m=>{if(m.uniform||m.material.color.getHex()===blue){m.uniform=true;m.material.color.set(kits[P.kit])}})
 ball.material.color.set(skins[P.skin]);$('theme').selectedIndex=P.theme;$('theme').onchange()
 document.querySelector('header strong').textContent=P.name
}
function tone(f){if(!P.sound)return;try{ctx??=new AudioContext();ctx.resume();let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.setValueAtTime(.09,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.16);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.17)}catch{}}
function add(tag,text,click){let el=document.createElement(tag);el.textContent=text;if(click)el.onclick=click;panel.append(el);return el}
const btn=(text,fn,off=false)=>{let b=add('button',text,fn);b.disabled=off;return b}
function closeTab(){panel.hidden=true;if(socket&&!live)disconnect()}
function tab(t){panel.replaceChildren();panel.hidden=false;add('h2',t);btn('✕',closeTab).className='exit'}
function launch(k,i){kind=k;$('mode').selectedIndex=i;start()}
function career(){
 tab('Kariyer');btn('Profil • '+P.name,profile)
 btn('Son 10 maç',matchHistory)
 add('p',P.name+' • '+P.games+' maç • '+P.wins+' galibiyet • '+P.goals+' gol')
 add('p','Sezon '+P.season+'  /  '+P.gamesL+' maç • '+P.pts+' puan • '+P.titles+' şampiyonluk')
 btn('Lig • '+['İzmir','Ankara','Bursa','Antalya','İstanbul'][P.gamesL]+' ile oyna',()=>launch('league',[0,1,1,2,2][P.gamesL]))
 add('p','5 maçta 12 puan kazan ve 5 elmas al. Galibiyet 3 puan.')
 btn('Kupa • '+['Çeyrek final','Yarı final','Final'][P.round]+'  /  🏆 '+P.cups,()=>launch('cup',P.round))
 add('p','Üç maçı üst üste kazan. Kupa ödülü 150 altın.')
 btn('Ödüller ve sezon yolu',rewards)
}
function rewards(){
 tab('Ödüller')
 const daily=P.daily===day()
 btn(daily?'✓ Günlük ödül alındı':'Günlük giriş  +30 altın',()=>{P.daily=day();P.gold+=30;save();rewards()},daily)
 for(let [key,label,val,goal] of [['clean','Duvar',P.clean||0,3],['champ','Şampiyon',P.titles,1],['world','Arena',P.onlineWins||0,5],['first','İlk zafer',P.wins,1],['goal','Golcü',P.goals,15],['pro','Usta',P.wins,10],['cup','Kupa sahibi',P.cups,1]]){
 let done=P.claim.includes(key)
 btn((done?'✓ ':'')+label+'   '+Math.min(val,goal)+' / '+goal+'   ◆ 3',()=>{P.claim.push(key);P.gems+=3;save();rewards()},done||val<goal)}
 add('p','Ücretsiz ödül yolu • Her 100 XP için 50 altın ve 1 elmas')
 btn('Kademe '+(P.pass+1)+'  •  '+P.xp+' / '+(P.pass+1)*100+' XP',()=>{P.pass++;P.gold+=50;P.gems++;save();rewards()},P.xp<(P.pass+1)*100)
}
function club(){
 tab('Kulübüm')
 let field=add('input','');field.maxLength=14;field.value=P.name
 btn('Takım adını kaydet',()=>{P.name=field.value.trim()||'Mavi';save();look();club()})
 add('p','Transferler • '+P.staff+' / 3  •  Tek oyuncuda şut gücü +%'+5*P.staff)
 btn(P.staff===3?'Kadro tamamlandı':'Transfer • '+['Deniz','Efe','Ada'][P.staff]+'   120 altın',()=>{P.gold-=120;P.staff++;save();club()},P.staff>=3||P.gold<120)
 for(let [key,labels,currency,price] of [['kit',['Gök mavisi','Limon','Mor','Kehribar'],'gold',75],['skin',['Sarı','Beyaz','Pembe'],'gems',3]]){
 add('p',key==='kit'?'Forma':'Top')
 labels.forEach((label,i)=>{let id=key+i,owned=!i||P.items.includes(id);btn((P[key]===i?'✓ ':'')+label+(owned?'':' • '+price+(currency==='gold'?' altın':' elmas')),()=>{if(!owned){P[currency]-=price;P.items.push(id)}P[key]=i;save();look();club()},!owned&&P[currency]<price)})}
}
function settings(){
 tab('Kontroller')
 controls.forEach((l,i)=>btn((P.control===i?'✓ ':'')+l,()=>{P.control=i;save();settings()}))
 add('p',['Kaydırarak çubukları yönet, dokunarak vur.','Takım topu takip eder. Şut için dokun.','Sol düğmeyi sürükle, pas veya şut seç.','Basılı tutarak güç topla. Yana kaydırıp bırakarak falso ver.'][P.control]+' İki kişilik ve ağ maçlarında manuel kontrol kullanılır.')
 add('p','Hassasiyet');let h=add('input','');h.type='range';h.min=2;h.max=8;h.value=P.sens;h.oninput=()=>{P.sens=+h.value;save()}
 btn('Ses • '+(P.sound?'Açık':'Kapalı'),()=>{P.sound=!P.sound;save();settings()})
}
function matchHistory(){
 tab('Son 10 maç')
 if(!P.recent?.length)add('p','İlk maçını tamamladığında sonuç burada görünecek.')
 for(const game of P.recent||[]){
  add('p',game.date+' • '+game.mode+' • '+game.score)
 }
 btn('Kariyere dön',career)
}
function finish(t){
 const mode={cup:'Kupa',league:'Lig',net:'Ağ maçı',free:level===3?'İki oyuncu':'Tek oyuncu'}[kind]
 const score=points.join(' – ')
 const date=new Date().toLocaleDateString(P.en?'en-GB':'tr-TR',{day:'numeric',month:'short'})
 P.recent=[{date,mode,score},...(P.recent||[])].slice(0,10)
 const oldGold=P.gold
 if(kind==='net'&&role===t)P.onlineWins=(P.onlineWins||0)+1
 if(level<3&&!t&&!points[1])P.clean=(P.clean||0)+1
 let msg=(t?'Kırmızı':P.name)+' kazandı • '+points.join(' – ')
 if(level<3){
 let won=!t;P.games++;P.wins+=+won;P.goals+=points[0];P.xp+=won?50:15;P.gold+=won?35:10
 msg+=won?'  +35 altın':'  +10 altın'
 if(kind==='cup'){P.round=won?P.round+1:0;if(P.round===3){P.cups++;P.gold+=150;P.round=0;msg='🏆 Kupa senin! +150 altın'}}
 if(kind==='league'){P.pts+=won?3:0;if(++P.gamesL===5){msg='Sezon sonu • '+P.pts+' puan';if(P.pts>=12){P.titles++;P.gems+=5;msg+=' • Şampiyon!'}P.gamesL=P.pts=0;P.season++}}
 }
 save()
 $('statusText').textContent=msg;menu(true)
 tab(mode+' • Maç sonu')
 const result=add('strong',score)
 result.style.cssText='display:block;font-size:38px;color:#64f2ce;letter-spacing:3px'
 add('p',kind==='net'?(role===t?'Kazandın!':'Rakip kazandı'):(t?'Kırmızı':P.name)+' kazandı!')
 if(level<3)add('p','+'+(P.gold-oldGold)+' altın • +'+(t?15:50)+' XP')
 if(kind==='league'||kind==='cup'){
  if(!msg.includes(score))add('p',msg.split(' +')[0])
  btn('Kariyere dön',career)
 }else if(kind==='free')btn('Rövanş ▶',()=>launch('free',level))
 else {if(stage==='final'&&role===t){P.trophies=(P.trophies||0)+1;save();add('p','🏆 Arena Champion')}btn('Yeni ağ maçı',online)}
 btn('Ana menü',closeTab)
}
function online(){
 tab('Ağ maçı');add('p','Hızlı eşleş veya arkadaşına oda kodunu gönder. Oda 3 dakika bekler.')
 let url=add('input','');url.placeholder='wss://…';url.value=location.protocol.startsWith('http')?(location.protocol==='https:'?'wss://':'ws://')+location.host+'/play':DEFAULT_SERVER||P.url||''
 url.hidden=!!DEFAULT_SERVER||location.protocol.startsWith('http')
 if(!url.hidden)add('p','Sunucu adresi • wss://alan-adı/play')
 let code=add('input','');code.placeholder='6 haneli oda kodu';code.inputMode='numeric'
 btn('Odaya katıl',()=>connect(url.value,code.value));btn('Özel oda aç',()=>connect(url.value,'create'));btn('Hızlı eşleş',()=>connect(url.value,'quick'))
 add('p','').id='net';arenaButtons(url.value)
}
function disconnect(){stage='';let w=socket;socket=null;live=false;role=-1;if(w)w.close()}
function connect(url,key){
 disconnect()
 if(url!==DEFAULT_SERVER&&url!==(location.protocol==='https:'?'wss://':'ws://')+location.host+'/play')return;
 if(!(location.protocol==='http:'&&url==='ws://'+location.host+'/play')&&!/^wss:\/\//.test(url)||! /^(quick|create|(?:bcup|brank|btop|createAccount|restore|erase):[a-f0-9]{32}|\d{6})$/.test(key))return $('net').textContent='Sunucu adresini ve oda seçimini kontrol et.'
 let w;try{w=socket=new WebSocket(url)}catch{return $('net').textContent='Adres geçersiz'}
 $('net').textContent='Bağlanıyor…'
 w.onopen=()=>{if(socket!==w)return;P.url=url;save();w.send(key)}
 w.onclose=()=>{if(socket!==w)return;let playing=live;disconnect();if(playing){menu(true);$('statusText').textContent='Bağlantı kesildi'}else $('net').textContent='Sunucuya veya odaya ulaşılamadı'}
 w.onmessage=e=>{
 if(socket!==w)return
 let m;try{m=JSON.parse(e.data)}catch{return}
 if(!m)return
 if(betaReply(m,url,key)||arenaMessage(m))return
 if(!live&&m.wait){$('net').textContent=m.wait==='quick'?'Rakip bekleniyor':'Oda kodu • '+m.wait;return}
 if(!live&&[0,1].includes(m.role)){stage=m.stage||'';localZ=shotSeq=0;live=true;role=m.role;launch('net',3);return}
 if(!live||!Array.isArray(m)||!m.every(Number.isFinite))return

 if(m.length!==9)return
 const before=points[0]+points[1]
 ;[x,z,sides[0].z,sides[0].k,sides[1].z,sides[1].k,points[0],points[1],delay]=m
 sides[role].z=localZ
 $('score').textContent=points.join(' : ')
 $('note').textContent=delay>0&&points[0]+points[1]?'GOL!':''
 if(before!==points[0]+points[1])tone(880)
 if(points.includes(5)&&stage==='semi'&&points[role]===5){
  P.onlineWins=(P.onlineWins||0)+1
  P.recent=[{mode:'Arena',date:new Date().toLocaleDateString(),score:points.join(' – ')},...(P.recent||[])].slice(0,10)
  save();live=false;menu(true);panel.hidden=false
  panel.replaceChildren();add('h2','Arena • '+points.join(' – '));add('p','Final bekleniyor').id='net'
  btn('Çık',closeTab);return
 }
 if(points.includes(5)){finish(+(points[1]===5));disconnect()}
 }
}
let localZ=0,shotSeq=0
function sync(now){
 if(live&&socket.readyState===1&&now-netTime>=30){
 netTime=now;socket.send(JSON.stringify([localZ,shotSeq]))
 }}

