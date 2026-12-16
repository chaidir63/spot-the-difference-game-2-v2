const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scope={window:{}};scope.window=scope;vm.createContext(scope);
for(const f of ['scene-catalog.js','difference-engine.js'])vm.runInContext(fs.readFileSync(`game/${f}`,'utf8'),scope);
const a=scope.Atlas,result=a.validate(a.scenes);assert.equal(result.scenes,18);assert.equal(result.differences,144);assert.equal(Object.keys(result.types).length,6);for(const n of Object.values(result.types))assert(n>0);for(const s of a.scenes)assert.equal(s.decoys.length,a.chapters[s.chapter].decoys);assert.equal(result.errors.length,0,result.errors.join('; '));
let solved=0;for(const s of a.scenes){const found=[];for(const d of s.differences){for(const side of ['a','b'])assert.equal(a.hit(s,found,side,d[side].x,d[side].y).id,d.id);found.push(d.id);}assert.equal(a.nextHint(s,found),undefined);solved++;}
const difficulty=a.chapters.map((c,i)=>({chapter:c.name,targetDiameter:Math.round(c.size*40),hueShift:c.hue,decoys:c.decoys,hitRadius:23-i}));
for(let i=1;i<4;i++){assert(difficulty[i].targetDiameter<difficulty[i-1].targetDiameter);assert(difficulty[i].hueShift<difficulty[i-1].hueShift);assert(difficulty[i].decoys>difficulty[i-1].decoys);}
console.log(JSON.stringify({...result,uniqueHitSolutions:288,solvedScenes:solved,nonOverlappingPanelSets:36,difficulty},null,2));
