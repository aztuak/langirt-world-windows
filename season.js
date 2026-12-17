
let stage=''

const localText=(tr,en)=>P.en?en:tr
function arenaButtons(url){
 btn(localText('Hesabım','Account'),()=>accountPage(url))
 for(const [label,key] of [['Dünya sıralaması','btop'],['Dereceli maç','brank'],['Turnuva • 4','bcup']])
  btn(label,()=>P.betaKey?connect(url,key+':'+P.betaKey):accountPage(url))
 add('p',localText('Her galibiyet +3 • İlk 50','Each win +3 • Top 50'))
}
function accountPage(url,status=''){
 tab(localText('Hesabım','Account'))
 const msg=add('p',status);msg.id='net'
 const request=(mode,key)=>connect(url,mode+':'+key)
 if(P.betaKey){
  add('p','ID • '+P.betaId)
  btn(localText('Puanımı göster','View my score'),()=>request('btop',P.betaKey))
  btn(localText('Kurtarma kodunu göster','Show recovery code'),()=>{
   const code=add('input','');code.value=P.betaKey;code.readOnly=true;code.onclick=()=>code.select();code.select()
   add('p',localText('Bu kodu güvenle sakla ve kimseyle paylaşma.','Keep this code private and safe.'))
   code.scrollIntoView({block:'nearest'})
  })
  btn(localText('Bu cihazdan çık','Sign out here'),()=>{
   tab(localText('Kodunu sakladın mı?','Saved your code?'))
   btn(localText('Evet, çık','Yes, sign out'),()=>{clearAccount();accountPage(url)})
   btn('↩',()=>accountPage(url))
  })
  btn(localText('Hesabı sil','Delete account'),()=>{
   tab(localText('Kalıcı silme','Delete permanently'))
   add('p',localText('Puanlar ve çevrimiçi kupalar geri alınamaz. Yerel kariyer korunur.','Scores and online cups will be lost. Local career stays.')).id='net'
   btn(localText('Kalıcı olarak sil','Delete forever'),()=>request('erase',P.betaKey))
   btn('↩',()=>accountPage(url))
  })
 }else{
  add('p',localText('Kimliğin ve puanın sıralamada görünür. Kodunu sakla. Yalnızca çevrimiçi puan ve kupalar taşınır.','Your ID and points are public. Save your code. Only online scores and cups transfer.'))
  btn(localText('Ücretsiz hesap oluştur','Create free account'),()=>{
   const key=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
   request('createAccount',key)
  })
  const field=add('input','');field.type='password';field.placeholder=localText('Kurtarma kodu','Recovery code');field.autocomplete='off'
  btn(localText('Hesabı geri yükle','Restore account'),()=>request('restore',field.value.trim().toLowerCase()))
 }
 btn(localText('Gizlilik','Privacy'),()=>{
  tab(localText('Gizlilik','Privacy'))
  add('p',localText('İsteğe bağlı hesabın için kodunun özeti, oyuncu kimliğin, puan ve kupa sayın PostgreSQL üzerinde saklanır. Kimlik ve puan sıralamada görünür. Maç bağlantıları Render üzerinden işlenir. Yerel kariyer bu cihazda kalır. Hesabım menüsünden çevrimiçi verilerini silebilirsin.','Optional accounts store a recovery code hash, player ID, score and cups in PostgreSQL. ID and score appear on the board. Render handles online connections. Career stays local. Delete online data in Account.'))
  const link=add('input','');link.value='https://langirt-world.onrender.com/privacy';link.readOnly=true;link.onclick=()=>link.select()
  add('p','tuluga88@gmail.com')
  btn('↩',()=>accountPage(url))
 })
 btn('Ağ maçı',online)
}
function clearAccount(){delete P.betaKey;delete P.betaId;save()}
function betaReply(m,url,key){
 if(m.busy||m.offline||m.missing){
  disconnect();if(running)menu(true)
  if(m.missing&&key.endsWith(':'+P.betaKey))clearAccount()
  accountPage(url,m.missing?localText('Hesap bulunamadı','Account not found'):localText('İşlem tamamlanamadı. Daha sonra tekrar dene.','Unavailable. Try again later.'));return true
 }
 if(typeof m.erased==='boolean'){
  disconnect();clearAccount();accountPage(url,m.erased?localText('Hesap silindi','Account deleted'):localText('Hesap bulunamadı','Account not found'));return true
 }
 if(m.id&&!m.board){
  disconnect();P.betaKey=key.split(':')[1];P.betaId=m.id;save()
  accountPage(url,localText('Bağlandı • Kurtarma kodunu sakla','Connected • Save your recovery code'));return true
 }
 return false
}

function arenaMessage(m){
 if(m.queue){$('net').textContent='Arena • '+m.queue+' / '+m.size;return true}
 if(m.board){
  disconnect();tab('Dünya sıralaması')
  add('p','ID • '+m.id+' • '+m.points+' pts • 🏆 '+m.cups+(m.points?' • #'+m.position:''))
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

