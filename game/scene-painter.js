/* Eighteen compositions: architecture first, then local detail and authored changes. */
(() => {
  function paintScene(canvas,scene,side) {
    const ctx=canvas.getContext('2d');ctx.reset();
    const p=Atlas.pen(ctx),r=Atlas.rng(scene.seed),s=scene;
    const {rect,ellipse,line,path,text,leaf,plant,tree,house,garland,prop}=p;
    const gradient=ctx.createLinearGradient(0,0,0,570);gradient.addColorStop(0,s.sky);gradient.addColorStop(.68,'#e1d0a5');gradient.addColorStop(1,s.ground);ctx.fillStyle=gradient;ctx.fillRect(0,0,600,570);
    const night=['market','neon','observatory','ice'].includes(s.kind);
    // Deliberate sky texture, each stroke stable across both versions.
    for(let i=0;i<100;i++){const x=r()*600,y=r()*s.horizon;ctx.globalAlpha=.18;line(x,y,x+5+r()*17,y,night?'#e9d6a8':'#fff7d4',.8);}ctx.globalAlpha=1;
    if(night){for(let i=0;i<52;i++){let x=r()*600,y=r()*s.horizon;ellipse(x,y,1+r(),1,'#e8d7a4',null);}ellipse(504,53,23,23,'#e7d9ad');ellipse(513,47,22,22,s.sky,null);}else{ellipse(476,72,31,31,'#efd8a3',null);for(let i=0;i<8;i++){let x=r()*600,y=20+r()*120;ellipse(x,y,24+r()*28,5,'#e8dfbd',null);}}
    // All exteriors have a distant silhouette and a patterned ground plane.
    path([[0,s.horizon+25],[0,s.horizon-15],[100,s.horizon-45],[180,s.horizon-10],[280,s.horizon-65],[380,s.horizon-20],[500,s.horizon-50],[600,s.horizon],[600,570],[0,570]],s.ground,null);
    for(let i=0;i<90;i++){let y=s.horizon+r()*(570-s.horizon),x=r()*600;ctx.globalAlpha=.2;line(x,y,x+6+r()*20,y,'#355c56',1);}ctx.globalAlpha=1;
    function paving(start=360,color='#c3b799'){for(let y=start;y<570;y+=22){const offset=(Math.floor(y/22)%2)*24;for(let x=-40+offset;x<620;x+=52){rect(x+2,y+2,47,17,color,'#9b9b80',4);line(x+7,y+6,x+24,y+6,'#d6c6a3',1);}}}
    function shelf(x,y,w=180){rect(x,y,w,10,'#8a7155');line(x+10,y+10,x+10,y+50);line(x+w-10,y+10,x+w-10,y+50);}
    function windowGrid(x,y,w,h,cols=4,rows=3){rect(x,y,w,h,'#9bb7a3');for(let i=1;i<cols;i++)line(x+i*w/cols,y,x+i*w/cols,y+h,'#466f68',3);for(let i=1;i<rows;i++)line(x,y+i*h/rows,x+w,y+i*h/rows,'#466f68',3);line(x+8,y+5,x+w*.5,y+h*.6,'#d1d1ab',3);}
    function potsOnShelf(x,y,n=6,step=45){shelf(x-20,y+18,n*step);for(let i=0;i<n;i++)plant(x+i*step,y,.56+(i%3)*.15,s.leaf,i%3===0);}
    function crates(x,y){for(let i=0;i<3;i++){rect(x+i*27,y-i*8,34,30,'#ad8a62');line(x+i*27+3,y-i*8+4,x+i*27+29,y-i*8+26,'#685d48',2);line(x+i*27+29,y-i*8+4,x+i*27+3,y-i*8+26,'#685d48',2);}}
    function banner(label,x,y,w=150){rect(x-w/2,y,w,28,'#e5cf9f');text(label,x,y+19,Math.min(15,w/(label.length*.65)));}
    function stall(x,y,w,label){rect(x,y,w,115,'#b7a179');rect(x-8,y-20,w+16,25,'#d6ad77');for(let i=0;i<w/20;i++)rect(x-8+i*20,y-20,10,25,s.accent,null);banner(label,x+w/2,y+9,w-14);shelf(x-5,y+91,w+10);for(let i=0;i<5;i++)prop(s.vocabulary[i%4],x+20+i*(w-35)/5,y+72,.6,s.accent);line(x+3,y+110,x+3,y+150,'#5d6b55',5);line(x+w-3,y+110,x+w-3,y+150,'#5d6b55',5);}
    switch(s.kind){
      case 'greenhouse': {
        paving(352,'#bdb697');
        // Tall Victorian glass roof fills the frame; every pane holds botanical detail.
        path([[14,370],[14,131],[300,13],[586,131],[586,370]],'#86a99a','#315e59',5);
        for(let i=0;i<8;i++){let x=20+i*80;line(300,20,x,135,'#467a70',3);line(x,135,x,369,'#467a70',4);}
        for(let y=140;y<370;y+=63)line(15,y,585,y,'#527d6f',4);
        for(let i=0;i<7;i++){line(28+i*80,143,75+i*80,194,'#c5cfad',3);}
        for(let i=0;i<8;i++)tree(40+i*78,345,.55+(i%2)*.16,'#598a6f');
        path([[232,376],[232,188],[300,157],[368,188],[368,376]],'#89a995','#3b6e63',4);
        windowGrid(243,206,114,168,2,3);line(300,164,300,375,'#3c6a60',5);ellipse(312,297,3,3,'#ead7a1');
        potsOnShelf(49,323,4,47);potsOnShelf(399,278,4,48);
        potsOnShelf(56,389,3,48);potsOnShelf(416,414,3,53);
        rect(152,412,196,14,'#997f5b');line(166,426,158,476,'#68775a',6);line(337,426,344,477,'#68775a',6);
        for(let i=0;i<5;i++)plant(175+i*35,397,.55,'#5d8c67',i%2===0);
        for(let i=0;i<5;i++){line(65+i*113,0,65+i*113,79+(i%2)*25,'#536f5d',1.4);plant(65+i*113,88+(i%2)*25,.68,'#4c8972');}
        plant(24,506,1.5,s.leaf);plant(570,510,1.45,s.leaf);
        rect(282,478,51,37,'#a98e65');rect(277,475,61,7,'#c1a379');prop('vase',306,455,1,'#9fb594');
        banner('BOTANICAL SOCIETY',300,79,178);break;
      }
      case 'market': {
        paving(354,'#b29878');for(let i=0;i<7;i++)house(i*96-20,145+(i%2)*25,100,155,'#7b8d77','#415e58');
        garland(50);garland(102,'#c99872');
        for(let i=0;i<10;i++){let x=20+i*64,y=80+(i%3)*19;line(x,0,x,y);prop('lantern',x,y,.8,i%2?'#d5a16c':'#b98964');}
        stall(25,249,157,'TEA & TALES');stall(386,259,185,'ODD LITTLE THINGS');
        rect(210,326,145,66,'#97866a');for(let i=0;i<7;i++)prop(i%2?'vase':'teapot',225+i*18,319,.58,s.accent);
        crates(32,473);plant(561,458,1.2,s.leaf);rect(296,477,91,22,'#876b52');line(310,499,310,532);line(372,499,372,532);break;
      }
      case 'harbor': {
        rect(0,185,600,385,'#749c9c',null);for(let i=0;i<100;i++){let x=r()*600,y=195+r()*360;line(x,y,x+12+r()*44,y,i%2?'#a4b9a7':'#527f84',1.5);}
        for(let i=0;i<7;i++)house(i*93-14,118+(i%3)*13,82,90,'#c4b18e',i%2?'#9b6b52':'#6c8c7b');
        path([[330,570],[142,570],[251,284],[319,284]],'#b79a72');for(let y=300;y<570;y+=18)line(151+(570-y)*.35,y,330-(570-y)*.03,y,'#7b7960',2);
        for(let i=0;i<4;i++){rect(205+i*28,303+i*62,8,31,'#7e7159');ellipse(209+i*28,303+i*62,6,3,'#c4b087');}
        function boat(x,y,sz){ctx.save();ctx.translate(x,y);ctx.scale(sz,sz);path([[-70,0],[70,0],[48,29],[-45,29]],'#bf7855');line(0,0,0,-138,'#4b6c67',4);path([[4,-128],[4,-10],[70,-10]],'#e5d4ae');path([[-5,-105],[-5,-10],[-56,-10]],'#a7bbab');for(let j=0;j<4;j++)line(-40+j*24,6,-30+j*24,18,'#e4be8d',2);ctx.restore();}
        boat(117,310,.95);boat(438,322,1.25);boat(543,211,.48);crates(18,495);plant(574,525,1.2,'#4d8174');break;
      }
      case 'alpine': {
        path([[0,255],[130,29],[242,247],[324,70],[489,267],[560,139],[600,253],[600,390],[0,390]],'#8ba7a0');
        path([[70,138],[130,29],[188,142],[150,121],[132,145],[111,119]],'#e2dfbd');path([[270,173],[324,70],[390,171],[348,149],[327,172],[305,146]],'#e2dfbd');
        for(let i=0;i<13;i++)tree(i*52,330+(i%3)*15,.75,s.leaf,true);
        house(38,264,148,127,'#dac59d','#a76f53');house(351,282,181,123,'#c3b18a','#8b6554');house(220,241,93,110,'#c7bc96','#a36f58');
        for(let x=0;x<600;x+=26){line(x,419,x,459,'#a48f67',4);line(x,431,x+26,431,'#a48f67',4);}
        path([[229,570],[392,570],[320,361],[278,361]],'#c9bb92',null);for(let i=0;i<28;i++)ellipse(r()*600,451+r()*110,3,2,'#d6bb78',null);
        plant(21,506,1.1,s.leaf,true);crates(436,479);break;
      }
      case 'desert': {
        path([[0,241],[101,173],[244,230],[383,148],[600,220],[600,570],[0,570]],'#cda078',null);
        path([[0,337],[100,270],[300,332],[470,249],[600,304],[600,570],[0,570]],'#dbb180',null);
        for(let i=0;i<10;i++){let x=i*73;line(x,294,x+50,289,'#edc894',2);}
        house(390,201,136,104,'#c8ae83','#af8062');rect(432,155,47,50,'#c8ae83');ellipse(456,155,24,22,'#bb936e');
        for(let k=0;k<3;k++){let x=94+k*167,y=327+k*24;ellipse(x,y,45,24,'#b98e63');ellipse(x+47,y-32,10,22,'#b98e63');ellipse(x+52,y-54,16,8,'#b98e63');for(let j=0;j<4;j++)line(x-26+j*17,y+13,x-31+j*20,y+66,'#8b7957',7);rect(x-24,y-34,46,28,'#aa6550');for(let j=0;j<4;j++)line(x-21+j*12,y-33,x-21+j*12,y-8,'#e0be82',2);}
        path([[20,432],[80,332],[154,432]],'#b16c51');path([[80,332],[80,432],[154,432]],'#d5ae77');crates(440,462);plant(573,520,1.3,s.leaf);break;
      }
      case 'rainforest': {
        for(let i=0;i<9;i++){const x=i*80-20;path([[x,0],[x+18,0],[x+40,570],[x-5,570]],i%2?'#49766a':'#35675f');}
        for(let i=0;i<24;i++){let x=r()*600,y=r()*190;ellipse(x,y,40+r()*35,24+r()*30,i%3===0?'#739e7b':'#457d66');}
        path([[215,570],[351,570],[305,200],[275,200]],'#a7b9a2');for(let i=0;i<30;i++)line(245+i%3*25,250+i*10,315+i%3*20,253+i*10,'#d3cfaa',1);
        for(let i=0;i<11;i++){let x=i*62;line(x,6,x+12,266+(i%3)*38,'#739477',2);for(let j=0;j<8;j++)leaf(x+12,45+j*25,11,s.leaf,j%2?1:-1);}
        house(345,240,159,103,'#a2a17e','#6b8b65');rect(333,345,185,10,'#7b785a');line(354,355,345,434,'#726e50',6);line(493,355,504,438,'#726e50',6);
        for(let i=0;i<10;i++)plant(i*65,530+(i%2)*18,1.3+(i%3)*.2,s.leaf,i%3===0);break;
      }
      case 'neon': {
        paving(366,'#687b79');
        for(let i=0;i<4;i++){let x=i<2?i*110:370+(i-2)*115;rect(x,20+(i%2)*60,100,370,i%2?'#556578':'#4a6571');for(let yy=38;yy<330;yy+=45)for(let xx=x+12;xx<x+90;xx+=32)rect(xx,yy,18,25,yy%3?'#c4ad91':'#8eaca1');}
        path([[194,570],[412,570],[345,242],[263,242]],'#7e9290',null);
        windowGrid(15,236,160,126,4,2);windowGrid(423,251,164,116,4,2);
        rect(34,93,40,122,'#cc8e94');text('夜',54,128,26,'#f0d4b0');text('茶',54,174,26,'#f0d4b0');rect(495,64,71,34,'#74a9a5');text('OPEN',530,87,17,'#f6d0b0');
        for(let i=0;i<5;i++){line(190,46+i*31,425,100+i*24,'#b09491',1);prop('lantern',218+i*32,102+i*21,.68,'#d19b89');}
        for(let i=0;i<24;i++){let x=r()*600,y=395+r()*160;line(x,y,x+24,y,'#a9ae9d',1.8);}
        crates(18,494);plant(565,506,1.25,s.leaf);break;
      }
      case 'bakery': {
        rect(0,0,600,570,'#d3bd99',null);for(let y=0;y<350;y+=24)for(let x=-20+(y%48?30:0);x<600;x+=65)rect(x,y,60,21,'#ceba99','#b8a58b');
        windowGrid(28,52,544,292,6,3);rect(277,90,130,252,'#879c86');windowGrid(287,100,110,179,2,3);banner('BUTTER & CRUMB',300,22,240);
        for(let y=205;y<345;y+=110){shelf(35,y,214);shelf(424,y,142);for(let i=0;i<6;i++)prop('bread',52+i*31,y-17,.69,'#c49360',3);}
        rect(15,347,570,94,'#9b8c6f');rect(9,339,582,17,'#bf9d72');
        for(let i=0;i<8;i++)prop(i%3?'bread':'teapot',38+i*70,331,.85,s.accent);
        paving(443,'#c7b494');rect(143,402,181,41,'#b4926b');for(let i=0;i<6;i++)prop('bread',158+i*30,405,.7,'#d3a467');plant(556,497,1.4,s.leaf);break;
      }
      case 'library': {
        rect(0,0,600,570,'#879581',null);
        for(let bay=0;bay<3;bay++){const x=18+bay*198;rect(x,29,176,350,'#786f55');for(let row=0;row<5;row++){let y=48+row*63;for(let i=0;i<9;i++){const ht=24+r()*22;rect(x+8+i*18,y+44-ht,13,ht,['#b18561','#a3a080','#668875','#c8ab77'][i%4]);line(x+11+i*18,y+48-ht,x+17+i*18,y+48-ht,'#e2cba0',1.5);}shelf(x,y+46,176);}}
        path([[0,450],[600,450],[600,570],[0,570]],'#b89d77');for(let i=0;i<16;i++)line(i*55-100,570,300+(i-8)*20,379,'#8d8465',1);
        rect(161,387,274,17,'#9c7c58');line(184,404,170,489,'#77674e',8);line(411,404,426,489,'#77674e',8);
        for(let i=0;i<7;i++)prop('book',184+i*35,372,.7,['#b98360','#8b9d7b'][i%2]);
        line(478,75,478,415,'#c4af7b',6);line(515,75,515,415,'#c4af7b',6);for(let y=100;y<420;y+=35)line(477,y,516,y,'#c4af7b',4);
        ellipse(95,493,38,12,'#82785c');rect(62,445,66,42,'#b88960');plant(556,513,1.25,s.leaf);banner('THE WANDERING LIBRARY',300,1,269);break;
      }
      case 'observatory': {
        path([[0,363],[95,302],[215,327],[330,220],[440,280],[600,330],[600,570],[0,570]],'#658675');
        for(let i=0;i<9;i++)tree(i*79,400+(i%3)*20,.6,s.leaf,true);
        rect(232,214,161,133,'#b4b89a');ctx.beginPath();ctx.ellipse(312,214,81,79,0,Math.PI,Math.PI*2);ctx.fillStyle='#859c8c';ctx.fill();ctx.strokeStyle='#355c58';ctx.stroke();
        line(310,137,310,212,'#506f66',4);line(282,145,282,211,'#506f66',2);rect(284,268,51,79,'#57796e');
        ctx.save();ctx.translate(397,365);ctx.rotate(-.4);rect(-11,-114,22,102,'#c7ac79');rect(-17,-123,34,14,'#c7ac79');ctx.restore();line(397,365,365,429,'#665f4e',5);line(397,365,426,429,'#665f4e',5);
        path([[203,570],[407,570],[328,346],[289,346]],'#acac8b',null);for(let i=0;i<9;i++){ellipse(30+i*67,487+(i%2)*28,8,4,'#748b71');}
        garland(35,'#d7c18b');crates(28,478);break;
      }
      case 'beach': {
        rect(0,184,600,386,'#86afa6',null);for(let y=200;y<420;y+=18){for(let x=-20;x<600;x+=75)line(x,y,x+48,y,'#bbcfb6',2);}
        path([[0,449],[600,366],[600,570],[0,570]],'#d5c299');
        path([[0,350],[600,294],[600,375],[0,439]],'#b29871');for(let i=0;i<30;i++)line(i*30,350-i*2.7,i*30+5,438-i*3.2,'#8a8264',1.5);
        for(let i=0;i<11;i++){let x=i*62;line(x,331-i*5.8,x,391-i*5.8,'#8c8464',5);line(x,346-i*5.8,x+62,340-i*5.8,'#8c8464',4);}
        for(let i=0;i<3;i++)house(33+i*190,238-i*11,115,86,['#bb9477','#8eaa95','#c5b283'][i],'#886d59');
        for(let i=0;i<3;i++){let x=70+i*220,y=92+i%2*28;path([[x,y],[x-16,y+14],[x,y+26],[x+16,y+14]],s.accent);line(x,y+26,x+30,y+110,'#786d56',1);}
        for(let i=0;i<20;i++)ellipse(r()*600,455+r()*110,3,2,'#b49e75',null);plant(570,520,1.4,s.leaf);break;
      }
      case 'farm': {
        for(let i=0;i<8;i++)path([[i*120-300,570],[i*120-240,570],[320+(i-4)*14,290],[310+(i-4)*14,290]],i%2?'#c6b175':'#8f9c65',null);
        house(35,204,171,139,'#b77e59','#826c54');rect(76,277,83,66,'#776f51');line(76,277,158,343,'#d1ba83',4);line(158,277,76,343,'#d1ba83',4);
        rect(395,198,71,135,'#b6af87');ellipse(430,198,36,16,'#9b9270');line(430,100,430,197,'#6d7558',5);for(let i=0;i<4;i++){ctx.save();ctx.translate(430,137);ctx.rotate(i*Math.PI/2+.3);path([[0,0],[53,-12],[57,1],[0,7]],'#c2b78b');ctx.restore();}
        for(let i=0;i<11;i++)tree(i*63,281,.5,s.leaf);
        for(let i=0;i<26;i++){let x=r()*600,y=355+r()*200;prop('pumpkin',x,y,.38+r()*.2,'#bf9258',2);}
        crates(390,446);rect(167,390,116,30,'#a89163');ellipse(192,431,19,19,'#6e7555');ellipse(260,431,19,19,'#6e7555');break;
      }
      case 'station': {
        paving(350,'#b6aa8d');rect(0,65,600,59,'#6b8f81');
        for(let x=5;x<600;x+=98){line(x,66,x+45,18,'#517668',7);line(x+45,18,x+94,66,'#517668',7);line(x,124,x,354,'#527a6b',9);}
        rect(24,204,552,128,'#577f73');rect(24,191,552,21,'#c0b58b');for(let x=43;x<570;x+=74)windowGrid(x,221,53,57,2,1);for(let x=80;x<570;x+=100)ellipse(x,335,19,19,'#526a5c');
        banner('PLATFORM 17',300,116,173);prop('clock',300,75,1.5,'#bb9866');
        rect(82,387,144,16,'#a58b63');line(95,403,95,448,'#6f7960',5);line(214,403,214,448,'#6f7960',5);
        rect(381,417,108,17,'#a58b63');line(395,434,395,479,'#6f7960',5);line(476,434,476,479,'#6f7960',5);
        for(let i=0;i<6;i++){rect(32+i*91,543,61,13,'#decda5');}crates(20,470);plant(568,487,1.3,s.leaf);break;
      }
      case 'aquarium': {
        rect(0,0,600,570,'#6e9596',null);
        for(let bay=0;bay<3;bay++){let x=16+bay*196;rect(x,39,176,344,'#3c7b85','#b6b79a',12);for(let i=0;i<18;i++){let xx=x+r()*169,yy=62+r()*270;ellipse(xx,yy,2+r()*3,3,null,'#78aba6');}for(let i=0;i<5;i++)plant(x+20+i*32,353,.8,'#629d83');for(let i=0;i<7;i++)prop('fish',x+20+r()*130,99+r()*190,.44+r()*.25,['#d1af77','#88b6aa','#b4c59e'][i%3]);}
        for(let y=405;y<570;y+=25)for(let x=-20;x<600;x+=60)path([[x,y],[x+30,y-10],[x+60,y],[x+30,y+10]],'#8ea99d','#70908a',1);
        for(let i=0;i<3;i++){rect(47+i*194,381,111,12,'#b9b99a');text(['TIDAL GARDENS','THE BLUE FOREST','LITTLE WONDERS'][i],102+i*194,391,8);}
        rect(170,447,175,14,'#baae87');line(186,461,186,497,'#66897a',6);line(331,461,331,497,'#66897a',6);plant(26,500,1.3,s.leaf);plant(570,521,1.3,s.leaf);break;
      }
      case 'castle': {
        paving(353,'#bcb99b');rect(0,118,600,239,'#acb197');for(let y=128;y<349;y+=25)for(let x=-20+(y%50?30:0);x<600;x+=65)rect(x,y,60,22,'#b3b49a','#959f89');
        for(let i=0;i<3;i++){let x=28+i*225;rect(x,40,84,313,'#b6b89d');for(let j=0;j<3;j++)rect(x+j*29,22,20,27,'#b6b89d');windowGrid(x+23,98,38,72,2,2);}
        ctx.beginPath();ctx.moveTo(242,354);ctx.lineTo(242,221);ctx.arc(300,221,58,Math.PI,0);ctx.lineTo(358,354);ctx.closePath();ctx.fillStyle='#718e79';ctx.fill();ctx.stroke();for(let x=251;x<355;x+=17)line(x,220,x,350,'#a7ad8b',4);
        ellipse(300,444,95,27,'#8c9f88');ellipse(300,437,82,20,'#9db8a2');rect(294,373,12,63,'#b4b595');ellipse(300,375,43,12,'#c2c3a2');line(300,330,300,368,'#9db8a2',4);
        for(let i=0;i<5;i++)plant(30+i*130,518,.95,s.leaf,true);break;
      }
      case 'ice': {
        path([[0,370],[100,324],[240,366],[410,300],[600,354],[600,570],[0,570]],'#b0cec8');for(let i=0;i<10;i++)tree(i*70,321,.8,'#5c9690',true);
        for(let i=0;i<3;i++){let x=22+i*204;house(x,258,143,114,'#92bbbd','#bdd4cd');for(let yy=272;yy<365;yy+=27)line(x,yy,x+143,yy,'#c0d6cc',2);}
        garland(56,'#d7aa87');garland(106,'#a4c8bc');
        for(let i=0;i<8;i++){const x=25+i*80;prop('star',x,78+(i%2)*33,.7,'#d9bd8e');}
        ellipse(300,453,172,51,'#92b9b9');ellipse(300,453,148,38,'#a1c3bf');for(let i=0;i<20;i++)line(154+r()*280,423+r()*60,177+r()*280,423+r()*60,'#c3d7cb',.8);
        // Frost-cut rosettes, a gift stall, skaters and sculpted ice animals.
        for(let k=0;k<3;k++){let x=22+k*204;for(let j=0;j<6;j++){let xx=x+14+j*22;line(xx,295,xx+8,300,'#c6ded0',1);line(xx+8,300,xx,305,'#c6ded0',1);}for(let j=0;j<4;j++){let xx=x+21+j*31;ellipse(xx,349,10,10,null,'#c2ded1');line(xx-6,349,xx+6,349,'#c2ded1',1);line(xx,343,xx,355,'#c2ded1',1);}}
        stall(27,354,115,'WINTER WARMERS');
        for(let k=0;k<3;k++){let x=421+k*36,y=418+k%2*19;rect(x,y,29,25,['#bd9c8a','#a3bab0','#b8bba0'][k]);line(x+14,y,x+14,y+25,'#ddc796',3);line(x,y+12,x+29,y+12,'#ddc796',2);ellipse(x+10,y-4,5,3,null,'#ddc796');ellipse(x+19,y-4,5,3,null,'#ddc796');}
        function skater(x,y,color){ellipse(x,y-24,7,8,'#d9b996');rect(x-8,y-16,16,22,color);rect(x-8,y-31,16,8,color);ellipse(x,y-34,3,3,'#e1c79f');line(x-7,y-12,x-20,y-4,'#426c69',3);line(x+7,y-12,x+20,y-20,'#426c69',3);line(x-3,y+6,x-11,y+21,'#4a6c67',4);line(x+4,y+6,x+15,y+15,'#4a6c67',4);line(x-15,y+23,x-3,y+23,'#e2dec4',2);line(x+10,y+17,x+23,y+17,'#e2dec4',2);line(x-8,y-15,x+9,y-15,'#e8c292',3);}
        skater(268,446,'#bc8e7d');skater(345,461,'#739d99');
        for(let k=0;k<2;k++){let x=70+k*466,y=527;ellipse(x,y,29,10,'#87b8ba');ellipse(x+15,y-15,12,12,'#b4d4ce');path([[x+6,y-22],[x+9,y-35],[x+15,y-24]],'#b4d4ce');path([[x+16,y-24],[x+26,y-34],[x+24,y-20]],'#b4d4ce');ellipse(x+20,y-16,2,2,'#4a7d79',null);line(x-25,y-2,x-32,y-19,'#aad0c9',8);}
        for(let i=0;i<10;i++){let x=12+i*67,y=550+(i%2)*12;tree(x,y,.27,'#659795',true);}
        for(let i=0;i<42;i++)ellipse(r()*600,r()*570,1.8,1.8,'#d9e1cc',null);crates(22,494);break;
      }
      case 'rooftop': {
        for(let i=0;i<13;i++){let x=i*51-5,ht=45+r()*140;rect(x,280-ht,45,ht,'#8a9e95');for(let j=0;j<5;j++)for(let k=0;k<3;k++)rect(x+6+k*12,290-ht+j*24,5,10,'#c2b59b',null);}
        paving(332,'#bdac8e');rect(0,278,600,54,'#a9aa8d');for(let x=0;x<600;x+=30){line(x,281,x,323,'#7d927b',2);}
        rect(33,141,10,240,'#7b8465');rect(548,141,10,240,'#7b8465');rect(22,128,548,16,'#7b8465');for(let x=40;x<560;x+=40)line(x,129,x+16,115,'#7b8465',7);
        for(let i=0;i<20;i++)leaf(28+i*30,131+(i%2)*15,18,s.leaf,i%2?1:-1);
        potsOnShelf(45,354,4,46);potsOnShelf(398,365,4,48);rect(203,409,149,12,'#a48a65');line(213,421,208,469,'#7d8463',6);line(340,421,346,469,'#7d8463',6);
        for(let i=0;i<5;i++)plant(31+i*136,509,.95,s.leaf,true);ellipse(308,328,32,32,'#c9b889');line(308,360,308,402,'#6f856b',4);break;
      }
      case 'autumn': {
        for(let i=0;i<8;i++)tree(i*84-10,342+(i%2)*30,1.15,['#bb975d','#9a995d','#be8956'][i%3]);
        paving(379,'#bfa37c');stall(26,262,151,'APPLE & SPICE');stall(387,269,182,'OCTOBER FINDS');garland(67,'#bb8d59');
        rect(201,351,150,47,'#ae8d60');for(let i=0;i<5;i++)prop('pumpkin',217+i*29,344,.65,'#c9985e');
        for(let i=0;i<43;i++)leaf(r()*600,409+r()*155,3+r()*3,['#bd8753','#d2aa6b','#8e955b'][i%3],r()*6);
        crates(35,487);plant(560,501,1.25,s.leaf);break;
      }
    }
    // Lookalikes make each target belong to a family instead of sitting in isolation.
    for(const d of s.decoys)prop(d.object,d.x,d.y,d.size,s.accent,3);
    // Small wall displays give the collectibles a physical home in the architecture.
    for(const d of s.differences){
      const pt=d.a;
      if(d.object==='lantern'){line(pt.x,pt.y-48,pt.x,pt.y-20,'#48685a',1);}
      if(pt.y<370&&!['bird','fish','star','lantern','buoy'].includes(d.object)){
        rect(pt.x-24,pt.y+21,48,5,'#a69470','#607c66');
        line(pt.x-16,pt.y+26,pt.x-8,pt.y+33,'#607c66',1.5);
        line(pt.x+16,pt.y+26,pt.x+8,pt.y+33,'#607c66',1.5);
      }
    }
    if(s.kind==='greenhouse'){
      for(let i=0;i<5;i++){let x=50+i*120;for(let j=0;j<5;j++){let y=125+j*31;line(x,y,x+Math.sin(j)*12,y+32,'#5f8d70',1.3);leaf(x+Math.sin(j)*12,y+16,8,'#739d76',j%2?.8:-.8);}}
      for(let i=0;i<3;i++){plant(45+i*253,544,.65,'#688667',true);}
    }
    // Both panels share all decoration. Only these eight records may vary.
    for(const d of s.differences){
      if((d.type==='missing'&&side==='b')||(d.type==='added'&&side==='a'))continue;
      const pt=d[side],changed=side==='b';let color=s.accent;
      if(d.type==='recolored'&&changed){const h=hexToHsl(s.accent);color=`hsl(${h[0]+d.hue} ${h[1]}% ${h[2]}%)`;}
      const size=d.size*(changed&&d.type==='resized'?1.19:1);
      prop(d.object,pt.x,pt.y,size,color,changed&&d.type==='pattern'?d.count+1:d.count);
    }
    // A quiet printed border anchors the illustrations to their paper frames.
    rect(3,3,594,564,null,'#29494a55',5);
  }
  function hexToHsl(hex){let [r,g,b]=hex.match(/[0-9a-f]{2}/g).map(x=>parseInt(x,16)/255);let mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,h=0,l=(mx+mn)/2;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return [h,Math.round(d?d/(1-Math.abs(2*l-1))*100:0),Math.round(l*100)];}
  Atlas.paintScene=paintScene;
})();
