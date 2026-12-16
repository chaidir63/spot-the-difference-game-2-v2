/* Small ink-and-gouache drawing vocabulary, reused by all original compositions. */
(() => {
  function pen(ctx) {
    const ink='#29494a';
    ctx.lineJoin='round';ctx.lineCap='round';
    const path=(points,fill,stroke=ink,width=1.6)=>{ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}};
    const rect=(x,y,w,h,fill,stroke=ink,r=2)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.6;ctx.stroke();}};
    const ellipse=(x,y,rx,ry,fill,stroke=ink)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke();}};
    const line=(x,y,xx,yy,color=ink,width=1.6)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();};
    const text=(label,x,y,size=12,color=ink)=>{ctx.fillStyle=color;ctx.font=`bold ${size}px Georgia`;ctx.textAlign='center';ctx.fillText(label,x,y);};
    function leaf(x,y,size,color,angle=0){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-size,-size,size*.1,-size*2);ctx.quadraticCurveTo(size,-size,0,0);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=.7;ctx.stroke();line(0,0,0,-size*1.4,'#abc19a',.7);ctx.restore();}
    function plant(x,y,scale=1,color='#4f8b70',flowers=false){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);path([[-15,-3],[-11,22],[11,22],[15,-3]],'#b97858');rect(-17,-8,34,8,'#ce9670');ellipse(0,-7,13,3,'#6e604c');for(let i=0;i<7;i++){const a=(i-3)*.28;line(0,-8,Math.sin(a)*29,-45+Math.abs(i-3)*5,color,2);leaf(Math.sin(a)*29,-25-Math.abs(i-3)*2,12,color,a);if(flowers&&i%2===0){const fx=Math.sin(a)*32,fy=-45+Math.abs(i-3)*4;for(let j=0;j<5;j++)ellipse(fx+Math.cos(j*1.26)*4,fy+Math.sin(j*1.26)*4,4,4,'#e7bd89',null);ellipse(fx,fy,2,2,'#a5784e',null);}}ctx.restore();}
    function tree(x,y,s=1,color='#4b7f67',pine=false){ctx.save();ctx.translate(x,y);ctx.scale(s,s);path([[-7,0],[-4,-98],[5,-98],[9,0]],'#826d53');if(pine){for(let i=0;i<4;i++)path([[-42+i*7,-30-i*25],[0,-110-i*9],[42-i*7,-30-i*25]],color);}else{for(let i=0;i<9;i++)ellipse(Math.sin(i*4)*29,-85+Math.cos(i*4)*25,29,24,i%3===0?'#729b76':color);for(let i=0;i<14;i++)leaf(Math.sin(i*9)*53,-56-(i*17%70),8,'#91ad7f',i);}ctx.restore();}
    function house(x,y,w,h,wall,roof,windows=3){rect(x,y,w,h,wall);path([[x-8,y],[x+w/2,y-40],[x+w+8,y]],roof);line(x+w/2,y-40,x+w/2,y-50);for(let i=0;i<windows;i++){const xx=x+12+i*(w-26)/windows;rect(xx,y+18,15,23,'#e9cb90');line(xx+7,y+18,xx+7,y+41);line(xx,y+29,xx+15,y+29);}rect(x+w*.42,y+h-33,21,33,'#537c72');for(let j=0;j<3;j++)line(x+7,y+h-8-j*13,x+w*.35,y+h-8-j*13,'#b59a79',1);}
    function garland(y,color='#e6b67b'){for(let i=0;i<12;i++){let x=i*55;line(x,y+(i-5)**2*.5,x+55,y+(i-4)**2*.5,ink,1.4);path([[x+7,y+(i-5)**2*.5],[x+28,y+25+(i-5)**2*.5],[x+43,y+(i-5)**2*.5]],i%2?color:'#a7b8a0');}}
    function prop(object,x,y,scale=1,color='#cc986a',count=3){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
      if(object==='lantern'){line(0,-22,0,-15);rect(-10,-13,20,26,color);rect(-12,-16,24,4,'#536e60');rect(-12,12,24,4,'#536e60');for(let i=0;i<count;i++)line(-7+i*14/(count-1),-10,-7+i*14/(count-1),10,'#f8da9d',1.5);line(0,16,0,23);}
      else if(object==='vase'){path([[-7,-18],[7,-18],[5,-7],[14,7],[10,18],[-10,18],[-14,7],[-5,-7]],color);ellipse(0,-18,7,2,'#54756c');for(let i=0;i<count;i++)line(-9,-3+i*13/(count-1),9,-3+i*13/(count-1),'#ead2a1',2);}
      else if(object==='mug'){ellipse(12,1,7,8,null);rect(-12,-12,24,27,color);ellipse(0,-12,12,3,'#5d6d5c');for(let i=0;i<count;i++)ellipse(-8+i*16/(count-1),4,2.3,2.4,'#f2d7aa',null);}
      else if(object==='teapot'){ellipse(0,3,15,12,color);path([[-12,1],[-24,-9],[-22,4],[-12,10]],color);ellipse(17,0,7,8,null);rect(-9,-10,18,4,color);ellipse(0,-14,3,3,color);for(let i=0;i<count;i++)ellipse(-7+i*14/(count-1),5,2.2,2.3,'#f4dcb3',null);}
      else if(object==='basket'||object==='crate'){rect(-17,-9,34,26,color);if(object==='basket')ellipse(0,-9,12,14,null);for(let i=0;i<count;i++)line(-12+i*24/(count-1),-7,-12+i*24/(count-1),14,'#ead2a1',1.5);line(-16,1,16,1);line(-16,9,16,9);}
      else if(object==='flower'){line(0,17,0,-8,'#527e61',3);leaf(0,14,9,'#679575',-.8);for(let i=0;i<count+3;i++){const a=i*Math.PI*2/(count+3);ellipse(Math.cos(a)*9,-9+Math.sin(a)*9,6,6,color);}ellipse(0,-9,5,5,'#e3bd68');}
      else if(object==='bird'){ellipse(0,3,14,9,color);ellipse(10,-7,8,8,color);path([[17,-8],[24,-5],[17,-3]],'#d8ab6f');path([[-11,3],[-24,-8],[-19,8]],color);ellipse(13,-9,1.5,1.5,'#29494a',null);for(let i=0;i<count;i++)line(-8+i*16/(count-1),0,-6+i*16/(count-1),6,'#f0d0a0',1.4);line(-3,12,-3,18);line(3,12,3,18);}
      else if(object==='fish'){ellipse(0,0,17,10,color);path([[-14,0],[-25,-11],[-25,11]],color);ellipse(10,-3,2,2,'#29494a',null);for(let i=0;i<count;i++)line(-9+i*18/(count-1),-7,-9+i*18/(count-1),7,'#f1d3a0',1.5);}
      else if(object==='shell'){ctx.beginPath();ctx.moveTo(0,15);ctx.bezierCurveTo(-33,-12,-15,-25,0,-16);ctx.bezierCurveTo(15,-25,33,-12,0,15);ctx.fillStyle=color;ctx.fill();ctx.stroke();for(let i=0;i<count;i++)line(0,13,-12+i*24/(count-1),-14,'#f0d6ac',2);}
      else if(object==='buoy'){ellipse(0,0,14,18,color);rect(-13,-4,26,9,'#ead7ab');ellipse(0,-20,4,4,null);for(let i=0;i<count;i++)line(-8+i*16/(count-1),7,-8+i*16/(count-1),12,'#886e53',1.3);}
      else if(object==='book'){rect(-15,-18,30,36,color);rect(-15,-18,5,36,'#657f6b');for(let i=0;i<count;i++)line(-4,-10+i*20/(count-1),10,-10+i*20/(count-1),'#edcf99',2);}
      else if(object==='bread'){ellipse(0,2,21,13,color);for(let i=0;i<count;i++)line(-11+i*22/(count-1),-6,-16+i*22/(count-1),1,'#f3d6a1',3);}
      else if(object==='pumpkin'){for(let i=0;i<5;i++)ellipse((i-2)*5,4,10,14,color);line(0,-11,3,-20,'#547b59',4);for(let i=0;i<count;i++)ellipse(-9+i*18/(count-1),4,2.2,2.4,'#e7b970',null);}
      else if(object==='mushroom'){rect(-4,0,8,18,'#e1cda5');ctx.beginPath();ctx.ellipse(0,0,21,15,0,Math.PI,Math.PI*2);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.stroke();for(let i=0;i<count;i++)ellipse(-11+i*22/(count-1),-5-(i%2)*4,2.7,2.4,'#edd5ad',null);}
      else if(object==='clock'){ellipse(0,0,19,19,color);ellipse(0,0,15,15,'#eadcba');line(0,0,0,-9);line(0,0,8,4);for(let i=0;i<count;i++)ellipse(-9+i*18/(count-1),10,2,2,'#29494a',null);}
      else if(object==='star'){const p=[];for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,r=i%2?8:19;p.push([Math.cos(a)*r,Math.sin(a)*r]);}path(p,color);for(let i=0;i<count;i++)line(-8+i*16/(count-1),-4,-8+i*16/(count-1),5,'#886e53',2);}
      ctx.restore();
    }
    return {path,rect,ellipse,line,text,leaf,plant,tree,house,garland,prop};
  }
  Atlas.pen=pen;
})();
