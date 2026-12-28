
const T=THREE,$=i=>document.getElementById(i),R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));ren.setSize(innerWidth,innerHeight);ren.toneMapping=T.ACESFilmicToneMapping;document.body.prepend(ren.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(65,innerWidth/innerHeight,.3,1500);
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight)};
sc.background=new T.Color(0x0c0820);sc.fog=new T.Fog(0x1a0d33,80,650);
const hemi=new T.HemisphereLight(0x8a7cff,0x301840,.8);sc.add(hemi);const moon=new T.DirectionalLight(0x9fc4ff,.6);moon.position.set(1,2,.5);sc.add(moon);
const std=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.5},o)),lit=c=>new T.MeshBasicMaterial({color:c}),unit=new T.BoxGeometry(1,1,1);
function box(par,w,h,d,x,y,z,m){const b=new T.Mesh(unit,m);b.castShadow=h>1;b.receiveShadow=true;b.scale.set(w,h,d);b.position.set(x,y,z);par.add(b);return b}
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t}

// city
const ground=new T.Mesh(new T.PlaneGeometry(3200,3200),std(0x17151f,{metalness:.6,roughness:.35}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;sc.add(ground);
const wt=tex(64,64,q=>{q.fillStyle='#000';q.fillRect(0,0,64,64);for(let x=3;x<64;x+=10)for(let y=3;y<64;y+=8){q.fillStyle=R()<.4?['#ffd27a','#7ae4ff','#ff8ad0'][R()*3|0]:'#111';q.fillRect(x,y,6,4)}});wt.repeat.set(2,5);
const bm=std(0x1c1a2c,{emissive:0xffffff,emissiveMap:wt,emissiveIntensity:.7}),neon=[0xff2e97,0x00e5ff,0x9d4dff,0xffc400].map(lit);
const words=['CHOYXONA','NITRO','24/7','TURBO','SOMSA','DRIFT'],signs=words.map((w,i)=>new T.MeshBasicMaterial({map:tex(256,64,q=>{q.fillStyle='#140a24';q.fillRect(0,0,256,64);q.font='italic bold 38px sans-serif';q.textAlign='center';q.shadowBlur=14;q.shadowColor=q.fillStyle=['#ff2e97','#00e5ff','#ffc400'][i%3];q.fillText(w,128,46)}),side:T.DoubleSide}));
const bms=[0xf2b8c6,0x9fd8d0,0xf3e3b0,0xc8bdf0].map(c=>{const m=bm.clone();m.color.set(c);return m});
const towers=[];
const curb=std(0x3a3648);
for(let i=-4;i<4;i++)for(let j=-4;j<4;j++){const cx=i*120+60,cz=j*120+60;box(sc,90,.3,90,cx,.15,cz,curb);
for(const a of[-22,22])for(const b of[-22,22]){const h=18+R()*R()*100,w=30+R()*8;towers.push([cx+a,cz+b,w,h]);box(sc,w,h,w,cx+a,h/2,cz+b,bms[R()*4|0]);
box(sc,w+.6,.6,w+.6,cx+a,h,cz+b,neon[R()*4|0]);
if(R()<.5){const s=new T.Mesh(new T.PlaneGeometry(18,4.5),signs[R()*6|0]),side=R()<.5;s.position.set(cx+a+(side?Math.sign(a)*(w/2+.3):0),7+R()*6,cz+b+(side?0:Math.sign(b)*(w/2+.3)));if(side)s.rotation.y=Math.PI/2;sc.add(s)}}}
{const L=[],cols=[0xffffff,0xff9ec4,0x7fe7df,0xffd98a,0xd9c4ff];
towers.forEach(([x,z,w,h],i)=>{const st=i%4,c=cols[i%5],step=3.4+st*.9;for(let y=4;y<h-2;y+=step){if(st!=1)L.push([x,y,z,w+.9,.22,w+.9,c]);if(st==1||st==3)for(const k of[-1,1])for(const u of[-.28,.28]){L.push([x+u*w,y,z+k*(w/2+.7),w*.22,.15,1.4,c]);L.push([x+u*w,y+.6,z+k*(w/2+1.35),w*.22,.9,.08,0x9fc4d8])}}
if(st!=3)for(const k of[-1,1]){L.push([x+k*(w/2+.4),h/2+2,z,.8,h+4,1.6+st,c]);L.push([x,h/2+1,z+k*(w/2+.4),1.6,h+2,.8,cols[(i+2)%5]])}
for(let n=0;n<=st;n++)L.push([x+(n-1.5)*w*.2,h+1.2+n*.3,z+(n%2?4:-4),3,2.4+n*.6,3,0xb9bcc4]);L.push([x,3.4,z+w/2+1.6,w*.6,.35,3.2,cols[(i+1)%5]],[x,3.4,z-w/2-1.6,w*.6,.35,3.2,cols[(i+1)%5]])});
const im=new T.InstancedMesh(unit,std(0xffffff,{roughness:.7}),L.length),d=new T.Object3D(),cc=new T.Color();L.forEach(([x,y,z,a,b,c,col],i)=>{d.position.set(x,y,z);d.scale.set(a,b,c);d.updateMatrix();im.setMatrixAt(i,d.matrix);im.setColorAt(i,cc.set(col))});im.frustumCulled=false;sc.add(im)}
// stucco walls with glass windows, grainy asphalt
const noise=(q,w,h,base,n)=>{q.fillStyle=base;q.fillRect(0,0,w,h);for(let i=0;i<n;i++){q.fillStyle=R()<.5?'#0000001c':'#ffffff16';q.fillRect(R()*w,R()*h,1+R()*2,1+R()*2)}};
const stucco=tex(256,256,q=>{noise(q,256,256,'#f4f1ec',5000);for(let x=12;x<256;x+=40)for(let y=12;y<256;y+=32){q.fillStyle='#fff';q.fillRect(x-2,y-2,28,20);q.fillStyle='#35566e';q.fillRect(x,y,24,16)}});stucco.repeat.set(2,5);
bms.forEach(m=>{m.map=stucco;m.metalness=.25;m.roughness=.55;m.needsUpdate=true});
const asph=tex(256,256,q=>{noise(q,256,256,'#77757d',9000);q.strokeStyle='#0004';for(let i=0;i<14;i++){let x=R()*256,y=R()*256;q.beginPath();q.moveTo(x,y);for(let n=0;n<6;n++)q.lineTo(x+=R()*22-11,y+=R()*22-11);q.stroke()}});asph.repeat.set(200,200);asph.anisotropy=8;
ground.material.map=asph;ground.material.color.set(0x8a8890);ground.material.metalness=.1;
const lamps=[],dash=[];
for(let k=-1200;k<=1200;k+=120)for(let t=-1200;t<=1200;t+=12){if(Math.abs(t%120)>12){dash.push([k,t,0],[t,k,1])}if(t%36==0&&t%120){lamps.push(k-14,8,t,t,8,k+14)}}
const dm=new T.InstancedMesh(unit,lit(0x8d88a8),dash.length),o=new T.Object3D();
dash.forEach(([x,z,r],i)=>{o.position.set(x,.03,z);o.rotation.y=r*Math.PI/2;o.scale.set(.25,.02,5);o.updateMatrix();dm.setMatrixAt(i,o.matrix)});sc.add(dm);
const glow=tex(64,64,q=>{const g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#fff8');g.addColorStop(1,'#fff0');q.fillStyle=g;q.fillRect(0,0,64,64)});
const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lamps,3));
const lampPts=new T.Points(lg,new T.PointsMaterial({map:glow,color:0xffb36b,size:7,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));sc.add(lampPts);

// outer regions
const blocks=[],animals=[],M={};[['grass',0x2e5c34],['sand',0xc9b27a],['rock',0x6b625c],['snow',0xe8eef5],['tar',0x33343a],['wall',0xd8c3a0],['roof',0x9c4a32],['blue',0x2467a8],['steel',0x8a9099],['white',0xeeeeee],['wood',0x6a4526],['yellow',0xd9a63a]].forEach(([n,c])=>M[n]=std(c,{roughness:.9}));
const cone=new T.ConeGeometry(1,1,7),cyl_=new T.CylinderGeometry(1,1,1,10);
const shape=(g,geo,sx,sy,sz,x,y,z,m)=>{const q=new T.Mesh(geo,m);q.scale.set(sx,sy,sz);q.position.set(x,y,z);g.add(q);return q};
const tree=(g,x,z,leaf=M.grass)=>{box(g,1,4,1,x,2,z,M.wood);shape(g,cone,4,8,4,x,7,z,leaf)};
for(let i=-10;i<10;i++)for(let j=-10;j<10;j++){if(i>=-4&&i<4&&j>=-4&&j<4)continue;if(i==0&&j==9)continue;const x=i*120+60,z=j*120+60,g=new T.Group();g.position.set(x,0,z);sc.add(g);blocks.push(g);
const type=z>960?'beach':z<-480?(x<-480?'park':x>480?'air':'mount'):z>480?(x>480?'zoo':x<-480?'village':'shops'):x>0?'hovli':'zavod';
box(g,90,.3,90,0,.15,0,{beach:M.sand,park:M.grass,zoo:M.grass,village:M.grass,air:M.tar,mount:M.rock}[type]||curb);
const Q=[[-22,-22],[22,-22],[-22,22],[22,22]];
if(type=='mount'){const h=40+R()*80;shape(g,cone,42,h,42,0,h/2,0,M.rock);if(h>75)shape(g,cone,14,h/3,14,0,h*.84,0,M.snow);for(const[a,b]of Q)tree(g,a*1.7,b*1.7)}
if(type=='park'){shape(g,cyl_,14,.4,14,0,.3,0,M.blue);for(let n=0;n<10;n++){const a=n*.63;tree(g,Math.cos(a)*32,Math.sin(a)*32)}for(const a of[-18,18])box(g,4,.6,1.2,a,.8,0,M.wood)}
if(type=='air'){box(g,16,.1,90,0,.35,0,M.steel);for(let n=-36;n<40;n+=18)box(g,1,.1,8,0,.45,n,M.white);if((i+j)%3==0){shape(g,cyl_,3,26,3,24,5,0,M.white).rotation.x=Math.PI/2;box(g,30,.6,5,24,5,0,M.white);box(g,.6,6,4,24,9,-11,M.blue)}else box(g,24,10,30,-27,5,0,M.steel)}
if(type=='zoo'){for(const[a,b]of Q){for(const k of[-16,16]){box(g,32,1.6,.4,a,1,b+k,M.wood);box(g,.4,1.6,32,a+k,1,b,M.wood)}const q=new T.Group(),kind=R()*3|0,m=[M.steel,M.yellow,M.wood][kind],sz=kind?1:1.8,neck=kind==1?5:1;q.position.set(a,0,b);g.add(q);
box(q,2*sz,1.8*sz,4*sz,0,2.2*sz,0,m);box(q,.8,neck,.8,0,3*sz+neck/2,1.8*sz,m);box(q,1.3*sz,1.2*sz,1.6*sz,0,3*sz+neck,2.2*sz,m);for(const u of[-.7,.7])for(const v of[-1.4,1.4])box(q,.5,1.6*sz,.5,u*sz,.8*sz,v*sz,m);animals.push(q)}}
if(type=='village'||type=='hovli')for(const[a,b]of Q){box(g,18,7,13,a,3.5,b,R()<.3?bm:M.wall);shape(g,cone,14,5,11,a,9.5,b,type=='hovli'?M.blue:M.roof).rotation.y=Math.PI/4;
if(type=='hovli'){for(const k of[-19,19]){box(g,38,3,.6,a,1.5,b+k,M.wall);box(g,.6,3,38,a+k,1.5,b,M.wall)}box(g,6,3.4,.9,a,1.7,b+Math.sign(b)*19,M.blue)}tree(g,a+12,b+12)}
if(type=='zavod'){for(const b of[-22,22])box(g,70,12+R()*8,30,0,8,b,M.steel);for(const a of[-10,10]){shape(g,cyl_,3,36,3,a,18,0,M.roof);shape(g,cyl_,3.2,3,3.2,a,35,0,M.white)}}
if(type=='shops'){for(const[a,b]of Q){box(g,30,8,22,a,4,b,bm);box(g,31,.8,23,a,8.4,b,neon[R()*4|0]);const sg=new T.Mesh(new T.PlaneGeometry(18,4.5),signs[R()*6|0]);sg.position.set(a,6,b+Math.sign(b)*11.3);g.add(sg)}for(const a of[-30,0,30]){box(g,4,.3,4,a,1.4,0,M.wood);shape(g,cone,4,1.6,4,a,4,0,M.roof);box(g,.3,4,.3,a,2,0,M.wood)}}
if(type=='beach'){for(const[a,b]of Q){tree(g,a*1.5,b);shape(g,cone,4,1.6,4,a*.5,3.5,b,R()<.5?M.roof:M.blue);box(g,.2,3.5,.2,a*.5,1.7,b,M.white)}}}

const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
// cars
const tyre=std(0x0b0b0d),glass=std(0x07090f,{metalness:1,roughness:.05,transparent:true,opacity:.4});
const CARS=`Smile-C1 1 1 1.04 .94 97 22 1.38 1.02 26000 7 0 0 1.5
Limbo-Biggie 5 .98 1.1 .98 85 18 1.2 1.12 14000 4 3 0 1
Ferrich-401 1 .97 1 1 90 20 1.3 .94 16000 5 0 2 1.6
Bugaro-Vey 0 .95 1.08 .96 113 22 1.34 1.12 32000 7 1 1 .85
Bugaro-Chi 0 1.02 1.1 .93 117 23 1.38 1.12 38000 8 1 2 .8
McLaren-X7 1 .98 1.03 .97 94 21 1.34 .96 21000 6 0 1 1.45
Lambor-Avent 1 1.06 1.1 .9 97 21 1.3 1.08 24000 6 3 0 1.55
Lambor-Hura 1 .94 1.04 .92 90 20 1.34 1.05 18000 5 0 0 1.5
Porsh-911 3 .94 1.02 .9 92 21 1.4 1.06 17000 4 0 1 1.3
Range-XR 5 1 1.04 1.02 70 14 1.14 1.1 7000 2 4 0 .8
Merco-G63 5 .93 1.02 1.16 67 16 1.05 1.1 12000 3 4 1 .65
BMW-X7M 5 1.08 1.08 1.08 69 15 1.1 1.1 9000 3 2 0 .85
Audi-RSQ 5 1.01 1.07 .96 80 17 1.18 1.12 11000 3 3 2 .95
Cadil-Esc 5 1.14 1.1 1.14 62 13 1.02 1.08 8000 2 4 3 .7
Musty-GT 4 1.02 1.02 1 70 15 1.14 .9 0 0 5 2 .75
Musty-Shelby 4 1.04 1.05 .97 84 18 1.18 .9 10000 3 5 0 .7
Dodge-Hell 4 1.07 1.07 1.02 89 20 1.08 .84 13000 4 5 1 .6
Dodge-Charg 2 1.08 1.04 .98 80 16 1.12 .9 6000 1 5 0 .7
Chevy-Cam 4 .99 1.05 .93 76 16 1.18 .93 5000 1 5 0 .78
BMW-M5X 2 1.04 1.03 1.01 84 19 1.3 1.08 11500 3 2 2 1.05
BMW-M4C 0 1.02 1.01 1.02 80 18 1.3 .95 9500 2 2 0 1.15
Merco-C63 2 .97 1 .99 78 17 1.24 .92 7500 2 4 0 .9
Merco-GT 0 .98 1.04 .95 87 19 1.28 .93 14500 4 4 1 .9
Audi-RS7 3 1.08 1.04 .93 85 18 1.3 1.12 12500 3 3 0 1
Nissan-GTR 0 1 1.06 1.04 88 22 1.36 1.1 15000 4 3 2 1.2`.split('\n').map(l=>{const[n,...v]=l.split(' '),[body,len,wid,hei,top,a,mu,rear,price,need,grille,lamps,snd]=v.map(Number);return{n,body,len,wid,hei,top,a,mu,rear,price,need,grille,lamps,snd}}),START=14,PR=`.54,1.2,.86,.3,-.3,1.25,-1.7,1.02
.78,1,1.02,.4,-1.1,1.66,-2,1.12
.56,1.1,.88,.2,-.45,1.28,-1.3,.98
.66,.9,.96,.1,-.7,1.32,-1.2,1.1
.6,1,.92,.05,-.55,1.28,-1.55,1.06
.5,1.3,.84,.35,-.2,1.24,-1.5,.9
.46,1.45,.82,.3,-.35,1.16,-1.8,1.04
.52,1.25,.86,.15,-.5,1.2,-1.6,1
.6,1.05,.9,.25,-.5,1.38,-2.05,.86
.76,1,1.02,.45,-1.55,1.7,-2.15,1.08
.98,.95,1.08,.82,-1.95,1.92,-2.05,1.1
.86,1.05,1.04,.55,-1.9,1.84,-2.2,1.06
.72,1.05,1,.35,-1,1.68,-2.1,1.04
.9,1.1,1.04,.65,-2.05,1.86,-2.18,1.08
.72,.6,.99,-.05,-.8,1.38,-1.5,1.02
.66,.5,.96,-.12,-.75,1.33,-1.7,1.08
.82,.7,1,.1,-.85,1.36,-1.35,1.06
.76,.85,.98,.15,-.9,1.42,-1.75,1.03
.68,.55,1.04,-.05,-.7,1.3,-1.25,1.07
.74,1,.96,.35,-.95,1.47,-1.6,1.02
.7,.8,.97,.1,-.75,1.39,-1.4,1.05
.74,.9,.97,.3,-.85,1.45,-1.55,1.04
.62,.3,.95,-.4,-.95,1.32,-1.8,.98
.7,1.05,.98,.3,-.7,1.43,-2.1,.96
.8,.9,1.01,.2,-.8,1.4,-1.65,1.1`.split('\n').map(l=>l.split(',').map(Number));
`4.59,1.95,1.19,ff7a00 5.11,2.02,1.64,f2c200 4.53,1.94,1.21,d40000 4.46,2,1.2,15337a 4.54,2.04,1.21,1d6fe0 4.54,1.93,1.2,ff5a00 4.78,2.03,1.14,c8e000 4.46,1.92,1.17,2fbf3a 4.54,1.9,1.3,d9dde0 4.95,2,1.82,2f4a3a 4.87,1.98,1.97,3a3d40 5.18,2,1.84,e8e8ea 5,2,1.75,6d737a 5.38,2.06,1.95,101014 4.79,1.92,1.4,b5121b 4.82,1.95,1.38,123c9c 5.02,1.92,1.42,5a1478 5.04,1.9,1.47,c4161c 4.78,1.9,1.35,f5b800 4.98,1.9,1.47,0f4c81 4.79,1.89,1.39,8fbf1f 4.75,1.84,1.43,c9ced3 4.55,1.94,1.29,e0c200 5,1.95,1.42,4a4f57 4.69,1.9,1.37,8d98a7`.split(' ').forEach((r,i)=>{const[l,w,h,col]=r.split(',');Object.assign(CARS[i],{len:l/4.75,wid:w/1.96,hei:h/(PR[i][5]+.08),col:parseInt(col,16)})});
const dc=document.createElement('canvas');dc.width=128;dc.height=48;const dq=dc.getContext('2d'),dt_=new T.CanvasTexture(dc);
const HY={0:{t:[.3,.08,.14],p:[[-2.25,.5],[-1.9,.3],[-1.85,.72],[-.95,.72],[-.85,.3],[.85,.3],[.95,.72],[1.9,.72],[2,.3],[2.45,.36],[2.4,.5],[1.9,.88],[1.3,.92],[.8,.84],[0,.82],[-.9,1.08],[-1.6,1.06],[-2.25,.9]]},
4:{t:[.14,.04,.05],p:[[-2.25,.4],[-1.95,.3],[-1.85,.74],[-.95,.74],[-.85,.3],[.85,.3],[.95,.74],[1.9,.74],[2,.3],[2.32,.38],[2.36,.78],[2,.94],[1.2,1.02],[.5,1.02],[-.5,1],[-1.2,1.1],[-1.9,1.12],[-2.25,.98]]},
2:{t:[.36,.02,.1],p:[[-2.15,.46],[-1.9,.32],[-1.85,.72],[-.95,.72],[-.85,.32],[.85,.32],[.95,.72],[1.9,.72],[2,.32],[2.55,.38],[2.4,.52],[1.8,.76],[1.1,.9],[.4,.92],[-.6,.96],[-1.4,1.12],[-1.9,1.1],[-2.2,.96]]}};
function makeCar(c){const id=c.id,S=CARS[id],full=!c.lod,P=PR[id];c={...c,body:S.body};const{kit=0,wing=1,ride=0,spokes=5,light=0xeaf6ff,body=0}=c,g=new T.Group(),b=new T.Group(),paint=full?new T.MeshPhysicalMaterial({color:c.paint||S.col,metalness:.65,roughness:.3,clearcoat:1,clearcoatRoughness:.04}):std(c.paint||S.col,{metalness:.75,roughness:.18}),rim=std(c.rim,{metalness:1,roughness:.22});g.add(b);g.body=b;
const ex=(pts,w,m,bv=.14)=>{const h=new T.Shape();pts.forEach((p,i)=>h[i?'lineTo':'moveTo'](...p));const e=new T.ExtrudeGeometry(h,{depth:w,bevelSize:bv,bevelThickness:bv,bevelSegments:5});e.translate(0,0,-w/2);e.rotateY(-Math.PI/2);const H=HY[id];if(H){const v=e.attributes.position,[tn,tt,tw]=H.t;for(let i=0;i<v.count;i++){const z=v.getZ(i);v.setX(i,v.getX(i)*(1-tn*cl((z-.8)/1.6,0,1)-tt*cl((-z-1.2),0,1)-tw*cl(1-Math.abs(z)/.9,0,1)))}e.computeVertexNormals()}b.add(new T.Mesh(e,m))};
ex(HY[id]?HY[id].p:[[-2.2,.42],[-1.95,.32],[-1.85,.72],[-.95,.72],[-.85,.32],[.85,.32],[.95,.72],[1.9,.72],[2,.32],[2.3,.4],[2.34,P[0]],[1.9,P[0]+.17],[P[1],P[2]+.02],[-1.5,P[7]+.05],[-2.2,P[7]]],1.78,paint);
const q=[[P[6],P[7]],[P[1],P[2]],[P[3],P[5]],[P[4],P[5]+.02]];
ex(q,1.42,glass,.08);ex([[q[3][0],q[3][1]+.02],[q[2][0],q[2][1]+.01],[q[2][0]-.05,q[2][1]+.08],[q[3][0]+.02,q[3][1]+.07]],1.36,paint,.05);
const tm=lit(0x99101f),hm=lit(light);g.tail=tm;
for(const k of[-1,1]){if(HY[id]){}else if(S.lamps==1){const h=new T.Mesh(new T.CircleGeometry(.15,14),hm);h.position.set(k*.62,.67,2.49);b.add(h)}else if(S.lamps==2)for(const u of[.5,.74])box(b,.18,.1,.08,k*u,.68,2.48,hm);else if(S.lamps==3)box(b,.08,.4,.08,k*.76,.62,2.48,hm);else box(b,.46,.07,.08,k*.6,.7,2.48,hm).rotation.z=k*.16;
if(!HY[id])box(b,S.body==4?.3:.68,S.lamps==3?.45:.09,.08,k*(S.lamps==3?.82:.5),.86,-2.35,tm)}
const gz=2.49,G=HY[id]?0:S.grille;if(G==1){const h=new T.Mesh(new T.TorusGeometry(.2,.035,8,20),rim);h.position.set(0,.6,gz);b.add(h)}if(G==2)for(const k of[-.16,.16])box(b,.28,.22,.03,k,.64,gz,tyre);if(G==3)box(b,.66,.34,.03,0,.56,gz,tyre);if(G==4)for(let u=-.3;u<=.3;u+=.1)box(b,.035,.3,.03,u,.6,gz,rim);if(G==5)box(b,1.35,.18,.03,0,.68,gz,tyre);
if(S.n.includes('Shelby'))for(const k of[-.18,.18])box(b,.18,.02,1.2,k,1.04,1.55,lit(0xffffff)).rotation.x=.1;if(S.n.includes('Hell'))box(b,.6,.14,.7,0,1.02,1.45,tyre);if(S.n.includes('G63')){const w=new T.Mesh(new T.CylinderGeometry(.42,.42,.25,18),tyre);w.rotation.x=Math.PI/2;w.position.set(0,.95,-2.45);b.add(w)}
if(S.n.startsWith('Bugaro'))for(const k of[-1.05,1.05]){const h=new T.Mesh(new T.TorusGeometry(.55,.045,6,24,4.2),rim);h.rotation.y=Math.PI/2;h.position.set(k,.85,-.5);b.add(h)}
const black=tyre,red=lit(0xff1538);
if(id<8&&id!=1&&!HY[id])for(const k of[-1,1]){box(b,.04,.26,.7,k*1.04,.7,-.75,black).rotation.x=.25;box(b,.5,.2,.08,k*.66,.45,2.45,black)}
if(id==6||id==7)for(const k of[-1,1])for(const u of[-.5,.5]){box(b,.22,.04,.08,k*.72,.66+u*.08,2.49,lit(light)).rotation.z=u*k}
if(id==2)for(const u of[-.22,0,.22])box(b,.14,.05,.6,u,P[7]+.13,-1.75,black);
if(id==0||id==5){for(const k of[-.8,-.4,0,.4,.8])box(b,.04,.2,.55,k,.34,-2.25,black);box(b,1.9,.05,.3,0,P[7]+.16,-2.15,black)}
if(id==8||id==12||id==23||id==17)box(b,1.7,.05,.06,0,.87,-2.37,red);
if(id==14||id==15)for(const k of[-1,1])for(const u of[.42,.58,.74])box(b,.08,.3,.08,k*u,.86,-2.37,red);
if(id==24)for(const k of[-.72,-.42,.42,.72]){const h=new T.Mesh(new T.TorusGeometry(.11,.03,8,16),red);h.position.set(k,.86,-2.38);b.add(h)}
if(S.body==5)for(const k of[-1,1]){box(b,.06,.06,1.7,k*.62,P[5]+.14,-.6,rim);box(b,.22,.08,2.1,k*1.04,.3,0,black)}
if(S.n.includes('Shelby'))for(const k of[-.18,.18])box(b,.18,.02,.75,k,P[5]+.11,(P[3]+P[4])/2,lit(0xffffff));
const arc=(r,th,a,x,y,z,m,ry=0,rz=0)=>{const q=new T.Mesh(new T.TorusGeometry(r,th,6,24,a),m);q.position.set(x,y,z);q.rotation.set(0,ry,rz);b.add(q)};
if(id==0){for(const k of[-1,1]){arc(.2,.028,3.6,k*.5,.68,2.38,lit(light),0,k>0?-.6:2.2);arc(.55,.05,3.4,k*.93,.7,-.55,black,Math.PI/2,-1.7)}arc(.75,.022,2.4,0,.3,-2.37,red,0,.37);box(b,.3,.2,.7,0,1.4,-.75,black)}
if(id==4){arc(.27,.05,4.7,0,.62,2.44,rim,0,-.8);for(const k of[-1,1])for(let u=0;u<4;u++)box(b,.09,.09,.06,k*(.43+u*.11),.8,2.4,lit(light));box(b,.07,.07,2.4,0,1.48,-.6,rim);box(b,1.75,.04,.06,0,.99,-2.37,red);box(b,.9,.16,.2,0,.5,-2.34,black)}
if(id==2){for(const k of[-1,1]){box(b,.1,.34,.08,k*.6,.74,2.05,lit(light)).rotation.set(-.5,0,-k*.35);arc(.13,.04,6.3,k*.6,.9,-2.3,red);box(b,.14,.14,1.2,k*.62,1.14,-1.3,paint).rotation.x=-.22}for(const u of[-.2,0,.2])arc(.08,.025,6.3,u,.46,-2.28,rim)}
if(full){const trim=std(id==4?0x17357a:[0x8a1520,0x14161c,0xb07a45,0xd8d2c4][id%4]);box(b,.2,.18,1.1,0,.98,-.1,black);box(b,.06,.18,.06,0,1.12,.05,rim);box(b,.3,.2,.04,0,1.15,.45,lit(0x2aa8ff));
for(const k of[-.73,.73]){box(b,.06,.2,1.3,k,1.02,-.15,trim);box(b,.2,.14,.1,k*.47,1.4,-.83,trim);if(S.body==2||S.body==5||id>18)box(b,.45,.35,.14,k*.5,1.08,-1.25,trim)}
for(const k of[-.34,.34]){box(b,.42,.14,.45,k,1.02,-.55,std([0x3a1014,0x101820,0x6a4526,0x222222][id%4]));box(b,.42,.45,.12,k,1.15,-.8,tyre)}box(b,1.3,.12,.25,0,1.02,.55,tyre);const sw=new T.Mesh(new T.TorusGeometry(.16,.025,8,20),std(0x222228));sw.position.set(.34,1.13,.36);b.add(sw);g.sw=sw;for(let n=0;n<(id%3)+2;n++){const a=n/((id%3)+2)*Math.PI*2;box(sw,.025,.16,.02,Math.sin(a)*.08,-Math.cos(a)*.08,0,rim).rotation.z=a}const sc_=new T.Mesh(new T.PlaneGeometry(.34,.13),new T.MeshBasicMaterial({map:dt_}));sc_.rotation.y=Math.PI;sc_.position.set(.34,1.13,.42);b.add(sc_)}
for(const k of[-1,1]){box(b,.3,.14,.2,k*1.07,1.05,.62,paint);box(b,.02,.5,.03,k*1.04,.66,-.45,tyre);box(b,.06,.05,.22,k*1.05,.83,-.25,rim);
for(let e=0;e<(id%3?2:1);e++){const x=new T.Mesh(new T.CylinderGeometry(.07+id%4*.02,.07+id%4*.02,.3,id%5<2?4:14),rim);x.rotation.x=Math.PI/2;x.position.set(k*(.45+e*.25+id%2*.1),.42,-2.3);b.add(x)}box(b,.06,.06,2,k*1.02,.34,0,lit(c.neon))}
box(b,.8,.2,.06,0,.5,2.45,tyre);box(b,.5,.14,.04,0,.68,-2.38,lit(0xdddddd));
box(b,1.1+id%5*.2,.05+id%3*.03,.25,0,.34,2.36,id%4?tyre:rim);for(let u=0;u<id%4+1;u++)box(b,.05,.16,.3,(u-(id%4)/2)*.3,.38,-2.26,tyre);if(id%3==1)for(const k of[-.7,.7])box(b,.3,.2,.05,k,.48,2.47,tyre);
if(kit){box(b,2.15,.07,.45,0,.3,2.3,tyre);for(const k of[-1,1])box(b,.14,.12,1.8,k*1.02,.34,0,tyre)}
if(kit>1){for(const k of[-1,1]){for(const z of[1.42,-1.4]){const f=new T.Mesh(new T.TorusGeometry(.56,.11,8,20,Math.PI),paint);f.rotation.y=Math.PI/2;f.position.set(k*1.04,.45-ride,z);b.add(f)}}for(let x=-.6;x<.7;x+=.3)box(b,.06,.22,.4,x,.36,-2.25,tyre);box(b,.6,.07,.6,0,.92,1.35,tyre)}
if(wing){const y=(wing>1?.58:.2)+Math.max(P[7],P[5]>1.55?P[5]:0);box(b,wing>1?2.2:1.8,.07,.45,0,y,-2,paint);for(const k of[-.7,.7]){box(b,.07,y-1.02,.18,k,(y+1.02)/2,-1.98,tyre);if(wing>1)box(b,.06,.3,.55,k*1.57,y,-2,tyre)}}
const u=new T.Mesh(new T.PlaneGeometry(4.6,6.8),new T.MeshBasicMaterial({map:glow,color:c.neon,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));u.rotation.x=-Math.PI/2;u.position.y=.04;g.add(u);
g.wheels=[];for(const z of[1.42,-1.4])for(const x of[-.98,.98]){const w=new T.Group(),sp=new T.Group(),out=Math.sign(x)*.19;
const cyl=(r,d,m,o)=>{const h=new T.Mesh(new T.CylinderGeometry(r,r,d,28,1,o),m);h.rotation.z=Math.PI/2;sp.add(h);return h};
cyl(.45,.34,tyre,true);for(const k of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.39,.065,10,28),tyre);t.rotation.y=Math.PI/2;t.position.x=k*.13;sp.add(t)}
const lip=new T.Mesh(new T.TorusGeometry(.32,.025,8,28),rim);lip.rotation.y=Math.PI/2;lip.position.x=out;sp.add(lip);cyl(.25,.08,std(0x777a80,{metalness:1}));cyl(.08,.06,rim).position.x=out;
if(full){const sn=spokes||[5,6,10,7,12,9,5,14][id%8];for(let i=0;i<sn;i++){const a=i/sn*Math.PI*2,m=box(sp,.04,.3,sn>8?.025:.05+id%3*.03,out,Math.cos(a)*.16,Math.sin(a)*.16,rim);m.rotation.x=a}}
box(w,.1,.14,.16,out*.5,.14,-.14,lit(0xd4142a));w.add(sp);w.position.set(x,.45,z);w.sp=sp;w.front=z>0;g.add(w);g.wheels.push(w)}
b.scale.set(S.wid,S.hei,S.len);b.userData.y0=S.body==5?.14:0;b.position.y=ride+b.userData.y0;g.wheels.forEach(w=>{w.position.x*=S.wid;w.position.z*=S.len});sc.add(g);return g}

// showroom
const room=new T.Group();room.position.z=2000;sc.add(room);
box(room,26,.2,26,0,-.2,0,std(0x23232b,{metalness:.7,roughness:.25}));
for(const[x,z,w,l]of[[0,-12,26,.4],[-12,0,.4,26],[12,0,.4,26]]){box(room,w,8,l,x,4,z,std(0x2a2838));box(room,w+.05,.12,l+.05,x,3.4,z,lit(0x00e5ff))}
for(const x of[-5,0,5])box(room,.3,.1,14,x,7,-2,lit(0xffffff));
for(const x of[-9,-6.5,7,9.5]){box(room,2,1.4,1,x,.7,-11,std(0xb3202c,{metalness:.6}));for(const y of[.4,.8,1.2])box(room,1.8,.05,.05,x,y,-10.47,lit(0xcccccc))}
for(let i=0;i<4;i++){const t=new T.Mesh(new T.TorusGeometry(.4,.17,10,20),tyre);t.rotation.x=Math.PI/2;t.position.set(9.5,.1+i*.35,-6);room.add(t)}
const disc=new T.Mesh(new T.CylinderGeometry(4,4.2,.1,48),std(0x44434f,{metalness:.8,roughness:.3}));disc.position.y=-.05;room.add(disc);
const ring=new T.Mesh(new T.TorusGeometry(4.1,.05,8,64),lit(0xff2e97));ring.rotation.x=Math.PI/2;room.add(ring);
for(const x of[-6,6]){const l=new T.PointLight(0xffffff,.9,24);l.position.set(x,5,4);room.add(l)}
// garage
const opts={paint:['Rang',[['Zavod',0],['Binafsha',0x6a1bd1],['Qizil',0xd4142a],['Koʻk',0x0a57d0],['Toʻq sariq',0xff6a00],['Oq',0xe9edf2],['Qora',0x0d0d12]]],
spokes:['Gʻildirak',[['Zavod',0],['5 kegay',5],['7 kegay',7],['Toʻr',14]]],rim:['Disk rangi',[['Kumush',0xd0d5dc],['Oltin',0xc9a13b],['Qora',0x222228]]],
wing:['Spoyler',[['Yoʻq',0],['Past',1],['GT qanot',2]]],ride:['Osma',[['Baland',.1],['Stok',0],['Past',-.08],['Juda past',-.13]]],
kit:['Kuzov toʻplami',[['Stok',0],['Sport',1],['Keng kuzov',2]]],light:['Faralar',[['Oq',0xeaf6ff],['Ksenon',0x5aa8ff],['Sariq',0xffd23f]]],
neon:['Neon',[['Moviy',0x00e5ff],['Pushti',0xff2e97],['Yashil',0x39ff6a]]],
engine:['Dvigatel',[['Stok',1],['1-bosqich',1.1],['2-bosqich',1.2],['3-bosqich',1.32]]],
brake:['Tormoz',[['Stok',1],['Sport',1.25],['Poyga',1.5]]],
tune:['Sozlama',[['Muvozanat',{a:15,top:70,mu:1.35,rear:1}],['Ushlash',{a:14,top:68,mu:1.6,rear:1.08}],['Drift',{a:16,top:70,mu:1.3,rear:.8}]]]};
let sel={paint:0,neon:0,rim:0,wing:0,tune:0};try{Object.assign(sel,JSON.parse(localStorage.getItem('tyuning-garaj')))}catch(e){}
sel=Object.assign({fx:0,ref:0,sh:0,car:0,money:2000,own:[0],eng:0,brake:0,career:0,rep:0,q:1,snd:0,day:0,wx:0,tr:1},sel);
const save=()=>{try{localStorage.setItem('shahar-poyga',JSON.stringify(sel))}catch(e){}};
try{Object.assign(sel,JSON.parse(localStorage.getItem('shahar-poyga')))}catch(e){}
if(!sel.v2){sel.own.forEach(i=>{if(i)sel.money+=(i/6|0)*3000+(i%6)*500});sel.own=[START];sel.car=START;sel.v2=1;save()}
if(!sel.v3){sel.paint=0;sel.v3=1;save()}
const spec=()=>CARS[sel.car]||CARS[START];
const val=k=>(opts[k][1][sel[k]]||opts[k][1][0])[1];let car,lamp,bounce=0,focus="paint";
function build(){if(car)sc.remove(car);car=makeCar({id:CARS[sel.car]?sel.car:START,...Object.fromEntries(Object.keys(opts).map(k=>[k,val(k)]))});lamp&&lamp.color.set(val('light'));bounce=1;const C=spec(),mine=sel.own.includes(sel.car),e=val('engine');$('stat').textContent='Maks. tezlik '+Math.round(C.top*e*3.6)+' km/soat, tezlanish '+Math.round(C.a*e*100/15)+'%, ushlash '+Math.round(C.mu*100)+'%';
[...$('cars').options].forEach((o,i)=>o.text=(sel.own.includes(i)?'✓ ':'')+CARS[i].n);$('buy').textContent=mine?(sel.car!=START?'Sotish: +'+Math.round(C.price*.6):'Boshlangʻich mashina'):'Sotib olish: '+C.price;$('cash').textContent='Pul: '+sel.money}
for(const k in opts){const d=document.createElement('div');d.className='r';d.innerHTML='<span>'+opts[k][0]+'</span>';
opts[k][1].forEach(([n],i)=>{const b=document.createElement('button');b.textContent=n;b.className=sel[k]==i?'on':'';
b.onclick=()=>{if(k=='engine'&&i>sel.eng){const c=(i-sel.eng)*1500;if(sel.money<c){$('stat').textContent='Pul yetmaydi: '+c+' kerak';return}sel.money-=c;sel.eng=i}sel[k]=i;focus=k;[...d.querySelectorAll('button')].forEach((x,j)=>x.className=j==i?'on':'');build();save()};d.append(b)});$('opts').append(d)}
build();cam.position.set(5.5,2.6,2006.5);
CARS.forEach((c,i)=>$('cars').add(new Option(c.n,i)));$('cars').value=sel.car;
$('cars').onchange=e=>{sel.car=+e.target.value;focus='paint';build()};
$('buy').onclick=()=>{const c=spec();if(sel.car!=START&&sel.own.includes(sel.car)){sel.money+=Math.round(c.price*.6);sel.own=sel.own.filter(i=>i!=sel.car);save();build()}else if(!sel.own.includes(sel.car)&&sel.money>=c.price){sel.money-=c.price;sel.own.push(sel.car);save();build()}};
let game='free';
function row(par,title,names,get,set){const d=document.createElement('div');d.className='r';d.innerHTML='<span>'+title+'</span>';names.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.className=get()==i?'on':'';b.onclick=()=>{set(i);[...d.querySelectorAll('button')].forEach((x,j)=>x.className=j==i?'on':'')};d.append(b)});$(par).append(d)}
let sky_=null,tod=0,odo=0,foot=false,paused=false,heat=0,calm=0;
function launch(){game='free';reset();start();p.started=1}

