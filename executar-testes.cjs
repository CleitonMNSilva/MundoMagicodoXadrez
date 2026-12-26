const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const tests = [
  ...fs.readdirSync(__dirname).filter(name=>/^testes.*\.(cjs|mjs)$/.test(name)).sort(),
  'AUDITORIA-v39.cjs',
  'validar-banco-jornada.mjs',
  'production/music/test-rotation.js'
];
let failed=0;
for (const test of tests) {
  const result=spawnSync(process.execPath,[path.join(__dirname,test)],{cwd:__dirname,stdio:'inherit',timeout:120_000});
  if(result.error) console.error(result.error.message);
  if(result.status!==0){failed++;console.error('FALHA: '+test);}
  else console.log('PASS: '+test);
}
console.log((tests.length-failed)+'/'+tests.length+' rotinas aprovadas.');
process.exitCode=failed?1:0;
