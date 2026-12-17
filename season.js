
let stage=''
function arenaButtons(url){
 if(!P.token){P.token=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');save()}
 for(const [label,key] of [['Dünya sıralaması','top'],['Dereceli maç','rank'],['Turnuva • 4','cup']])
  btn(label,()=>connect(url,key+':'+P.token))
 add('p','Galibiyet +3 • Sıralama sunucu yeniden başladığında sıfırlanır.')
}
function arenaMessage(m){
 if(m.queue){$('net').textContent='Arena • '+m.queue+' / '+m.size;return true}
 if(m.board){
  disconnect();tab('Dünya sıralaması')
  add('p','ID • '+m.id)
  if(!m.board.length)add('p','Henüz sonuç yok')
  m.board.forEach(([id,n],i)=>add('p',(i+1)+'.  '+(id===m.id?'★ ':'')+id+'    •    '+n+' pts'))
  btn('Ağ maçı',online);return true
 }
 return false
}
function profile(){
 tab('Profil')
 add('p',P.name+'   •   '+P.xp+' XP')
 add('p','Galibiyet • '+Math.round(100*P.wins/Math.max(1,P.games))+'%')
 add('p','Gol yemeden • '+(P.clean||0))
 add('p','Online • '+(P.onlineWins||0)+'   🏆 '+(P.trophies||0))
 btn('Başarımlar',rewards);btn('Kulübüm',club);btn('Son 10 maç',matchHistory)
}
const cpuRows=rows.filter(b=>b.t)
function cpuRow(dt){
 let best=Infinity,row
 for(const b of cpuRows){
  let dx=(b.x-x)*Math.sign(u)
  let cost=Math.abs(dx)+(dx<-.45?8:0)
  if(cost<best){best=cost;row=b}
 }
 const horizon=Math.min([0,.22,.5][level],Math.max(0,(row.x-x)/(u||1)))
 let target=z+v*horizon
 while(Math.abs(target)>3.78)target=Math.sign(target)*(7.56-Math.abs(target))
 const man=row.men.reduce((a,b)=>Math.abs(target-a.z)<Math.abs(target-b.z)?a:b)
 const a=sides[1]
 a.z+=clamp(clamp((target-man.z)/row.limit,1)-a.z,dt*[.75,1.7,3.25][level])
 if(Math.abs(row.x-x)<.55+Math.abs(u)*.035&&a.k<=0){
  a.k=.2;a.power=[10,13,15][level];a.spin=level===2?-Math.sign(z)*1.3:0
 }
}
const stands=new T.Group()
s.add(stands)
for(let d of [-1,1])for(let i=0;i<3;i++){
 box(0,-.45+i*.29,d*(4.96+i*.62),18,.42,.59,0x142642,stands)
 for(let j=0;j<9;j++)box(j*2-8,-.23+i*.29,d*(4.96+i*.62),1.74,.055,.13,white,stands)
}
const changePitch=$('theme').onchange
$('theme').onchange=()=>{
 changePitch()
 const index=$('theme').selectedIndex
 stands.visible=index>=3
 stands.children.forEach((m,i)=>{if(i%10)m.material.color.set(i%2?(index===3?0x37ffe4:0xffae43):0xffffff)})
}

