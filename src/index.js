const fs=require('fs'),path=require('path');
const dir=(process.env['INPUT_LOCALES-DIR']||process.env.INPUT_LOCALES_DIR)||'locales';
const langs=(process.env.INPUT_LANGUAGES||'hi,ml,ta,te,kn,bn,mr').split(',').map(s=>s.trim());
const strict=(process.env.INPUT_STRICT||'false')==='true';
function load(code){const p=path.join(dir,code+'.json');return fs.existsSync(p)?JSON.parse(fs.readFileSync(p,'utf8')):null;}
function flat(o,p='',out={}){for(const k in o){const key=p?p+'.'+k:k;if(o[k]&&typeof o[k]==='object')flat(o[k],key,out);else out[key]=String(o[k]);}return out;}
const en=load('en');if(!en){console.log('No en.json found in '+dir);process.exit(strict?1:0);}
const base=flat(en);let totalIssues=0;const lines=['## Lipi India readiness',''];
for(const lang of langs){const data=load(lang);if(!data){lines.push('- '+lang+': locale file missing');totalIssues++;continue;}
 const loc=flat(data);let issues=0;
 for(const k in base){if(!(k in loc)){issues++;lines.push('- '+lang+' missing key: '+k);continue;}
  const ph=s=>(s.match(/\{\w+\}/g)||[]).sort().join(',');
  if(ph(base[k])!==ph(loc[k])){issues++;lines.push('- '+lang+' placeholder mismatch: '+k);}
  if(loc[k]===base[k]&&/[A-Za-z]{4,}/.test(base[k])){issues++;lines.push('- '+lang+' English leftover: '+k);}}
 const score=Math.max(0,Math.round(100-(issues/Math.max(1,Object.keys(base).length))*100));
 lines.push('- '+lang+' readiness: '+score+'/100, '+issues+' issues');totalIssues+=issues;}
console.log(lines.join('\n'));
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,lines.join('\n')+'\n');
process.exit(strict&&totalIssues>0?1:0);
