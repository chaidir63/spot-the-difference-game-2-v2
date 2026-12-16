/* Pure rules shared by pointer input, hints and the catalog validator. */
(() => {
  const hit = (scene,found,side,x,y) => scene.differences.find(d=>!found.includes(d.id) && Math.hypot(x-d[side].x,y-d[side].y)<=d.radius);
  const nextHint = (scene,found) => scene.differences.find(d=>!found.includes(d.id));
  function validate(scenes) {
    const errors=[], totals={missing:0,added:0,recolored:0,moved:0,resized:0,pattern:0};
    for (const s of scenes) {
      if(s.differences.length!==8) errors.push(`${s.name}: expected 8`);
      for(const d of s.differences) {
        totals[d.type]++;
        for(const side of ['a','b']) {
          const p=d[side];
          if(p.x-d.radius<0||p.x+d.radius>600||p.y-d.radius<0||p.y+d.radius>570) errors.push(`${s.id}/${d.id}: outside`);
          for(const other of s.differences.filter(v=>v.id>d.id)) if(Math.hypot(p.x-other[side].x,p.y-other[side].y)<d.radius+other.radius) errors.push(`${s.id}: overlapping hit areas`);
          if(hit(s,[],side,p.x,p.y)?.id!==d.id) errors.push(`${s.id}/${d.id}: ambiguous solution`);
        }
      }
    }
    return {scenes:scenes.length,differences:scenes.reduce((n,s)=>n+s.differences.length,0),types:totals,errors};
  }
  Object.assign(Atlas,{hit,nextHint,validate});
})();