const tab=i=>[0,1,2].forEach(j=>$('t'+j).style.display=i==j?'':'none');row('tabs','Menyu',['Oʻynash','Garaj','Sozlamalar'],()=>0,tab);tab(0);
const quality=()=>{ren.setPixelRatio(Math.min(devicePixelRatio,[1,1.25,1.5,2][sel.q]));ren.setSize(innerWidth,innerHeight)};
[['q','Grafika',['Past','Oʻrta','Yuqori','Ultra']],['fx','Bloom va rang berish',['Yoqilgan','Oʻchiq']],['ref','Hoʻl yoʻl akslari',['Yoqilgan','Oʻchiq']],['sh','Soyalar',['Yoqilgan','Oʻchiq']],['snd','Ovoz',['Yoqilgan','Oʻchiq']],['wx','Ob-havo',['Miami','Ochiq','Yomgʻir','Tuman']],['tr','Trafik',['Yoʻq','Oʻrtacha','Koʻp']]].forEach(([k,n,o])=>row('t2',n,o,()=>sel[k],i=>{sel[k]=i;save();quality()}));quality();

// people
let open_=0;function man(col){const g=new T.Group(),m=std(col),skin=std(0xd9a27a),part=(w,h,d,x,y,mt)=>{const j=new T.Group();j.position.set(x,y,0);box(j,w,h,d,0,-h/2,0,mt);g.add(j);return j};
part(.5,.65,.28,0,1.5,m);part(.28,.3,.28,0,1.82,skin);const l=[part(.2,.85,.22,-.14,.85,tyre),part(.2,.85,.22,.14,.85,tyre),part(.14,.65,.16,-.34,1.48,m),part(.14,.65,.16,.34,1.48,m)];sc.add(g);
return{g,walk(t,a){l.forEach((j,i)=>j.rotation.x=Math.sin(t)*a*(i==0||i==3?1:-1))}}}
const me=man(0xff6a00);
{const g=me.g,k=std(0x0a0a0c,{metalness:.8,roughness:.15}),hair=std(0x2a1a10);box(g,.32,.09,.32,0,1.85,-.01,hair);box(g,.3,.2,.06,0,1.74,-.14,hair);
for(const x of[-.072,.072]){box(g,.115,.065,.025,x,1.71,.155,k);box(g,.02,.025,.18,x*1.95,1.72,.07,k)}box(g,.04,.015,.025,0,1.725,.155,k);box(g,.035,.06,.04,0,1.66,.155,std(0xc4895f));
box(g,.075,.016,.015,-.015,1.595,.145,std(0x7a2a2a));box(g,.05,.016,.015,.042,1.608,.145,std(0x7a2a2a)).rotation.z=.55;box(g,.09,.016,.015,.072,1.775,.147,hair).rotation.z=.25;box(g,.09,.016,.015,-.072,1.762,.147,hair);
const arrow=new T.Mesh(new T.ConeGeometry(.22,.5,3),new T.MeshBasicMaterial({color:0x00e5ff,transparent:true,opacity:.8}));arrow.rotation.x=Math.PI/2;arrow.scale.z=.15;arrow.position.set(0,.2,1.1);g.add(arrow)}
let camA=null;addEventListener('contextmenu',e=>e.preventDefault());addEventListener('pointermove',e=>{if(foot&&!paused&&mode=='race'&&(e.buttons&2))me.g.rotation.y-=e.movementX*.006});let jy=0,jv=0,step_=0;
const peds=[...Array(140)].map((_,i)=>({m:man([0x3a6ea5,0x8a3b5c,0x4b7f52,0xbbbbbb][i%4]),line:((i%7)-3)*120+(i%2?16:-16),t:R()*700-350,d:i%3?1.4:-1.4,ax:i%4<2}));
const door=new T.Group();sc.add(door);box(door,.08,.55,1.2,0,.75,-.6,std(0x8899aa,{metalness:.8}));
function walk(dt){const x0=me.g.position.x,z0=me.g.position.z,g=me.g,f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0),run=K.ShiftLeft||K.ShiftRight;g.rotation.y+=((K.KeyA||K.ArrowLeft?1:0)-(K.KeyD||K.ArrowRight?1:0))*2.8*dt;
const v=f*(run?9:4)*dt;g.position.x+=Math.sin(g.rotation.y)*v;g.position.z+=Math.cos(g.rotation.y)*v;
const off=a=>a-Math.round(a/120)*120,ox=off(g.position.x),oz=off(g.position.z);if(Math.abs(ox)>18&&Math.abs(oz)>18&&!inLot(g.position.x,g.position.z)){if(Math.abs(ox)<Math.abs(oz))g.position.x-=ox-Math.sign(ox)*18;else g.position.z-=oz-Math.sign(oz)*18}
g.position.x=cl(g.position.x,-1215,1215);g.position.z=cl(g.position.z,-1215,1830);
for(const{m}of[...obst,{m:car}])for(const b of circles(m.position.x,m.position.z,m.rotation.y)){const dx=g.position.x-b[0],dz=g.position.z-b[1],l=Math.hypot(dx,dz);if(l<1.35&&l>0){g.position.x+=dx/l*(1.35-l);g.position.z+=dz/l*(1.35-l)}}
if(K.Space&&!jy)jv=5;jv-=14*dt;jy=Math.max(0,jy+jv*dt);if(!jy)jv=0;g.position.y=jy;step_+=Math.abs(v)*2.5;me.walk(step_,f?.8:0)}
const hurt=v=>{if(v<8||!p.hp)return;p.hp=Math.max(10,p.hp-v*.4);if(au){sk.gain.value=.3}};

