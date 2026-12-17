from pathlib import Path
def read(name):return Path(name).read_text(encoding='utf-8-sig')
s=read('template.html').replace('03D','3D').replace('<header>',read('style.txt')+'<header>').replace('<select id=mode>','<div id=stats></div><select id=mode>').replace('</article></section>','''<nav id=tabs><button onclick="career()">Kariyer</button><button onclick="club()">Kulüp • Market</button><button onclick="settings()">Kontroller</button><button onclick="online()">Ağ maçı</button></nav></article><aside id=panel hidden></aside></section><div id=pad hidden><button id=stick>↕</button><div><button id=pass>Pas</button> <button id=shot>Şut</button></div></div>''')
s=s.replace('function serve',read('extra.js')+read('season.js')+read('language.js')+'''
const oldTheme=$('theme').onchange
$('theme').onchange=()=>{oldTheme();P.theme=$('theme').selectedIndex;save()}
look();save();language()
function serve''')
s=s.replace('running=false;started=!end;',"""running=false;started=!end;fingers.clear();$('tabs').hidden=started;$('pad').hidden=true;document.querySelector('footer').hidden=false;""")
s=s.replace("$('pause').onclick=()=>menu(false)","""function pauseGame(){if(live){disconnect();menu(true);$('statusText').textContent='Maçtan ayrıldın'}else menu(false)}
$('pause').onclick=pauseGame""").replace('document.hidden&&running)menu(false)','document.hidden&&running)pauseGame()')
s=s.replace("$('go').onclick=()=>{if(!started)", """$('go').onclick=()=>{if(!started)kind='free';start()}
function start(){closeTab();tone(400);if(!started)""").replace("running=true;$('menu')","""let joy=level<3&&P.control===2;$('pad').hidden=!joy;document.querySelector('footer').hidden=joy;$('pause').textContent=live?'Çık':'Ⅱ';$('opp').textContent=live?(role?'Sen • Kırmızı':'Sen • '+P.name):level===3?'↕ Sürükle · Dokun ve vur':kind==='league'?'Lig':kind==='cup'?'Kupa':'CPU'
document.querySelector('footer strong').textContent=level===3?'↕ Sürükle · Dokun ve vur':['↕ Sürükle · Dokun ve vur','Şut için dokun','','Basılı tut · Yana kaydır · Bırak'][P.control]
running=true;$('menu')""")
s=s.replace('a.z=a.k=0','Object.assign(a,{z:0,k:0,power:13,spin:0})')
s=s[:s.index('r.domElement.onpointerdown')]+"""
function strike(a,power=13,spin=0){a.k=.2;a.power=power;a.spin=spin}
$('pass').onpointerdown=()=>strike(sides[0],6)
$('shot').onpointerdown=()=>strike(sides[0],14)
$('stick').onpointerdown=r.domElement.onpointerdown=e=>{
 if(!running)return
 let a=sides[live?role:+(level===3&&e.clientX>innerWidth/2)],mode=level===3?0:P.control
 if(mode<2)strike(a)
 fingers.set(e.pointerId,{a,mode,x:e.clientX,y:e.clientY,start:a.z,time:performance.now()});e.target.setPointerCapture(e.pointerId)}
onpointermove=e=>{let f=fingers.get(e.pointerId);if(f&&f.mode!==1)f.a.z=clamp(f.start+(e.clientY-f.y)*P.sens/innerHeight,1)}
onpointerup=onpointercancel=e=>{let f=fingers.get(e.pointerId);if(f){if(f.mode===3)strike(f.a,7+Math.min(11,(performance.now()-f.time)/65),clamp((e.clientX-f.x)*20/innerWidth,5));else if(f.mode<2)strike(f.a)}fingers.delete(e.pointerId)}
function step(dt){
if(role===1){sides[1].k=Math.max(0,sides[1].k-dt);return}
if(level<3&&P.control===1){let b=rows.filter(b=>!b.t).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0],m=b.men.reduce((a,b)=>Math.abs(a.z-z)<Math.abs(b.z-z)?a:b);sides[0].z+=clamp(clamp((z-m.z)/b.limit,1)-sides[0].z,dt*2)}
"""+s[s.index('if(level<3){let row'):]
s=s.replace('points[t]++;','points[t]++;tone(880);').replace("$('statusText').textContent=(t?'KIRMIZI':'MAVİ')+' KAZANDI!';menu(true)","finish(t)").replace('kick?13:', 'kick?(a.power||13)*(level<3&&!b.t?1+.05*P.staff:1):').replace('v=clamp(v*.5+dz*13,8)','v=clamp(v*.5+dz*13+(kick?a.spin||0:0),9);if(kick)tone(175)').replace('let demo=', 'sync(now);let demo=')
s=s.replace("if(role===1){sides[1].k=Math.max(0,sides[1].k-dt);return}","if(live)return").replace("a.k=.2;a.power","if(live)shotSeq++;a.k=.2;a.power").replace("P.sens/innerHeight,1)}","P.sens/innerHeight,1);if(live)localZ=sides[role].z}")
s=s.replace("function online(){","function online(){disconnect();").replace("function tab(t){","function tab(t){if(socket&&!live)disconnect();")
physics=s[s.index("for(let a of sides)a.k"):s.index("let last=performance.now()")]
physics=physics.replace("$('note').textContent='';return","delay=0;return")
engine="""module.exports=function(){
let x,z,u,v,delay,points=[0,0],level=3,rows=[],sides=[0,1].map(()=>({z:0,k:0,seq:0}))
const clamp=(a,b)=>Math.max(-b,Math.min(b,a)),tone=()=>{},finish=()=>{},dummy={},$=()=>dummy
;[-7,-5,-3,-1,1,3,5,7].forEach((x,i)=>{
let t=[0,0,1,0,1,0,1,1][i],n=[1,2,3,5,5,3,2,1][i]
rows.push({x,t,men:Array.from({length:n},(_,j)=>({z:(j-(n-1)/2)*(n===5?1.4:2.55)})),limit:n===1?2.85:n===2?2.35:1})})
function serve(d){x=z=0;u=d*5;v=Math.random()*6-3;delay=.85}
serve(Math.random()<.5?1:-1)
function step(dt){
"""+physics+"""
return {move(i,pos,seq){let a=sides[i];a.z=clamp(pos,1);if(seq!==a.seq&&a.k<=.05){a.k=.2;a.seq=seq}},
tick(){for(let j=0;j<8&&!points.includes(5);j++)step(1/240)
return [x,z,sides[0].z,sides[0].k,sides[1].z,sides[1].k,...points,delay]}}
}
"""
Path('match.cjs').write_text(engine,encoding='utf8')
s=s.replace('/*ENGINE*/',read('package/build/three.min.js'))
Path('assets/index.html').write_text(s,encoding='utf8')






