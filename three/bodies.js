// Everyone's body in one table. mass: how hard to move. accel/brake: how fast they gain and lose speed (map units a second, each second)
// turn: how fast they can change heading (radians a second). grip: 1 never skids. balance: how much battering before they go over.
// bounce: how much they spring off walls and the ground. stride: screen pixels covered by one full walk cycle, so feet do not slide.
// Measured from the art: how far the planted foot travels under the body in one cycle, at normal size
export const STEP=1/60; // the fixed physics step: the same on every phone
export const BODY={
  courier:{mass:1,   accel:1500,brake:1900,turn:40, grip:.8, balance:60, bounce:.15},
  courierF:{mass:.9, accel:1600,brake:2000,turn:40, grip:.8, balance:55, bounce:.15},
  tank:{mass:1.55,   accel:1150,brake:1400,turn:40, grip:.9, balance:110,bounce:.05}, // still answers within a tenth of a second
  stray:{mass:.85,   accel:420, brake:520, turn:6,  grip:.5, balance:34, bounce:.3, stride:44,loose:1},
  runner:{mass:.75,  accel:900, brake:380, turn:5,  grip:.25,balance:26, bounce:.35,stride:40,loose:.6},
  dog:{mass:1.1,     accel:820, brake:520, turn:7,  grip:.45,balance:52, bounce:.25,stride:46},
  punk:{mass:1,      accel:700, brake:800, turn:9,  grip:.6, balance:50, bounce:.25,stride:34},
  guard:{mass:1.7,   accel:520, brake:900, turn:6,  grip:.95,balance:110,bounce:.1, stride:40},
  brute:{mass:2.8,   accel:110, brake:130, turn:2.6,grip:.9, balance:170,bounce:.08,stride:40},
  drone:{mass:.6,    accel:260, brake:120, turn:4,  grip:.15,balance:30, bounce:.6, stride:40,hover:1},
  crusher:{mass:2.6, accel:200, brake:260, turn:3.2,grip:.9, balance:150,bounce:.08,stride:36},
  man:{mass:1,       accel:650, brake:760, turn:8,  grip:.6, balance:48, bounce:.25,stride:38},
  elite:{mass:1.9,   accel:430, brake:560, turn:6,  grip:.85,balance:130,bounce:.12,stride:38},
  boss:{mass:5,      accel:170, brake:240, turn:3,  grip:1,  balance:210,bounce:.05,stride:36},
  junk:{mass:9,      accel:110, brake:170, turn:2,  grip:1,  balance:230,bounce:.04,stride:34}};
// How each thing shoves. push: speed given to a mass of 1. jolt: how much balance it wears away per point of damage
export const FORCE={
  cut:{push:150,jolt:1,   lift:0,  name:'blade'},
  pipe:{push:300,jolt:1.9,lift:30, name:'pipe'},
  bullet:{push:85,jolt:.8,lift:0,  name:'bullet'},
  nail:{push:120,jolt:1,  lift:0,  name:'nail'},
  hook:{push:-190,jolt:1.3,lift:40,name:'hook'}, // drags them toward him
  shock:{push:25,jolt:1.7,lift:0,  name:'shock'},
  blast:{push:430,jolt:4, lift:260,name:'explosion'},
  slam:{push:320,jolt:3,  lift:200,name:'slam'},
  bump:{push:140,jolt:1,  lift:0,  name:'bump'}};
// which side of the victim the blow came from. (fu,fv) is where they face, (du,dv) is the way the blow is travelling
export function sideOf(fu,fv,du,dv){const d=fu*du+fv*dv;return d<-.5?'front':d>.5?'back':'side'}
export const SIDE_JOLT={front:1,side:1.2,back:1.5};
// facing number (0 south, going anticlockwise) to a direction on the map
export function facing(dir){const a=(2-dir)*Math.PI/4,x=Math.cos(a),y=Math.sin(a),u=y+x/2,v=y-x/2,m=Math.hypot(u,v);return[u/m,v/m]}
// how far a move over the map is on screen, in pixels: what the walk pictures have to keep up with
export const screenDist=(du,dv)=>Math.hypot(du-dv,(du+dv)*.8);
