import {addLocalArt} from './local-art.mjs';
import {Application,Graphics,Container} from 'pixi.js';
import {WIDTH,HEIGHT,TILE,rooms,objects,seats,desks,Headquarters,route} from './headquarters.mjs';
async function main(){
const app=new Application();await app.init({width:WIDTH*TILE,height:HEIGHT*TILE,antialias:false,resolution:1,background:0xD4EAB0});document.querySelector('#floor').append(app.canvas);
const floor=new Graphics(),furniture=new Graphics(),season=new Graphics(),people=new Container();app.stage.addChild(floor,furniture,season,people);
const rect=(g,x,y,w,h,c)=>g.rect(x,y,w,h).fill(c);
for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++)rect(floor,x*TILE,y*TILE,TILE,TILE,(x+y)%2?0xB5D589:0xD4EAB0);
for(const r of rooms){const x=r.x*TILE,y=r.y*TILE,w=r.w*TILE,h=r.h*TILE;for(let j=1;j<r.h-1;j++)for(let i=1;i<r.w-1;i++)rect(floor,x+i*TILE,y+j*TILE,TILE,TILE,(i+j)%2?0xC9A66B:0xE5C896);floor.rect(x+1,y+1,w-2,h-2).stroke({color:0x8B6F47,width:6});for(const [dx,dy] of r.doors)rect(floor,dx*TILE,dy*TILE,TILE,TILE,0xE8D8B0);}
const leds=[];
for(const o of objects){if(o.type==='tree'||o.type==='wrapping')continue;const x=o.x*TILE+3,y=o.y*TILE+3,w=o.w*TILE-6,h=o.h*TILE-6;rect(furniture,x,y,w,h,0x1A1320);rect(furniture,x+2,y+2,w-4,h-4,0x8B6F47);
if(o.type==='rack'){rect(furniture,x+4,y+4,w-8,h-8,0x3D2E4A);for(let j=8;j<h-6;j+=8){rect(furniture,x+7,y+j,w-14,5,0x6B5878);leds.push([x+w-12,y+j+1]);}}
else if(o.type==='desk'){rect(furniture,x+3,y+3,w-6,h-6,0xE5C896);rect(furniture,x+8,y+4,24,14,0x1A1320);rect(furniture,x+10,y+6,20,10,0x4ECDC4);rect(furniture,x+8,y+20,24,4,0x3D2E4A);}
else if(o.type==='conference'){rect(furniture,x+4,y+4,w-8,h-8,0xE5C896);}
else {rect(furniture,x+4,y+4,w-8,h-8,0xF4E9C7);}}
for(const [x,y] of [...seats,...desks.map(d=>d.seat)]){rect(furniture,x*TILE+8,y*TILE+8,16,16,0x3D2E4A);rect(furniture,x*TILE+10,y*TILE+10,12,10,0x6B5878);}
const art=new Container();app.stage.addChildAt(art,2);await addLocalArt(art,objects,TILE);
const lights=new Graphics();app.stage.addChildAt(lights,2);
const h=new Headquarters();h.sync([{id:'Prime',status:'idle'}]);const avatar=new Graphics();people.addChild(avatar);
let path=[],target=null,returning=false,elapsed=0;const a=h.agents.get('Prime');avatar.position.set(a.position[0]*TILE+4,a.position[1]*TILE+4);
function sprite(frame){avatar.clear();rect(avatar,6,3,12,10,0x1A1320);rect(avatar,8,5,8,7,0xE5C896);rect(avatar,7,4,10,3,0x3D2E4A);rect(avatar,6,13,12,7,0x4ECDC4);rect(avatar,8,20,3,3-(frame===1?1:0),0x1A1320);rect(avatar,14,20,3,3-(frame===3?1:0),0x1A1320);}
sprite(0);
document.querySelector('#meeting').onclick=()=>{if(target||path.length)return;path=h.meetingTargets()[0].path??[];returning=false;};
document.querySelector('#season').onclick=()=>{h.season.christmas=!h.season.christmas;};
app.ticker.add(t=>{const dt=t.deltaMS/1000;elapsed+=dt;lights.clear();for(let i=0;i<leds.length;i++){const [x,y]=leds[i];rect(lights,x,y,3,3,(Math.floor(elapsed*3)+i)%4?0x6BCF7F:0xFFD93D);}
season.clear();if(h.season.christmas){const x=28*TILE,y=39*TILE;for(let j=0;j<4;j++)rect(season,x+28-j*6,y+j*10,8+j*12,10,0x6BCF7F);rect(season,x+29,y+40,6,12,0x8B6F47);if(h.season.snow)for(let i=0;i<60;i++)rect(season,(i*97)%app.screen.width,Math.floor((i*53+elapsed*18)%app.screen.height),2,2,0xFFFDF5);}
if(!target&&path.length)target=path.shift();if(target){const tx=target[0]*TILE+4,ty=target[1]*TILE+4,dx=tx-avatar.x,dy=ty-avatar.y,d=Math.hypot(dx,dy);if(d<=80*dt){avatar.position.set(tx,ty);a.position=target;target=null;if(!path.length&&!returning){returning=true;path=h.homeTarget('Prime')??[];}}else{avatar.x+=dx/d*80*dt;avatar.y+=dy/d*80*dt;}sprite(Math.floor(elapsed*8)%4);}else sprite(0);});

}
main().catch(error=>{console.error('Preview initialization failed',error);});
