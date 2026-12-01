const $=s=>document.querySelector(s),guide=$('#guide'),hud=$('#hud'),action=$('#action'),keys=new Set();
const places=['Music Box Carousel','Sunset Coaster','Reindeer Sky Sleigh','Snowfall Wheel','Evergreen Plaza'],stations=[[-17,-13],[23,-10.2],[22,20],[-23,20.8],[0,10]];
let playing=false,ready=false,mode=2,ride=-1,near=-1,horseSeat=0,cabinSeat=0,elapsed=0,waiting=false,walkYaw=0,look=0,pitch=-.09,px=0,pz=34,clock=0,carousel=0,wheelTurn=0,coastTurn=0,returnPos=[],walkPhase=0,last=performance.now(),musicOn=true,ctx,master;
function tone(freq,t,dur,vol,wave='sine'){let o=ctx.createOscillator(),v=ctx.createGain();o.type=wave;o.frequency.value=freq;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(vol,t+.014);v.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(v);v.connect(master);o.start(t);o.stop(t+dur+.02)}
const recordings=['silent-night','deck-the-halls','jingle-bells'];
const player=new Audio();let song=0;
player.preload='none';player.volume=.34;
function selectSong(){player.src='music/'+recordings[song]+'.mp3'}
selectSong();
function playRecording(){
 if(musicOn)player.play().catch(err=>{if(err.name!=='AbortError')console.warn('Soundtrack playback:',err.name)});
}
player.addEventListener('ended',()=>{song=(song+1)%recordings.length;selectSong();playRecording()});
function music(){
 if(!musicOn)return;
 if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.34;master.connect(ctx.destination)}
 ctx.resume().catch(()=>{});playRecording();
}
$('#music').onclick=()=>{
 musicOn=!musicOn;
 $('#music b').textContent=musicOn?'Music on':'Music off';
 $('#music').setAttribute('aria-pressed',musicOn);
 if(musicOn)music();else player.pause();
};
function setMode(m){mode=m;heavens.visible=m===2;$('#sky').className=['day','dusk','night'][m];document.querySelectorAll('[data-mode]').forEach((b,i)=>{b.classList.toggle('sel',i===m);b.setAttribute('aria-pressed',i===m)})}document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(+b.dataset.mode));
function enter(){if(playing)return;music();if(!gl){$('#welcome p').textContent='Please enable WebGL in your browser to enter the park.';return}if(!ready){prepare();ready=true}playing=true;hud.hidden=false;document.body.classList.add('playing');last=performance.now();updateLabels()}
$('#enter').onclick=enter;
function mapOpen(){keys.clear();guide.showModal()}$('#mapBtn').onclick=mapOpen;$('#close').onclick=()=>guide.close();guide.onclick=e=>{if(e.target===guide)guide.close()};
places.forEach((p,i)=>{let b=document.createElement('button');b.textContent=(i<4?(i+1)+' · ':'✦ ')+p;b.title='Visit '+p;b.onclick=()=>{guide.close();enter();if(!playing)return;if(ride>=0)leave();[px,pz]=stations[i];walkYaw=i===0?-.6:i===2?Math.PI:0;updateNear();updateLabels()};$('#destinations').append(b)});
function updateNear(){near=-1;let best=Infinity;horses.forEach((h,i)=>{let d=Math.hypot(px-h.x,pz-h.z);if(d<4.1&&d<best){near=0;horseSeat=i;best=d}});for(let i=1;i<4;i++){let d=Math.hypot(px-stations[i][0],pz-stations[i][1]);if(d<4.1&&d<best){best=d;near=i}}}
function updateLabels(){const r=ride>=0;hud.classList.toggle('riding',r);$('#statusType').textContent=r?'ON THE RIDE':'NOW EXPLORING';$('#location').textContent=places[r?ride:near>=0?near:4];$('#hints').textContent=r?'Drag to look around · Esc to leave':'WASD to walk · Drag to look · M for map';action.hidden=!r&&near<0;action.textContent=r?(waiting?'E · Ring the bell':'Esc · Leave ride'):'E · Ride '+(near===0?'this horse':near===1?'the coaster':near===2?'the sleigh':'the wheel');$('#progress').textContent=waiting?'Your reindeer are ready.':r?'':near===0?'Choose a horse and hop on.':''}
function leave(){if(ride<0)return;[px,pz,walkYaw]=returnPos;ride=-1;waiting=false;look=0;pitch=-.09;showWalker(true);updateNear();updateLabels()}
function interact(){if(!playing||guide.open)return;if(waiting){waiting=false;if(musicOn&&ctx){[990,1480,1980].forEach((f,i)=>tone(f,ctx.currentTime+.08*i,.8,.19))}updateLabels();return}if(ride>=0){leave();return}updateNear();if(near<0)return;returnPos=[px,pz,walkYaw];ride=near;elapsed=0;look=0;pitch=ride===3?-.3:-.08;showWalker(false);waiting=ride===2;if(ride===3)cabinSeat=(12-Math.round(wheelTurn/(TAU/12))%12)%12;if(ride===1)coastTurn=0;updateLabels()}
action.onclick=interact;window.onkeydown=e=>{let k=e.key.toLowerCase();if(guide.open)return;if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();if(e.repeat){keys.add(k);return}if(k==='m')mapOpen();else if(k==='escape')leave();else if(k==='e')interact();else keys.add(k)};window.onkeyup=e=>keys.delete(e.key.toLowerCase());window.onblur=()=>keys.clear();
let drag=null;canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};canvas.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(ride<0)walkYaw+=dx*.006;else look+=dx*.006;pitch=clamp(pitch-dy*.004,-1.2,.85);drag=[e.clientX,e.clientY]};canvas.onpointerup=canvas.onpointercancel=()=>drag=null;document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.key)});
function fly(t){let a=t*TAU,blend=sin(Math.PI*t)**2;return [22*cos(a)+18*sin(a)+7*blend*sin(a),.16+18*blend,18*cos(a)-22*sin(a)-6*blend*sin(a)]}
function pose(dt){carousel+=dt*(ride===0?TAU/20:.12);wheelTurn+=dt*(ride===3?TAU/48:.065);coastTurn+=dt*(ride===1?1/32:.018);horses.forEach((o,i)=>{let a=carousel+i*TAU/10;o.x=cx+cos(a)*5.7;o.z=cz+sin(a)*5.7;o.y=1.19+.21*sin(a*3);o.yaw=-Math.PI-a});wheel.spin=wheelTurn;cabins.forEach((o,i)=>{let a=wheelTurn+i*TAU/12;o.x=wx+sin(a)*wr;o.y=wy-cos(a)*wr;o.z=wz});cars.forEach((o,i)=>{let t=coastTurn-i*.036,p=track(t),q=track(t+.001);[o.x,o.y,o.z]=p;o.yaw=Math.atan2(p[0]-q[0],p[2]-q[2])});
let t=ride===2?Math.min(1,elapsed/48):0,p=fly(t),q=fly(t+.0008);[sleigh.x,sleigh.y,sleigh.z]=p;sleigh.yaw=Math.atan2(p[0]-q[0],p[2]-q[2]);deer.forEach((o,i)=>{let x=(i-.5)*1.6,z=-4.3;o.x=p[0]+x*cos(sleigh.yaw)+z*sin(sleigh.yaw);o.z=p[2]-x*sin(sleigh.yaw)+z*cos(sleigh.yaw);o.y=p[1]+(ride===2&&!waiting?.14*sin(clock*5+i):0);o.yaw=sleigh.yaw});waving.forEach((o,i)=>o.spin=.4*sin(clock*2+i))}
function walk(dt){let f=+((keys.has('w')||keys.has('arrowup')))-+((keys.has('s')||keys.has('arrowdown'))),s=+((keys.has('d')||keys.has('arrowright')))-+((keys.has('a')||keys.has('arrowleft')));let moving=false;let n=Math.hypot(s,f);if(n){let speed=dt*6/n;let x=clamp(px+(f*sin(walkYaw)+s*cos(walkYaw))*speed,-46,46),z=clamp(pz+(-f*cos(walkYaw)+s*sin(walkYaw))*speed,-43,43);if(Math.hypot(x,z)>5.5){moving=Math.hypot(x-px,z-pz)>.00001;px=x;pz=z}avatar.yaw=-walkYaw-Math.atan2(s,f);if(moving)walkPhase+=dt*8.2}avatar.x=px;avatar.z=pz;animateWalker(dt,moving);let before=near;updateNear();if(before!==near)updateLabels();
let h=6.2*cos(pitch),eye=[px-sin(walkYaw)*h,3.35-4*sin(pitch),pz+cos(walkYaw)*h],at=[px+sin(walkYaw)*3,2.05,pz-cos(walkYaw)*3];return [eye,at]}
function rider(){let eye,angle;if(ride===0){let o=horses[horseSeat],a=carousel+horseSeat*TAU/10;eye=[o.x,o.y+2.44,o.z];angle=Math.atan2(-sin(a),-cos(a))}else if(ride===1){let p=track(coastTurn),q=track(coastTurn+.027);eye=add(p,[0,1.53,0]);angle=Math.atan2(q[0]-p[0],p[2]-q[2]);}else if(ride===2){eye=[sleigh.x,sleigh.y+2.16,sleigh.z];angle=-sleigh.yaw}else{let o=cabins[cabinSeat];eye=[o.x,o.y+.13,o.z-.28];angle=.68}
let a=angle+look,tilt=pitch+(ride===1?(track(coastTurn+.025)[1]-eye[1]+1.53)*.23:0);return [eye,add(eye,[sin(a)*cos(tilt),sin(tilt),-cos(a)*cos(tilt)])]}
const overlay=$('#flakes'),fc=overlay.getContext('2d'),flakes=Array.from({length:135},()=>[rand(),rand(),.2+rand(),rand()*TAU]),stars=Array.from({length:95},()=>[rand(),rand()*.48,rand()*6]);
function weather(t){let w=innerWidth,h=innerHeight;if(overlay.width!==w||overlay.height!==h){overlay.width=w;overlay.height=h}fc.clearRect(0,0,w,h);for(let [x,y,s,a] of flakes){let X=((x+s*t*.004+.008*sin(t*.5+a))%1)*w,Y=((y+t*.031*s)%1)*h;fc.fillStyle='rgba(249,248,238,'+(.22+s*.32)+')';fc.beginPath();fc.arc(X,Y,.55+s*1.15,0,TAU);fc.fill()}if(mode===2&&!playing)for(let [x,y,a] of stars){let v=Math.max(0,sin(t*.78+a))**12;fc.fillStyle='rgba(255,224,157,'+v*.7+')';fc.fillRect(x*w-2,y*h,5,1);fc.fillRect(x*w,y*h-2,1,5)}}
function tick(now){let dt=Math.min(.055,(now-last)/1000);last=now;clock+=dt;if(playing){if(guide.open)dt=0;if(ride>=0&&!waiting)elapsed+=dt;pose(dt);if(ride>=0&&!waiting){let duration=[60,32,48,48][ride];if(elapsed>=duration)leave();else $('#progress').textContent=ride===0?'Turn '+Math.min(3,1+Math.floor(elapsed/20))+' of 3':Math.floor(elapsed/duration*100)+'% of the circuit'}let [eye,at]=ride<0?walk(dt):rider();updateWildlife(dt,px,pz,ride<0);heavens.x=eye[0];heavens.y=eye[1];heavens.z=eye[2];draw(eye,at,clock,mode)}weather(clock);requestAnimationFrame(tick)}
pose(0);requestAnimationFrame(tick);
