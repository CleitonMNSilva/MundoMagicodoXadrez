function internationalWords(n,lang){
 if(lang==='pt-BR')return wheatWords(n);
 const en=lang==='en-US';
 const small=(en?'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen':'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve').split(' ');
 const tens=(en?'zero ten twenty thirty forty fifty sixty seventy eighty ninety':'cero diez veinte treinta cuarenta cincuenta sesenta setenta ochenta noventa').split(' ');
 const hundreds='cero ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos'.split(' ');
 function group(x){if(x<20)return small[x];if(!en&&x<30)return ['veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'][x-20];if(x<100)return tens[Math.floor(x/10)]+(x%10?(en?'-':' y ')+small[x%10]:'');if(!en&&x===100)return 'cien';return (en?small[Math.floor(x/100)]+' hundred':hundreds[Math.floor(x/100)])+(x%100?' '+group(x%100):'');}
 const ap=x=>x.replace(/veintiuno$/,'veintiún').replace(/uno$/,'un');
 function thousands(x){let a=Math.floor(x/1000),b=x%1000;return (a?(a===1?'mil':ap(group(a))+' mil'):'')+(a&&b?' ':'')+(b?group(b):'');}
 if(n===0n)return small[0];let parts=[],i=0;const base=en?1000n:1000000n;while(n){let x=Number(n%base);if(x){if(en)parts.unshift(group(x)+(i?' '+['','thousand','million','billion','trillion','quadrillion','quintillion'][i]:''));else parts.unshift(i?(x===1?'un':ap(thousands(x)))+' '+['','millón','billón','trillón'][i].replace(/ón$/,x===1?'ón':'ones'):thousands(x));}n/=base;i++;}return parts.join(' ');
}
