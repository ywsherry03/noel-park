function animal(deer){const c=deer?0x9e6846:0xf1dcb4,mane=deer?0x613e31:0xc29c72;oval(0,1.02,0,.34,.43,.76,c);oval(0,1.42,-.54,.25,.54,.31,c);oval(0,1.83,-.7,.23,.28,.37,c);oval(0,1.71,-.97,.19,.16,.25,c);for(let s of [-1,1]){beam([s*.13,2,-.63],[s*.22,2.27,-.58],.095,c,.026);oval(s*.206,1.9,-.8,.043,.05,.042,dark,7);
for(let f of [-1,1]){let a=[s*.22,.89,f*.46],b=[s*.26,.52,f*.55+s*.12],d=[s*.26,.18,f*.58+s*.31];beam(a,b,.122,c,.085);beam(b,d,.085,c,.062);oval(d[0],d[1]-.055,d[2]-.04,.088,.077,.13,dark,7)}
if(deer){let X=s*.15;wire([[X,2.05,-.65],[X+s*.20,2.43,-.55],[X+s*.36,2.64,-.31],[X+s*.45,2.96,-.22]],.053,gold);wire([[X+s*.21,2.45,-.55],[X+s*.37,2.67,-.77]],.044,gold);wire([[X+s*.38,2.68,-.3],[X+s*.57,2.86,-.42]],.043,gold)}}
for(let k=0;k<6;k++)oval(0,1.9-k*.11,-.49+k*.042,.17,.14,.14,mane,7);
wire([[0,1.2,.62],[0,1.15,.89],[.08,.8,1.06],[.19,.61,1.13]],.12,mane);oval(0,1.42,.07,.35,.09,.4,red);for(let s of [-1,1])wire([[s*.2,1.79,-.93],[s*.28,1.46,-.42],[s*.3,1.35,.06]],.027,gold)}
const cx=-22,cz=-19;g=staticPark;shadow(cx,cz,8.2);cyl(cx,.1,cz,7.25,.44,red);cyl(cx,.54,cz,7.4,.16,gold);cyl(cx,.7,cz,7.16,.15,0xbf8a60);cyl(cx,.85,cz,1.9,4.6,red,1.78);for(let i=0;i<14;i++){let a=i*TAU/14;cyl(cx+1.84*cos(a),.95,cz+1.84*sin(a),.12,4.5,gold)}
for(let i=0;i<36;i++){let a=i*TAU/36,b=(i+1)*TAU/36;const p=(r,y,t)=>[cx+r*cos(t),y,cz+r*sin(t)];quad(p(7.55,5.5,a),p(7.55,5.5,b),p(3,7.12,b),p(3,7.12,a),i%4<2?red:cream);quad(p(3,7.12,a),p(3,7.12,b),p(.68,8.35,b),p(.68,8.35,a),i%4<2?red:cream);quad(p(7.5,5.5,a),p(7.5,5.5,b),p(7.5,5.02,b),p(7.5,5.02,a),i%2?gold:0xb67d42);bulb(...p(7.55,5.1,a),.29);bulb(...p(7.15,.66,a),.19);if(i%3===0){wire([p(7.55,5.55,a),p(3,7.16,a),p(.68,8.4,a)],.055,gold);oval(...p(7.45,5.45,a),.49,.48,.49,green);bow(...p(7.6,5.36,a),.38)}}
cyl(cx,8.26,cz,.82,.18,gold);cyl(cx,8.42,cz,.1,1.35,gold);tri([cx,9.78,cz],[cx+1.24,9.35,cz],[cx,9.04,cz],red);let horses=[];for(let i=0;i<10;i++){group();animal(false);cyl(0,-.48,.09,.06,4.97,gold,.06,8);horses.push(g)}
// Smooth closed coaster track with low gradients and twin brass rails.
const track=t=>{let a=t*TAU;return [23+10*sin(a),1.28+2.1*(1-cos(a))+.95*(1-cos(3*a)), -20+6.9*cos(a)]};
g=staticPark;let rails=[[],[]];for(let i=0;i<=144;i++){let t=i/144,p=track(t),d=norm(sub(track(t+.0002),p)),n=norm(cross(d,[0,1,0]));for(let k=0;k<2;k++)rails[k].push(add(p,mul(n,k? .68:-.68)));if(i%3===0)beam(add(p,mul(n,-.84)),add(p,mul(n,.84)),.085,red);if(i%9===0){for(let s of [-1,1]){let base=add(p,mul(n,s*.76));beam([base[0],0,base[2]],base,.15,wood);bulb(base[0],base[1]+.12,base[2],.2)}let next=track((i+9)/144);beam([p[0],.2,p[2]],next,.09,gold)}}
rails.forEach(p=>wire(p,.115,gold));box(23,.1,-10.8,6,.65,2.2,wood);let cars=[];for(let i=0;i<3;i++){group();box(0,.20,0,1.42,.3,1.75,red);box(0,.45,.78,1.48,.79,.15,red);for(let s of [-1,1]){box(s*.67,.42,0,.14,.45,1.72,red);box(s*.67,.88,0,.16,.07,1.75,gold);star(s*.68,.68,.84,.18,gold)}box(0,.51,-.62,1.41,.27,.2,gold);cars.push(g)}
const wx=-23,wz=18,wy=10.4,wr=8.5;g=staticPark;shadow(wx,wz,5.4);for(let z of [-1.5,1.5])for(let s of [-1,1]){beam([wx+s*4.3,.12,wz+z*1.7],[wx,wy,wz+z],.27,red,.20);beam([wx+s*4.18,.22,wz+z*1.7],[wx,wy,wz+z],.09,gold)}let wheel=group(wx,wy,wz);
for(let i=0;i<64;i++){let a=i*TAU/64,b=(i+1)*TAU/64;for(let z of [-.6,.6]){const p=(t,r)=>[sin(t)*r,-cos(t)*r,z];beam(p(a,wr),p(b,wr),.13,gold);beam(p(a,wr-.58),p(b,wr-.58),.074,red);bulb(...p(a,wr),.24);if(i%4===0){beam(p(a,.48),p(a,wr),.073,gold);beam(p(a,wr*.55),p(a+TAU/16,wr-.5),.055,cream)}}}oval(0,0,0,.89,.89,1.04,red);star(0,0,1.08,.69,gold);
let cabins=[];for(let i=0;i<12;i++){group();cyl(0,-1.22,0,1,.67,i%2?red:green,1.05,12);cyl(0,-.57,0,1.08,.09,gold,1.08,12);for(let s of [-1,1])for(let t of [-1,1])cyl(s*.69,-.54,t*.48,.054,1.15,gold);cyl(0,.52,0,1.19,.35,i%2?red:green,.7,12);cyl(0,.87,0,.73,.16,snow,.15,12);bulb(0,.97,0,.28);cabins.push(g)}
// Sleigh team faces local -Z.
let sleigh=group(22,0,18);for(let s of [-1,1]){wire([[s*.85,.68,1.9],[s*.85,.31,1.5],[s*.85,.3,-1.65],[s*.85,.5,-2.05],[s*.85,.83,-2.13],[s*.85,.95,-1.94]],.095,gold);box(s*.88,.83,0,.17,.77,2.65,red);wire([[s*.9,1.6,1.4],[s*.9,1.68,.87],[s*.9,1.41,.16],[s*.9,1.58,-1.35]],.079,gold);for(let k=0;k<4;k++)bulb(s*.97,1.32,.95-k*.55,.15)}
box(0,.67,0,1.82,.32,2.7,green);box(0,.98,1.23,1.85,1.02,.2,red);box(0,1.02,.54,1.56,.2,.69,0x86414a);box(0,.93,-1.27,1.73,.42,.19,green);for(let s of [-1,1])wire([[s*.71,1.24,-1.1],[s*.73,.95,-2.6],[s*.68,1.27,-4.15]],.034,gold);gift(-.53,1.05,1.53,.6,.66,cream);
let deer=[];for(let i=0;i<2;i++){group();animal(true);deer.push(g)}
let avatar=group();oval(0,1.77,0,.31,.33,.29,0xe7b997);cyl(0,.72,0,.43,.83,green,.32);cyl(0,1.42,0,.37,.18,red);box(.17,1.06,.31,.15,.49,.08,red);oval(0,2.02,0,.35,.29,.34,red);cyl(0,1.93,0,.36,.12,cream);oval(0,2.33,0,.13,.13,.13,cream);
const limbs=[];
for(const side of [-1,1]){
 const arm=group();
 beam([0,0,0],[side*.10,-.45,-.025],.13,green,.105);
 oval(side*.10,-.46,-.025,.11,.14,.12,red);
 const leg=group();
 beam([0,0,0],[0,-.51,.015],.126,dark,.108);
 oval(0,-.58,-.07,.15,.14,.24,wood);
 limbs.push({arm,leg,side});
}
let gait=0;
function animateWalker(dt,moving){
 gait+=(Number(moving)-gait)*(1-Math.exp(-dt*14));
 const stride=Math.sin(walkPhase)*gait;
 avatar.y=.065*Math.abs(stride);
 for(const {arm,leg,side} of limbs){
  for(const [part,offset,height] of [[arm,.30,1.43],[leg,.17,.74]]){
   part.x=avatar.x+side*offset*cos(avatar.yaw);
   part.z=avatar.z-side*offset*sin(avatar.yaw);
   part.y=height+avatar.y;
   part.yaw=avatar.yaw;
  }
  arm.tilt=-side*.68*stride-.055;
  leg.tilt=side*.79*stride;
 }
}
function showWalker(visible){
 avatar.visible=visible;
 for(const {arm,leg} of limbs)arm.visible=leg.visible=visible;
}
