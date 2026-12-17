
function language(){
 const toggle=document.createElement('button')
 toggle.style.cssText='position:absolute;top:2%;right:1%;padding:4px 8px;z-index:5;font-size:12px'
 toggle.textContent=P.en?'TR':'EN'
 $('menu').append(toggle)
 toggle.onclick=()=>{P.en=!P.en;save();location.reload()}
 if(!P.en)return
 document.documentElement.lang='en'
 const words=`5 GOL|5 GOALS
Üç maçı üst üste kazan. Kupa ödülü 150 altın.|Win three in a row for a 150 gold bonus.
Kayıt alanı kullanılamıyor|Storage unavailable
Adres geçersiz|Invalid address
Tek oyuncu|Single player
Kolay|Easy
Orta|Normal
Zor|Hard
İki kişi|Two players
Aynı ekran|Shared screen
Gece stadı|Night stadium
Gerçekçi|Classic
Ahşap|Wood
MAÇA BAŞLA|KICK OFF
YENİ MAÇ|NEW MATCH
Yeni maç|New match
DEVAM ET|RESUME
MAÇ DURAKLATILDI|PAUSED
Oynamak için telefonu yatay çevir|Rotate your phone to play
MASA FUTBOLU|FOOSBALL
Tam ekran|Fullscreen
Duraklat|Pause
Kariyere dön|Back to career
Kariyer|Career
Kulübüm|My club
Kulüp|Club
Kontroller|Controls
Ağ maçı|Online
Profil|Profile
Galibiyet|Wins
Gol yemeden|Clean sheets
Başarımlar|Achievements
Son 10 maç|Last 10 matches
İlk maçını tamamladığında sonuç burada görünecek.|Complete a match to see your history.
ile oyna|match
5 maçta 12 puan kazan ve 5 elmas al. Galibiyet 3 puan.|Earn 12 points in five games for five gems. Each win earns three points.
Ödüller ve sezon yolu|Rewards and season pass
Ödüller|Rewards
Günlük ödül alındı|Daily bonus claimed
Günlük giriş|Daily bonus
İlk zafer|First win
Duvar|The wall
Şampiyon|Champion
Golcü|Scorer
Usta|Master
Kupa sahibi|Cup winner
Ücretsiz ödül yolu • Her 100 XP için 50 altın ve 1 elmas|Free pass • 50 gold and one gem per 100 XP
Kademe|Tier
Takım adını kaydet|Save team name
Transferler|Transfers
Tek oyuncuda şut gücü|Solo shot power
Kadro tamamlandı|Squad complete
Gök mavisi|Sky blue
Limon|Lime
Mor|Purple
Kehribar|Amber
Sarı|Yellow
Beyaz|White
Pembe|Pink
Forma|Kit
Top|Ball
Manuel|Manual
Yarı otomatik|Assisted
Güç ve falso|Power and curve
Kaydırarak çubukları yönet, dokunarak vur.|Drag rods and tap to kick.
Takım topu takip eder. Şut için dokun.|Your team tracks the ball. Tap to shoot.
Sol düğmeyi sürükle, pas veya şut seç.|Drag the left stick and choose pass or shoot.
Basılı tutarak güç topla. Yana kaydırıp bırakarak falso ver.|Hold to charge. Swipe sideways and release to curve.
İki kişilik ve ağ maçlarında manuel kontrol kullanılır.|Local multiplayer and online games use manual controls.
Hassasiyet|Sensitivity
Ses|Sound
Açık|On
Kapalı|Off
İki oyuncu|Two players
Maç sonu|Full time
Kazandın!|You won!
Rakip kazandı|Opponent won
kazandı|won
Rövanş|Rematch
Yeni ağ maçı|New online match
Ana menü|Main menu
Hızlı eşleş veya arkadaşına oda kodunu gönder. Oda 3 dakika bekler.|Find a match or share a room code. Rooms expire in three minutes.
Odaya katıl|Join room
Özel oda aç|Create private room
Hızlı eşleş|Quick match
Dünya sıralaması|World rankings
Dereceli maç|Ranked match
Turnuva|Tournament
Sıralama sunucu yeniden başladığında sıfırlanır.|Rankings reset on server restart.
Henüz sonuç yok|No results yet
Bağlanıyor|Connecting
Bağlantı kesildi|Disconnected
Sunucuya veya odaya ulaşılamadı|Server or room unavailable
Final bekleniyor|Waiting for final
Rakip bekleniyor|Waiting for opponent
Oda kodu|Room code
Sunucu adresini ve oda seçimini kontrol et.|Check server and room code.
Maçtan ayrıldın|You left the match
Çık|Leave
GOL!|GOAL!
KIRMIZI|RED
Kırmızı|Red
Mavi|Blue
Sen •|You •
Pas|Pass
Şut için dokun|Tap to shoot
Şut|Shoot
Sürükle|Drag
Dokun ve vur|Tap to kick
Basılı tut · Yana kaydır · Bırak|Hold · Swipe · Release
Çeyrek final|Quarter-final
Yarı final|Semi-final
Lig|League
Kupa senin!|Cup won!
Kupa|Cup
Sezon sonu|Season over
Sezon|Season
şampiyonluk|titles
puan|points
maç|matches
galibiyet|wins
 gol| goals
altın|gold
elmas|gems`.split('\n').map(line=>line.split('|'))
 const translations=new Map(words)
 const pattern=new RegExp(words.map(([k])=>k).sort((a,b)=>b.length-a.length).map(k=>k.split('.').join('[.]')).join('|'),'g')
 function translate(node){
  if(node.nodeType===3){
   let value=node.data
   value=value.replace(pattern,key=>translations.get(key))
   if(value!==node.data)node.data=value
  }else if(!['SCRIPT','STYLE','CANVAS'].includes(node.nodeName)){
   if(node.placeholder==='6 haneli oda kodu')node.placeholder='6-digit room code'
   node.childNodes.forEach(translate)
  }
 }
 translate(document.body)
 new MutationObserver(changes=>changes.forEach(c=>c.addedNodes.forEach(translate))).observe(document.body,{subtree:true,childList:true})
}

