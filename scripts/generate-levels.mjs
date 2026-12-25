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
const fit=(min,max,minLayers,maxLayers,from=layouts)=>from.filter(l=>l.tileCount>=min&&l.tileCount<=max&&l.layers>=minLayers&&l.layers<=maxLayers);
// Full donor boards; the derived "Little" crops and crafted shapes serve the opening and the breathers.
const classic=layouts.filter(l=>!l.id.includes('-little-')&&!l.id.startsWith('garden-')&&!l.id.startsWith('opening-'));
// Levels 1–16 are the hand-designed opening boards in order; the bands continue from there.
const openings=layouts.filter(l=>l.id.startsWith('opening-')).sort((a,b)=>a.id.localeCompare(b.id));
const BANDS=[
  {from:17,to:30,pool:fit(64,96,3,6)},{from:31,to:60,pool:fit(76,112,3,6)},{from:61,to:100,pool:fit(96,136,3,9)},
  {from:101,to:150,pool:fit(112,144,2,9,classic)}];
// Deal difficulty (see HARDNESS in src/engine.js): how many symbols repeat and how hard the repeats trap
// each other. Levels 1–2 teach the rules with no wrong moves; from there every band adds decisions.
// After 150 the sixth-level breathers drop back to a gentler deal.
const dealDifficulty=id=>id<=2?1:id<=8?2:id<=16?3:id<=40?4:id<=80?5:id<=150?6:id%6===0?4:7;
// Picture boards take every second level to 29, then every third to 103, in the order they are listed.
const pictureAt=id=>id<17||id>103?undefined:id<30?(id%2?pictures[(id-17)/2]:undefined):id>30&&(id-31)%3===0?pictures[7+(id-31)/3]:undefined;
// One board per level from evenly spaced complexity buckets, chosen within the bucket by seed.
function bandPick(band,id) {
  if(!band.picks) {
    const sorted=[...band.pool].sort((a,b)=>a.complexity-b.complexity||a.id.localeCompare(b.id)),count=band.to-band.from+1,random=seededRandom(band.from*7919);
    band.picks=Array.from({length:count},(_,i)=>{const lo=Math.floor(i*sorted.length/count),hi=Math.max(lo+1,Math.floor((i+1)*sorted.length/count));return sorted[lo+Math.floor(random()*(hi-lo))];});
  }
  return band.picks[id-band.from];
}
for(let id=1;id<=COUNT;id++) {
  // After the opening boards the Journey climbs through size bands; within each band boards are taken in order of
  // complexity so every level is a little bigger or deeper than the last. From level 151 the whole
  // library cycles, with a smaller layered breather every sixth level.
  let layout;
  const band=BANDS.find(b=>id>=b.from&&id<=b.to);
  if(id<=openings.length) layout=openings[id-1];
  else if(pictureAt(id)) layout=pictureAt(id);
  else if(band) layout=bandPick(band,id);
  else {
    const pool=id%6===0?fit(40,80,2,9):fit(84,144,1,9,classic);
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
