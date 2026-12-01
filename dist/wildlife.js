// Each clearing leads to a stand of pines outside the ride area.
const clearings=[
 {home:[2.4,24.5],edge:[5,42],den:[8,51],species:'hare'},
 {home:[-9,19],edge:[-14,37],den:[-20,49],species:'fox'},
 {home:[13,7],edge:[34,7],den:[50,5],species:'hare'},
 {home:[-11,-7],edge:[-32,-6],den:[-49,-10],species:'hare'},
 {home:[9,-15],edge:[12,-37],den:[16,-50],species:'fox'},
 {home:[-7,14],edge:[-12,40],den:[-17,51],species:'hare'}
];
function wildlifeModel(fox){
 const body=group();
 const coat=fox?0xc76332:0xe5dfcf, pale=fox?0xffe9ce:0xfff4e3;
 oval(0,.49,.06,fox?.27:.24,fox?.29:.31,fox?.63:.40,coat);
 oval(0,fox?.80:.72,fox?-.48:-.28,fox?.235:.185,.225,.22,coat);
 oval(0,fox?.71:.66,fox?-.69:-.45,fox?.17:.13,.13,.18,pale);
 oval(0,fox?.76:.68,fox?-.84:-.60,.065,.05,.048,fox?dark:0xa88074);
 for(const side of [-1,1]){
  const x=side*(fox?.14:.09),y=fox?.93:.88,z=fox?-.46:-.26;
  if(fox){
   beam([x,y,z],[x*1.42,y+.29,z+.035],.115,coat,.012,5);
   tri([x-.065,y+.025,z-.085],[x+.065,y+.025,z-.085],[x*1.41,y+.23,z+.005],0x784842);
  }else{
   oval(x,y+.19,z,.078,.235,.067,pale);
   oval(x,y+.20,z-.056,.045,.165,.022,0xd6aaaa);
  }
  oval(side*(fox?.166:.143),fox?.84:.77,fox?-.637:-.40,.047,.054,.046,0x282625);
  for(const front of [-1,1]){
   let z=front*(fox?.36:.22);
   beam([side*.155,.43,z],[side*.17,.115,z+.045],fox?.07:.085,fox?0x6e4335:coat,.06);
   oval(side*.17,.106,z-.035,.084,.067,fox?.14:.18,pale);
  }
 }
 if(fox){
  beam([0,.45,.48],[.09,.49,1.04],.14,coat,.205);
  beam([.09,.49,1.04],[.15,.68,1.29],.205,coat,.145);
  beam([.15,.68,1.29],[.16,.75,1.52],.145,pale,.015);
 }else oval(0,.55,.45,.145,.15,.14,pale);
 return body;
}
const wildlife=clearings.map((c,i)=>{
 g=staticPark;const [x,z]=c.den;
 pine(x-2.6,z+1.2,5.3);pine(x+2,z-1.6,6.2);
 const body=wildlifeModel(c.species==='fox');
 [body.x,body.z]=c.home;
 return {...c,body,state:'roam',target:[...c.home],rest:i*.34,phase:i,burst:0};
});
g=staticPark;
function moveCreature(a,dt,speed){
 const b=a.body,dx=a.target[0]-b.x,dz=a.target[1]-b.z,d=Math.hypot(dx,dz);
 if(d<.12)return true;
 const n=Math.min(d,dt*speed);
 b.x+=n*dx/d;b.z+=n*dz/d;
 b.yaw=Math.atan2(-dx,-dz);
 a.phase+=dt*(speed>3?13:7);
 const hop=Math.max(0,sin(a.phase));
 b.y=(a.species==='hare'?.20:.095)*hop;
 b.tilt=(a.species==='hare'?.13:.065)*cos(a.phase);
 return false;
}
function updateWildlife(dt,x,z,onFoot){
 if(!dt)return;
 for(const a of wildlife){
  const b=a.body,dx=b.x-x,dz=b.z-z,d=Math.hypot(dx,dz);
  if(onFoot&&d<5.8&&(a.state==='roam'||a.state==='return')){
   a.state='startle';a.burst=.55;
   const length=Math.max(.01,d);
   a.target=[b.x+4*dx/length,b.z+4*dz/length];
  }
  switch(a.state){
   case 'startle':
    moveCreature(a,dt,7);a.burst-=dt;
    if(a.burst<=0){a.state='flee';a.target=a.edge}
    break;
   case 'flee':
    if(moveCreature(a,dt,6.5)){a.state='toDen';a.target=a.den}
    break;
   case 'toDen':
    if(moveCreature(a,dt,6)){a.state='shelter';a.rest=6+rand()*5;b.y=b.tilt=0}
    break;
   case 'shelter':
    a.rest-=dt;
    if(a.rest<=0&&(!onFoot||d>13)){a.state='return';a.target=a.edge}
    break;
   case 'return':
    if(moveCreature(a,dt,2.5)){
     if(a.target===a.edge)a.target=a.home;
     else{a.state='roam';a.rest=1.5}
    }
    break;
   default:
    if(a.rest>0){a.rest-=dt;b.y=b.tilt=0;break}
    if(moveCreature(a,dt,a.species==='hare'?1.7:1.4)){
     a.rest=.5+rand()*2.4;
     a.target=[a.home[0]+(rand()-.5)*6,a.home[1]+(rand()-.5)*5];
    }
  }
 }
}
