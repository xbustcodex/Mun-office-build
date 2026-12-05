// Native tile-space model; renderer adapter must be validated against Marauder.
export const TILE=32, MAX_AGENTS=12, WIDTH=66, HEIGHT=44;
export const rooms=[
{id:'server',x:1,y:1,w:30,h:20,doors:[[15,20]]},
{id:'conference',x:33,y:1,w:18,h:12,doors:[[41,12]]},
{id:'prime',x:53,y:1,w:10,h:12,doors:[[57,12]]},
...Array.from({length:4},(_,i)=>({id:'office'+(i+1),x:33+i*8,y:15,w:7,h:9,doors:[[36+i*8,23]]})),
{id:'workspace',x:1,y:23,w:30,h:20,doors:[[15,23],[30,32]]},
{id:'recreation',x:33,y:27,w:18,h:16,doors:[[41,27]]},
{id:'facilities',x:53,y:27,w:10,h:16,doors:[[57,27]]}
];
export const objects=[];
const add=(id,type,x,y,w=1,h=1)=>objects.push({id,type,x,y,w,h});
for(let r=0;r<3;r++)for(let c=0;c<6;c++)add('rack-'+(r*6+c+1),'rack',3+c*4,3+r*5,2,2);
add('cooling','cooling',27,3,2,3);
add('patch','patch',27,9,2,2);
add('table','conference',37,5,10,4);
export const seats=[...Array.from({length:6},(_,i)=>[38+i,4]),...Array.from({length:6},(_,i)=>[38+i,9]),[36,6],[36,7],[47,6],[47,7]];
export const desks=[];
function desk(id,x,y){add(id,'desk',x,y,2,1);desks.push({id,seat:[x,y+1]});}
desk('prime-desk',56,5);
for(let i=0;i<4;i++)desk('private-'+i,35+i*8,18);
for(let i=0;i<7;i++)desk('work-'+i,4+(i%4)*6,27+Math.floor(i/4)*6);
add('reception','reception',3,39,4,2);
add('command','command',19,39,7,2);
add('tree','tree',28,39,2,2);
add('wrap','wrapping',24,36,2,1);
add('sofa','sofa',36,32,4,2);
add('tv','tv',36,30,4,1);
add('games','games',45,33,2,2);
add('kitchen','kitchen',35,39,8,1);
add('printer','printer',55,30,2,1);
add('filing','filing',59,30,2,1);
add('bathroom','bathroom',55,37,6,3);
export const key=(x,y)=>x+','+y;
export const blocked=new Set();
for(let x=0;x<WIDTH;x++){blocked.add(key(x,0));blocked.add(key(x,HEIGHT-1));}
for(let y=0;y<HEIGHT;y++){blocked.add(key(0,y));blocked.add(key(WIDTH-1,y));}
for(const r of rooms){for(let x=r.x;x<r.x+r.w;x++){blocked.add(key(x,r.y));blocked.add(key(x,r.y+r.h-1));}for(let y=r.y;y<r.y+r.h;y++){blocked.add(key(r.x,y));blocked.add(key(r.x+r.w-1,y));}for(const [x,y] of r.doors)blocked.delete(key(x,y));}
for(const o of objects)for(let y=o.y;y<o.y+o.h;y++)for(let x=o.x;x<o.x+o.w;x++)blocked.add(key(x,y));
export function route(start,goal,occupied=new Set()){
 const s=key(...start),g=key(...goal);if(blocked.has(g))return null;
 const open=[{p:start,k:s,f:0}],cost=new Map([[s,0]]),prev=new Map();
 while(open.length){open.sort((a,b)=>a.f-b.f);const n=open.shift();if(n.k===g){const path=[];let k=g;while(k!==s){path.unshift(k.split(',').map(Number));k=prev.get(k);}return path;}
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=n.p[0]+dx,y=n.p[1]+dy,k=key(x,y);if(x<0||y<0||x>=WIDTH||y>=HEIGHT||blocked.has(k)||occupied.has(k))continue;const c=cost.get(n.k)+1;if(c>=(cost.get(k)??Infinity))continue;cost.set(k,c);prev.set(k,n.k);open.push({p:[x,y],k,f:c+Math.abs(x-goal[0])+Math.abs(y-goal[1])});}}
 return null;
}
export class Headquarters{
 constructor(){this.agents=new Map();this.season={snow:true,christmas:true,gifts:0};}
 sync(records){if(records.length>MAX_AGENTS||new Set(records.map(r=>r.id)).size!==records.length)throw Error('Invalid roster');for(const id of this.agents.keys())if(!records.some(r=>r.id===id))this.agents.delete(id);for(const r of records){if(this.agents.has(r.id)){this.agents.get(r.id).status=r.status;continue;}const used=new Set([...this.agents.values()].map(a=>a.desk));const desk=desks.find(d=>!used.has(d.id));this.agents.set(r.id,{id:r.id,desk:desk.id,position:[...desk.seat],status:r.status});}}
 meetingTargets(){return [...this.agents.values()].map((a,i)=>({id:a.id,seat:seats[i],path:route(a.position,seats[i])}));}
 homeTarget(id){const a=this.agents.get(id);return a?route(a.position,desks.find(d=>d.id===a.desk).seat):null;}
 beginMeeting(tasks={}){if(this.meeting)throw Error('Meeting active');const targets=this.meetingTargets();if(targets.some(t=>!t.path))throw Error('Unreachable meeting');this.meeting={phase:'arrival',tasks:{...tasks},targets};for(const t of targets){const a=this.agents.get(t.id);a.path=[...t.path];a.activity='walking-to-meeting';}}
 tick(){for(const a of this.agents.values()){if(a.path?.length)a.position=a.path.shift();}if(!this.meeting)return;const m=this.meeting;if(m.phase==='arrival'&&[...this.agents.values()].every(a=>!a.path?.length)){m.phase='delegation';m.pending=m.targets.map(t=>t.id);for(const a of this.agents.values())a.activity='seated';}else if(m.phase==='delegation'){const id=m.pending.shift();const a=this.agents.get(id);if(a){a.task=m.tasks[id]??null;a.activity='briefed';}if(!m.pending.length){m.phase='return';for(const a of this.agents.values()){a.path=this.homeTarget(a.id)??[];a.activity='returning';}}}else if(m.phase==='return'&&[...this.agents.values()].every(a=>!a.path?.length)){for(const a of this.agents.values())a.activity='working';this.meeting=null;}}
 cancelMeeting(){this.meeting=null;for(const a of this.agents.values()){a.path=this.homeTarget(a.id)??[];a.activity='returning';}}
 deliverGift(){if(this.season.christmas)this.season.gifts++;}
}
