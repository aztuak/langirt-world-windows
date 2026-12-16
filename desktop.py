from pathlib import Path
import struct
png=Path('res/drawable-nodpi/icon.png').read_bytes()
Path('game.ico').write_bytes(struct.pack('<HHHBBBBHHII',0,1,1,0,0,0,0,1,32,len(png),22)+png)
s=Path('assets/index.html').read_text(encoding='utf8')
s=s.replace('requestAnimationFrame(frame)\n</script>', '''requestAnimationFrame(frame)
const held=new Set()
window.addEventListener('keydown',e=>{
 if(!running)return
 if(e.code==='Escape'){pauseGame();return}
 if(!['ArrowUp','ArrowDown','KeyW','KeyS','Enter','Space'].includes(e.code))return
 e.preventDefault();held.add(e.code)
 if(!e.repeat&&(e.code==='Space'||e.code==='Enter'))strike(sides[live?role:+(level===3&&e.code==='Enter')])
})
window.addEventListener('keyup',e=>held.delete(e.code))
window.addEventListener('blur',()=>held.clear())
function keyboard(dt){
 if(!running){held.clear();return}
 const two=level===3&&!live
 for(let i=0;i<=(two?1:0);i++){
 let d=Number((i===0&&held.has('KeyS'))||((!two||i===1)&&held.has('ArrowDown')))-Number((i===0&&held.has('KeyW'))||((!two||i===1)&&held.has('ArrowUp')))
 if(d){let a=sides[live?role:i];a.z=clamp(a.z+dt*d*P.sens*.7,1);if(live)localZ=a.z}
 }
}
</script>''').replace("last=now\nif(running)","last=now;keyboard(dt)\nif(running)").replace('3D / MASA FUTBOLU','F11 • Tam ekran   /   Esc • Duraklat').replace('↕ Sürükle · Dokun ve vur','W/S · Boşluk').replace("level===3?'W/S · Boşluk':'CPU'","level===3?'↑/↓ · Enter':'CPU'").replace("level===3?'W/S · Boşluk':kind","level===3?'↑/↓ · Enter':kind")
assert 'function keyboard' in s and 'last=now;keyboard' in s
Path('game.bin').write_text(s,encoding='utf8')
