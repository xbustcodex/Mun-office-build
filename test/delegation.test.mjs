import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Headquarters,desks} from '../src/headquarters.mjs';
test('delegation returns actual roster to desks',()=>{const h=new Headquarters();h.sync([{id:'Prime'},{id:'Forge'}]);h.beginMeeting({Forge:'Build'});for(let i=0;i<500&&h.meeting;i++)h.tick();assert.equal(h.meeting,null);assert.equal(h.agents.get('Forge').task,'Build');for(const a of h.agents.values())assert.deepEqual(a.position,desks.find(d=>d.id===a.desk).seat);});
test('cancel clears meeting and routes home',()=>{const h=new Headquarters();h.sync([{id:'Prime'}]);h.beginMeeting();h.tick();h.cancelMeeting();for(let i=0;i<200;i++)h.tick();assert.deepEqual(h.agents.get('Prime').position,desks[0].seat);});
