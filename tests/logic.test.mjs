// Extracts the pure-logic section from game/index.html and tests it.
import { readFileSync } from "node:fs";
import assert from "node:assert";
const html = readFileSync(new URL("../game/index.html", import.meta.url), "utf8");
const logic = html.split("via extraction) ----")[1].split("// ---- Game state")[0];
const { SHEET, scoreEnd, stepStone, collide } = new Function(
  logic + ";return {SHEET,scoreEnd,stepStone,collide};"
)();

// scoring: closest team counts consecutive stones
assert.deepEqual(scoreEnd([{x:800,y:260,team:"you"},{x:830,y:260,team:"you"},{x:850,y:260,team:"ai"}]),{team:"you",points:2});
assert.deepEqual(scoreEnd([{x:100,y:100,team:"you"}]),{team:null,points:0});
assert.deepEqual(scoreEnd([{x:805,y:260,team:"ai"},{x:820,y:260,team:"you"}]),{team:"ai",points:1});

// friction stops a stone; sweeping makes it travel farther
function travel(sweep){const s={x:90,y:260,vx:300,vy:0,spin:0};let t=0;
  while((s.vx||s.vy)&&t<30){stepStone(s,1/60,sweep);t+=1/60;}return s.x;}
const plain=travel(false), swept=travel(true);
assert.ok(plain>700&&plain<950,`plain travel ${plain}`);
assert.ok(swept>plain+150,`swept travel ${swept} vs ${plain}`);

// a draw-weight throw (v = sqrt(2*friction*distance)) reaches the house
const v=Math.sqrt(2*55*(800-90));
const s={x:90,y:260,vx:v,vy:0,spin:0};let t=0;
while((s.vx||s.vy)&&t<30){stepStone(s,1/60,false);t+=1/60;}
assert.ok(Math.abs(s.x-800)<60,`draw stops at ${s.x}`);

// collision transfers momentum and separates stones
const a={x:500,y:260,vx:200,vy:0,spin:0},b={x:528,y:260,vx:0,vy:0,spin:0};
assert.equal(collide(a,b),true);
assert.ok(b.vx>150&&a.vx<60,`a=${a.vx} b=${b.vx}`);
assert.ok(Math.hypot(b.x-a.x,b.y-a.y)>=SHEET.stoneR*2-0.01);

// no network references in the game
assert.ok(!/https?:\/\//.test(html.replace("http://www.w3.org","")),"game must be offline");
console.log("ALL TESTS PASSED", {plain:Math.round(plain),swept:Math.round(swept),draw:Math.round(s.x)});
