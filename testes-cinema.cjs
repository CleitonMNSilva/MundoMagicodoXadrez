const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');

const check=(name,seconds,audio)=>{
 const src=name+'.mp4';
 const details=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',src]));
 const [v,a]=details.streams;
 assert.equal(v.codec_name,'h264');assert.equal(v.width,576);assert.equal(v.height,720);
 assert(Math.abs(Number(v.duration)-seconds)<.1,src);
 assert.equal(Boolean(a),audio);
 if(audio){assert.equal(a.codec_name,'aac');assert(Math.abs(Number(a.duration)-seconds)<.12)}
 execFileSync('ffmpeg',['-v','error','-xerror','-i',src,'-f','null','-']);
};
check('viagem-xadrez',25,false);
for(let i=1;i<=15;i++)check('aula-'+i,7.8,false);
for(const file of ['index.html','sw.js','cinema.js']){
 assert.doesNotMatch(fs.readFileSync(file,'utf8'),/resgate[.]mp4|abrir-serie|boas-vindas|quarto[.](mp3|js)|trilhas[.]js|clipe-|#livros|cinema-song|O Quarto Bagunçado/)
}
console.log('15 vídeos das aulas e história do xadrez conferidos. Sem chamadas aos pilotos.')
