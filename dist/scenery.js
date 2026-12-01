const gold=0xe1aa50,bright=0xffdfa0,red=0xab2036,green=0x174d41,snow=0xf0f4fa,wood=0x824938,dark=0x263336,cream=0xffe7b9;
let staticPark=group();
function circle(x,y,z,r){return Array.from({length:65},(_,i)=>[x+cos(i*TAU/64)*r,y,z+sin(i*TAU/64)*r])}
function disc(x,z,r,c,y=.04){cyl(x,y,z,r,.035,c,r,64)}
function shadow(x,z,r){disc(x,z,r,0xb6c4d3,.051)}
function bow(x,y,z,size){for(let s of [-1,1]){tri([x,y,z],[x+s*size,y+size*.55,z],[x+s*size*.92,y-size*.30,z+.13],red);quad([x,y,z],[x+s*.28*size,y,z],[x+s*.62*size,y-size*1.12,z+.08],[x+s*.25*size,y-size*.88,z+.08],0xb7283e)}oval(x,y,z,.2*size,.21*size,.15*size,red,7)}
function wreath(x,y,z,r){for(let i=0;i<18;i++){let a=i*TAU/18;oval(x+r*cos(a),y+r*sin(a),z,.26*r,.28*r,.21*r,i%2?green:0x316451,7);if(i%3===0)bulb(x+r*cos(a),y+r*sin(a),z+.12,r*.12)}bow(x,y-r*.8,z+.15,r*.58)}
function gift(x,y,z,w,h,c){box(x,y,z,w,h,w*.86,c);box(x,y+.005,z,w*.14,h+.01,w*.89,gold);box(x,y+h+.015,z,w,.035,w*.14,gold);bow(x,y+h+.13,z,w*.32)}
function pine(x,z,h,ornate=false){const w=h*(ornate?.325:.26);cyl(x,0,z,h*.047,h*.4,wood);let layers=ornate?12:5;
for(let j=0;j<layers;j++){let t=j/layers,r=w*(1-t*.95),y=h*(.09+.82*t),hh=h*(ornate?.28:.39)*(1-.5*t);cyl(x,y,z,r,Math.min(h-y,hh),[0x255447,0x2c6152,0x335e52][j%3],.03,ornate?27:11);
let count=ornate?Math.ceil(35*(1-t)+9):9;for(let k=0;k<count;k++){let a=k*TAU/count+j*2.4;let tip=[x+cos(a)*r*1.09,y-.32-rand()*.22,z+sin(a)*r*1.09],u=[x+cos(a-.18)*r*.72,y+hh*.39,z+sin(a-.18)*r*.72],v=[x+cos(a+.18)*r*.72,y+hh*.39,z+sin(a+.18)*r*.72];tri(tip,u,v,(k+j)%5===0?0xb8d6d5:[0x3b715d,0x477862,0x365c50][k%3])}}
if(!ornate)return;let strand=[],ribbon=[];for(let i=0;i<=380;i++){let t=i/380,r=w*(1-t)*1.06+.12,a=t*TAU*8;let p=[x+r*cos(a),1.9+t*(h-2.7),z+r*sin(a)];strand.push(p);bulb(...p,.17+rand()*.10);if(i%4===0){let b=t*TAU*3.6+.8;ribbon.push([x+(r+.12)*cos(b),p[1],z+(r+.12)*sin(b)])}}
wire(strand,.029,gold);for(let i=1;i<ribbon.length;i++){let a=ribbon[i-1],b=ribbon[i];quad(a,b,add(b,[0,.31,0]),add(a,[0,.31,0]),red)}
for(let i=0;i<117;i++){let t=rand()*.91,r=w*(1-t)*1.04,a=rand()*TAU,X=x+r*cos(a),Z=z+r*sin(a),Y=1.9+t*(h-2.7);if(i%10===0)bow(X,Y,Z,.68);else{let sz=.16+rand()*.18;oval(X,Y,Z,sz,sz*1.12,sz,[red,gold,cream,0xb63938][i%4],9);cyl(X,Y+sz,Z,.06,.08,gold);bulb(X+.05,Y+.1,Z+.1,.08)}}star(x,h+.55,z,1.1,bright);for(let i=0;i<18;i++){let a=i*2.4,r=w*(.65+rand()*.45);gift(x+r*cos(a),.22,z+r*sin(a),.55+rand(),.5+rand()*.4,[red,green,cream][i%3])}}
function lamp(x,z){cyl(x,.08,z,.3,.17,gold);cyl(x,.25,z,.14,2.55,green,.085);cyl(x,2.75,z,.31,.14,gold);cyl(x,2.88,z,.25,.53,0xffe8ad,.34,6);cyl(x,3.41,z,.43,.31,green,.02,6);bulb(x,3.05,z,.75)}
function cottage(x,z,c){box(x,.08,z,4.4,2.8,3.5,c);for(let s of [-1,1]){let a=[x+s*2.55,2.62,z+2.07],b=[x+s*2.55,2.62,z-2.07],d=[x,4.45,z+2.07],e=[x,4.45,z-2.07];quad(a,b,e,d,snow);tri([x,4.35,z+1.74],[x+s*2.23,2.85,z+1.74],[x,2.84,z+1.74],wood);wire([a,d],.09,gold);for(let i=0;i<10;i++){let t=i/10;bulb(a[0]*(1-t)+x,a[1]*(1-t)+4.45*t,z+2.09,.18)}}
box(x,.1,z+1.76,.82,1.75,.07,green);for(let s of [-1,1]){let X=x+s*1.4;box(X,1.02,z+1.8,1,1,.09,0xffcf75);box(X,1,z+1.86,.07,1.06,.04,wood);box(X,1.48,z+1.86,1.02,.07,.04,wood);bulb(X,1.55,z+1.88,.54)}wreath(x,2.42,z+1.84,.36);box(x+1.21,3,z-.55,.6,1.75,.65,wood)}
box(0,-1,0,700,1,700,0xe5eaf4);
disc(0,0,11.5,0xc39980);disc(0,0,10.8,0xe1bca4,.09);disc(0,0,7.3,0x7f8e90,.14);disc(0,0,6.95,snow,.19);
function path(points,w){for(let j=1;j<points.length;j++){let a=points[j-1],b=points[j],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),nx=-dz/l,nz=dx/l;let pt=(p,s,y)=>[p[0]+nx*w*s,y,p[1]+nz*w*s];quad(pt(a,-1,.035),pt(a,1,.035),pt(b,1,.035),pt(b,-1,.035),0xd5b6a4);for(let s of [-1,1])beam(pt(a,s,.06),pt(b,s,.06),.095,0xf5d8b1,.095,5)}}
let loop=Array.from({length:81},(_,i)=>[33*cos(i*TAU/80),29*sin(i*TAU/80)]);path(loop,1.8);for(let s of [-1,1])for(let t of [-1,1])path([[s*6,t*6],[s*25,t*21]],1.68);path([[0,8],[0,45]],2.6);
for(let i=0;i<420;i++){let a=rand()*TAU,r=48+rand()*74,x=r*cos(a),z=r*sin(a);if(i<180)pine(x,z,3+rand()*8);else cyl(x,0,z,1+rand()*3,.3+rand(),0xd9e3ef,.1,8)}
for(let i=0;i<36;i++){let a=i*TAU/36;if(i%3!==0)lamp(35.2*cos(a),31.4*sin(a))}
for(let i=0;i<8;i++){let a=i*TAU/8+.12;lamp(9.4*cos(a),9.4*sin(a))}
pine(0,0,19,true);for(let [x,z,c] of [[-7,-32,red],[0,-35,wood],[8,-33,green],[-40,4,wood],[40,2,red],[38,10,wood],[-34,23,red],[13,35,green]])cottage(x,z,c);
for(let [x,z,h] of [[-10,12,4],[11,13,5],[-12,-4,3.5],[12,-10,4],[5,32,5],[-6,30,4.8],[-32,-10,5],[34,-8,5]])pine(x,z,h);
const waving=[];for(let [x,z] of [[10,9],[-9,-11],[31,5],[-7,27]]){g=staticPark;oval(x,.8,z,.79,.83,.76,snow);oval(x,1.87,z,.55,.53,.52,snow);cyl(x,2.26,z,.64,.10,green);cyl(x,2.34,z,.41,.48,green);cyl(x,1.47,z,.5,.16,red);for(let s of [-1,1])oval(x+s*.18,2.01,z+.46,.06,.06,.06,dark,7);beam([x,1.86,z+.4],[x,1.82,z+.87],.12,0xea873e,.01);wire([[x-.44,1.32,z],[x-.82,1.43,z+.02],[x-1.20,1.7,z+.05]],.057,wood);
wire([[x-.95,1.52,z+.03],[x-1.25,1.54,z+.12]],.038,wood);
wire([[x-1.09,1.63,z+.03],[x-1.10,1.84,z]],.035,wood);
g=group(x+.49,1.37,z);wire([[0,0,0],[.42,.19,0],[.58,.62,0]],.052,wood);wire([[.46,.32,0],[.77,.46,.06]],.043,wood);waving.push(g)}
g=staticPark;
for(let [x,z] of [[-5,21],[6,-16]]){let c=0xb37745;oval(x,1.85,z,.43,.45,.19,c);oval(x,1.08,z,.38,.53,.18,c);for(let s of [-1,1]){beam([x+s*.19,1.32,z],[x+s*.65,1.5,z],.14,c);beam([x+s*.14,.84,z],[x+s*.34,.24,z],.16,c);oval(x+s*.14,1.93,z+.16,.045,.05,.035,cream)}bow(x,1.47,z+.19,.19)}
