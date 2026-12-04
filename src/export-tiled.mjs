import {rooms,objects,desks,seats,blocked,key,WIDTH,HEIGHT} from './headquarters.mjs';
import {writeFileSync} from 'node:fs';
const size=16, count=WIDTH*HEIGHT;
const layers=Object.fromEntries(['floor','walls','furniture-below','furniture-above','collision'].map(name=>[name,{name,type:'tilelayer',width:WIDTH,height:HEIGHT,data:Array(count).fill(0)}]));
const put=(name,x,y,gid)=>{if(x>=0&&x<WIDTH&&y>=0&&y<HEIGHT)layers[name].data[y*WIDTH+x]=gid;};
for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){put('floor',x,y,783+(x%2)+16*(y%2));if(blocked.has(key(x,y)))put('collision',x,y,1);}
for(const r of rooms){for(let x=r.x;x<r.x+r.w;x++){put('walls',x,r.y,522);put('walls',x,r.y+r.h-1,570);}for(let y=r.y;y<r.y+r.h;y++){put('walls',r.x,y,530);put('walls',r.x+r.w-1,y,533);}for(const [x,y] of r.doors)put('walls',x,y,0);}
for(const d of desks){const o=objects.find(o=>o.id===d.id);for(let i=0;i<2;i++){put('furniture-below',o.x+i,o.y,2+i);put('furniture-above',o.x+i,o.y,365+i);}}
let id=1;
const point=(name,[x,y])=>({id:id++,name,point:true,x:x*size,y:y*size});
const spawn=[...desks.map((d,i)=>point(i===0?'desk-ceo':'pc-'+i,d.seat)),...seats.map((s,i)=>point('warroom-'+(i+1),s)),point('entrance',[15,22])];
const zones=rooms.map(r=>({id:id++,name:r.id==='conference'?'boardroom':r.id==='recreation'?'cafeteria':r.id,x:r.x*size,y:r.y*size,width:r.w*size,height:r.h*size}));
const tilesets=[{firstgid:1,image:'../tilesets/office-tileset.png',imagewidth:256,imageheight:512,columns:16,tilecount:512,tilewidth:16,tileheight:16},{firstgid:513,image:'../tilesets/a5-office-floors-walls.png',imagewidth:256,imageheight:512,columns:16,tilecount:512,tilewidth:16,tileheight:16},{firstgid:1025,image:'../tilesets/interiors.png',imagewidth:256,imageheight:1424,columns:16,tilecount:1424,tilewidth:16,tileheight:16}];
export const map={type:'map',orientation:'orthogonal',renderorder:'right-down',infinite:false,width:WIDTH,height:HEIGHT,tilewidth:size,tileheight:size,tilesets,layers:[...Object.values(layers),{name:'spawn-points',type:'objectgroup',objects:spawn},{name:'zones',type:'objectgroup',objects:zones}].map((l,i)=>({...l,id:i+1,visible:l.name!=='collision',opacity:1,x:0,y:0})),nextobjectid:id,nextlayerid:8};
if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify(map));