// traffic, police, weather, missions
const civ=[...Array(48)].map((_,i)=>{const h=i%2,line=((i%7)-3)*120,at=R()*700-350,dv=i%4<2?1:-1;return{m:makeCar({id:i%25,lod:1,paint:[0xd8d8d8,0x8899aa,0xc9a13b,0x2f7d5b,0x7a2030][i%5],rim:0x888888,neon:0x222222,wing:0,body:2+i%4}),x:h?at:line,z:h?line:at,dx:h?dv:0,dz:h?0:dv}});
const lampNS=lit(0x00ff66),lampEW=lit(0xff2040);
const inst=(m,w,h,y,list)=>{const im=new T.InstancedMesh(unit,m,list.length),d=new T.Object3D();list.forEach(([x,z],i)=>{d.position.set(x,y,z);d.scale.set(w,h,w);d.updateMatrix();im.setMatrixAt(i,d.matrix)});im.frustumCulled=false;sc.add(im)},NS=[],EW=[];
for(let x=-1200;x<=1200;x+=120)for(let z=-1200;z<=1200;z+=120)for(const a of[-1,1]){NS.push([x+a*14.5,z+a*14.5]);EW.push([x-a*14.5,z+a*14.5])}
inst(tyre,.3,5,2.5,NS.concat(EW));inst(lampNS,.8,.8,5.2,NS);inst(lampEW,.8,.8,5.2,EW);
const parked=[...Array(30)].map((_,i)=>{const line=(i%7-3)*120+(i%2?12.6:-12.6),at=((i*97)%660)-330,ax=i%4<2,g=makeCar({id:(i*7+3)%25,lod:1,paint:[0x444a5a,0x7a2030,0xdddddd,0x0a57d0,0xd9a520][i%5],rim:0x999999,neon:0,wing:0});
g.position.set(ax?at:line,0,ax?line:at);g.rotation.y=ax?Math.PI/2:0;g.userData.id=(i*7+3)%25;g.userData.ok=Math.abs(at-Math.round(at/120)*120)>22;return g});
const inLot=(x,z)=>x>8&&x<112&&z>1085&&z<1195||z>1200;
{const tar=std(0x3a3b42),palm=(x,z)=>{box(sc,.5,8,.5,x,4,z,std(0x7a5538));for(let n=0;n<4;n++){const l=box(sc,6,.15,.9,x,8.1,z,std(0x1f7a48));l.rotation.y=n*.785}};
box(sc,92,.1,92,60,.06,1140,tar);for(let x=20;x<=100;x+=8)for(const z of[1122,1165])box(sc,.2,.04,9,x,.14,z,lit(0xf2f2f2));
for(const x of[18,40,80,102]){palm(x,1100);palm(x,1190)}for(const x of[24,96]){box(sc,.3,7,.3,x,3.5,1140,tyre);box(sc,1.4,.4,.8,x,7,1140,lit(0xffe2a8))}
box(sc,60,26,30,-60,13,1140,bms[0]);box(sc,60,40,30,180,20,1140,bms[1]);box(sc,70,18,26,60,9,1040,bms[2]);
for(let k=-480;k<=480;k+=120)for(let t=-444;t<=444;t+=48)if(t%120&&Math.abs(t)<440&&Math.abs(k)<400){palm(k+16.5,t)}}
for(const[i,id]of[14,2,0,4,10,7].entries()){const g=makeCar({id,paint:0,rim:0xd0d5dc,neon:0,wing:0});g.position.set(24+i*14,0,1165);g.userData={ok:true,id,y0:0};parked.push(g)}
{const sand=std(0xf0d49a,{roughness:1}),wood=std(0x8a5a34),um=[0xff3ea5,0x00c2d8,0xffc400,0xffffff].map(c=>std(c)),cg=new T.ConeGeometry(2.2,.9,10),leaf=std(0x1f7a48);
box(sc,2500,.1,88,0,.08,1256,sand);
for(let x=-600,i=0;x<=600;x+=16,i++){const z=1248+(i*13)%34,u=new T.Mesh(cg,um[i%4]);u.position.set(x,2.6,z);sc.add(u);box(sc,.15,2.4,.15,x,1.2,z,wood);box(sc,.9,.3,2.2,x+2,.35,z+1,um[(i+1)%4]);
if(i%3==0){box(sc,.45,6,.45,x+8,3,1222,wood);for(let n=0;n<4;n++)box(sc,5,.14,.8,x+8,6.1,1222,leaf).rotation.y=n*.785}
if(i%12==5){for(const a of[-1.4,1.4])for(const b of[-1.4,1.4])box(sc,.2,3,.2,x+a,1.5,1284+b,wood);box(sc,3.4,2,3.4,x,4,1284,um[0]);box(sc,4,.25,4,x,5.2,1284,um[3])}}}
// waterfront: waves, marina, boats, beach life
const seaG=new T.PlaneGeometry(2400,550,140,40);seaG.rotateX(-Math.PI/2);const seaM=new T.Mesh(seaG,std(0x0fa3b5,{metalness:.55,roughness:.18}));seaM.position.set(0,.14,1575);sc.add(seaM);
const PIERS=[180,230,280,330,380],onPier=(x,z)=>z<1418&&PIERS.some(q=>Math.abs(x-q)<2.4);
const CM={white:std(0xf4f6f8,{metalness:.3,roughness:.25}),navy:std(0x14284b,{metalness:.5,roughness:.3}),red:std(0xc62f36),wood:std(0x9a6a3c),gold:std(0xd6b25e,{metalness:.9,roughness:.25}),teal:std(0x169c9a),black:std(0x17181c),yel:std(0xf2b705),win:lit(0x2d5a73),glow:lit(0x666666),foam:new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide})};
// name: length, beam, height, hull, cabin decks
const TYPES={sport:[10,3,1,'yel',0],rec:[9,3.4,1.1,'teal',1],yacht:[18,5,1.6,'white',2],super:[42,9,3,'navy',4],speed:[8,2.4,.8,'red',0],fish:[11,3.6,1.4,'teal',1],dinghy:[5,2,.6,'wood',0],ferry:[24,7,2.2,'white',2],cruise:[34,8,2.6,'yel',3],sail:[14,3.6,1.2,'white',1],service:[9,3.4,1.2,'black',1],cargo:[70,12,4,'black',1]};
function boat(type,v=0){const[l,w,h,hull,decks]=TYPES[type],g=new T.Group(),sh=new T.Shape(),tip=type=='cargo'?.38:type=='ferry'?.42:.18+v%3*.05;
[[-w/2,-l/2],[w/2,-l/2],[w/2,l*tip],[0,l/2],[-w/2,l*tip]].forEach(([x,y],i)=>sh[i?'lineTo':'moveTo'](x,y));
const e=new T.ExtrudeGeometry(sh,{depth:h,bevelSize:.2,bevelThickness:.2,bevelSegments:2});e.rotateX(Math.PI/2);g.add(new T.Mesh(e,CM[hull]));g.children[0].position.y=h;
box(g,w*.8,.08,l*.55,0,h+.25,-l*.15,CM.wood);
for(let d=0;d<decks;d++){const cw=w*(.72-d*.1),cl_=l*(.45-d*.08)*(type=='cargo'?.3:1),z=type=='cargo'?-l*.36:-l*.08-d*l*.025,y=h+.3+d*1.5;box(g,cw,1.4,cl_,0,y+.7,z,CM.white);box(g,cw+.05,.45,cl_*.9,0,y+.85,z,d%2?CM.glow:CM.win);box(g,cw*1.08,.12,cl_*1.1,0,y+1.45,z-.3,v%2?CM.gold:CM.white)}
if(type=='sail'){box(g,.18,15,.18,0,h+7.5,1,CM.white);const sg=new T.Shape();sg.moveTo(0,0);sg.lineTo(-6,0);sg.lineTo(0,12.5);const m=new T.Mesh(new T.ShapeGeometry(sg),std([0xffffff,0xff7aa8,0x7ae4ff][v%3],{side:T.DoubleSide}));m.rotation.y=-Math.PI/2;m.position.set(0,h+2,1);g.add(m)}
if(type=='speed'){box(g,w*.6,.5,.15,0,h+.55,.3,CM.win);box(g,.6,.8,.5,0,h*.7,-l/2-.3,CM.black);box(g,w+.45,.18,l*.5,0,h*.6,-l*.2,CM.white)}
if(type=='fish'){box(g,.12,4,.12,0,h+3,-l*.3,CM.black);for(const k of[-1,1])box(g,.06,.06,4,k*w*.45,h+1.6,-l*.3,CM.yel).rotation.x=.6}
if(type=='dinghy')box(g,w*.8,.15,.5,0,h+.35,0,CM.white);if(type=='service')box(g,.25,3,.25,0,h+1.8,-l*.3,CM.yel).rotation.x=-.5;
if(type=='cargo')for(let n=0;n<18;n++)box(g,3.4,2.6,6,(n%3-1)*3.6,h+1.6+(n%2)*.2,-l*.18+(n/3|0)*6.6,[CM.red,CM.teal,CM.yel,CM.navy][n%4]);
if(type=='super'){const r=new T.Mesh(new T.CylinderGeometry(3,3,.1,24),CM.navy);r.position.set(0,h+.35,l*.22);g.add(r)}
if(type=='cruise'||type=='ferry')for(let n=-3;n<=3;n++)box(g,.5,.5,.5,w*.5,h+.6,n*2.4,CM.glow);
const wg=new T.Shape();wg.moveTo(0,0);wg.lineTo(-w*1.3,-l*1.4);wg.lineTo(0,-l*.7);wg.lineTo(w*1.3,-l*1.4);const wk=new T.Mesh(new T.ShapeGeometry(wg),CM.foam);wk.rotation.x=Math.PI/2;wk.position.set(0,.28,-l/2);g.add(wk);g.wake=wk;sc.add(g);return g}
// docked boats
const docked=[];PIERS.forEach((x,i)=>[1326,1352,1378,1404].forEach((z,n)=>{const t=['yacht','speed','sport','dinghy','fish','rec','ferry'][(i*3+n)%7],g=boat(t,i+n);g.wake.visible=false;g.position.set(x+(n%2?-1:1)*13,0,z);g.rotation.y=(n%2?1:-1)*Math.PI/2;docked.push(g)}));
const big=boat('super',1);big.wake.visible=false;big.position.set(456,0,1390);
// cruising boats: type, centre x, centre z, radius x, radius z, speed
const fleet=[['speed',0,1520,520,55,19],['speed',0,1520,520,55,19],['speed',-60,1470,330,22,15],['cruise',260,1610,330,40,6],['yacht',-380,1620,200,55,7],['sail',-400,1490,170,35,3],['fish',540,1445,55,18,2.5],['cargo',0,1750,720,45,4],['super',-150,1700,420,30,5]].map(([t,cx,cz,rx,rz,v],i)=>({g:boat(t,i),len:TYPES[t][0],cx,cz,rx,rz,v,spd:v,t:i*2.4}));
fleet.forEach(b=>b.g.position.set(b.cx+Math.cos(b.t)*b.rx,0,b.cz+Math.sin(b.t)*b.rz));
// ferry leaves the longest pier, tours, docks and waits
const ferry={g:boat('ferry'),i:0,wait:8,pts:[[305,1432],[305,1470],[150,1480],[90,1440],[180,1430]]};ferry.g.position.set(305,0,1432);
// promenade, piers, harbour buildings, beach furniture
box(sc,1300,.16,9,0,.1,1219,CM.wood);PIERS.forEach(x=>{box(sc,4.8,.35,122,x,.15,1358,CM.wood);for(let z=1305;z<1420;z+=12){for(const k of[-2.3,2.3])box(sc,.4,1.3,.4,x+k,.6,z,CM.black);if(z%24<12)box(sc,.3,.3,.3,x+2.3,1.45,z,CM.glow)}});
for(let x=-600,n=0;x<=600;x+=20,n++){box(sc,.2,4,.2,x,2,1224,CM.black);box(sc,.7,.4,.7,x,4.1,1224,CM.glow);box(sc,2.2,.2,.7,x+9,.7,1215,CM.wood);box(sc,.6,.9,.6,x+12,.55,1215,n%2?CM.teal:CM.navy);
if(n%3==1){const lf=std(0x2f9a55);box(sc,.5,1,.5,x+5,.5,1228,CM.wood);for(let k=0;k<4;k++)box(sc,2.4,.1,.5,x+5,1.1,1228,lf).rotation.y=k*.785}}
const house=(x,z,w,d,h,col,sign)=>{box(sc,w,h,d,x,h/2,z,std(col));for(let y=2.4;y<h;y+=2.6)box(sc,w+.2,.9,d+.2,x,y,z,CM.win);box(sc,w+2,.3,d+2,x,h+.15,z,CM.white);const m=new T.Mesh(new T.PlaneGeometry(14,3.5),signs[sign]);m.position.set(x,h+2.2,z-d/2);m.rotation.y=Math.PI;sc.add(m)};
house(150,1262,24,18,8,0xf2b8c6,2);house(420,1265,30,22,13,0x9fd8d0,3);house(255,1252,18,12,5,0xf3e3b0,0);house(-200,1262,26,18,10,0xc8bdf0,5);house(-420,1260,20,16,16,0xf2b8c6,1);
for(const cx of[-260,-180,250,310])for(let n=0;n<6;n++){const x=cx+(n%3)*7,z=1232+(n/3|0)*7;box(sc,1.6,.15,1.6,x,1,z,CM.white);box(sc,.15,1,.15,x,.5,z,CM.black);box(sc,.12,3,.12,x,1.8,z,CM.white);const u=new T.Mesh(new T.ConeGeometry(2,.8,8),[CM.red,CM.teal,CM.yel][n%3]);u.position.set(x,3.4,z);sc.add(u)}
for(const x of[390,398,406])box(sc,1,2,.8,x,1.2,1296,CM.red);const crane=new T.Group();crane.position.set(440,0,1292);sc.add(crane);box(crane,.8,12,.8,0,6,0,CM.yel);box(crane,.5,.5,12,0,12,5,CM.yel);
// people: walk, jog, sit, stand
const folk=[...Array(64)].map((_,i)=>{const m=man([0xff5f8f,0x00b8d4,0xffd166,0xf4f4f4,0x7a5cff,0xff7b3a,0x2e9e62][i%7]),kind=i<20?'walk':i<28?'jog':i<44?'sit':i<54?'stand':'dock';
const x=kind=='sit'?-200+(i-28)*32+2:kind=='stand'?[-258,-256,-176,-174,252,254,312,314,200,202][i-44]:kind=='dock'?PIERS[i%5]+(i%2?.9:-.9):-420+(i*37)%840,z=kind=='walk'?1217+i%3*2:kind=='jog'?1221:kind=='sit'?1249+((i-28)*13)%34:kind=='stand'?1238:1305+(i*23)%105;
m.g.position.set(x,0,z);if(kind=='sit'){m.g.position.y=-.6;m.g.children[2].rotation.x=m.g.children[3].rotation.x=-1.5}if(kind=='stand')m.g.rotation.y=i%2?-1.6:1.6;return{m,kind,d:i%2?1:-1,i}});
let seaA=null,gull=0;
function coast(dt,k){const near=p.z>850,t=clock;
if(near){const v=seaG.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i),z=v.getZ(i),a=cl((z+275)/90,0,1);v.setY(i,a*(Math.sin(x*.09+t*1.6)*.07+Math.sin(z*.13+t*1.1)*.05))}v.needsUpdate=true;seaG.computeVertexNormals()}
CM.glow.color.setHex(0x777766).lerp(CM.gold.color.clone().setHex(0xffe2a0),k);CM.win.color.setHex(0x2d5a73).lerp(seaM.material.color.clone().setHex(0xffc46a),k);
docked.forEach((g,i)=>{g.position.y=Math.sin(t*1.3+i)*.12;g.rotation.z=Math.sin(t+i)*.015});crane.rotation.y=Math.sin(t*.15)*1.2;
for(const b of fleet){const q=b.g.position,dx=-Math.sin(b.t)*b.rx,dz=Math.cos(b.t)*b.rz,L=Math.hypot(dx,dz);
const blocked=fleet.some(o=>o!=b&&(o.g.position.x-q.x)*dx+(o.g.position.z-q.z)*dz>0&&Math.hypot(o.g.position.x-q.x,o.g.position.z-q.z)<(b.len+o.len)*.8);
b.spd+=((blocked?b.v*.25:b.v)-b.spd)*Math.min(1,dt);b.t+=b.spd*dt/L;q.set(b.cx+Math.cos(b.t)*b.rx,Math.sin(t*2+b.cx)*.12,b.cz+Math.sin(b.t)*b.rz);b.g.rotation.set(b.v>10?-.04:0,Math.atan2(dx,dz),0,'YXZ');b.g.wake.scale.setScalar(.3+b.spd/22)}
const F=ferry,q=F.g.position;F.g.wake.visible=F.wait<=0;if(F.wait>0)F.wait-=dt;else{const[x,z]=F.pts[(F.i+1)%5],dx=x-q.x,dz=z-q.z,d=Math.hypot(dx,dz);F.g.rotation.y+=wrap(Math.atan2(dx,dz)-F.g.rotation.y)*Math.min(1,dt*1.2);const v=Math.min(7,2+d*.2)*dt;q.x+=dx/d*v;q.z+=dz/d*v;if(d<2){F.i=(F.i+1)%5;if(F.i==0)F.wait=15}}
folk.forEach(f=>{const g=f.m.g;g.visible=Math.abs(g.position.x-p.x)<240&&Math.abs(g.position.z-p.z)<260&&!(k>.9&&f.i%3);if(!g.visible||f.kind=='sit')return;
if(f.kind=='stand'){g.position.y=Math.sin(t*2+f.i)*.01;return}const s=f.kind=='jog'?3.5:1.2;
if(f.kind=='dock'){g.position.z+=f.d*s*dt;if(g.position.z>1414||g.position.z<1304)f.d=g.position.z>1360?-1:1;g.rotation.y=f.d>0?0:Math.PI}else{g.position.x+=f.d*s*dt;if(Math.abs(g.position.x)>440)f.d=g.position.x>0?-1:1;g.rotation.y=f.d*Math.PI/2}
f.m.walk(t*(f.kind=='jog'?10:5)+f.i,f.kind=='jog'?.9:.5)});
// waves, gulls and distant horn, louder near the water
if(au){if(!seaA){const b=au.createBuffer(1,au.sampleRate*2,au.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;const n=au.createBufferSource();n.buffer=b;n.loop=true;const lp=au.createBiquadFilter();lp.frequency.value=600;seaA=au.createGain();n.connect(lp);lp.connect(seaA);seaA.connect(au.destination);n.start()}
const vol=sel.snd||paused||mute?0:cl((p.z-950)/300,0,1);seaA.gain.value=vol*(.09+Math.sin(t*.7)*.05);gull-=dt;if(gull<0&&vol>.2){gull=2+R()*6;const o=au.createOscillator(),a=au.createGain(),now=au.currentTime,horn=R()<.12;o.type=horn?'sawtooth':'sine';o.frequency.setValueAtTime(horn?110:1500+R()*500,now);if(!horn)o.frequency.exponentialRampToValueAtTime(900,now+.35);a.gain.setValueAtTime(vol*(horn?.04:.03),now);a.gain.exponentialRampToValueAtTime(.001,now+(horn?1.8:.4));o.connect(a);a.connect(au.destination);o.start();o.stop(now+2)}}}
// swimming, underwater world, drivable boats
ground.geometry.dispose();ground.geometry=new T.PlaneGeometry(3200,2900);ground.position.z=-150;
Object.assign(seaM.material,{transparent:true,opacity:.78,side:T.DoubleSide,depthWrite:false});
const bedY=z=>-1-cl((z-1300)/90,0,1)*9;
const caus=tex(128,128,q=>{q.fillStyle='#000';q.fillRect(0,0,128,128);q.strokeStyle='#4a8a80';q.lineWidth=2;for(let i=0;i<60;i++){q.beginPath();q.arc(R()*128,R()*128,6+R()*14,0,7);q.stroke()}});caus.repeat.set(90,24);
const bedG=new T.PlaneGeometry(2400,560,4,56);bedG.rotateX(-Math.PI/2);{const v=bedG.attributes.position;for(let i=0;i<v.count;i++)v.setY(i,bedY(v.getZ(i)+1578));bedG.computeVertexNormals()}
const bed=new T.Mesh(bedG,std(0xc8b27a,{emissive:0x666666,emissiveMap:caus,roughness:1}));bed.position.z=1578;sc.add(bed);
const scatter=(geo,m,n,f)=>{const im=new T.InstancedMesh(geo,m,n),d=new T.Object3D();for(let i=0;i<n;i++){const x=-100+R()*700,z=1310+R()*260,[sx,sy,sz]=f();d.position.set(x,bedY(z)+sy*.4,z);d.scale.set(sx,sy,sz);d.rotation.set(0,R()*6,(R()-.5)*.3);d.updateMatrix();im.setMatrixAt(i,d.matrix)}sc.add(im);return im};
const reef=[scatter(new T.DodecahedronGeometry(1),std(0x5c6a66),180,()=>[.5+R()*2,.4+R(),.5+R()*2]),scatter(new T.ConeGeometry(.25,1,5),std(0x1f8a4c),700,()=>[1,1+R()*3,1]),...[0xff6f61,0xff9ec4,0xf2c14e].map(c=>scatter(new T.IcosahedronGeometry(.5),std(c,{emissive:c,emissiveIntensity:.15}),110,()=>[.6+R(),.5+R()*1.6,.6+R()]))];
const schools=[0xffb000,0x4ad7ff,0xff5470,0xd8e2ea,0x9dff57,0xffd1f0].map((c,s)=>{const g=new T.Group(),m=std(c,{metalness:.5,emissive:c,emissiveIntensity:.2});for(let i=0;i<22;i++){const fish=new T.Group(),b=new T.Mesh(new T.SphereGeometry(.22,8,6),m),t=new T.Mesh(new T.ConeGeometry(.14,.28,4),m);b.scale.set(.4,.6,1.4);t.rotation.x=Math.PI/2;t.position.z=-.4;fish.add(b,t);fish.position.set((R()-.5)*5,(R()-.5)*2,(R()-.5)*5);g.add(fish)}sc.add(g);return{g,x:120+s*65,z:1345+(s%3)*32,r:12+s*3}});
const bub=new Float32Array(180),bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(bub,3));const bubbles=new T.Points(bg,new T.PointsMaterial({map:glow,depthWrite:false,color:0xdff8ff,size:.2,transparent:true,opacity:.8}));bubbles.frustumCulled=false;sc.add(bubbles);
const beams=[...Array(8)].map((_,i)=>{const m=new T.Mesh(new T.ConeGeometry(1.8,11,10,1,true),new T.MeshBasicMaterial({color:0x9ff4ff,transparent:true,opacity:.06,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));sc.add(m);return m});
// boat fittings: helm, seats, rails, ladder, anchor, propellers, lights
const SPEC={speed:[30,9,1.1],sport:[26,8,1.2],rec:[18,5,.9],dinghy:[12,5,1.3],fish:[14,3.5,.8],yacht:[17,3,.6],super:[12,1.6,.35],ferry:[10,1.8,.45]};
const screen=tex(128,64,q=>{q.fillStyle='#04222c';q.fillRect(0,0,128,64);q.strokeStyle='#3fe';for(const r of[10,20,30]){q.beginPath();q.arc(36,32,r,0,7);q.stroke()}q.fillStyle='#3fe';q.font='12px monospace';q.fillText('NAV  GPS',70,24);q.fillText('ENG  OK',70,44)});
const boats=[...docked,big].map(g=>{const type=g===big?'super':['yacht','speed','sport','dinghy','fish','rec','ferry'][(((docked.indexOf(g)/4|0)*3+docked.indexOf(g)%4))%7],[l,w,h,,decks]=TYPES[type];
const hy=h+.3+decks*1.5+(decks?.12:0),hz=decks?-l*.08:-l*.1,chrome=std(0xdfe6ee,{metalness:1,roughness:.15});
box(g,1.5,.7,.35,0,hy+.55,hz+.8,CM.black);const scr=new T.Mesh(new T.PlaneGeometry(.8,.4),new T.MeshBasicMaterial({map:screen}));scr.position.set(.25,hy+.72,hz+.61);scr.rotation.y=Math.PI;g.add(scr);
const wheel=new T.Group(),rim=new T.Mesh(new T.TorusGeometry(.26,.035,8,24),CM.wood);wheel.add(rim);for(let n=0;n<3;n++)box(wheel,.03,.5,.03,0,0,0,chrome).rotation.z=n*1.05;wheel.position.set(-.3,hy+.72,hz+.55);g.add(wheel);
const ws=box(g,1.8,.45,.05,0,hy+1.12,hz+1.02,std(0x9fd8ff,{transparent:true,opacity:.3,metalness:1,roughness:0}));ws.rotation.x=-.3;
for(const k of[-.55,.55]){box(g,.55,.18,.55,k,hy+.3,hz-.45,CM.white);box(g,.55,.65,.14,k,hy+.65,hz-.75,CM.white)}
for(let z=-l*.42;z<=l*.16;z+=1.4)for(const k of[-1,1])box(g,.06,.8,.06,k*(w/2-.12),h+.65,z,chrome);for(const k of[-1,1])box(g,.07,.07,l*.6,k*(w/2-.12),h+1.05,-l*.13,chrome);
box(g,w*.45,.14,.9,0,h+.34,-l*.34,CM.black);box(g,w*.3,.06,.6,0,h+.43,-l*.34,chrome);
for(const k of[-.3,.3])box(g,.06,h+.8,.06,k,h*.5,-l/2-.28,chrome);for(let y=.1;y<h+.6;y+=.3)box(g,.6,.05,.05,0,y,-l/2-.28,chrome);
box(g,.12,.6,.12,0,h*.6,l*.42,chrome);box(g,.55,.12,.12,0,h*.35,l*.42,chrome);const rope=new T.Mesh(new T.TorusGeometry(.3,.07,6,16),CM.wood);rope.rotation.x=Math.PI/2;rope.position.set(w*.25,h+.35,l*.22);g.add(rope);
for(const k of[-.25,.25])for(let n=0;n<3;n++)box(g,.5,.1,.06,k*w,0,-l/2-.1,CM.gold).rotation.z=n*1.05;
box(g,.14,.14,.14,-w/2,h+.45,l*.1,lit(0xff2030));box(g,.14,.14,.14,w/2,h+.45,l*.1,lit(0x20ff60));box(g,.3,.2,.1,0,h+.5,l*.3,CM.glow);
if(l>13){box(g,w*.5,.45,.7,0,h+.55,-l*.27,CM.white);box(g,w*.5,.6,.18,0,h+.85,-l*.27-.35,CM.navy);box(g,1,.1,1,0,h+.8,-l*.21,CM.wood)}
if(g!==big){const i=docked.indexOf(g);g.position.x=PIERS[i/4|0]+(i%2?-1:1)*(3.6+w/2);g.rotation.y=0}
return{g,type,l,w,hy,hz,wheel,v:0,h:g.rotation.y,dock:true}});
docked.length=0;
let swim=false,helm=null,bview=0,look=0,dive=-1.25,boardT=0,under=false,spl=0;const from=new T.Vector3();me.g.rotation.order='YXZ';
addEventListener('pointermove',e=>{if(helm&&e.buttons)look-=e.movementX*.006});
function nearBoat(){const m=me.g.position;let best=null,bd=1e9;for(const b of boats){const d=Math.hypot(m.x-b.g.position.x,m.z-b.g.position.z)-b.l/2;if(d<5&&d<bd){bd=d;best=b}}return best}
function sfx(f,dur,vol){if(!au||sel.snd||mute)return;const b=au.createBuffer(1,au.sampleRate*dur,au.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(R()*2-1)*(1-i/d.length);const n=au.createBufferSource(),lp=au.createBiquadFilter(),g=au.createGain();n.buffer=b;lp.frequency.value=f;g.gain.value=vol;n.connect(lp);lp.connect(g);g.connect(au.destination);n.start()}
function useBoat(){if(helm){const b=helm,q=b.g.position;if(Math.abs(b.v)>1.5){spl=2;return}
let ex,ez;for(const k of[1,-1]){ex=q.x+Math.cos(b.h)*k*(b.w/2+1.6);ez=q.z-Math.sin(b.h)*k*(b.w/2+1.6);const pier=PIERS.find(x=>Math.abs(x-ex)<8);if(pier&&ez<1418){ex=pier;break}}
me.g.position.set(ex,0,ez);helm=null;dive=-1.25;sfx(300,.5,.3)}else{helm=nearBoat();from.copy(me.g.position);boardT=0;look=0;swim=false;helm.dock=false;sfx(500,.7,.25)}}
function sail(dt){const b=helm,q=b.g.position,[max,acc,turn]=SPEC[b.type];const up=K.KeyW||K.ArrowUp,dn=K.KeyS||K.ArrowDown,st=(K.KeyA||K.ArrowLeft?1:0)-(K.KeyD||K.ArrowRight?1:0);
if(boardT<1)return;b.v+=((up?acc*(1-Math.max(0,b.v)/max):0)-(dn?acc*.8:0)-b.v*.14-(K.Space?b.v*1.8:0))*dt;b.v=cl(b.v,-max*.3,max);
b.h+=st*turn*cl(b.v/7,-1,1)*dt;const ox=q.x,oz=q.z,drift=b.v*dt;q.x+=Math.sin(b.h)*drift;q.z+=Math.cos(b.h)*drift;
const hit=[-.47,0,.47].some(k=>{const x=q.x+Math.sin(b.h)*b.l*k,z=q.z+Math.cos(b.h)*b.l*k;return z<1304||z>1838||Math.abs(x)>1150||z<1419&&PIERS.some(c=>Math.abs(x-c)<2.4+Math.min(b.w*.4,1))})||[...boats,...fleet].some(o=>o!==b&&o.g!==b.g&&Math.hypot(o.g.position.x-q.x,o.g.position.z-q.z)<(b.l+(o.l||o.len))*.3);
if(hit){q.x=ox;q.z=oz;if(Math.abs(b.v)>3)sfx(200,.4,.4);b.v*=-.25}b.wheel.rotation.z+=(-st*2-b.wheel.rotation.z)*Math.min(1,dt*8)}
function doSwim(dt){const g=me.g,q=g.position,f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0);g.rotation.y+=((K.KeyA||K.ArrowLeft?1:0)-(K.KeyD||K.ArrowRight?1:0))*2.2*dt;
const v=f*(K.ShiftLeft||K.ShiftRight?5:2.8)*dt;q.x=cl(q.x+Math.sin(g.rotation.y)*v,-1150,1150);q.z=cl(q.z+Math.cos(g.rotation.y)*v,1290,1830);
dive=cl(dive+((K.Space?1:0)-(K.KeyQ?1:0))*3*dt,bedY(q.z)+.4,-1.25);q.y=dive;
if(K.Space&&dive>-1.3){const x=PIERS.find(x=>Math.abs(x-q.x)<3.8);if(x&&q.z<1418){q.set(x,0,q.z);swim=false;return}}
step_+=dt*(f?7:2.5);me.walk(step_,f?1.7:.35);g.rotation.x+=((f?1.3:.15)-g.rotation.x)*Math.min(1,dt*5);if(f&&dive>-1.4&&R()<dt*4)sfx(900,.25,.08)}
const teal=new T.Color(0x0b6f86),deep=new T.Color(0x022433);
function water(dt,now){const on=mode=='race',m=me.g.position,t=clock;if(!on){$('prompt').textContent='';return}
if(!foot){swim=false;helm=null}else if(!helm){const wet_=m.z>1299.5&&!onPier(m.x,m.z);if(wet_&&!swim){swim=true;dive=-1.25;sfx(700,.8,.35)}else if(!wet_&&swim){swim=false;m.y=0}if(!swim)me.g.rotation.x=0}
boats.forEach((b,i)=>{const q=b.g.position;q.y=Math.sin(t*1.4+i)*.1;b.g.rotation.set(helm===b?-b.v*.004:0,b.h,Math.sin(t+i)*.015+(helm===b?cl(b.v,0,20)*.002:0),'YXZ');b.g.wake.visible=Math.abs(b.v)>1;b.g.wake.scale.setScalar(.3+Math.abs(b.v)/20);if(helm!==b&&b.v){b.v*=Math.exp(-dt);if(Math.abs(b.v)<.1)b.v=0}});
under=false;
if(helm){const b=helm,q=b.g.position,s=Math.sin(b.h),c=Math.cos(b.h);boardT=Math.min(1,boardT+dt*1.4);
const seat=new T.Vector3(q.x-c*.3+s*(b.hz-.1),b.hy-.4,q.z+s*.3+c*(b.hz-.1));m.lerpVectors(from,seat,boardT);if(boardT<1)m.y+=Math.sin(boardT*Math.PI)*2;me.g.rotation.set(0,b.h,0);me.walk(0,0);me.g.visible=bview!=2;
const a=b.h+look;if(bview==2){cam.position.set(seat.x,b.hy+1.55+q.y,seat.z);cam.lookAt(seat.x+Math.sin(a)*10,b.hy+1,seat.z+Math.cos(a)*10)}else{const d=[b.l*1.3+6,b.l*.6+4,0,b.l*2.6+16][bview],y=[b.l*.4+4,b.hy+2,0,b.l*.9+9][bview];cam.position.set(q.x-Math.sin(a)*d,y,q.z-Math.cos(a)*d);cam.lookAt(q.x,b.hy*.6,q.z)}
$('v').textContent=Math.abs(b.v*3.6)|0;if(au){eg.gain.value=sel.snd||mute||paused?0:.05+Math.abs(b.v)*.002;o1.frequency.value=32+Math.abs(b.v)*5+(b.l<12?25:0);o2.frequency.value=o1.frequency.value*.5}}
else if(swim){const a=me.g.rotation.y;cam.position.set(m.x-Math.sin(a)*5,Math.max(dive+1.9,bedY(m.z)+1),m.z-Math.cos(a)*5);if(dive>-1.6)cam.position.y=Math.max(cam.position.y,1.4);cam.lookAt(m.x,dive+.8,m.z);under=cam.position.y<.1}
const near=m.z>1150;[bed,...reef,...schools.map(s=>s.g)].forEach(o=>o.visible=near);
if(near){caus.offset.set(Math.sin(t*.3)*.3,t*.04);schools.forEach((s,i)=>{const a=t*.25*(i%2?1:-1)+i;s.g.position.set(s.x+Math.cos(a)*s.r,Math.max(bedY(s.z)+2,-4-i%3),s.z+Math.sin(a)*s.r);s.g.rotation.y=Math.atan2(-Math.sin(a),Math.cos(a))+(i%2?0:Math.PI);s.g.children.forEach((c,n)=>c.rotation.y=Math.sin(t*9+n)*.25)})}
bubbles.visible=swim&&dive<-1.6;if(bubbles.visible)for(let i=0;i<180;i+=3){bub[i+1]+=dt*1.5;if(bub[i+1]>0||bub[i+1]<dive-1||R()<.02){bub[i]=m.x+(R()-.5)*.6;bub[i+1]=dive+1+R()*.5;bub[i+2]=m.z+(R()-.5)*.6}}bg.attributes.position.needsUpdate=true;
beams.forEach((b,i)=>{b.visible=under;b.position.set(m.x+Math.sin(i*2.4)*11,-5,m.z+Math.cos(i*2.4)*11);b.rotation.z=.15+Math.sin(t*.5+i)*.05});
if(under){clouds_.forEach(c=>c.visible=false);sunS.visible=false;const col=teal.clone().lerp(deep,cl(-cam.position.y/10,0,1));sc.background=col;sc.fog.color.copy(col);sc.fog.near=1;sc.fog.far=48;if(seaA)seaA.gain.value*=.3;if(R()<dt*1.5)sfx(250,.35,.12)}
spl=Math.max(0,spl-dt);const b=nearBoat();$('prompt').textContent=spl?'Avval kemani toʻxtating':helm?(Math.abs(helm.v)<1.5?'E — kemadan tushish':''):foot&&b?'PRESS E TO DRIVE BOAT':swim?'Q: shoʻngʻish   Space: yuqoriga / pirsga chiqish':''}
const cops=[0,1,2].map(()=>{const m=makeCar({id:17,lod:1,paint:0x10131c,rim:0xdddddd,neon:0x2255ff,body:2});return{m,red:box(m,.5,.15,.3,-.3,1.6,0,lit(0xff0022)),blue:box(m,.5,.15,.3,.3,1.6,0,lit(0x0055ff)),x:0,z:0}});
const daySky=tex(256,128,q=>{const g=q.createLinearGradient(0,0,0,128);g.addColorStop(0,'#2f7fd8');g.addColorStop(.5,'#cfeaff');g.addColorStop(1,'#7a7468');q.fillStyle=g;q.fillRect(0,0,256,128)});daySky.mapping=T.EquirectangularReflectionMapping;
const cloudM=new T.SpriteMaterial({map:glow,transparent:true,opacity:.7,fog:false}),clouds_=[...Array(20)].map(()=>{const c=new T.Sprite(cloudM);c.scale.set(120,26,1);sc.add(c);return c});
const sunS=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffd080,fog:false}));sunS.scale.set(110,110,1);sc.add(sunS);
moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:250});moon.shadow.bias=-.0008;sc.add(moon.target);
const rg=new T.BufferGeometry(),ra=new Float32Array(6000);for(let i=0;i<6000;i+=6){const x=R()*80-40,y=R()*30,z=R()*80-40;ra.set([x,y,z,x,y+.9,z],i)}rg.setAttribute('position',new T.BufferAttribute(ra,3));
const rain=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xaac4e0,transparent:true,opacity:.5}));sc.add(rain);
let clock=150,grip=1,left=0,bust=0,hits=0,target=[0,0],best=0;
const orange=new T.Color(0xf0708a),night=new T.Color(0x0c0820),noon=new T.Color(0x8fc4ee),gray=new T.Color(0x4a5366);
const spot=()=>{const n=()=>((R()*7|0)-3)*120;return[n(),n()]};
function start(){bust=0;p.hp=100;paused=false;heat=0;foot=true;me.g.position.set(48.5,0,1140);me.g.rotation.y=Math.PI}
function world(dt,on){clock+=dt;
if(on)tod+=dt;const k=cl((tod-720)/180,0,1),n=cl((tod-840)/100,0,1),day=1-k,wx=sel.wx?sel.wx-1:[0,0,0,1,1,0,0,1][(tod/90|0)%8];wet+=((wx==1?1:0)-wet)*Math.min(1,dt*.25);ground.material.roughness=.92-wet*.7;ground.material.color.setHex(0x8a8890).multiplyScalar(1-wet*.4);
grip=wx==1?.72:wx==2?.92:1;const sky=k<.5?noon.clone().lerp(orange,k*2):orange.clone().lerp(night,k*2-1);if(wx)sky.lerp(gray,.7*(.3+day*.7));sc.background=sky;sc.fog.color.copy(sky);
const inG=mode=='garage';sc.fog.near=wx==2&&!inG?10:80;sc.fog.far=inG?650:[650,400,170][wx];
hemi.intensity=.8+day*.5;moon.intensity=.6+day*.8;moon.color.set(0xfff4dc).lerp(orange,Math.sin(k*Math.PI));if(k==1)moon.color.set(0x8fb0ff);moon.intensity=1.5-k*1.1;hemi.intensity=1.1-k*.45;
moon.position.set(p.x+40,k<1?70-k*62:50,p.z+30);moon.target.position.set(p.x,0,p.z);lampPts.material.opacity=k;lamp.intensity=k*2.4;
if(!inG)sc.environment=k<.5?daySky:sky_;clouds_.forEach((c,i)=>{c.visible=!inG;c.position.set(p.x+((i*137+clock*3)%800)-400,110+i%3*20,p.z-420+i*30)});cloudM.color.set(0xffffff).lerp(orange,k).multiplyScalar(1-n*.7);sunS.visible=!inG&&k<.98;sunS.position.set(p.x-500,230-k*230,p.z+100);bm.emissiveIntensity=.75-day*.7;bms.forEach(m=>m.emissiveIntensity=bm.emissiveIntensity);
rain.visible=wx==1&&!inG;if(rain.visible){rain.position.set(p.x,0,p.z);for(let i=1;i<6000;i+=6){let y=ra[i]-35*dt;if(y<0)y+=30;ra[i]=y;ra[i+3]=y+.9}rg.attributes.position.needsUpdate=true}
blocks.forEach(b=>b.visible=!inG&&Math.hypot(b.position.x-p.x,b.position.z-p.z)<520);animals.forEach((a,i)=>a.rotation.y=Math.sin(clock*.3+i)*1.5);obst.length=0;if(!inG&&on!==undefined)coast(on?dt:0,k);
civ.forEach((c,i)=>{c.m.visible=!inG&&i<[0,24,48][sel.tr];if(!c.m.visible)return;const k=c.dx?'x':'z',was=Math.floor(c[k]/120);const d_=c.dx+c.dz,nx=(d_>0?Math.ceil(c[k]/120):Math.floor(c[k]/120))*120,gap=(nx-c[k])*d_,green=(clock%16<8)==!!c.dz;
const jam=civ.some(q=>q!=c&&q.m.visible&&q.dx==c.dx&&q.dz==c.dz&&Math.abs((c.dx?q.z-c.z:q.x-c.x))<1&&(q[k]-c[k])*d_>0&&(q[k]-c[k])*d_<12);
const v=(!green&&gap>15&&gap<22)||jam||[p,foot?me.g.position:p].some(o=>{const dx=o.x-c.m.position.x,dz=o.z-c.m.position.z,a=dx*c.dx+dz*c.dz;return a>0&&a<9&&Math.abs(dx*c.dz-dz*c.dx)<2.6})?0:(10+i%5*2)*(1-wet*.3);c.x+=c.dx*v*dt;c.z+=c.dz*v*dt;
if(Math.floor(c[k]/120)!=was&&R()<.3){c.x=Math.round(c.x/120)*120;c.z=Math.round(c.z/120)*120;const t=R()<.5?1:-1;[c.dx,c.dz]=[-c.dz*t,c.dx*t]}
if(Math.abs(c.x)>1200&&c.x*c.dx>0)c.dx*=-1;if(Math.abs(c.z)>1200&&c.z*c.dz>0)c.dz*=-1;
if(Math.hypot(c.x-p.x,c.z-p.z)>420){const h=i%2,line=cl(Math.round((h?p.z:p.x)/120)+(i%5)-2,-10,10)*120,t=cl((h?p.x:p.z)+(R()<.5?-1:1)*(150+R()*200),-1190,1190),v=R()<.5?1:-1;Object.assign(c,h?{x:t,z:line,dx:v,dz:0}:{x:line,z:t,dx:0,dz:v});c.m.position.set(c.x,0,c.z)}
const x=c.x-c.dz*6,z=c.z+c.dx*6;c.m.position.x+=(x-c.m.position.x)*Math.min(1,dt*8);c.m.position.z+=(z-c.m.position.z)*Math.min(1,dt*8);c.m.rotation.y=Math.atan2(c.dx,c.dz);c.m.visible=Math.hypot(c.m.position.x-p.x,c.m.position.z-p.z)<230;obst.push({m:c.m,live:1})});
let near=999;const flash=(clock*6|0)%2;
for(const c of cops){const was=c.m.visible;c.m.visible=!inG&&cops.indexOf(c)<heat;if(c.m.visible&&!was){c.x=cl(Math.round(p.x/120)*120+(p.x>0?-240:240),-1200,1200);c.z=Math.round(p.z/120)*120}if(!c.m.visible)continue;c.red.visible=!!flash;c.blue.visible=!flash;
if(on&&!p.done){const ix=Math.round(c.x/120)*120,iz=Math.round(c.z/120)*120,onX=Math.abs(c.z-iz)<8,onZ=Math.abs(c.x-ix)<8;let tx=p.x,tz=p.z;
if(!(onX&&Math.abs(p.z-c.z)<14||onZ&&Math.abs(p.x-c.x)<14)){const opt=[];if(onX)opt.push([(Math.floor(c.x/120)+(p.x>c.x?1:0))*120,iz]);if(onZ)opt.push([ix,(Math.floor(c.z/120)+(p.z>c.z?1:0))*120]);
opt.sort((a,b)=>Math.hypot(a[0]-p.x,a[1]-p.z)-Math.hypot(b[0]-p.x,b[1]-p.z));const o=opt.find(o=>Math.hypot(o[0]-c.x,o[1]-c.z)>2);[tx,tz]=o||[ix,iz]}
const h=Math.atan2(tx-c.x,tz-c.z),v=Math.min(spec().top*.62,12+time)*dt;c.x+=Math.sin(h)*v;c.z+=Math.cos(h)*v;c.m.rotation.y=h}
c.m.position.set(c.x,0,c.z);near=Math.min(near,Math.hypot(c.x-p.x,c.z-p.z));obst.push({m:c.m,live:1})}

lampNS.color.set(clock%16<8?0x00ff66:0xff2040);lampEW.color.set(clock%16<8?0xff2040:0x00ff66);parked.forEach(g=>{g.visible=g.userData.ok&&!inG&&Math.hypot(g.position.x-p.x,g.position.z-p.z)<170;if(g.visible)obst.push({m:g})});
const nsGreen=clock%16<8;peds.forEach(q=>{const g=q.m.g,x=q.ax?q.t:q.line,z=q.ax?q.line:q.t;g.visible=!inG&&Math.hypot(x-p.x,z-p.z)<220;const nx=(q.d>0?Math.ceil(q.t/120):Math.floor(q.t/120))*120,gap=Math.abs(nx-q.t),wait=gap>15&&gap<17&&(q.ax?nsGreen:!nsGreen);
if(!wait)q.t+=q.d*dt;if(Math.abs(q.t)>1195)q.d*=-1;if(Math.hypot(x-p.x,z-p.z)>300){q.line=cl(Math.round((q.ax?p.z:p.x)/120)+((q.line>>4)%3),-10,10)*120+(q.d>0?16:-16);q.t=cl((q.ax?p.x:p.z)+(R()<.5?-1:1)*(40+R()*180),-1190,1190)}const scare=Math.hypot(x-p.x,z-p.z)<7&&Math.abs(p.u)>5?2.5*Math.sign(q.line-Math.round(q.line/120)*120):0;
g.position.set(q.ax?x:x+scare,0,q.ax?z+scare:z);g.rotation.y=(q.ax?Math.PI/2:0)+(q.d<0?Math.PI:0);q.m.walk(clock*(scare?14:6),wait?0:.5)});
if(on&&game=='free'&&heat){calm=near>70?calm+dt:0;if(calm>8){heat=0;calm=0}else if(near<7&&Math.abs(p.u)<3){bust+=dt;if(bust>2.5){sel.money=Math.max(0,sel.money-500);heat=0;bust=0;save()}}else bust=0}
}
lamp=new T.SpotLight(val('light'),2,120,.6,.6);sc.add(lamp,lamp.target);

