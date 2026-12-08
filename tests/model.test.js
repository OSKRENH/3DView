import test from 'node:test';
import assert from 'node:assert/strict';
import {wallPieces,validateProject,demo,openingBounds,fitsOpening,projectPoint} from '../src/model.js';
const w={id:'w',a:{x:0,y:0},b:{x:6,y:0},height:3,thickness:.2};
test('door and window remove actual wall volume, including sill and lintel',()=>{const os=[{id:'d',wallId:'w',type:'door',offset:1,width:1,height:2,sill:0},{id:'v',wallId:'w',type:'window',offset:4,width:2,height:1,sill:1}];const pieces=wallPieces(w,os);const area=pieces.reduce((s,p)=>s+p.width*p.height,0);assert.equal(area,18-2-2);for(const o of os)for(const p of pieces){const overlapX=Math.min(p.x+p.width,o.offset+o.width/2)-Math.max(p.x,o.offset-o.width/2);const overlapY=Math.min(p.y+p.height,o.sill+o.height)-Math.max(p.y,o.sill);assert.ok(overlapX<=0||overlapY<=0);}});
test('projection uses wall direction in metres',()=>{assert.equal(projectPoint({x:2,y:100},w),2);assert.equal(projectPoint({x:100,y:0},w),6);});
test('openings clamp inside a wall and reject overlap',()=>{const o=openingBounds({id:'a',offset:8,width:1,height:2,sill:0},w);assert.ok(o.offset+o.width/2<6);assert.equal(fitsOpening(o,w,[{id:'b',offset:5,width:1}]),false);});
test('demo roundtrip is valid and invalid geometry is rejected',()=>{const p=demo();assert.doesNotThrow(()=>validateProject(JSON.parse(JSON.stringify(p))));p.openings[0].width=100;assert.throws(()=>validateProject(p));const p2=demo();p2.walls[0].height=NaN;assert.throws(()=>validateProject(p2));});
