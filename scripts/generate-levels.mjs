import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { generateDeal, seededRandom, shuffleArray, validateSolution } from '../src/engine.js';
import { levelSeed } from '../src/library.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const library = JSON.parse(fs.readFileSync(path.join(root,'data/layouts.json'),'utf8'));
const pictures = library.filter(l=>l.id.startsWith('picture-')), layouts = library.filter(l=>!l.id.startsWith('picture-'));
const COUNT = 5200;
const levels=[], seen=new Set();
let lastLayout='', cycles=new Map();
// How wide a tile is drawn on a 390 x 844 phone, matching resizeBoard in src/app.js. Boards for the early levels must
// stay comfortable to tap; later ones may zoom out further.
const phoneTile=l=>{const x=l.positions.map(p=>p.x*30-p.z*5),y=l.positions.map(p=>p.y*40-p.z*6),w=Math.max(...x)-Math.min(...x)+80,h=Math.max(...y)-Math.min(...y)+104;
  return 60*Math.min(1.6,Math.max(Math.min(354/w,578/h),Math.min(298/w,634/h)));};
const size=new Map(library.map(l=>[l.id,phoneTile(l)]));
// Taller than wide: phones are upright, and the import has already stood each board its better way up.
const upright=l=>Math.max(...l.positions.map(p=>p.x))*30<=Math.max(...l.positions.map(p=>p.y))*40;
const fit=(min,max,minLayers,smallest)=>layouts.filter(l=>l.tileCount>=min&&l.tileCount<=max&&l.layers>=minLayers&&size.get(l.id)>=smallest&&upright(l));
// Big stacked boards from the very first level: about 90 tiles to start, a full 144 within the first hundred levels.
const BANDS=[
  {from:1,to:10,pool:fit(84,100,3,36)},{from:11,to:30,pool:fit(96,120,3,34)},{from:31,to:60,pool:fit(108,144,3,32)},
  {from:61,to:100,pool:fit(120,144,3,30)},{from:101,to:150,pool:fit(140,144,3,30)}];
const LATE=fit(132,144,2,28),BREATHER=fit(100,128,2,34);
// Deal difficulty (see HARDNESS in src/engine.js): how many symbols repeat and how hard the repeats trap each other.
// The boards are big from the start, so the deals climb quickly but not from the top: the first few can be cleared with
// care, and by level 41 a careful player usually needs an undo or a shuffle. Every sixth level is gentler.
const dealDifficulty=id=>id<=3?1:id<=8?2:id<=14?3:id<=20?4:id<=30?5:id<=40?6:id%6===0?5:8;
// Picture boards take every odd level to 31, then every third to 79, in the order they are listed.
const pictureAt=id=>id<=31?(id%2?pictures[(id-1)/2]:undefined):id<=79&&(id-34)%3===0?pictures[16+(id-34)/3]:undefined;
// One board per level from evenly spaced complexity buckets, chosen within the bucket by seed.
function bandPick(band,id) {
  if(!band.picks) {
    const sorted=[...band.pool].sort((a,b)=>a.complexity-b.complexity||a.id.localeCompare(b.id)),count=band.to-band.from+1,random=seededRandom(band.from*7919);
    band.picks=Array.from({length:count},(_,i)=>{const lo=Math.floor(i*sorted.length/count),hi=Math.max(lo+1,Math.floor((i+1)*sorted.length/count));return sorted[lo+Math.floor(random()*(hi-lo))];});
  }
  return band.picks[id-band.from];
}
for(let id=1;id<=COUNT;id++) {
  // The Journey climbs through size bands; within each band boards are taken in order of complexity so every level is a
  // little bigger or deeper than the last. From level 151 the big boards cycle, with a smaller one every sixth level.
  let layout;
  const band=BANDS.find(b=>id>=b.from&&id<=b.to);
  if(pictureAt(id)) layout=pictureAt(id);
  else if(band) layout=bandPick(band,id);
  else {
    const pool=id%6===0?BREATHER:LATE;
    const poolKey=pool.map(l=>l.id).join(',');
    let cycle=cycles.get(poolKey);
    if(!cycle?.length) { cycle=shuffleArray([...pool],seededRandom(Math.imul(id,2654435761))); cycles.set(poolKey,cycle); }
    layout=cycle.pop();
    if(layout.id===lastLayout&&cycle.length) {cycle.unshift(layout); layout=cycle.pop();}
  }
  lastLayout=layout.id;
  const difficulty=dealDifficulty(id);
  let seed=levelSeed(id),deal,key;
  for(let attempt=0;attempt<100;attempt++,seed=(seed+1)>>>0) {
    try { deal=generateDeal(layout,seed,difficulty); } catch {continue;}
    key=createHash('sha256').update(layout.geometryHash+':'+deal.faces.join(',')).digest('hex');
    if(!seen.has(key)&&validateSolution(layout.positions,deal.faces,deal.solution)) break;
    deal=null;
  }
  if(!deal) throw new Error('Unable to generate unique proven level '+id);
  seen.add(key);
  levels.push({id,layoutId:layout.id,seed,difficulty,chapter:Math.ceil(id/20),...deal,boardHash:key});
  if(id%1000===0) console.log('Generated and replayed '+id+' levels');
}
fs.writeFileSync(path.join(root,'data/levels.json'),JSON.stringify({version:1,count:levels.length,levels}));
console.log(JSON.stringify({count:levels.length,uniqueBoards:seen.size,layoutCount:new Set(levels.map(l=>l.layoutId)).size,bytes:fs.statSync(path.join(root,'data/levels.json')).size}));
