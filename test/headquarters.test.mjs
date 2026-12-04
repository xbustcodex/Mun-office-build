import test from 'node:test';
import assert from 'node:assert/strict';
import {objects,desks,seats,route,Headquarters} from '../src/headquarters.mjs';
test('exact furniture counts',()=>{assert.equal(objects.filter(o=>o.type==='rack').length,18);assert.equal(desks.length,12);assert.equal(seats.length,16);});
test('all workstations can reach conference seats',()=>{for(const d of desks)for(const s of seats)assert.ok(route(d.seat,s),d.id+' cannot reach '+s);});
test('real roster only, unique desks, removal',()=>{const h=new Headquarters();assert.equal(h.agents.size,0);h.sync([{id:'Prime',status:'idle'}]);assert.equal(h.agents.size,1);h.sync(Array.from({length:12},(_,i)=>({id:'a'+i,status:'idle'})));assert.equal(new Set([...h.agents.values()].map(a=>a.desk)).size,12);assert.throws(()=>h.sync(Array.from({length:13},(_,i)=>({id:i}))))});
test('season toggle',()=>{const h=new Headquarters();h.deliverGift();assert.equal(h.season.gifts,1);h.season.christmas=false;h.deliverGift();assert.equal(h.season.gifts,1);});
