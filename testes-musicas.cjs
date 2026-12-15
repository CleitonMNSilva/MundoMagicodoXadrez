const assert=require('node:assert/strict'),{tunes,render}=require('./trilhas.js');
const hashes=new Set();
for(const [id,[name,,tempo,,chords,melody]] of tunes.entries()){
 const bars=melody.split(' ');
 assert.equal(chords.length,bars.length);
 assert(bars.every(b=>b.length===bars[0].length),name);
 const buffer=render(id),pcm=new Int16Array(buffer,44);
 assert.equal(new DataView(buffer).getUint32(40,true),pcm.byteLength);
 assert.equal(pcm.length,Math.round(22050*30/tempo*bars.length*bars[0].length));
 const peak=pcm.reduce((p,x)=>Math.max(p,Math.abs(x)),0);
 assert(peak>5000&&peak<32767);
 hashes.add(require('crypto').createHash('sha256').update(pcm).digest('hex'));
 console.log(name,(pcm.length/22050).toFixed(1),'s',peak);
}
assert.equal(hashes.size,6)
