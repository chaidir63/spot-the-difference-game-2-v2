/* The atlas is authored as plain data. Coordinates use a 600 × 570 illustration. */
window.Atlas = {};
(() => {
  const chapters = [
    {name:'Gentle', subtitle:'Learn to look', range:[0,4], size:1.08, hue:19, decoys:7},
    {name:'Curious', subtitle:'Look a little closer', range:[4,9], size:.94, hue:15, decoys:10},
    {name:'Sharp', subtitle:'Trust the tiny details', range:[9,14], size:.82, hue:12, decoys:13},
    {name:'Expert', subtitle:'For the patient eye', range:[14,18], size:.72, hue:9, decoys:17}
  ];
  // name, composition, sky, ground, accent, foliage, horizon, object vocabulary
  const definitions = [
    ['Lantern Market','market','#214950','#a67760','#e5a75e','#568a70',235,['lantern','teapot','vase','basket']],
    ['Harbor at First Light','harbor','#edba91','#618d96','#c5684d','#477b76',185,['buoy','shell','fish','crate']],
    ['Alpine Postcards','alpine','#b8d8ce','#7e9d80','#b8614d','#336e66',315,['flower','mug','bird','basket']],
    ['The Saffron Caravan','desert','#efce9b','#d5a06d','#b3624c','#6d8b72',250,['vase','lantern','basket','mug']],
    ['Canopy Collectors','rainforest','#8bbcb0','#49796d','#e5ac66','#255f54',165,['bird','flower','mushroom','vase']],
    ['After Hours Alley','neon','#283857','#46616b','#d98291','#548b8a',290,['lantern','mug','vase','fish']],
    ['Butter & Crumb','bakery','#d5bca1','#bc9473','#bb694f','#698572',150,['bread','mug','teapot','flower']],
    ['The Wandering Library','library','#5c7e79','#a27e62','#cf985f','#668f75',110,['book','mug','vase','lantern']],
    ['A Hill of Stars','observatory','#263b5c','#5f7b73','#d8b86d','#32615f',330,['star','lantern','book','mug']],
    ['Saltwater Promenade','beach','#b3d5cf','#ceb88d','#d57756','#57928b',190,['shell','buoy','fish','flower']],
    ['The Last Harvest','farm','#ddc893','#a6a36d','#bd754b','#5b7c51',265,['pumpkin','basket','flower','mug']],
    ['Platform Seventeen','station','#b4c7bc','#a6947e','#bc6b4c','#4e8178',250,['clock','book','mug','basket']],
    ['A Thousand Blue Rooms','aquarium','#325e78','#688d91','#e3af72','#397f7a',100,['fish','shell','star','vase']],
    ['Courtyard of Keys','castle','#c4c5b0','#a8a78c','#ac7959','#5d8067',285,['vase','bird','flower','lantern']],
    ['The Midnight Ice Fair','ice','#324565','#8dbabf','#d9947c','#4b8486',285,['star','lantern','mug','bird']],
    ['The Glasshouse Keeper','greenhouse','#a9c8b7','#a6a68c','#cd835c','#3f7966',285,['flower','vase','bird','mushroom']],
    ['Gardens Above the City','rooftop','#d8a78e','#909f87','#c46d56','#4d8270',245,['flower','bird','teapot','vase']],
    ['An October to Remember','autumn','#d9bf8d','#b68b66','#cb8850','#7b875a',270,['pumpkin','mushroom','basket','lantern']]
  ];
  const layouts = {
    market:[[94,144],[424,126],[266,290],[492,331],[100,431],[343,455],[223,493],[521,493]],
    harbor:[[110,250],[452,228],[305,344],[492,427],[76,452],[257,480],[390,520],[540,520]],
    alpine:[[120,206],[450,260],[272,330],[515,374],[80,433],[215,479],[385,485],[525,510]],
    desert:[[110,190],[430,170],[280,307],[490,350],[82,435],[240,453],[389,490],[530,510]],
    rainforest:[[103,135],[424,185],[250,260],[500,318],[73,405],[219,455],[374,472],[522,510]],
    neon:[[91,162],[456,116],[260,280],[500,360],[83,431],[232,468],[381,498],[534,510]],
    bakery:[[95,170],[449,169],[260,280],[496,312],[91,415],[240,425],[386,487],[526,503]],
    library:[[100,163],[449,161],[262,265],[500,324],[80,410],[237,447],[383,490],[520,510]],
    observatory:[[102,146],[450,180],[277,318],[506,355],[86,426],[240,461],[390,496],[529,510]],
    beach:[[108,241],[447,249],[276,350],[499,404],[80,457],[222,490],[380,520],[532,520]],
    farm:[[108,230],[448,206],[278,319],[497,370],[81,431],[229,470],[381,495],[532,512]],
    station:[[101,150],[454,142],[270,281],[499,333],[85,422],[231,468],[383,495],[528,511]],
    aquarium:[[99,139],[450,159],[273,262],[502,316],[80,414],[222,455],[378,493],[526,511]],
    castle:[[101,185],[449,200],[271,302],[500,355],[81,431],[229,470],[382,495],[526,511]],
    ice:[[103,174],[448,201],[277,302],[497,351],[83,425],[230,469],[379,497],[526,510]],
    greenhouse:[[96,161],[446,151],[278,286],[506,326],[81,414],[230,461],[382,485],[525,516]],
    rooftop:[[103,180],[446,186],[277,306],[498,365],[80,430],[228,470],[381,493],[526,512]],
    autumn:[[103,173],[447,209],[277,302],[499,362],[82,431],[228,469],[383,495],[528,511]]
  };
  const types = ['missing','recolored','pattern','moved','resized','added','pattern','recolored'];
  const scenes = definitions.map((d,id) => {
    const chapter = chapters.findIndex(c=>id>=c.range[0] && id<c.range[1]);
    const rule = chapters[chapter];
    const differences = layouts[d[1]].map(([x,y],i) => ({
      id:i, type:types[(i+id)%8], object:d[7][i%4],
      a:{x,y}, b:{x:x+(types[(i+id)%8]==='moved'?7-chapter:0),y},
      radius:23-chapter, size:rule.size, hue:rule.hue, count:3,
    }));
    const random=rng(9101+id*91),decoys=[];
    for(let attempt=0;decoys.length<rule.decoys&&attempt<2000;attempt++){const x=30+random()*540,y=365+random()*175;if(differences.every(v=>Math.hypot(x-v.a.x,y-v.a.y)>52)&&decoys.every(v=>Math.hypot(x-v.x,y-v.y)>27))decoys.push({x,y,object:d[7][decoys.length%4],size:.46+(decoys.length%3)*.07});}
    return {id,name:d[0],kind:d[1],sky:d[2],ground:d[3],accent:d[4],leaf:d[5],horizon:d[6],vocabulary:d[7],chapter,seed:7717+id*413,decoys,differences};
  });
  function rng(seed) { return () => {seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;}; }
  Object.assign(Atlas,{scenes,chapters,rng,W:600,H:570});
})();
