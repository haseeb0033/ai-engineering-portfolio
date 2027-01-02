import {inspect} from './vision.mjs';
const get=s=>document.querySelector(s);
const files=[...document.querySelectorAll('input[type=file]')];
const canvases=[get('#a'),get('#b')];
let images=[],report,epoch=0;
function surface(w,h){
 if(w<32||h<32||w*h>3000000||Math.max(w,h)>8192)throw Error('Use 32–8192 px per side, up to 3 megapixels.');
 const c=document.createElement('canvas');
 c.width=w;c.height=h;
 const ctx=c.getContext('2d');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
 return ctx;
}
function sample(i){
 const c=surface(640,360);
 c.translate(i*4,i*2);
 c.fillStyle='#edf2f6';c.fillRect(-5,-5,650,370);
 c.fillStyle='#fff';c.fillRect(34,30,572,295);
 function line(t,y,x=64,font='22px sans-serif'){
   c.font=font;c.fillStyle='#132e38';c.fillText(t,x,y);
 }
 line('Order summary',85,64,'bold 32px sans-serif');
 line('Linen tote   ×   2',139);line('PKR  2,400',139,440);
 line('Delivery',180);line('PKR     200',180,440);
 line('Total',242,64,'bold 24px sans-serif');line('PKR  2,600',242,440);
 if(!i){c.fillStyle='#056e62';c.fillRect(64,264,512,44);c.fillStyle='white';c.fillText('Confirm order',250,294)}
 return c;
}
function clear(message){
 report=null;get('#export').disabled=true;get('aside').textContent=message;
 get('pre').textContent=get('#note').textContent='';
}
function run(){
 clear('Choose both files or reload the sample.');
 if(images.length!==2)return;
 const [{width:w,height:h},other]=images.map(c=>c.canvas);
 if(w!==other.width||h!==other.height)return clear('Dimensions differ. Choose equal-size images.');
 const data=images.map((c,i)=>{
   const v=canvases[i];v.width=w;v.height=h;v.getContext('2d').drawImage(c.canvas,0,0);
   return c.getImageData(0,0,w,h).data;
 });
 report=inspect(...data,w,h,get('#align').checked);
 const {dx,dy,pixels,count,excluded,reliable,boxes}=report;
 const ctx=canvases[1].getContext('2d');
 ctx.strokeStyle='#e93445';ctx.lineWidth=Math.max(2,w/190);
 for(const r of boxes)ctx.strokeRect(r.x-2,r.y-2,r.width+4,r.height+4);
 get('aside').textContent=count+' review region(s) in compared area   ·   '+pixels.toLocaleString('en-US')+' changed pixels   ·   '+excluded.toLocaleString('en-US')+' pixels not compared   ·   Applied offset ('+dx+', '+dy+') px';
 get('#note').textContent=(!get('#align').checked?'Raw comparison.':reliable?'Alignment estimate passed edge checks.':'Weak or ambiguous alignment. Showing raw difference.')+' '+excluded+' border pixels outside overlap.'+(excluded?' Uncheck Align small shifts to inspect the full image in raw comparison.':'');
 get('pre').textContent=JSON.stringify(report,null,2);get('#export').disabled=false;
}
async function load(){
 const id=++epoch;
 images=[];clear('Choose both files.');
 for(const v of canvases)v.width=v.width;
 if(files.some(f=>!f.files.length))return;
 try{
   const pair=await Promise.all(files.map(async f=>{
     const file=f.files[0];
     if(!['image/png','image/jpeg'].includes(file.type)||file.size>10000000)throw Error('Use PNG or JPEG up to 10 MB.');
     const pic=await createImageBitmap(file);
     try{const c=surface(pic.width,pic.height);c.drawImage(pic,0,0);return c}finally{pic.close()}
   }));
   if(id===epoch){images=pair;run()}
 }catch(e){if(id===epoch)clear(e.message)}
}
files.forEach(f=>f.onchange=load);
get('#align').onchange=run;
get('#reset').onclick=()=>{
 epoch++;files.forEach(f=>f.value='');images=[sample(0),sample(1)];get('#align').checked=true;run();
};
get('#export').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
 a.download='frame-delta.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
};
get('#reset').click();
