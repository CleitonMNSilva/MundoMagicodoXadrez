const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const tracks=require('./trilhas.js').tunes;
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
check('boas-vindas',20.6,true);check('viagem-xadrez',25,false);
for(let i=1;i<=15;i++)check('aula-'+i,7.8,false);
['peao','rainha','rei','bispo','cavalo','torre'].forEach((name,i)=>{
 const t=tracks[i];check('clipe-'+name,t[5].replaceAll(' ','').length*30/t[2],true)
});
console.log('23 vídeos decodificados, duração e canais de áudio conferidos');
