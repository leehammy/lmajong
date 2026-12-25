import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {easterSunday,holidayFor,localDay,seasonOf,weatherFor,winterScenery,fireworksNight,scenery} from '../src/calendar.js';
import {defaultSave,newLook,validateSave} from '../src/storage.js';
const range=(a,b)=>{const out=[];for(let n=Date.parse(a);n<=Date.parse(b);n+=864e5)out.push(new Date(n).toISOString().slice(0,10));return out;};
test('holidays fall on the same dates as Solitower',()=>{
  for(const [y,sunday,shrove] of [[2026,'2026-04-05','2026-02-17'],[2027,'2027-03-28','2027-02-09'],[2028,'2028-04-16','2028-02-29'],[2038,'2038-04-25','2038-03-09']]) {assert.equal(easterSunday(y),sunday);assert.equal(holidayFor(shrove),'pancake-day');}
  for(const [a,b,id] of [['2027-04-28','2027-05-04','may-day'],['2027-07-29','2027-08-04','yorkshire-day'],['2027-09-15','2027-09-29','harvest-home'],['2027-10-17','2027-10-31','halloween'],['2027-11-01','2027-11-06','bonfire-night'],['2027-12-12','2027-12-30','christmas'],['2027-12-31','2028-01-02','hogmanay'],['2027-04-20','2027-04-23','st-georges-day'],['2026-06-18','2026-06-24','midsummer']])
    for(const day of range(a,b)) assert.equal(holidayFor(day),id,day);
  for(const day of ['2027-04-27','2027-05-05','2027-07-28','2027-08-05','2027-09-14','2027-09-30','2027-10-16','2027-11-07','2027-12-11','2028-01-03']) assert.equal(holidayFor(day),null,day);
  for(const day of ['2027-02-29','2027-1-01']) assert.throws(()=>holidayFor(day),RangeError);
  assert.equal(localDay(new Date(2027,9,31,23,30)),'2027-10-31');
});
test('seasons start on the UK equinoxes and solstices',()=>{
  for(const [day,s] of Object.entries({'2026-03-19':'winter','2026-03-20':'spring','2026-06-20':'spring','2026-06-21':'summer','2026-09-22':'summer','2026-09-23':'autumn','2026-12-20':'autumn','2026-12-21':'winter','2028-12-01':'autumn','2060-03-20':'spring'})) assert.equal(seasonOf(day),s,day);
  assert(range('2027-06-21','2027-09-22').every(d=>weatherFor(d)==='clear'));
  for(let y=2024;y<=2050;y++) for(const d of [24,25,26]) assert.equal(weatherFor(`${y}-12-${d}`),'snow');
});
test('every day has a picture, and matches burst in snow or fireworks on the right days',()=>{
  for(const day of range('2026-01-01','2030-12-31')) {
    const s=scenery(day);assert(fs.existsSync(new URL('.'+s.scene,import.meta.url)),s.scene);
    const night=['bonfire-night','hogmanay'].includes(holidayFor(day));
    assert.equal(fireworksNight(day),night);assert.equal(s.burst,night?'fireworks':winterScenery(day)?'snow':'sparks',day);
    if(night) assert.equal(s.weather,'clear');
  }
  for(const [day,burst] of [['2026-11-05','fireworks'],['2026-12-31','fireworks'],['2027-01-01','fireworks'],['2027-01-02','fireworks'],['2027-01-03','snow'],['2026-12-25','snow'],['2027-07-01','sparks'],['2026-11-07','sparks']]) assert.equal(scenery(day).burst,burst,day);
});
test('older saves get the new look once, and later choices stick',()=>{
  const old=defaultSave();delete old.settings.look;delete old.settings.battery;old.settings.showFree=true;old.settings.background='mist';old.coins=90;
  assert(validateSave(old));newLook(old);assert.equal(old.settings.showFree,false);assert.equal(old.settings.background,'seasons');assert.equal(old.coins,90);assert(validateSave(old));
  old.settings.showFree=true;old.settings.background='mist';newLook(old);assert.equal(old.settings.showFree,true);assert.equal(old.settings.background,'mist');
  const bought=defaultSave();delete bought.settings.look;bought.settings.background='pond';assert.equal(newLook(bought).settings.background,'pond');
});