let p,mode='garage',count=0,time=0,view=0,drift=0,total=0,result='';
function reset(){p={x:45,z:1140,h:Math.PI,u:0,v:0,r:0,st:0,nos:1,done:0,hp:100};time=0;drift=total=0}
reset();

let au,o1,o2,eg,sk,mute=false;
function audio(){if(au)return;au=new AudioContext();eg=au.createGain();eg.gain.value=0;const f=au.createBiquadFilter();f.frequency.value=1000;f.connect(eg);eg.connect(au.destination);
[o1,o2]=['sawtooth','square'].map(t=>{const x=au.createOscillator();x.type=t;x.connect(f);x.start();return x});
const b=au.createBuffer(1,au.sampleRate,au.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;const n=au.createBufferSource();n.buffer=b;n.loop=true;const bp=au.createBiquadFilter();bp.frequency.value=1600;bp.type='bandpass';bp.Q.value=3;sk=au.createGain();sk.gain.value=0;n.connect(bp);bp.connect(sk);sk.connect(au.destination);n.start()}
const K={};
function garage(on){setTimeout(()=>show(on));if(on)cam.position.set(5.5,2.6,2006.5);mode=on?'garage':'race';$('gar').style.display=on?'':'none';if(on){build()}if(on&&au){eg.gain.value=0;sk.gain.value=0}}
$('go').onclick=()=>{if(!p.started)return start_();garage(false);$('go').blur()};
$('pc').onclick=()=>{paused=false;$('pc').blur()};
$('pr').onclick=()=>{launch();$('pr').blur()};
const openHyper=()=>{paused=false;mode='garage';$('pz').style.display='none';hyper(true)};$('ph').onclick=()=>{openHyper();$('ph').blur()};
$('pm').onclick=()=>{paused=false;garage(true);$('pm').blur()};
onkeydown=e=>{const c=e.code;K[c]=true;
if(mode=='race'&&!paused&&foot&&!e.repeat){if((c=='KeyE'||c=='Enter')&&(helm||nearBoat())){useBoat();return}if(helm&&c=='KeyC'){bview=(bview+1)%4;return}}if(hg&&c=='Escape'){hyper(false);garage(false);return}if(mode=='garage')return;if(c=='KeyG'&&!e.repeat){openHyper();return}
if(c=='Escape'){paused=!paused;return}if(paused){if(c=='KeyQ'){paused=false;garage(true)}return}
if(c=='KeyM'&&!e.repeat)$('map').classList.toggle('big');if(c=='KeyN'&&!e.repeat)mute=!mute;
if(c=='KeyF'&&!e.repeat)use();if(c=='Equal')setZoom(1.2);if(c=='Minus')setZoom(.83);if((c=='KeyE'||c=='Enter')&&!e.repeat&&foot){const m=me.g.position,i=parked.findIndex(g=>g.visible&&Math.hypot(m.x-g.position.x,m.z-g.position.z)<3.5);
if(i>=0&&Math.hypot(m.x-p.x,m.z-p.z)>Math.hypot(m.x-parked[i].position.x,m.z-parked[i].position.z)){const g=parked[i],old=makeCar({id:sel.car,paint:0,rim:0xd0d5dc,neon:0,wing:0});old.position.set(p.x,0,p.z);old.rotation.y=p.h;old.userData={ok:true,id:sel.car};parked[i]=old;sc.remove(g);
sel.car=g.userData.id;$('cars').value=sel.car;build();Object.assign(p,{x:g.position.x,z:g.position.z,h:g.rotation.y,u:0,v:0,r:0});foot=false;open_=1;return}}
if((c=='KeyE'||c=='Enter')&&!e.repeat){if(!foot&&Math.abs(p.u)<4){foot=true;p.u=p.v=p.r=0;me.g.position.set(p.x+Math.cos(p.h)*2.2,0,p.z-Math.sin(p.h)*2.2);me.g.rotation.y=p.h;open_=1}else if(foot&&Math.hypot(me.g.position.x-p.x,me.g.position.z-p.z)<4.5){foot=false;open_=1}}if(c=='Space'||c.startsWith('Arrow'))e.preventDefault();if(e.repeat)return;
if(c=='KeyC')view=(view+1)%3;
if(c=='KeyR'){const q=snap(p.x,p.z);Object.assign(p,{x:q[0],z:q[1],u:0,v:0,r:0})}};
onkeyup=e=>K[e.code]=false;onblur=()=>{for(const k in K)K[k]=false};

// two-axle tyre model: slip angles, load transfer, friction circle
function physics(dt){const t={...val('tune')},up=K.KeyW||K.ArrowUp,dn=K.KeyS||K.ArrowDown,hb=K.Space,boost=(K.ShiftLeft||K.ShiftRight)&&up&&p.nos>0;
const E=val('engine');const C=spec();t.a*=E*C.a/15;t.top*=E*C.top/70*(p.hp<50?.7:1);t.mu*=C.mu*grip;t.rear*=C.rear;t.mu*=1-val('ride')*.3;p.st+=(((K.KeyA||K.ArrowLeft?1:0)-(K.KeyD||K.ArrowRight?1:0))-p.st)*Math.min(1,dt*14);
const sliding=Math.abs(p.v)>4,d=p.st*(sliding?.75:.7/(1+Math.abs(p.u)/55));
let fx=up?t.a*(boost?1.6:1)*Math.max(0,1-p.u/(t.top*(boost?1.2:1))):0;if(dn)fx=p.u>1?-24*val('brake'):p.u>-12?-8:0;
const sg=p.u<-1?-1:1,den=Math.max(Math.abs(p.u),6);
const front=cl(.5-fx*.006,.35,.65),Ff=t.mu*30*front,Fr=t.mu*30*(1-front)*t.rear*(hb?.4:1);
const rmax=Math.sqrt(Math.max(Fr*Fr-(fx>0?fx*.55:0)**2,(Fr*.45)**2));
const af=Math.atan2(p.v+1.3*p.r,den)-d*sg,ar=Math.atan2(p.v-1.3*p.r,den);
const yf=-cl(af/.12,-1,1)*Ff,yr=-cl(ar/.12,-1,1)*rmax;
p.u+=(fx-yf*Math.sin(d)*.5+p.r*p.v*.6-p.u*(up?.01:.12)-(hb?Math.sign(p.u)*5:0))*dt;
p.v+=(yf*Math.cos(d)+yr-p.r*p.u)*dt;p.r+=((1.3*yf*Math.cos(d)-1.3*yr)/1.5-p.r*1.2)*dt;
const low=cl(1-(Math.abs(p.u)-3)/6,0,1);p.r+=(p.u*Math.tan(d)/2.6-p.r)*low*.3;p.v*=1-low*.25;
p.v=cl(p.v,-28,28);p.r=cl(p.r,-2.6,2.6);
p.h+=p.r*dt;const s=Math.sin(p.h),c=Math.cos(p.h);p.x+=(s*p.u+c*p.v)*dt;p.z+=(c*p.u-s*p.v)*dt;
p.nos=cl(p.nos+(boost?-.3:.03)*dt,0,1)}
const obst=[],circles=(x,z,h)=>[-1.5,0,1.5].map(o=>[x+Math.sin(h)*o,z+Math.cos(h)*o]);
function collide(){for(const{m,live}of obst){const q=m.position;if(Math.abs(q.x-p.x)>7||Math.abs(q.z-p.z)>7)continue;
for(const b of circles(q.x,q.z,m.rotation.y))for(const a of circles(p.x,p.z,p.h)){const dx=a[0]-b[0],dz=a[1]-b[1],l=Math.hypot(dx,dz);if(l>=2.1||l==0)continue;
const nx=dx/l,nz=dz/l,s=Math.sin(p.h),c=Math.cos(p.h);let vx=s*p.u+c*p.v,vz=c*p.u-s*p.v;const vn=vx*nx+vz*nz;p.x+=nx*(2.1-l);p.z+=nz*(2.1-l);a[0]+=nx*(2.1-l);a[1]+=nz*(2.1-l);
if(vn<0){if(vn<-8){hurt(-vn);if(live){heat=Math.min(3,heat+1);calm=0}}vx-=1.3*vn*nx;vz-=1.3*vn*nz;p.u=s*vx+c*vz;p.v=c*vx-s*vz}}}}
function walls(){collide();const off=a=>a-Math.round(a/120)*120,ox=off(p.x),oz=off(p.z);let hit=false;
if(Math.abs(ox)>14&&Math.abs(oz)>14&&!inLot(p.x,p.z)){if(Math.abs(ox)<Math.abs(oz))p.x-=ox-Math.sign(ox)*14;else p.z-=oz-Math.sign(oz)*14;hit=true}
if(Math.abs(p.x)>1212||p.z<-1212||p.z>1297){p.x=cl(p.x,-1212,1212);p.z=cl(p.z,-1212,1297);hit=true}
if(hit){if(!p.hit)hurt(Math.abs(p.v)+Math.abs(p.u)*.2);p.u*=.96;p.v*=.5;p.r*=.8}p.hit=hit}

const mc=$('map').getContext('2d');mc.scale(3,3);
const POI=[['G','Garaj',120,60,'#00e5ff'],['A','Avtosalon',-120,-60,'#ffc400'],['Y','Yoqilgʻi va taʼmir',240,180,'#39ff6a'],['O','Oshxona',-240,240,'#ff8a3d'],['K','Giperkar shourum',-60,240,'#b84dff'],['C','Choyxona',720,0,'#ffd166'],['I','Istirohat bogʻi',-720,-720,'#7bd88f'],['H','Hayvonot bogʻi',720,720,'#c792ea'],['✈','Aeroport',720,-720,'#cfd8e3'],['T','Togʻlar',0,-960,'#b08968'],['S','Sohil',0,1250,'#4cc9f0'],['M','Yaxta porti',280,1280,'#ffffff'],['Q','Qishloq',-720,720,'#e9c46a'],['Z','Zavodlar',-720,0,'#9aa0a6']];
POI.forEach(([ch,name,x,z,col])=>{const ew=z%120==0,bx=ew?x:x+17,bz=ew?z+17:z,m=new T.Sprite(new T.SpriteMaterial({map:tex(256,96,q=>{q.fillStyle='#120b28';q.fillRect(0,0,256,96);q.fillStyle=col;q.textAlign='center';q.font='bold 44px sans-serif';q.fillText(ch,128,44);q.font='bold 24px sans-serif';q.fillText(name,128,80)})}));
m.position.set(bx,7,bz);m.scale.set(12,4.5,1);sc.add(m);const r=new T.Mesh(new T.TorusGeometry(4,.15,6,32),lit(col));r.rotation.x=Math.PI/2;r.position.set(x,.1,z);sc.add(r)});
let dest=null,zoom=.55,route=[];
const near120=v=>cl(Math.round(v/120),-10,10)*120;
function snap(x,z){const a=near120(x),b=near120(z);return Math.abs(x-a)<Math.abs(z-b)?[a,cl(z,-1200,1200),1]:[cl(x,-1200,1200),b,0]}
function ends([x,z,v]){const q=v?z:x,a=cl(Math.floor(q/120)*120,-1200,1200),b=cl(a+120,-1200,1200);return v?[[x,a],[x,b]]:[[a,z],[b,z]]}
const man_=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
function findRoute(px,pz){const a=snap(px,pz),b=snap(...dest);if(a[2]==b[2]&&(a[2]?a[0]==b[0]&&Math.abs(a[1]-b[1])<120:a[1]==b[1]&&Math.abs(a[0]-b[0])<120))return[a,b];
let best,bd=1e9;for(const m of ends(a))for(const n of ends(b)){const d=man_(a,m)+man_(m,n)+man_(n,b);if(d<bd){bd=d;best=[a,m,Math.abs(Math.sin(p.h))>.7?[n[0],m[1]]:[m[0],n[1]],n,b]}}
return best.filter((q,i)=>!i||man_(q,best[i-1])>1)}
function gps(){const o=foot?me.g.position:p;route=[];if(!dest||mode=='garage'){$('gps').textContent='';return}
if(Math.hypot(o.x-dest[0],o.z-dest[1])<12){dest=null;$('gps').textContent='Yetib keldingiz';return}
route=findRoute(o.x,o.z);let d=0;for(let i=1;i<route.length;i++)d+=man_(route[i],route[i-1]);
let txt='Toʻgʻriga';for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],h=Math.atan2(b[0]-a[0],b[1]-a[1]),t=wrap(h-(i>1?Math.atan2(a[0]-route[i-2][0],a[1]-route[i-2][1]):p.h));
if(Math.abs(t)>.8){const dist=i>1?man_(route[0],route[1])+(i>2?man_(route[1],a):0):0;txt=(Math.abs(t)>2.4?'Orqaga qayting':t>0?'Chapga buriling':'Oʻngga buriling')+(dist>5?' '+Math.round(dist)+' m dan keyin':'');break}}
$('gps').textContent=txt+' | '+Math.round(d)+' m'}
function map(){gps();const big=$('map').classList.contains('big'),o=foot?me.g.position:p,h=foot?me.g.rotation.y:p.h,k=big?.0625:zoom;
mc.clearRect(0,0,160,160);mc.save();mc.translate(80,80);if(!big)mc.rotate(h-Math.PI);mc.scale(k,k);if(!big)mc.translate(-o.x,-o.z);
const line=(pts,c,w)=>{mc.strokeStyle=c;mc.lineWidth=w;mc.beginPath();pts.forEach((a,i)=>mc[i?'lineTo':'moveTo'](a[0],a[1]));mc.stroke()};
mc.fillStyle='#e8c98a';mc.fillRect(-1215,1212,2430,88);mc.fillStyle='#1b7fb8';mc.fillRect(-1215,1300,2430,300);mc.fillStyle='#9a6a3c';for(const x of PIERS)mc.fillRect(x-4,1300,8,120);for(let v=-1200;v<=1200;v+=120){line([[v,-1200],[v,1200]],'#8d86ad',big?30:24);line([[-1200,v],[1200,v]],'#8d86ad',big?30:24)}
if(route.length)line(route,'#39ff6a',big?14:9);
const dot=(x,z,c,r,t)=>{mc.fillStyle=c;mc.beginPath();mc.arc(x,z,r/k,0,7);mc.fill();if(t){mc.fillStyle='#000';mc.font=`bold ${9/k}px sans-serif`;mc.textAlign='center';mc.fillText(t,x,z+3/k)}};
for(const[ch,,x,z,c]of POI)dot(x,z,c,6,ch);if(dest)dot(...dest,'#ff2040',5);
if(heat)for(const c of cops)if(c.m.visible)dot(c.x,c.z,'#2266ff',4);
mc.translate(o.x,o.z);mc.rotate(Math.PI-h);mc.scale(1/k,1/k);mc.fillStyle='#fff';mc.strokeStyle='#000';mc.lineWidth=1;mc.beginPath();mc.moveTo(0,-8);mc.lineTo(6,7);mc.lineTo(0,3);mc.lineTo(-6,7);mc.closePath();mc.fill();mc.stroke();mc.restore()}
$('map').onclick=e=>{const c=$('map');if(!c.classList.contains('big'))return;const w=v=>(v/c.clientWidth*160-80)/.0625,q=snap(w(e.offsetX),w(e.offsetY));dest=[q[0],q[1]]};
const setZoom=m=>zoom=cl(zoom*m,.25,1.4);onwheel=e=>{if(mode=='race')setZoom(e.deltaY<0?1.15:.87)};
function use(){const o=foot?me.g.position:p,q=POI.find(q=>Math.hypot(o.x-q[2],o.z-q[3])<9);if(!q)return;const c=q[0];
if(c=='G'||c=='A'){garage(true);setTimeout(()=>show(false,1))}else if(c=='Y'&&sel.money>=100&&p.hp<100){sel.money-=100;p.hp=100;save()}else if((c=='O'||c=='C')&&sel.money>=50){sel.money-=50;heat=0;save()}else if(c=='K'){mode='garage';hyper(true)}}
// Miami beach menu
let home=true,au2,mg;const B=new T.Group();B.position.z=-3000;sc.add(B);
const sky=tex(512,256,q=>{const g=q.createLinearGradient(0,0,0,256);[[0,'#2a1466'],[.3,'#8b3fa8'],[.45,'#ff5f8f'],[.5,'#ffb15c'],[.55,'#3a1c50'],[1,'#20102c']].forEach(a=>g.addColorStop(...a));q.fillStyle=g;q.fillRect(0,0,512,256)});sky.mapping=T.EquirectangularReflectionMapping;sky_=sky;
const put=(geo,m,x,y,z,par=B)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);par.add(o);return o},ball=new T.SphereGeometry(1,20,14);
put(new T.SphereGeometry(700,32,16),new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:false}),0,0,0);
put(ball,new T.MeshBasicMaterial({color:0xffa23a,fog:false}),-500,55,-60).scale.setScalar(55);
box(B,70,.2,400,22,-.12,0,std(0xd9a878,{roughness:1}));box(B,8,.1,400,0,-.05,0,std(0x2b2833,{roughness:.35,metalness:.5}));for(let z=-60;z<60;z+=8)box(B,.15,.02,3,-2.6,.01,z,lit(0xffe0a0));
const sea=new T.PlaneGeometry(600,500,60,50);sea.rotateX(-Math.PI/2);put(sea,std(0x2a3f8f,{metalness:.8,roughness:.2}),-314,-.1,0);
const palms=[];for(let i=0;i<12;i++){const x=i%2?-7:8+i%3*3,z=-34+i*6.3,h=6+i%4;for(let n=0;n<6;n++)put(new T.CylinderGeometry(.16,.2,h/6+.05,7),std(0x5a3a28),x+n*n*.025,h/6*(n+.5),z);
const top=new T.Group();top.position.set(x+.7,h,z);B.add(top);for(let n=0;n<8;n++){const l=new T.Group();l.rotation.y=n*.79;top.add(l);const m=put(new T.ConeGeometry(.45,3.6,4),std(0x1f6b45),1.6,-.25,0,l);m.rotation.z=-1.85;m.scale.z=.15}palms.push(top)}
for(let i=0;i<9;i++){const z=-56+i*14,h=8+(i*7)%13;box(B,9,h,11,27,h/2,z,std([0xf5b6c8,0x9fe0d8,0xf7e1a1,0xc9b6f5][i%4]));for(let y=2.5;y<h;y+=2.6)box(B,9.1,.3,11.1,27,y,z,lit([0xff3ea5,0x00e5ff][i%2]));
if(i%2)put(new T.PlaneGeometry(8,2),signs[i%6],22.3,h+1.4,z).rotation.y=-Math.PI/2}
const puff=new T.SpriteMaterial({map:glow,color:0xffa8c8,opacity:.55,transparent:true,fog:false}),clouds=[...Array(9)].map((_,i)=>{const c=new T.Sprite(puff);c.scale.set(150,28,1);c.position.set(-420,90+i%3*35,-400+i*95);B.add(c);return c});
// character leaning on the driver's door
const hero=new T.Group();hero.position.set(1.62,0,-.25);B.add(hero);const skin=std(0xc98e66),shirt=std(0xf2efe8),jk=std(0x1fb5ad),jeans=std(0x202a44),dark=std(0x141016,{metalness:.6,roughness:.2});
const limb=(a,b,r,m,par=hero)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b).sub(A),o=put(new T.CylinderGeometry(r*.8,r,D.length(),10),m,0,0,0,par);o.position.copy(A).addScaledVector(D,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),D.normalize());put(ball,m,...b,par).scale.setScalar(r*.85);return o};
for(const[a,b,c]of[[[-.07,.95,.13],[.12,.52,.16],[.22,.06,.18]],[[-.07,.95,-.13],[.14,.53,-.06],[.1,.06,.12]]]){limb(a,b,.1,jeans);limb(b,c,.08,jeans);box(hero,.3,.1,.14,c[0]+.07,.05,c[2],lit(0xeeeeee))}
const up=new T.Group();hero.add(up);limb([-.07,.95,0],[-.2,1.45,0],.19,jk,up);box(up,.03,.42,.16,.01,1.22,0,shirt);limb([-.2,1.45,0],[-.2,1.58,0],.06,skin,up);
limb([-.2,1.42,.24],[-.14,1.15,.34],.065,jk,up);limb([-.14,1.15,.34],[.02,.98,.2],.05,skin,up);limb([-.2,1.42,-.24],[-.44,1.27,-.5],.065,jk,up);limb([-.44,1.27,-.5],[-.66,1.3,-.66],.05,skin,up);
const head=new T.Group();head.position.set(-.19,1.7,0);up.add(head);put(ball,skin,0,0,0,head).scale.set(.12,.15,.12);put(ball,dark,-.025,.07,0,head).scale.set(.135,.1,.13);box(head,.03,.045,.2,.115,.025,0,dark);box(head,.04,.03,.02,.125,-.02,0,skin);
for(const[x,z,c]of[[6,5,0xff7aa8],[-4,-3,0x7a5cff]]){const l=new T.PointLight(c,1.2,20);l.position.set(x,4,z);B.add(l)}
const sunL=new T.PointLight(0xff9a4a,1.6,60);sunL.position.set(-12,6,3);B.add(sunL);
function beach(t){const a=Math.sin(t*.00012)*.55+.35;room.visible=false;car.position.set(0,0,-3000);car.rotation.set(0,0,0);
cam.position.set(Math.cos(a)*10,2.3,-3000+Math.sin(a)*10);cam.lookAt(0,1,-3000);sc.background=null;sc.fog.color.set(0xc46a9a);sc.fog.near=80;sc.fog.far=900;hemi.intensity=.75;moon.color.set(0xffb27a);moon.intensity=.9;
const v=sea.attributes.position;for(let i=0;i<v.count;i++)v.setY(i,Math.sin(v.getX(i)*.12+t*.0018)*.3+Math.sin(v.getZ(i)*.2+t*.0011)*.18-.25);v.needsUpdate=true;sea.computeVertexNormals();
palms.forEach((q,i)=>q.rotation.z=Math.sin(t*.0012+i)*.07);clouds.forEach(c=>c.position.z=c.position.z>450?-450:c.position.z+.06);up.position.y=Math.sin(t*.002)*.006;head.rotation.y=-.9+Math.sin(t*.0004)*.25}
// original synth loop with waves and wind
function music(){if(au2){au2.resume();return}au2=new AudioContext();mg=au2.createGain();mg.connect(au2.destination);
const b=au2.createBuffer(1,au2.sampleRate*2,au2.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;const n=au2.createBufferSource();n.buffer=b;n.loop=true;const lp=au2.createBiquadFilter();lp.frequency.value=500;const w=au2.createGain();w.gain.value=.05;const lfo=au2.createOscillator(),amt=au2.createGain();lfo.frequency.value=.12;amt.gain.value=.04;lfo.connect(amt);amt.connect(w.gain);lfo.start();n.connect(lp);lp.connect(w);w.connect(mg);n.start();
const note=(m,t,len,type,v)=>{const o=au2.createOscillator(),g=au2.createGain();o.type=type;o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.04);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);g.connect(mg);o.start(t);o.stop(t+len)};
let step=0,next=0;setInterval(()=>{mg.gain.value=home&&mode=='garage'&&!sel.snd?1:0;if(au2.currentTime>next-.3){next=Math.max(next,au2.currentTime);const ch=[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,64]][(step/16|0)%4];
if(step%16==0)ch.forEach(m=>note(m,next,4,'triangle',.035));if(step%2==0)note(ch[0]-24,next,.25,'sawtooth',.06);note(ch[[0,2,1,3][step%4]]+12,next,.22,'square',.014);next+=.25;step++}},60)}
addEventListener('pointerdown',()=>{try{music()}catch(e){}});
function show(h,tabNo){home=h;$('mm').style.display=h?'':'none';$('gar').style.display=h||mode!='garage'?'none':'';sc.environment=h?sky:null;if(tabNo!=null)tab(tabNo)}
const sub=$('sub'),btn=(par,text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=()=>{fn();b.blur()};par.append(b)};
const start_=()=>{if(!sel.own.includes(sel.car)){sel.car=START;$('cars').value=START;build()}try{audio()}catch(e){}$('load').style.display='flex';setTimeout(()=>{tod=0;launch();garage(false);$('load').style.display='none'},900)};
[['START',start_],['⚙ Sozlamalar',()=>show(false,2)],['⏻ Chiqish',()=>{window.close();sub.innerHTML='<p>Yopish uchun Ctrl+W bosing.</p>';if(au2)au2.suspend()}]].forEach(([t,fn])=>btn($('mm').children[1],t,()=>{sub.innerHTML='';try{music()}catch(e){}fn()}));
$('back').onclick=()=>{if(!sel.own.includes(sel.car)){sel.car=START;$('cars').value=START;build()}show(true)};
show(true);
$('salon').onclick=()=>{focus='salon';$('salon').blur()};
// menu street life
box(B,3.8,.12,400,-6.2,.01,0,std(0x8d8797));
const walkers=[...Array(16)].map((_,i)=>{const m=man([0x3a6ea5,0xff5f8f,0x4b7f52,0xf2efe8,0xffb15c,0x7a5cff][i%6]);B.add(m.g);return{m,x:-5-(i%3)*1.1,d:i%2?1:-1,o:i*7.3,v:.0011+(i%4)*.00015}});
const passing=[6,10,2,24,15,4].map((id,i)=>{const g=makeCar({id,lod:1,paint:0,rim:0xbbbbbb,neon:0,wing:id<8?1:0});B.add(g);return{g,x:i%2?4.4:-3,d:i%2?-1:1,o:i*23,v:.009+(i%3)*.002}});
function street(t){const loop=(a,span)=>((t*a.v+a.o)%span-span/2)*a.d;
for(const w of walkers){w.m.g.position.set(w.x,0,loop(w,90));w.m.g.rotation.y=w.d>0?0:Math.PI;w.m.walk(t*.006+w.o,.55)}
for(const c of passing){c.g.position.set(c.x,0,loop(c,130));c.g.rotation.y=c.d>0?0:Math.PI;for(const w of c.g.wheels)w.sp.rotation.x=t*c.v/.45}}
// three-car hypercar showroom
ren.shadowMap.enabled=true;
let hg=false,hi=0,inside=false,spin=.6,dist=7,shown=[];
const HS=new T.Group();HS.position.z=3000;HS.visible=false;sc.add(HS);const HX=[-7,0,7],HID=[0,4,2];
const mirror=std(0x0b0b10,{metalness:.9,roughness:.12,transparent:true,opacity:.78});
const fl=put(new T.PlaneGeometry(34,24),mirror,0,0,0,HS);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
box(HS,34,9,.3,0,4.5,-12,std(0x101016));for(const k of[-17,17]){box(HS,.1,8,24,k,4,0,std(0x88aacc,{transparent:true,opacity:.2,metalness:1,roughness:.05}));for(let z=-12;z<=12;z+=4)box(HS,.18,8,.12,k,4,z,std(0x777d88,{metalness:1}))}
for(const x of[-10.5,-3.5,3.5,10.5])box(HS,.18,.08,20,x,7.5,-1,lit(0xffffff));box(HS,33,.12,.1,0,3,-11.8,lit(0xb84dff));
const plat=HX.map(x=>{const r=put(new T.TorusGeometry(3.1,.06,8,64),lit(0x00e5ff),x,.03,0,HS);r.rotation.x=Math.PI/2;return r});
const spot_=new T.SpotLight(0xffffff,1.4,40,.8,.5);spot_.position.set(3,11,6);spot_.castShadow=true;spot_.shadow.mapSize.set(1024,1024);HS.add(spot_,spot_.target);
for(const x of[-9,9]){const l=new T.PointLight(x<0?0x8a6cff:0x6ad8ff,.8,30);l.position.set(x,4,5);HS.add(l)}
function stock(){shown.forEach(q=>HS.remove(q.car,q.ref));shown=HID.map((id,i)=>{const g=makeCar({...Object.fromEntries(Object.keys(opts).map(k=>[k,val(k)])),id,neon:0});g.position.set(HX[i],0,0);g.traverse(o=>o.castShadow=!!o.isMesh&&o.material!==glass);
const ref=g.clone();ref.scale.y=-1;ref.traverse(o=>o.castShadow=false);HS.add(g,ref);return{car:g,ref,id}})}
function hyper(on){hg=HS.visible=on;$('hg').style.display=on?'':'none';if(on){show(false);$('gar').style.display='none';sc.environment=sky;inside=false;stock();cam.clearViewOffset()}else sc.environment=null}
const drive=()=>{sel.car=HID[hi];$('cars').value=sel.car;build();hyper(false);p.u=p.v=p.r=0;foot=false;garage(false)};
[...HID.map((id,i)=>[CARS[id].n,()=>{hi=i;inside=false}]),['Salonga kirish / chiqish',()=>inside=!inside],['Haydab chiqish ▶',drive],['← Shaharga qaytish',()=>{hyper(false);garage(false)}]].forEach(([t,fn])=>btn($('hg'),t,fn));
let px_=null;ren.domElement.addEventListener('pointerdown',e=>px_=e.clientX);addEventListener('pointerup',()=>px_=null);
addEventListener('pointermove',e=>{if(hg&&px_!=null){spin+=(e.clientX-px_)*.01;px_=e.clientX}});addEventListener('wheel',e=>{if(hg)dist=cl(dist+Math.sign(e.deltaY)*.6,3.5,12)});
const look_=new T.Vector3(0,.8,3000);
function showroom(t,dt){sc.background=null;ren.setClearColor(0x07070c);sc.fog.near=60;sc.fog.far=300;hemi.intensity=.55;moon.intensity=.5;moon.color.set(0xffffff);room.visible=false;
const q=shown[hi],S=CARS[q.id],x=HX[hi];shown.forEach((o,i)=>{o.car.rotation.y=o.ref.rotation.y=i==hi?(inside?0:spin):.6});
if(inside){cam.position.set(x+.05,(PR[q.id][5]-.05)*S.hei,3000-.5*S.len);look_.set(x+.1,.95,3000.6)}else{const a=Math.sin(t*.0002)*.25;want.set(x+Math.sin(a)*dist,1+dist*.2,3000+Math.cos(a)*dist);cam.position.lerp(want,1-Math.exp(-3*dt));look_.lerp(want.set(x,.75,3000),1-Math.exp(-4*dt))}
cam.lookAt(look_);spot_.position.set(x+3,9,5);spot_.target.position.set(x,0,0)}

