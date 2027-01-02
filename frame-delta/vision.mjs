// Coordinates in the candidate = reference coordinates + estimated shift.
const gap=(a,b,i,j)=>Math.max(Math.abs(a[i]-b[j]),Math.abs(a[i+1]-b[j+1]),Math.abs(a[i+2]-b[j+2]));
export function inspect(a,b,w,h,register=true){
 if(!Number.isInteger(w)||!Number.isInteger(h)||Math.min(w,h)<32||w*h>3000000||a.length!==4*w*h||a.length!==b.length)throw Error('Use matching dimensions, at least 32 px per side and at most 3 MP.');
 const points=[];
 const stride=Math.max(1,Math.ceil(Math.sqrt(w*h/80000)));
 for(let y=6;y<h-6;y+=stride)for(let x=6;x<w-6;x+=stride){
   const i=4*(y*w+x);
   if(Math.max(gap(a,a,i,i+4),gap(a,a,i,i+4*w),gap(a,a,i,i-4),gap(a,a,i,i-4*w))>20)points.push(i);
 }
 const ranks=[];
 for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){
   const d=4*(dy*w+dx);
   let cost=0;
   for(const i of points)cost+=Math.min(60,gap(a,b,i,i+d));
   ranks.push({dx,dy,cost:cost/Math.max(1,points.length)});
 }
 ranks.sort((u,v)=>u.cost-v.cost);
 const best=ranks[0],zero=ranks.find(p=>!p.dx&&!p.dy);
 const reliable=points.length>=40&&best.cost<20&&ranks[1].cost-best.cost>2;
 const apply=register&&reliable&&best.cost<zero.cost*.75;
 const {dx,dy}=apply?best:zero;
 const mask=new Uint8Array(w*h),queue=new Int32Array(w*h);
 let pixels=0,excluded=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   if(x+dx<0||x+dx>=w||y+dy<0||y+dy>=h){excluded++;continue}
   const k=y*w+x;
   if(gap(a,b,k*4,(k+dy*w+dx)*4)>32){pixels++;mask[k]=1}
 }
 const boxes=[];
 let count=0;
 for(let k=0;k<mask.length;k++)if(mask[k]){
   let left=w,top=h,right=0,bottom=0,n=1;
   queue[0]=k;mask[k]=0;
   for(let q=0;q<n;q++){
     const p=queue[q],x=p%w,y=Math.floor(p/w);
     left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
     for(let r=Math.max(0,y-1);r<=Math.min(h-1,y+1);r++)
       for(let c=Math.max(0,x-1);c<=Math.min(w-1,x+1);c++){
         const idx=r*w+c;
         if(mask[idx]){mask[idx]=0;queue[n++]=idx}
       }
   }
   if(n>=6){
     count++;
     boxes.push({x:left+dx,y:top+dy,width:right-left+1,height:bottom-top+1,pixels:n});
     if(boxes.length>100){boxes.sort((a,b)=>b.pixels-a.pixels);boxes.pop()}
   }
 }
 return {dx,dy,reliable,excluded,pixels,count,boxes:boxes.sort((a,b)=>b.pixels-a.pixels)};
}
