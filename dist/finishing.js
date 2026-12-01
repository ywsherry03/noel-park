// Fine branch sprays, snow-dusted ridgelines and nighttime constellations.
g=staticPark;
for(let i=0;i<3900;i++){
 let t=rand()*.94,angle=rand()*TAU,r=(1-t)*6.25*(.91+.10*rand()),y=1.55+t*17.4;
 let length=.16+.43*(1-t)*rand(),x=r*cos(angle),z=r*sin(angle);
 let a=[x-length*.58*cos(angle),y+length*.8,z-length*.58*sin(angle)];
 let b=[x+length*cos(angle),y-length*.22,z+length*sin(angle)];
 for(let j=-1;j<=1;j++){let c=[x-j*.15*sin(angle),y+.11,z+j*.15*cos(angle)];tri(a,b,c,[0x224c39,0x407951,0x34644a,0x48785b,0x548463][Math.floor(rand()*5)])}
}
for(let i=0;i<30;i++){let a=i*TAU/30,r=146+rand()*19,h=12+rand()*16,x=cos(a)*r,z=sin(a)*r;cyl(x,-.18,z,15+rand()*13,h,0x687a90,.01,7);cyl(x,h*.55,z,7+rand()*4,h*.46,0xd6e0ed,.01,7)}
for(let i=0;i<10;i++){let a=i*TAU/10;wire(Array.from({length:19},(_,j)=>{let t=(i+j/18)*TAU/10;return[cx+7.51*cos(t),5.48-.31*sin(j*Math.PI/18),cz+7.51*sin(t)]}),.10,green)}
// Decorative cornice on the music box and tiny bulbs along the promenades.
for(let i=0;i<90;i++){let a=i*TAU/90;bulb(cx+7.54*cos(a),5.05+.08*sin(a*10),cz+7.54*sin(a),.23);if(i%3===0)star(cx+7.29*cos(a),.38,cz+7.29*sin(a),.16,gold)}
for(let s of [-1,1])for(let t of [-1,1])for(let j=0;j<15;j++){let u=j/14,x=s*(6+19*u),z=t*(6+15*u);for(let k of [-1,1]){let X=x+k*1.14,Z=z-k*s*t*1.4;bulb(X,.17,Z,.14)}}
const heavens=group();
for(let i=0;i<850;i++){let a=rand()*TAU,b=.035+rand()*1.48,r=130;bulb(r*cos(b)*cos(a),r*sin(b),r*cos(b)*sin(a),.12+rand()**4*.51,[0xffdfaa,0xfff1d6,0xc9dfff][i%3])}
g=staticPark;
