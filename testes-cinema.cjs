const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');

// Technical media contract: the approved published class clips now contain audio.
function check(name,seconds,width,height){
 const src=name+'.mp4';
 const details=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',src]));
 const video=details.streams.filter(s=>s.codec_type==='video'),audio=details.streams.filter(s=>s.codec_type==='audio');
 assert.equal(video.length,1,src+' vídeo');assert.equal(audio.length,1,src+' áudio');
 const [v]=video,[a]=audio;
 assert.equal(v.codec_name,'h264',src);assert.equal(v.width,width,src);assert.equal(v.height,height,src);
 assert(Math.abs(Number(v.duration)-seconds)<.1,src+' duração de vídeo');
 assert.equal(a.codec_name,'aac',src);assert(Math.abs(Number(a.duration)-seconds)<.12,src+' duração de áudio');
 execFileSync('ffmpeg',['-v','error','-xerror','-i',src,'-f','null','-']);
}
check('viagem-xadrez',25,576,720);
for(let i=1;i<=15;i++)check('aula-'+i,7.8,576,720);
check('o-despertar-do-peao',7,576,324);
check('trailer-mundo-magico-v103',30,1280,720);
for(const file of ['index.html','sw.js','cinema.js']){
 assert.doesNotMatch(fs.readFileSync(file,'utf8'),/resgate[.]mp4|abrir-serie|boas-vindas|quarto[.](mp3|js)|trilhas[.]js|clipe-|#livros|cinema-song|O Quarto Bagunçado/)
}
console.log('18 vídeos: codec, dimensões, áudio, duração e decodificação aprovados. Sincronia labial requer avaliação visual.');