let wet=0;
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const quad=new T.Mesh(new T.PlaneGeometry(2,2)),pcam=new T.OrthographicCamera(-1,1,1,-1,0,1),psc=new T.Scene();quad.frustumCulled=false;psc.add(quad);
const pm=(u,fs)=>new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'varying vec2 v;'+fs,depthTest:false,depthWrite:false});
const blur=pm({t:{value:null},d:{value:new T.Vector2()},th:{value:0}},'uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 c=vec3(0.);for(int i=-4;i<=4;i++){vec3 s=texture2D(t,v+d*float(i)).rgb;c+=max(s-th,0.)*(1.-abs(float(i))/5.);}gl_FragColor=vec4(c/5.,1.);}');
const comp=pm({t:{value:null},b:{value:null},bs:{value:1},sun:{value:new T.Vector2()},ray:{value:0},sat:{value:1},con:{value:1},tint:{value:new T.Color(1,1,1)}},'uniform sampler2D t,b;uniform vec2 sun;uniform float bs,ray,sat,con;uniform vec3 tint;void main(){vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*bs;if(ray>0.){vec2 p=v,st=(sun-v)/32.;vec3 r=vec3(0.);float w=1.;for(int i=0;i<32;i++){p+=st;r+=max(texture2D(t,p).rgb-.75,0.)*w;w*=.94;}c+=r*ray;}c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,sat)*tint;c=(c-.5)*con+.5;c*=1.-.35*pow(length(v-.5)*1.3,3.);gl_FragColor=vec4(c,1.);}');
const Target=ren.capabilities&&ren.capabilities.isWebGL2?T.WebGLMultisampleRenderTarget:T.WebGLRenderTarget,rtS=new Target(4,4),rtA=new T.WebGLRenderTarget(4,4),rtB=new T.WebGLRenderTarget(4,4);let rw=0,rh=0;
const mirror_=new T.Reflector(new T.PlaneGeometry(300,300),{textureWidth:768,textureHeight:768,clipBias:.003,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},wet:{value:0}},
vertexShader:'uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform sampler2D tDiffuse;uniform float wet;uniform vec3 color;varying vec4 u;varying vec3 w;void main(){float n=sin(w.x*.21)*sin(w.z*.17)+sin(w.x*.07+w.z*.11);float pud=smoothstep(-.2,.9,n);vec4 q=u;q.x+=sin(w.x*3.+w.z*2.)*.004*(1.-pud)*q.w;gl_FragColor=vec4(texture2DProj(tDiffuse,q).rgb,wet*(.18+.55*pud));}'}});
mirror_.material.transparent=true;mirror_.material.depthWrite=false;mirror_.rotation.x=-Math.PI/2;mirror_.position.y=.06;mirror_.visible=false;sc.add(mirror_);
const beamM=new T.MeshBasicMaterial({color:0xffd9a0,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
const cones=[...Array(10)].map(()=>{const m=new T.Mesh(new T.ConeGeometry(3.2,8,16,1,true),beamM);sc.add(m);return m});
const headM=beamM.clone();headM.color.set(0xcfe4ff);const heads=[-1,1].map(()=>{const m=new T.Mesh(new T.ConeGeometry(1.6,11,14,1,true),headM);sc.add(m);return m});
const foam=box(sc,3200,.08,1.6,0,.2,1300,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));
const sunV=new T.Vector3();let nearL=[],lt=0;
function draw(){const on=mode!='garage',k=cl((tod-720)/180,0,1),n=on?cl((tod-840)/100,0,1):0,set_=Math.sin(k*Math.PI);
moon.castShadow=!sel.sh&&sel.q>0;foam.position.z=1299+Math.sin(performance.now()*.0012)*1.5;
mirror_.visible=on&&!sel.ref&&sel.q>0&&wet>.05;if(mirror_.visible){mirror_.position.x=p.x;mirror_.position.z=p.z;mirror_.material.uniforms.wet.value=wet*.9}
beamM.opacity=n*.05;headM.opacity=n*.045;if(on&&n>0&&performance.now()-lt>500){lt=performance.now();const a=[];for(let i=0;i<lamps.length;i+=3){const d=(lamps[i]-p.x)**2+(lamps[i+2]-p.z)**2;if(d<14400)a.push([d,lamps[i],lamps[i+2]])}nearL=a.sort((x,y)=>x[0]-y[0])}
cones.forEach((m,i)=>{const q=nearL[i];m.visible=on&&n>0&&!!q;if(q)m.position.set(q[1],4,q[2])});
const fx_=Math.sin(p.h),fz=Math.cos(p.h);heads.forEach((m,i)=>{const side=i?-.6:.6;m.visible=on&&n>0&&!foot;m.position.set(p.x+fx_*8+fz*side,.7,p.z+fz*8-fx_*side);m.rotation.set(-Math.PI/2,p.h,0,'YXZ')});
if(sel.fx||sel.q==0){ren.setRenderTarget(null);ren.render(sc,cam);return}
const pr=ren.getPixelRatio(),W=innerWidth*pr|0,H=innerHeight*pr|0;if(W!=rw||H!=rh){rw=W;rh=H;rtS.setSize(W,H);rtA.setSize(W>>2,H>>2);rtB.setSize(W>>2,H>>2)}
ren.setRenderTarget(rtS);ren.render(sc,cam);
const pass=(m,out)=>{quad.material=m;ren.setRenderTarget(out);ren.render(psc,pcam)},u=blur.uniforms;
u.t.value=rtS.texture;u.d.value.set(1.6/(W>>2),0);u.th.value=.82-n*.3;pass(blur,rtA);u.t.value=rtA.texture;u.d.value.set(0,1.6/(H>>2));u.th.value=0;pass(blur,rtB);
const c=comp.uniforms;c.t.value=rtS.texture;c.b.value=rtB.texture;c.bs.value=.35+n*.75+set_*.25;
sunV.copy(sunS.position).project(cam);const seen=on&&k<.98&&sunV.z<1&&Math.abs(sunV.x)<1.3&&Math.abs(sunV.y)<1.3;c.sun.value.set(sunV.x*.5+.5,sunV.y*.5+.5);c.ray.value=seen&&sel.q>1?(.025+set_*.08)*(1-wet):0;
c.sat.value=1.12-wet*.15;c.con.value=1.04+n*.06;c.tint.value.setRGB(1+set_*.08-n*.05,1-set_*.03-n*.02,1-set_*.05+n*.1);pass(comp,null)}
const want=new T.Vector3();let last=performance.now();
function frame(now){const dt=paused?0:Math.min(.04,(now-last)/1000);last=now;
const racing=mode=='race'&&count<=0;if(mode=='race'&&count>0)count-=dt;if(racing&&!p.done)time+=dt;
if(racing){if(!foot){odo+=Math.abs(p.u)*dt;if(odo>500){odo=0;sel.money+=150;save()}}if(helm)sail(dt);else if(swim)doSwim(dt);else if(foot)walk(dt);else for(let k=0;k<6;k++){physics(dt/6);walls()}
}

const slide=racing&&Math.abs(p.v)>4&&Math.abs(p.u)>10;
if(slide){drift+=Math.abs(p.v*p.u)*dt*.5;p.nos=Math.min(1,p.nos+.18*dt)}else if(drift){total+=drift|0;drift=0}
world(dt,racing);car.position.set(p.x,0,p.z);car.rotation.y=p.h;for(const w of car.wheels){w.sp.rotation.x+=p.u*dt/.45;if(w.front)w.rotation.y=p.st*.45}
const s=Math.sin(p.h),c=Math.cos(p.h),kmh=Math.hypot(p.u,p.v)*3.6;
bounce*=Math.exp(-4*dt);car.body.position.y=val('ride')+car.body.userData.y0+Math.sin(now*.018)*bounce*.07;
car.body.rotation.z=cl(p.r*p.u*.0012,-.06,.06);car.body.rotation.x=racing?(K.KeyS||K.ArrowDown?.025:K.KeyW||K.ArrowUp?-.015:0):0;room.visible=mode=='garage';
if(mode=='garage'){car.position.set(0,0,2000);car.rotation.y=focus=='paint'||focus=='neon'?now*.00025:car.rotation.y+wrap(-car.rotation.y)*Math.min(1,dt*4);disc.rotation.y=car.rotation.y;
const V={spokes:[5,1.1,3.5],rim:[5,1.1,3.5],ride:[7,1,0],wing:[-4,2.8,-6],light:[1,1.6,8],engine:[5,3,6]}[focus]||[5.5,2.6,6.5];
want.set(V[0],V[1],2000+V[2]);cam.position.lerp(want,1-Math.exp(-3*dt));cam.lookAt(0,.7,2000);innerWidth>700?cam.setViewOffset(innerWidth,innerHeight,-180,0,innerWidth,innerHeight):cam.clearViewOffset()}
else if(!foot){cam.clearViewOffset();if(view==1){const C=spec(),y=(PR[sel.car][5]-.07)*C.hei+val('ride')+car.body.userData.y0;cam.position.set(p.x+c*.34-s*.3,y,p.z-s*.34-c*.3)}else{const d=view?15:8;want.set(p.x-s*d,view?7:3,p.z-c*d);cam.position.lerp(want,1-Math.exp(-10*dt));if(cam.position.distanceTo(want)>6)cam.position.lerp(want,.3)}
cam.lookAt(p.x+s*8,1,p.z+c*8)}
if(home&&mode=='garage'){beach(now);street(now)}else if(hg)showroom(now,dt);else if(mode=='garage'&&focus=='salon'){const S=spec();car.rotation.y=0;cam.position.set(.05,(PR[sel.car][5]-.05)*S.hei+val('ride')+car.body.userData.y0,2000-.5*S.len);cam.lookAt(.2,.95,2000+.6)}me.g.visible=foot&&mode=='race';if(me.g.visible){const g=me.g.position,a=me.g.rotation.y+(view==1?Math.PI:0),r=view==1?2.2:view==2?8:4.5;cam.clearViewOffset();camA=camA==null?a:camA+wrap(a-camA)*Math.min(1,dt*12);cam.position.set(g.x-Math.sin(camA)*r,view==1?1.8:view==2?4:2.7,g.z-Math.cos(camA)*r);cam.lookAt(g.x,view==1?1.55:1.3,g.z)}else camA=null;
open_=Math.max(0,open_-dt*1.4);door.visible=mode=='race'&&open_>0;door.position.set(p.x+c*1.05+s*.6,0,p.z-s*1.05+c*.6);door.rotation.y=p.h-Math.sin(open_*Math.PI)*1.1;
cam.fov=62+(foot?0:kmh*.07);cam.updateProjectionMatrix();
lamp.position.set(p.x+s*2,1.4,p.z+c*2);lamp.target.position.set(p.x+s*25,0,p.z+c*25);

if(au&&mode=='race'){const gear=Math.min(6,1+(kmh/52|0)),hz=(50+(kmh%52)*1.7+gear*9)*spec().snd;o1.frequency.value=hz;o2.frequency.value=hz*.5;const m=mute||sel.snd||foot||paused;o1.type=['sawtooth','square','triangle'][sel.car%3];eg.gain.value=m?0:.07;sk.gain.value=slide&&!m?.07:0}
$('v').textContent=kmh|0;$('g').textContent='km/soat';$('nos').style.width=p.nos*100+'%';
$('info').textContent=mode!='race'?'':`Pul ${sel.money}\n${spec().n}, holat ${p.hp|0}%\n${tod<720?'Kunduz':tod<900?'Quyosh botishi':'Tun'} ${tod/60|0}:${String(tod%60|0).padStart(2,'0')}`+(heat?'\nQidiruv '+'★'.repeat(heat):'');
$('msg').textContent='';
$('pz').style.display=paused&&mode=='race'?'flex':'none';car.tail.color.set(K.KeyS||K.ArrowDown||K.Space?0xff2038:0x80101c);if(car.sw)car.sw.rotation.z=-p.st*1.8;
if(view==1){dq.fillStyle='#061018';dq.fillRect(0,0,128,48);dq.fillStyle='#4ef';dq.font='bold 24px sans-serif';dq.fillText((kmh|0)+' km/h',8,33);dt_.needsUpdate=true}water(dt,now);map();draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
