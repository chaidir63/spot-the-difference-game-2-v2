const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),crypto=require('node:crypto');
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function files(dir,prefix=''){return fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name),prefix+e.name+'/'):[prefix+e.name]);}
const gameFiles=files('game'),remote=gameFiles.filter(f=>/https?:/.test(fs.readFileSync(path.join('game',f),'utf8')));assert.deepEqual(remote,[]);
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-repro-'));
for(const name of ['a','b'])execFileSync(process.execPath,['main.ts'],{env:{...process.env,MAKEFUN_OUTPUT_DIR:path.join(temp,name)},stdio:'pipe'});
const a=files(path.join(temp,'a')),b=files(path.join(temp,'b'));assert.deepEqual(a,b);
const hashes=a.map(f=>{const aa=fs.readFileSync(path.join(temp,'a',f)),bb=fs.readFileSync(path.join(temp,'b',f));assert(aa.equals(bb),f+' differs');return {file:f,sha256:hash(aa),bytes:aa.length};});
const report={offlineGameFiles:gameFiles.length,remoteReferences:remote.length,buildRuns:2,identicalFiles:a.length,dossierSha256:hash(fs.readFileSync(path.join(temp,'a/dossier.json'))),hashes};
fs.writeFileSync('/tmp/atlas-build-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));fs.rmSync(temp,{recursive:true,force:true});
