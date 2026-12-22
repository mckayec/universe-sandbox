/* Galactic Atlas engine (v1).
   One shared renderer and UI for galactic-scale book atlases (Sun Eater, Hyperion, ...). Everything
   series-specific comes from a data pack: see docs/atlas/PACK_FORMAT.md in the repo. Plain browser JavaScript, no build step.
   Needs THREE r128 as a global. Usage: AtlasEngine.start(window.ATLAS_PACKS[id]).
   Generalised from the Sun Eater Atlas and the Hyperion Atlas single-file pages. */
(function(){
"use strict";
const ENGINE_BASE=(function(){try{const s=document.currentScript&&document.currentScript.src;return s?new URL(".",s).href:"";}catch(e){return "";}})();

/* ===================== SHADERS ===================== */
/* ===================== SHADERS ===================== */
/* 3D simplex noise (Gustavson / Ashima) shared by every procedural pass */
const GLSL_NOISE=`
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p,int oct){float a=.5,s=0.,n=0.;for(int i=0;i<12;i++){if(i>=oct)break;s+=a*snoise(p);n+=a;p=p*2.03+vec3(17.1,3.7,9.3);a*=.5;}return s/n;}
float ridged(vec3 p,int oct){float a=.5,s=0.,n=0.,w=1.;for(int i=0;i<10;i++){if(i>=oct)break;float r=1.-abs(snoise(p));r*=r;r*=w;w=clamp(r*1.6,0.,1.);s+=a*r;n+=a;p=p*2.11+vec3(5.3,11.9,1.7);a*=.5;}return s/n;}
vec3 hash33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
/* crater field: returns depth-ish profile in [−1,1] */
float craters(vec3 p){vec3 i=floor(p),f=fract(p);float r=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=vec3(float(x),float(y),float(z));vec3 h=hash33(i+o);
    if(h.z>.55)continue;float rad=.18+h.x*.3;float d=length(o+h-f)/rad;
    if(d<1.4){float bowl=d<1.?(d*d-1.):0.;float rim=exp(-pow((d-1.)*5.,2.))*.6;r+=bowl*.8+rim;}}
  return r;}
`;

/* ---- bake pass: renders an equirectangular map for one world ---- */
const BAKE_VS=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const BAKE_FS=`
precision highp float;
varying vec2 vUv;
uniform int uPass;      /* 0 albedo+spec  1 normal+lights  2 clouds */
uniform int uType;
uniform int uOct;
uniform vec3 uSeed;
uniform float uFreq,uWarp,uRough,uSea,uIce,uLights,uBump,uCloud,uCloudScale,uBands,uDune,uMoist,uWall;
uniform vec3 uP0,uP1,uP2,uP3,uP4,uP5;
uniform float uEps;
uniform int uNF;uniform vec4 uFA[18];uniform vec4 uFB[18];uniform vec4 uFC[18];uniform vec4 uFD[18];
uniform sampler2D tBase;uniform float uBase;
uniform sampler2D tMapHi,tMapLo,tMapReg;uniform float uMapOn,uMapMtn;
${GLSL_NOISE}
const float PI=3.14159265359;
/* feature kinds: 1 continent  2 mountain range  3 biome  4 basin  5 peak  6 river/gorge */
float arcDist(vec3 p,vec3 A,vec3 B){vec3 n=normalize(cross(A,B));float perp=abs(asin(clamp(dot(p,n),-1.,1.)));
  bool inside=dot(cross(A,p),n)>0.&&dot(cross(p,B),n)>0.;
  return inside?perp:min(acos(clamp(dot(p,A),-1.,1.)),acos(clamp(dot(p,B),-1.,1.)));}
float featHeight(vec3 p,vec3 q){float add=0.;
  for(int i=0;i<18;i++){if(i>=uNF)break;vec4 A=uFA[i],B=uFB[i],D=uFD[i];int k=int(B.x+.5);
    if(k==3)continue;
    if(k==1||k==4||k==5){float ang=acos(clamp(dot(p,A.xyz),-1.,1.));if(ang>A.w*1.6)continue;
      float en=fbm(p*5.+float(i)*3.1,3);
      if(k==5){float t=clamp(1.-ang/A.w,0.,1.);add+=B.y*t*t*(.8+.2*en);}
      else{float s=1.-smoothstep(A.w*.55,A.w*1.12,ang+en*A.w*.38);add+=(k==1?1.:-1.)*B.y*s;}}
    else{float d0=arcDist(p,A.xyz,D.xyz);if(d0>D.w*(k==2?3.5:5.))continue;
      if(k==2){float en=fbm(p*5.+float(i)*3.1,3);float dd=d0+en*D.w*.6;float s=exp(-pow(dd/D.w,2.));add+=B.y*s*(.45+.9*ridged(q*4.2+float(i),5));}
      else{float dd=d0+snoise(p*40.+float(i))*D.w*.9+fbm(p*14.,3)*D.w*1.4;float s=1.-smoothstep(D.w*.35,D.w,abs(dd));add-=B.y*s;}}
  }return add;}
vec3 biomeStyle(int st,vec3 c,vec3 q,vec3 p){
  if(st==0){float str=snoise(vec3(q.x*34.,q.y*7.,q.z*34.))*.5+.5;float g=fbm(q*9.,4)*.5+.5;return mix(c,c*vec3(1.18,1.1,.72),g*.6)*(.86+.26*str);}
  if(st==1){float cl=fbm(q*28.,5)*.5+.5;float cl2=fbm(q*90.,3)*.5+.5;return c*(.62+.55*cl)*(.85+.3*cl2);}
  if(st==2){float st2=fbm(vec3(q.x*5.,q.y*40.,q.z*5.),4)*.5+.5;return c*(.72+.5*st2)*(.85+.3*(fbm(q*20.,4)*.5+.5));}
  if(st==3){float f=fbm(q*16.,5)*.5+.5;float burn=smoothstep(.55,.7,fbm(q*7.+3.,4)*.5+.5);vec3 c2=mix(c,c*vec3(1.35,.75,.35),f);return mix(c2,vec3(.08,.06,.05),burn*.55);}
  if(st==4){vec3 cell=floor(q*55.);vec3 h=hash33(cell);return c*(.75+.45*h.x)*vec3(1.+.15*(h.y-.5),1.,1.-.1*h.z);}
  if(st==5){return mix(c,vec3(1.),.6)*(.9+.1*(fbm(q*20.,3)*.5+.5));}
  return c;}
vec3 dirFromUv(vec2 uv){float lon=(uv.x-.5)*6.28318530718;float lat=(uv.y-.5)*PI;return vec3(cos(lat)*cos(lon),sin(lat),-cos(lat)*sin(lon));}
/* types: 0 terran 1 ocean 2 archipelago 3 desert 4 forest 5 ice 6 gas 7 city 8 barren 9 lava 10 hive 11 toxic 12 star-swamp/garden */
/* built-in Earth mask at p. gB, when set (>=0), freezes it so the normal pass gets slopes from the
   terrain noise only: the mask's coast step is a cliff that shaded a dark rim along every shore (BV3) */
float gB=-1.;
float baseAt(vec3 p){float lon=atan(-p.z,p.x);float la=asin(clamp(p.y,-1.,1.));return texture2D(tBase,vec2(lon/6.28318530718+.5,la/PI+.5)).r;}
float height(vec3 p){
  vec3 q=p*uFreq+uSeed;
  if(uType==6){return 0.;}
  vec3 w=vec3(fbm(q*.8+1.7,4),fbm(q*.8+9.2,4),fbm(q*.8+4.4,4));
  q+=w*uWarp;
  float h=fbm(q,uOct)*.5+.5;
  h=pow(h,1.15)*1.08;
  if(uBase>.5){float b=gB>=0.?gB:baseAt(p);
    float bt=(b-.5)*.3;h=uSea+bt+(h-.5)*.12*clamp(abs(bt)/.075,0.,1.);/* TA-03: noise fades at the coast so it cannot move the mask coastline */}
  if(uMapOn>.5){float lon=atan(-p.z,p.x);float la=asin(clamp(p.y,-1.,1.));vec2 muv=vec2(lon/6.28318530718+.5,la/PI+.5);
    vec4 Hi=texture2D(tMapHi,muv);vec4 Lo=texture2D(tMapLo,muv);float ml=Hi.r;
    h=uSea+(ml-.5)*.05+Lo.r*.07*ml+(h-.5)*(.05+.1*ml);
    h+=(Lo.g*.75+Hi.g*.35)*uMapMtn*(.4+.9*ridged(q*4.6+2.,6))*ml;
    if(Hi.b>.55)h=min(h,uSea-.015);}
  h+=featHeight(p,q);
  float land=smoothstep(uSea-.02,uSea+.18,h);
  float r=ridged(q*1.9+3.1,uOct-2);
  h+=uRough*r*land*.35;
  if(uType==2){h=fbm(q*2.6,uOct)*.5+.5;h+=fbm(q*.6+5.,3)*.18;}
  if(uType==8||uType==5){h+=craters(p*7.+uSeed)*.05*uRough+craters(p*19.+uSeed*2.)*.02*uRough;}
  if(uType==3){float d=snoise(vec3(q.x*uDune,q.y*uDune*.25,q.z*uDune)+w*2.);h+=abs(d)*.06;}
  return h;
}
vec3 lerp3(vec3 a,vec3 b,float t){return mix(a,b,clamp(t,0.,1.));}
vec3 ramp6(float t){t=clamp(t,0.,1.)*5.;
  if(t<1.)return mix(uP0,uP1,t);if(t<2.)return mix(uP1,uP2,t-1.);if(t<3.)return mix(uP2,uP3,t-2.);if(t<4.)return mix(uP3,uP4,t-3.);return mix(uP4,uP5,t-4.);}
void main(){
  vec3 p=dirFromUv(vUv);
  float lat=asin(clamp(p.y,-1.,1.));float alat=abs(lat)*57.2958;
  vec3 q=p*uFreq+uSeed;
  if(uPass==2){ /* clouds */
    vec3 c=p*uCloudScale+uSeed*1.7;
    vec3 w=vec3(fbm(c*.7+2.,3),fbm(c*.7+7.,3),fbm(c*.7+12.,3));
    float band=sin(lat*6.+w.x*3.)*.12;
    float n=fbm(c+w*1.4+vec3(0.,lat*2.,0.),7)*.5+.5+band;
    float cov=smoothstep(1.-uCloud,1.-uCloud+.35,n);
    float wisp=fbm(c*3.+w*2.,5)*.5+.5;
    cov*=.65+.35*wisp;
    if(uType==6)cov*=.0;
    gl_FragColor=vec4(vec3(cov),1.);return;}
  float h=height(p);
  bool water=false;vec3 col;float spec=0.;float lights=0.;
  float m=fbm(q*1.3+11.,5)*.5+.5;m=clamp(m+uMoist,0.,1.);
  float det=fbm(q*14.,4);
  if(uType==6){ /* gas giant */
    vec3 w=vec3(fbm(q*.9,5),fbm(q*.9+4.,5),0.);
    float t=sin(lat*uBands+w.x*2.2+fbm(vec3(q.x*3.,lat*30.,q.z*3.),6)*1.1)*.5+.5;
    t=mix(t,fbm(q*2.+w*3.,6)*.5+.5,.25);
    col=ramp6(t);
    float storm=fbm(q*1.2+30.,4);if(storm>.42)col=mix(col,uP5,smoothstep(.42,.6,storm)*.7);
  } else if(uType==3){ /* desert */
    float t=clamp((h-.25)*1.6,0.,1.);
    col=ramp6(.15+t*.75+det*.05);
    float dune=abs(snoise(vec3(q.x*uDune,q.y*uDune*.22,q.z*uDune)+vec3(fbm(q,3)*3.)));
    col*=.9+.18*smoothstep(.0,.25,dune);
    if(uMapOn>.5&&h>=uSea){float lon=atan(-p.z,p.x);float la=asin(clamp(p.y,-1.,1.));vec2 muv=vec2(lon/6.28318530718+.5,la/PI+.5);
      float rw=texture2D(tMapLo,muv).b;vec3 rc=texture2D(tMapReg,muv).rgb;col=mix(col,rc*(.9+.18*smoothstep(.0,.25,dune))*(.92+det*.1),clamp(rw*1.1,0.,1.));}
    if(h<uSea){water=true;col=mix(uP0,uP1,smoothstep(uSea-.06,uSea,h));spec=1.;}
    if(alat>uIce)col=mix(col,vec3(.93,.92,.88),smoothstep(uIce,uIce+6.,alat));
  } else if(uType==5){ /* ice */
    float crack=1.-abs(snoise(q*4.+fbm(q*2.,4)*2.));crack=pow(crack,18.);
    col=ramp6(.3+h*.5+det*.06);
    col=mix(col,uP1,crack*.8);
    if(h<uSea){col=mix(uP0,uP2,.5+det*.3);spec=.3;}
  } else if(uType==12){ /* living Dyson shell: woven canopy with gaps of starlight */
    float cell=ridged(q*2.6+fbm(q*1.5,3)*.8,7);
    float lattice=smoothstep(.5,.78,cell);
    col=mix(uP1,uP3,lattice)*(.75+.5*(fbm(q*34.,4)*.5+.5));
    col=mix(col,uP4,smoothstep(.2,.7,fbm(q*5.,4)*.5+.5)*.45);
    col=mix(col,uP5,smoothstep(.85,.97,cell)*.35);
    float gap=(1.-smoothstep(.1,.2,cell))*.85;
    lights=gap;col*=1.-gap*.6;
  } else if(uType==8||uType==9){ /* barren / lava */
    col=ramp6(clamp(h*.9+det*.08,0.,1.)*.95);
    if(uType==9){float crack=1.-abs(snoise(q*3.+fbm(q*2.,5)*2.5));crack=pow(crack,12.);lights=crack*smoothstep(.55,.3,h)+smoothstep(uSea,uSea-.1,h);col*=1.-lights*.5;}
    if(h<uSea&&uType==8){col=mix(uP0,uP1,.6);}
    if(alat>uIce)col=mix(col,vec3(.9,.9,.92),smoothstep(uIce,uIce+5.,alat)*.9);
  } else {
    float sea=uSea;
    if(h<sea){water=true;
      float dpt=smoothstep(sea-.22,sea,h);
      col=mix(uP0,uP1,pow(dpt,2.2));
      if(uType==11){col=mix(col,uP3*.6,fbm(q*5.,4)*.5+.4);}
      spec=1.;
    } else {
      float e=clamp((h-sea)/.42,0.,1.);
      float temp=1.-alat/90.*1.05-e*.35+det*.05;float bw=0.;
      vec3 low=lerp3(uP2,uP3,smoothstep(.3,.75,m+det*.1));
      for(int i=0;i<18;i++){if(i>=uNF)break;if(int(uFB[i].x+.5)!=3)continue;
        float ang=acos(clamp(dot(p,uFA[i].xyz),-1.,1.));if(ang>uFA[i].w*1.6)continue;float en=fbm(p*6.+float(i)*2.3,4);
        float w=1.-smoothstep(uFA[i].w*.5,uFA[i].w*1.1,ang+en*uFA[i].w*.45);
        low=mix(low,biomeStyle(int(uFB[i].z+.5),uFC[i].rgb,q,p),w*uFB[i].y);bw=max(bw,w*uFB[i].y*(int(uFB[i].z+.5)==2?.0:1.));}
      if(uMapOn>.5){float lon=atan(-p.z,p.x);float la=asin(clamp(p.y,-1.,1.));vec2 muv=vec2(lon/6.28318530718+.5,la/PI+.5);
        float rw=texture2D(tMapLo,muv).b;vec3 rc=texture2D(tMapReg,muv).rgb;
        if(rw>.004){low=mix(low,biomeStyle(0,rc,q,p)*.5+biomeStyle(1,rc,q,p)*.5,clamp(rw*1.15,0.,1.));bw=max(bw,rw*.92);}}
      col=lerp3(low,uP4,smoothstep(.4,.8,e+det*.05)*(1.-bw*.85));
      if(uType==4){ /* world-forest: dense canopy with clumps */
        float cl=fbm(q*22.,5)*.5+.5;float cl2=fbm(q*70.,3)*.5+.5;
        col=mix(uP2,uP3,smoothstep(.35,.7,cl))*(.82+.3*cl2);
        col=mix(col,uP4,smoothstep(.55,.9,e)*.6);
        float riv=abs(snoise(q*3.3+fbm(q*2.,4)*1.5));if(riv<.025&&e<.5){col=mix(col,uP1,.85);water=true;spec=.6;}
      }
      if(uType==7||uType==10){ /* city & hive worlds: built-up land */
        float grid=step(.92,max(abs(sin(q.x*260.+det*4.)),abs(sin(q.z*260.+q.y*120.))));
        float urb=smoothstep(.35,.6,fbm(q*3.+20.,4)*.5+.5+uLights*.4);
        col=mix(col,uP5*.85+det*.06,urb*.75);col=mix(col,col*.7,grid*urb*.6);
      }
      if(uType==11){col=mix(col,uP3,smoothstep(.3,.6,fbm(q*8.,4)*.5+.5)*.5);}
      col=mix(col,uP5,clamp(smoothstep(.06,-.04,temp)+smoothstep(.88,.98,e),0.,1.)*(1.-bw));
    }
    if(alat>uIce)col=mix(col,vec3(.94,.96,1.),smoothstep(uIce,uIce+4.,alat+det*6.));
  }
  if(uPass==0){gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),water?spec:0.);return;}
  /* pass 1: object-space normal + city lights */
  vec3 t1=normalize(cross(vec3(0.,1.,0.),p)+vec3(1e-4,0.,0.));vec3 t2=normalize(cross(p,t1));
  float e=uEps;
  if(uBase>.5)gB=baseAt(p);
  float hx=height(normalize(p+t1*e)),hy=height(normalize(p+t2*e));
  float k=water?0.:uBump;
  if(uType==6)k=0.;
  vec3 n=normalize(p-(t1*(hx-h)+t2*(hy-h))/e*k*.02);
  if(uType!=9&&uType!=12&&uLights>0.&&!water){
    float pop=fbm(q*2.2+40.,4)*.5+.5;float pop2=fbm(q*7.+60.,4)*.5+.5;
    float cityness=smoothstep(.62-uLights*.5,.9-uLights*.4,pop)*smoothstep(.45,.7,pop2+uLights*.3);
    float e2=clamp((h-uSea)/(1.-uSea),0.,1.);
    cityness*=1.-smoothstep(.25,.6,e2);
    float sp=snoise(p*420.+uSeed)*.5+.5;float sp2=snoise(p*1500.)*.5+.5;
    lights=cityness*(smoothstep(.45,.8,sp)*.7+smoothstep(.6,.95,sp2)*.6);
    if(uType==7||uType==10)lights=max(lights,smoothstep(.4,.7,pop)*(.35+.65*smoothstep(.5,.9,sp2)));
    if(alat>uIce)lights=0.;
  }
  if(uWall>0.){vec3 wn=normalize(vec3(.18,.96,.2));vec3 wc=normalize(vec3(1.,.21,0.));
    float dd=abs(dot(p,wn));float span=smoothstep(cos(.5),cos(.42),dot(p,wc));
    lights=max(lights,exp(-dd*dd*90000.)*span);}
  if(uType==1&&uLights>0.){float sp=snoise(p*300.+uSeed)*.5+.5;lights=smoothstep(.93,.97,sp)*uLights;}
  gl_FragColor=vec4(n*.5+.5,clamp(lights,0.,1.));
}`;

/* ---- planet surface: samples the baked maps, lights them, adds close-up detail ---- */
const PLANET_VS=`
varying vec3 vObj;varying vec3 vNW;varying vec3 vWP;
void main(){vObj=normalize(position);vec4 wp=modelMatrix*vec4(position,1.);vWP=wp.xyz;vNW=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*wp;}`;
const PLANET_FS=`
uniform sampler2D tAlb,tNrm,tCld,tMapHi,tBase;
uniform float uBase,uMapOn,uRealm,uRStyle;uniform vec3 uRC1,uRC2,uRC3;uniform vec2 uAlbN;
uniform vec3 uSun,uSunCol,uAtmo,uLightCol,uLava,uSeed;
uniform float uAtmoK,uCloudShift,uDetail,uAmb,uHasCld,uLavaOn,uTime,uHasSea;
uniform vec3 uWaterCol,uLandCol;
uniform mat3 uRot;
varying vec3 vObj;varying vec3 vNW;varying vec3 vWP;
${GLSL_NOISE}
vec2 seamUv(vec3 d){float lon=atan(-d.z,d.x);float lat=asin(clamp(d.y,-1.,1.));
  float u1=fract(lon/6.28318530718+.5);float u2=fract(lon/6.28318530718)-.5;
  float u=fwidth(u1)<fwidth(u2)-.001?u1:u2;return vec2(u,lat/3.14159265359+.5);}
void main(){
  vec3 d=normalize(vObj);
  vec2 uv=seamUv(d);
  vec4 A=texture2D(tAlb,uv);vec4 B=texture2D(tNrm,uv);
  vec3 alb=pow(A.rgb,vec3(2.2));
  vec3 nO=normalize(B.rgb*2.-1.);
  float wat=A.a;
  if(uBase>.5){ /* built-in Earth: the full-size coastline mask is finer than the bake. Rebuild colour and
     normal from the nearest bake texels on the mask's side of the shore (joint bilateral), so coasts
     neither smear land into water nor fall back to a flat colour band (BV3) */
    bool wb=texture2D(tBase,uv).r<.5;float ws=wb?1.:0.;
    vec2 fp=uv*uAlbN-.5;vec2 ip=floor(fp);vec2 fr=fp-ip;
    vec4 sa=vec4(0.),sb=vec4(0.);float sw=0.;
    for(int k=0;k<4;k++){vec2 o=vec2(mod(float(k),2.),floor(float(k)*.5));vec2 tc=(ip+o+.5)/uAlbN;
      vec4 a=texture2D(tAlb,tc);vec4 b=texture2D(tNrm,tc);
      float wt=(mix(1.-fr.x,fr.x,o.x)*mix(1.-fr.y,fr.y,o.y)+1e-3)*(1.-abs(step(.5,a.a)-ws));
      sa+=a*wt;sb+=b*wt;sw+=wt;}
    vec4 ra=vec4(0.);float rw=0.;
    for(int k=0;k<16;k++){float an=float(k)*.785398+(k<8?0.:.3927);vec2 tc=(ip+fr+.5+vec2(cos(an),sin(an))*(k<8?2.:5.))/uAlbN;
      vec4 a=texture2D(tAlb,tc);float wt=(k<8?4.:1.)*(1.-abs(step(.5,a.a)-ws));ra+=a*wt;rw+=wt;}
    float mag=1.-smoothstep(.8,1.6,max(length(dFdx(fp)),length(dFdy(fp))));
    bool off=(A.a>=.5)!=wb;
    if(sw>1e-4){A.rgb=mix(A.rgb,sa.rgb/sw,off?1.:mag);B=mix(B,sb/sw,mag);nO=normalize(B.rgb*2.-1.);}
    else if(rw>.5)A.rgb=ra.rgb/rw;
    else A.rgb=pow(wb?uWaterCol:uLandCol,vec3(1./2.2));
    alb=pow(A.rgb,vec3(2.2));wat=ws;A.a=wat;}
  if(uDetail>.001){ /* live procedural detail: resolves past the baked 4K map as you zoom in */
    vec3 dp=d*240.+uSeed;
    float n1=snoise(dp),n2=snoise(dp*2.7+7.),n3=snoise(dp*7.3+3.),n4=snoise(dp*19.+11.);
    float fine=n1*.5+n2*.28+n3*.15+n4*.07;
    /* fractal coastlines: re-threshold the water mask with fine noise */
    if(uHasSea>.5&&A.a>.02&&A.a<.98){float w2=step(.5,A.a+fine*.42*uDetail);
      if(w2>.5&&A.a<.5)alb=uWaterCol;if(w2<.5&&A.a>=.5)alb=uLandCol*(.85+.3*n2);wat=w2;}
    if(uMapOn>.5){vec4 Hm=texture2D(tMapHi,uv);float lm=Hm.r+fine*.16*uDetail;bool wm=lm<.5||Hm.b>.55;
      if(wm&&A.a<.5)alb=uWaterCol;if(!wm&&A.a>=.5)alb=uLandCol*(.85+.3*n2);wat=wm?1.:0.;}
    if(uBase>.5){float lb=texture2D(tBase,uv).r+fine*.12*uDetail;bool wb=lb<.5;
      if(wb&&A.a<.5)alb=uWaterCol;if(!wb&&A.a>=.5)alb=uLandCol*(.85+.3*n2);wat=wb?1.:0.;}
    float land=1.-wat;
    alb*=1.+fine*.22*uDetail*land;
    vec3 g=vec3(snoise(dp*3.+1.),snoise(dp*3.+5.),snoise(dp*3.+9.))*.6+vec3(snoise(dp*9.+2.),snoise(dp*9.+6.),snoise(dp*9.+10.))*.4;
    nO=normalize(nO+(g-d*dot(g,d))*.16*uDetail*land);
    A.a=wat;
  }
  vec3 N=normalize(uRot*nO);
  vec3 Ng=normalize(vNW);
  vec3 L=normalize(uSun);vec3 V=normalize(cameraPosition-vWP);
  float ndlG=dot(Ng,L);
  float day=smoothstep(-.06,.2,ndlG);
  float diff=max(dot(N,L),0.);
  diff=mix(diff,max(ndlG,0.),.25)*day;
  float cld=0.;
  if(uHasCld>.5){vec2 cu=seamUv(d);cu.x+=uCloudShift;vec3 Lo=transpose(uRot)*L;
    cld=texture2D(tCld,vec2(cu.x+Lo.x*.004,cu.y+Lo.y*.004)).r;}
  vec3 col=alb*(uAmb+diff*uSunCol*(1.-cld*.45));
  if(A.a>.01){vec3 H=normalize(L+V);float s=pow(max(dot(normalize(Ng+(N-Ng)*.25),H),0.),70.);col+=uSunCol*s*.55*A.a*day*(1.-cld);
    col+=uAtmo*.05*A.a*day;}
  float night=1.-smoothstep(-.2,.06,ndlG);
  col+=uLightCol*B.a*night*1.6*(1.-cld*.75);
  if(uLavaOn>.5)col+=uLava*B.a*(1.3+.3*sin(uTime*1.3+d.x*40.));
  float fr=pow(1.-max(dot(Ng,V),0.),3.);
  col=mix(col,uAtmo*(.15+.85*day),clamp(fr*uAtmoK*.55,0.,1.)*smoothstep(-.35,.25,ndlG));
  col+=uAtmo*uAtmoK*.035*day;
  if(uRealm>.5&&uRealm<1.5){ /* Cognitive Realm: the subastral over the same ground */
    float pl=1.-wat;vec3 cs;
    vec3 g=d*620.;vec3 ci=floor(g);vec3 f=fract(g)-.5;vec3 hh=fract(sin(vec3(dot(ci,vec3(127.1,311.7,74.7)),dot(ci,vec3(269.5,183.3,246.1)),dot(ci,vec3(113.5,271.9,124.6))))*43758.5453);
    float sw=snoise(d*5.+vec3(uTime*.03))*.5+.5;float sw2=snoise(d*17.-vec3(uTime*.05))*.5+.5;
    if(uRStyle<.5){float r=length(f);float bead=smoothstep(.5,.28,r);vec3 bc=mix(uRC1*.18,mix(uRC1,uRC2,hh.x)*(.5+.5*hh.y),bead);bc+=vec3(1.)*pow(max(0.,1.-length(f-vec3(-.12,.14,0.))*5.),6.)*bead*.6;cs=mix(mix(uRC1*.45,uRC2*.55,sw*.6+sw2*.4),bc,clamp(uDetail*1.6,0.,1.));}
    else if(uRStyle<1.5){cs=mix(uRC1,uRC2,smoothstep(.2,.8,sw*.7+sw2*.3));}
    else if(uRStyle<2.5){float t=snoise(d*3.+vec3(uTime*.12))*.5+.5;float t2=snoise(d*9.+vec3(-uTime*.2))*.5+.5;cs=mix(uRC1,uRC2,smoothstep(.3,.7,t))*(.6+.8*t2);pl=1.;}
    else if(uRStyle<3.5){float st=sin(d.x*40.+sw*9.)*.5+.5;cs=mix(mix(uRC1,uRC2,sw),uRC3*1.6+.2,smoothstep(.6,1.,st)*.6)*(.8+.4*sw2);}
    else{cs=mix(uRC1*.25,uRC2,smoothstep(.55,.95,sw2)*.8);}
    float sheen=pow(max(0.,1.-length(f)*2.),3.)*hh.z;
    vec3 gr=uRC3*(.55+.45*(snoise(d*60.)*.5+.5))+vec3(.05)*sheen;
    vec3 base=mix(gr,cs,pl);
    float lt=.3+.7*max(dot(N,L),0.);
    col=base*lt;
    float flame=B.a*smoothstep(.55,.95,hh.x)*(.7+.3*sin(uTime*6.+hh.y*30.));
    col+=vec3(1.,.72,.38)*flame*1.4;
    col=mix(col,uRC2*.35,clamp(fr*.6,0.,1.));}
  else if(uRealm>1.5){ /* Spiritual Realm: Investiture and Connection, not a landscape */
    float n1=abs(snoise(d*4.+vec3(uTime*.05)));float n2=abs(snoise(d*11.-vec3(uTime*.08)));
    float web=pow(1.-smoothstep(0.,.08,n1),2.)+pow(1.-smoothstep(0.,.06,n2),2.)*.6;
    float edge=1.-smoothstep(.0,.25,abs((1.-wat)-.5)*2.);
    col=uRC3*.05+mix(uRC1,uRC2,smoothstep(-.5,.5,snoise(d*2.)))*web*1.2+uRC1*.08*(1.-wat)+vec3(1.,.95,.8)*edge*.12;
    col+=mix(uRC1,uRC2,.5)*fr*1.2;}
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
}`;
const CLOUD_FS=`
uniform sampler2D tCld;uniform vec3 uSun,uSunCol,uCloudCol,uAtmo;uniform float uCloudShift,uOpacity;uniform mat3 uRot;
varying vec3 vObj;varying vec3 vNW;varying vec3 vWP;
vec2 seamUv(vec3 d){float lon=atan(-d.z,d.x);float lat=asin(clamp(d.y,-1.,1.));
  float u1=fract(lon/6.28318530718+.5);float u2=fract(lon/6.28318530718)-.5;
  float u=fwidth(u1)<fwidth(u2)-.001?u1:u2;return vec2(u,lat/3.14159265359+.5);}
void main(){vec3 d=normalize(vObj);vec2 uv=seamUv(d);uv.x+=uCloudShift;
  float c=texture2D(tCld,uv).r;
  vec3 Ng=normalize(vNW);float ndl=dot(Ng,normalize(uSun));float day=smoothstep(-.12,.25,ndl);
  vec3 V=normalize(cameraPosition-vWP);float fr=pow(1.-max(dot(Ng,V),0.),2.);
  vec3 col=uCloudCol*(.025+uSunCol*max(ndl,0.)*day*.95);
  col=mix(col,uAtmo*day,fr*.35);
  gl_FragColor=vec4(col,c*uOpacity*(.25+.75*smoothstep(-.3,.1,ndl)));
  #include <tonemapping_fragment>
  #include <encodings_fragment>
}`;
const ATMO_VS=`varying vec3 vN;varying vec3 vV;varying vec3 vNW;
void main(){vN=normalize(normalMatrix*normal);vNW=normalize(mat3(modelMatrix)*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
const ATMO_FS=`uniform vec3 uC,uSun;uniform float uK,uEdge;varying vec3 vN;varying vec3 vV;varying vec3 vNW;
void main(){float d=dot(vN,vV);float a=pow(clamp(-d*uEdge,0.,1.),1.8)*(1.-pow(clamp(-d*uEdge,0.,1.),8.)*.0);
  float l=smoothstep(-.45,.5,dot(-vNW,normalize(uSun))*-1.);
  float lit=smoothstep(-.5,.45,dot(normalize(vNW),normalize(uSun)));
  vec3 c=uC*a*uK*(.1+.9*lit);gl_FragColor=vec4(c,1.);}`;
const RING_FS=`uniform vec3 uC1,uC2,uSun;uniform float uIn,uOut,uSeed;varying vec2 vUv;varying vec3 vWP;
${GLSL_NOISE}
void main(){float r=vUv.x;float b=snoise(vec3(r*60.+uSeed,uSeed,0.))*.5+.5;float b2=snoise(vec3(r*230.,uSeed*2.,1.))*.5+.5;
  float gap=smoothstep(.0,.05,abs(r-.62))*smoothstep(.0,.03,abs(r-.83));
  float a=(.25+.75*b)*(.6+.4*b2)*gap*smoothstep(0.,.06,r)*smoothstep(1.,.85,r);
  vec3 c=mix(uC1,uC2,b2);gl_FragColor=vec4(c*(.35+.65*b),a*.85);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
}`;
const RING_VS=`varying vec2 vUv;varying vec3 vWP;void main(){vUv=uv;vWP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;

/* ---- galaxy points ---- */
const GAL_VS=`attribute float aSize;attribute vec3 aCol;varying vec3 vC;varying float vA;uniform float uScale,uNear;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);float z=-mv.z;
  float raw=aSize*uScale/z;
  gl_PointSize=clamp(raw,1.,7.);
  vA=smoothstep(uNear*.3,uNear,z)*clamp(raw/1.6,.25,1.)*(1.-smoothstep(5.,40.,raw)*.9);
  vC=aCol;gl_Position=projectionMatrix*mv;}`;
const GAL_FS=`varying vec3 vC;varying float vA;uniform float uAlpha;
void main(){vec2 c=gl_PointCoord-.5;float d=dot(c,c);float a=exp(-d*14.)*vA*uAlpha;if(a<.003)discard;gl_FragColor=vec4(vC*a,a);}`;
const DUST_FS=`varying vec3 vC;varying float vA;uniform float uAlpha;
void main(){vec2 c=gl_PointCoord-.5;float d=dot(c,c);float a=exp(-d*10.)*vA*uAlpha;if(a<.003)discard;gl_FragColor=vec4(vC,a);}`;
/* farcaster / river links: a pulse travels along each segment */
const LINK_VS=`attribute float aT;attribute float aW;varying float vT;varying float vW;void main(){vT=aT;vW=aW;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const LINK_FS=`uniform vec3 uC;uniform float uTime,uA,uSpeed,uDash,uBase,uGain;varying float vT;varying float vW;
void main(){float p=fract(vT*uDash-uTime*uSpeed+vW*.37);float pulse=smoothstep(.0,.08,p)*smoothstep(.35,.08,p);
  float a=uA*(uBase+(1.-uBase)*pulse);gl_FragColor=vec4(uC*a*uGain,a);}`;

/* ===================== HELPERS ===================== */
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TAU=Math.PI*2,DEG=Math.PI/180;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function isMob(){return matchMedia("(max-width:820px), (max-height:520px) and (pointer:coarse)").matches;}
function rng(seed){let s=seed>>>0||1;return()=>{s=Math.imul(s^(s>>>15),2246822507);s=Math.imul(s^(s>>>13),3266489909);s^=s>>>16;return (s>>>0)/4294967296;};}
function hashStr(s){s=String(s);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function gauss(R){return (R()+R()+R()+R()-2)/2;}
const NUMW=["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
const ROMAN=["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV"];
const DEF_BOOK_COL=["#e0b85c","#86a6ea","#efe8da","#d24a40","#b2a898","#7cc6a2","#b88cec","#e8a948","#6ab0d0","#c8a8f0","#9ad08a","#f08a7c"];
const DEF_SIGIL='<circle cx="24" cy="24" r="17" fill="none" stroke="url(#cg)" stroke-width="1.5"/><circle cx="24" cy="24" r="10" fill="none" stroke="url(#cg)" stroke-width="1" opacity=".7"/><circle cx="24" cy="24" r="2.4" fill="url(#cg)"/>';
const ARR=x=>Array.isArray(x)?x:(x==null?[]:[x]);

/* theme key → CSS variable */
const THEME_VARS={void:"--void",deep:"--deep",panel:"--panel",accent:"--lapis",accentHi:"--lapis-hi",accentLo:"--lapis-lo",chrome:"--chrome",ember:"--ember",amber:"--amber",
  text:"--text",muted:"--muted",faint:"--faint",line:"--line",lineStrong:"--line-strong",fontDisplay:"--f-display",fontTitle:"--f-title",fontBody:"--f-body",fontHud:"--f-hud",
  chromeGrad:"--chromegrad",panelRgb:"--panel-rgb",panelRgb2:"--panel-rgb2",insetRgb:"--inset-rgb",btnRgb:"--btn-rgb",ink:"--ink",glowRgb:"--glow-rgb",hiRgb:"--hi-rgb",
  swRgb:"--sw-rgb",pipRgb:"--pip-rgb",title:"--title",title2:"--title2",title3:"--title3",shadeRgb:"--shade-rgb",tip1:"--tip1",tip2:"--tip2",voidRgb:"--void-rgb",
  codexRgb:"--codex-rgb",splashGlow:"--splash-glow",brandSpacing:"--brand-ls"};

/* ===================== PACK NORMALISATION ===================== */
function normalise(P){
  if(!P||typeof P!=="object")throw new Error("No atlas pack was loaded.");
  const meta=Object.assign({title:"Atlas"},P.meta||{});meta.series=meta.series||meta.title;
  const theme=Object.assign({},P.theme||{});
  const mode=(P.spoilers&&P.spoilers.mode)==="single"?"single":"cumulative";
  const books={};const src=P.books&&Object.keys(P.books).length?P.books:{1:{title:meta.series}};
  Object.keys(src).map(Number).filter(k=>k>=1&&isFinite(k)).sort((a,b)=>a-b).forEach(k=>{const b=Object.assign({},src[k]);
    b.n=b.n||ROMAN[k]||String(k);b.title=b.title||("Book "+b.n);b.c=b.c||DEF_BOOK_COL[(k-1)%DEF_BOOK_COL.length];books[k]=b;});
  const bookIds=Object.keys(books).map(Number);
  const worlds=ARR(P.worlds).filter(w=>w&&w.id!=null).map(w=>{w.id=String(w.id);w.name=w.name||w.id;w.group=w.group||"other";
    w.books=ARR(w.books).map(Number).filter(n=>books[n]);w.blurb=w.blurb||"";if(!w.gfx)w.gfx={type:"terran"};w.sites=ARR(w.sites).filter(s=>s&&s.id!=null);return w;});
  if(!worlds.length)throw new Error("This pack has no worlds.");
  const ids=new Set(worlds.map(w=>w.id));
  const events=ARR(P.events).filter(e=>e&&ids.has(e.world)&&books[e.book]).map((e,i)=>{if(e.id==null)e.id="ev"+i;e.id=String(e.id);e.title=e.title||"";e.text=e.text||"";return e;});
  let groups=ARR(P.groups).filter(g=>g&&g.id).map(g=>Object.assign({},g,{name:g.name||g.id}));
  worlds.forEach(w=>{if(!groups.some(g=>g.id===w.group))groups.push({id:w.group,name:w.group==="other"?"Other":w.group.charAt(0).toUpperCase()+w.group.slice(1)});});
  const G=Object.assign({},P.galaxy||{});
  const ui=Object.assign({},P.ui||{});
  ui.homeButton=ui.homeButton||"Home";ui.homeAction=ui.homeAction||("Fly to "+ui.homeButton.toLowerCase());ui.homeLink=ui.homeLink||ui.homeButton;ui.homeCrumb=ui.homeCrumb||ui.homeButton;ui.galaxyCrumb=ui.galaxyCrumb||"Milky Way";
  ui.indexTitle=ui.indexTitle||("Worlds of "+meta.series);ui.crumbGroups=ui.crumbGroups!==false;ui.galaxyButton=ui.galaxyButton||"Galaxy";
  ui.chronTitle=ui.chronTitle||"THE CHRONICLE";ui.codexTitle=ui.codexTitle||"CODEX";ui.showCredits=ui.showCredits!==false;ui.backHref=ui.backHref||"../";ui.backLabel=ui.backLabel||"Gravity Lab";ui.evCount=ui.evCount||"";
  const nW=bookIds.length<=12?NUMW[bookIds.length]:String(bookIds.length);
  if(ui.bookLabel==null)ui.bookLabel=mode==="cumulative"?"Reading":"";
  ui.allTitle=ui.allTitle||(mode==="cumulative"?"All "+nW+" books, with spoilers":"All "+nW+" books");
  ui.booksAria=ui.booksAria||(mode==="cumulative"?"The book you are reading through":"Filter by book");
  ui.hints=Object.assign(mode==="cumulative"?
    {galaxy:"Drag to turn · scroll to zoom · right-drag or shift-drag to pan · pick the book you are reading above",galaxyMob:"Drag to turn · pinch to zoom · tap a world · pick your book above"}:
    {galaxy:"Drag to turn · scroll to zoom · right-drag or shift-drag to pan · click a world",galaxyMob:"Drag to turn · pinch to zoom · tap a world"},
    {world:"Drag to turn the world · scroll to zoom in close · Esc returns to the galaxy",worldMob:"Drag to turn the world · pinch to zoom · tap a place",
     place:"Drag to look around · scroll to zoom · right-drag to move · click a landmark · Esc returns to the world",placeMob:"Drag to look around · pinch to zoom · two fingers to move · tap a landmark"},ui.hints||{});
  if(ui.go===undefined){const m=worlds.find(w=>w.major)||worlds[0];ui.go={id:m.id,label:"Go to "+m.name};}
  if(ui.go&&!ids.has(ui.go.id))ui.go=null;
  const codex=ARR(P.codex).filter(t=>t&&t.id).map(t=>({id:t.id,t:t.title||t.id,list:ARR(t.list).filter(x=>x&&x.name)}));
  /* EC-1 (PACK_FORMAT 6.1): pack-declared starting gate and optional "All" */
  const gate=window.AtlasGate?window.AtlasGate.normSpoilers(P.spoilers,bookIds):{start:0,all:true,guard:false};
  /* independent works (PACK_FORMAT 6.2): cumulative packs only; never all books, and the start stays in the sequence */
  let indep=mode==="cumulative"?[...new Set(ARR(P.spoilers&&P.spoilers.independent).map(Number).filter(b=>books[b]))]:[];
  if(indep.length>=bookIds.length)indep=[];
  const seqIds=bookIds.filter(b=>!indep.includes(b));
  if(indep.includes(gate.start))gate.start=Math.min(...seqIds);
  return {raw:P,id:P.id||"atlas",gate,meta,theme,mode,books,bookIds,indep,seqIds,worlds,events,groups,G,ui,codex,intro:P.intro||{},legend:P.legend,hooks:P.hooks||{},
    spoil:Object.assign({dimLabel:mode==="cumulative"?.4:.35,dimMarker:mode==="cumulative"?.2:.15},P.spoilers||{})};
}

/* ===================== PAGE SHELL ===================== */
/* R0 dormancy gate: enterable places (PACK_FORMAT 22) and the Chronicle tour stay switched off unless the pack opts
   in with a top-level `places` object. No shipped pack does yet, so every atlas behaves as before; the infrastructure
   ships dormant for a later, separately reviewed content slice. With the gate off, a `view=place` link is read as main
   reads it (an unknown view), so stale place links land exactly where they did before. */
/* PACK_FORMAT 22 opt-in (R0): enterable places, the Tour button and view=place links exist only for a pack whose
   top-level `places` is a plain object. `places:{}` turns them on; its keys are scene defaults passed to
   AtlasPlaces.enter (`defaults`). A missing key, null, an array, a boolean, a number or a string leaves the feature
   off (dormant, like main); tests/atlas-pack-validator.mjs reports any such non-object value as an error. */
function placesOn(raw){return !!(raw&&raw.places&&typeof raw.places==="object"&&!Array.isArray(raw.places));}
function buildShell(K){
  const M=K.meta,T=K.theme,U=K.ui;
  document.title=M.title;
  const root=document.documentElement;Object.keys(THEME_VARS).forEach(k=>{if(T[k]!=null)root.style.setProperty(THEME_VARS[k],String(T[k]));});
  let css=":root{"+K.bookIds.map(b=>"--b"+b+":"+K.books[b].c).join(";")+"}\n";
  K.bookIds.forEach(b=>{css+=".bk"+b+"{background:var(--b"+b+")"+(K.books[b].ink?";color:"+K.books[b].ink:"")+"}\n";});
  const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  const stops=T.chromeStops||[[0,"#fff7e2"],[.45,"#e8cd8a"],[.68,"#9a7432"],[1,"#f4e2b2"]];
  const defs='<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">'+stops.map(s=>'<stop offset="'+s[0]+'" stop-color="'+s[1]+'"/>').join("")+'</linearGradient></defs>';
  const sig=T.sigil||DEF_SIGIL,ssig=T.splashSigil||sig;const TT=M.title.toUpperCase();
  /* chapter selector (timeline checkpoint 25): only a cumulative pack with a book that declares `chapters` */
  const chapterSelHTML=K=>{const T=window.AtlasTimeline;
    if(K.mode!=="cumulative"||!T||!T.chapterCount||!K.bookIds.some(b=>T.chapterCount(K.books,b)))return "";
    return '<label class="chsel" id="chapterWrap" hidden><span class="seglbl">Chapter</span>'+
      '<select id="chapterSel" aria-label="Read through chapter of the selected book"></select></label>';};
  /* timeline adapter for this pack (timeline.js adapterFor): tree packs and the Standard Works pack; null = no Timeline button */
  const TLA=window.AtlasTimeline&&window.AtlasTimelineView?window.AtlasTimeline.adapterFor(K.raw):null;
  const BOOK_PICK=!!(window.AtlasLayers&&window.AtlasLayers.usePicker(K.bookIds,U));
  const app=document.createElement("div");app.id="app";if(!U.showCredits)app.classList.add("nocredits");if(U.wrapBooks===true||(U.wrapBooks!==false&&K.bookIds.length>3))app.classList.add("manybooks");if(K.bookIds.length<=1)app.classList.add("onebook");
  /* #labels follows the top bar and side panels in the DOM so keyboard focus reaches those controls before the
     tabbable on-globe site labels. Stacking is by z-index (#labels is 3), so paint order is unchanged. */
  app.innerHTML=
'<canvas id="c" aria-label="'+esc(M.canvasLabel||("Three-dimensional map of the Milky Way and the worlds of "+M.series))+'"></canvas>'+
'<div class="vignette"></div><div id="fade"></div>'+
'<header class="top"><a class="gl-home" href="'+esc(U.backHref)+'" title="Back to the Gravity Lab sandbox"><span aria-hidden="true">←</span> '+esc(U.backLabel)+'</a><div class="brand"><svg class="sigil" viewBox="0 0 48 48" aria-hidden="true">'+defs+sig+'</svg>'+
  '<div><h1 class="chrome'+(String(TT).length>26?" long":"")+'">'+esc(TT)+'</h1><p>'+(M.tagline||"")+'</p></div></div>'+
 '<div class="controls"><button class="btn" id="idxBtn" aria-expanded="false" aria-controls="index">Worlds</button>'+
  (U.bookLabel?'<span class="seglbl">'+esc(U.bookLabel)+'</span>':"")+
  '<div class="seg'+(BOOK_PICK?" picker":"")+'" id="books" role="group" aria-label="'+esc(U.booksAria)+'">'+(K.gate.all?'<button data-b="0" aria-pressed="true" title="'+esc(U.allTitle)+'">All</button>':'')+
  K.seqIds.map(b=>'<button data-b="'+b+'" aria-pressed="false" title="'+esc(K.books[b].title+(K.books[b].y?" ("+K.books[b].y+")":""))+'">'+esc(K.books[b].n)+'</button>').join("")+
  (BOOK_PICK?window.AtlasLayers.renderBookPicker(K.books,K.seqIds,{label:U.booksAria,all:K.gate.all,allLabel:U.pickerAll||"All",prevLabel:U.pickerPrev,nextLabel:U.pickerNext}):"")+'</div>'+
  (K.indep.length?'<span class="seglbl">'+esc(U.alsoLabel||"Also")+'</span><div class="seg" id="also" role="group" aria-label="'+esc(U.alsoAria||"Independent works you have also read")+'">'+
    K.indep.map(b=>'<button data-x="'+b+'" aria-pressed="false" title="'+esc(K.books[b].title+(K.books[b].y?" ("+K.books[b].y+")":""))+'">'+esc(K.books[b].n)+'</button>').join("")+'</div>':"")+
  chapterSelHTML(K)+
  '<button class="btn" id="galBtn">'+esc(U.galaxyButton)+'</button><button class="btn" id="webBtn">'+esc(U.homeButton)+'</button>'+
  '<button class="btn" id="cxBtn"'+(K.codex.length?"":" hidden")+'>Codex</button>'+
  (K.raw.tree?'<button class="btn" id="trBtn" aria-haspopup="dialog">'+esc(K.raw.tree.button||"Tree")+'</button>':"")+
  (TLA?'<button class="btn" id="tlBtn" aria-haspopup="dialog">Timeline</button>':"")+'</div></header>'+
'<nav id="crumbs" aria-label="Location"></nav>'+
'<button class="btn" id="skyBtn" aria-pressed="false" title="Hide the panels to see the sky" hidden>Sky</button>'+
'<button class="btn ctl-more" id="ctlMoreL" tabindex="-1" aria-label="Scroll the header controls back" title="Scroll the header controls back">‹</button>'+
'<button class="btn ctl-more" id="ctlMoreR" tabindex="-1" aria-label="Show more header controls" title="More header controls">›</button>'+
(K.raw.realms?'<div class="seg" id="realms" role="group" aria-label="Realm">'+["physical","cognitive","spiritual"].filter(r=>r==="physical"||K.raw.realms[r]).map(r=>{const R=K.raw.realms[r]||{};
  return '<button data-r="'+r+'" aria-pressed="'+(r==="physical")+'" title="'+esc(R.tip||"")+'">'+esc(R.label||(r.charAt(0).toUpperCase()+r.slice(1)))+'</button>';}).join("")+'</div>':"")+
(K.raw.layers||K.raw.timeline?'<div id="filters"'+(K.raw.realms?' class="withrealms"':'')+'></div>':"")+
'<aside class="panel" id="index" aria-label="Worlds"></aside><aside class="panel" id="dossier" aria-label="Details"></aside><div id="labels"></div><div id="announce" class="sr-only" aria-live="polite"></div>'+
'<div id="navhint"></div><div id="tourBox" class="panel" hidden role="region" aria-label="Tour of the Chronicle"><p class="eyebrow" id="tourE"></p><h3 id="tourT"></h3><p id="tourX"></p>'+
  '<div class="tb"><button class="btn" data-tour="prev" aria-label="Previous event">‹</button><button class="btn" data-tour="pause">Pause</button><button class="btn" data-tour="next" aria-label="Next event">›</button><span id="tourN"></span><button class="btn" data-tour="stop">End tour</button></div></div><div id="bake" hidden>Charting surface<b><i></i></b></div><div id="tip" hidden></div>'+
'<section id="chron" aria-label="The Chronicle"><div class="chron-head"><h2 id="chronT">'+esc(U.chronTitle)+'</h2>'+(placesOn(K.raw)?'<button class="btn" id="tourBtn" title="Play the Chronicle: travel to each event in turn">▶ Tour</button>':"")+'<span class="hint" id="legend"></span>'+
  '<span class="credits">'+(M.credits||"")+' '+esc(fanNotice(M))+'</span></div><div id="track"></div></section>'+
'<div id="codex" hidden><div class="panel" role="dialog" aria-modal="true" aria-labelledby="cxT"><div class="cx-head"><h2 id="cxT" class="chrome">'+esc(U.codexTitle)+'</h2><span id="cxNote"></span>'+
  '<div class="cx-tabs" id="cxTabs"></div><select class="cx-pick" id="cxPick" aria-label="Codex section"></select><button class="btn" id="cxClose">Close</button></div><div class="cx-body" id="cxBody"></div></div></div>'+
(K.raw.tree?'<div id="tree" hidden></div>':"")+(TLA?'<div id="timeline" hidden></div>':"")+
'<div id="splash"><div><svg width="'+(T.splashSize||78)+'" height="'+(T.splashSize||78)+'" viewBox="0 0 48 48" aria-hidden="true">'+ssig+'</svg><h1 class="chrome">'+esc(TT)+'</h1>'+
  (M.splash?'<p>'+esc(M.splash)+'</p>':"")+'<div class="ld" id="splashLd">Charting the galaxy</div></div></div>';
  document.body.appendChild(app);
}

/* Fan-work notice shown in the credits and the About panel of every pack (meta.notice overrides it). */
function fanNotice(M){if(M.notice)return M.notice;
  return "Unofficial fan project for personal, non-commercial use. "+(M.series||"This series")+" and related names are the property of "+(M.author||"their author")+
    " and "+(M.publisher||"the publishers")+". Maps and positions are schematic reconstructions.";}
/* A world with no solid surface (a star): drawn and selectable in the galaxy, but there is nothing to descend to. */
function noSurface(w){return !!(w&&(w.noSurface||(w.gfx&&w.gfx.type==="star")));}

/* ===================== ENGINE ===================== */
let STARTED=false;
function start(pack){
  if(STARTED)throw new Error("AtlasEngine.start may only be called once per page.");STARTED=true;
  /* EC-2/EC-3 (PACK_FORMAT 22): a world-only pack with no coordinates is drawn by cards.js, not the galaxy */
  if(pack&&pack.layout==="cards"){if(!window.AtlasCards)throw new Error("cards.js is not loaded.");return window.AtlasCards.start(pack);}
  const K=normalise(pack);buildShell(K);
  const BOOKS=K.books,BOOK_IDS=K.bookIds,WORLDS=K.worlds,EVENTS=K.events,G=K.G,UI=K.ui,CUM=K.mode==="cumulative";
  const GROUP_BY={};K.groups.forEach(g=>GROUP_BY[g.id]=g);
  const GROUP_NAME=g=>{const gr=GROUP_BY[g];if(!gr)return "";if(!gr.eras)return gr.name||"";let v=gr.name;const cur=S.book||99;Object.keys(gr.eras).map(Number).sort((a,b)=>a-b).forEach(k=>{if(eraOn(k,cur)&&gr.eras[k]&&gr.eras[k].name)v=gr.eras[k].name;});return v||"";};
  let MOB=isMob();
  /* budgets fixed at start-up: phones and coarse pointers get the light versions even if the window later grows */
  const SMALL=MOB||matchMedia("(pointer:coarse)").matches;
  const LOWMEM=(navigator.deviceMemory||8)<4;
  const C=h=>new THREE.Color(h);
  const CL=h=>new THREE.Color(h).convertSRGBToLinear();

/* ===================== RENDERER ===================== */
const canvas=$("#c");
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,SMALL?1.6:2));
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.0;
renderer.setClearColor(0x04050b,1);
const MAXTEX=renderer.capabilities.maxTextureSize||4096;
const ANISO=Math.min(8,renderer.capabilities.getMaxAnisotropy());
/* surface bake size: 4096 on desktop, 2048 on phones and tablets, 1024 on low-memory devices (each bake holds
   albedo + normal targets, so 4096 costs ~90 MB of GPU memory, enough to get an iOS tab killed) */
/* T5-1: a software rasteriser (SwiftShader, llvmpipe, Microsoft Basic Render) shades the bake roughly a
   thousand times slower than a GPU, so it gets the light 1024 surface and 2048 maps instead of a minute-long bake */
const SOFTGL=(()=>{
  try{
    const gl=renderer.getContext();const ext=gl.getExtension("WEBGL_debug_renderer_info");
    const name=ext?String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)):"";
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  }catch(e){return false;}
})();
const LIGHT=LOWMEM||SOFTGL;
const HD=window.__HD||Math.min(LIGHT?1024:SMALL?2048:4096,MAXTEX);

/* ===================== SPACE COORDINATES =====================
   Scene units: 1 unit = 100 light-years. Galactic centre at the origin, the disc in the XZ plane.
   Pack map coordinates are kly: scene = (x*10, h*10+.2, y*10). Sol comes from galaxy.sol.
   Local space may be drawn around Sol with a logarithmic radius (dispR) so worlds 6 ly and
   6,000 ly away are both readable. */
const solMap=G.sol||[0,27.14];
const SOL=new THREE.Vector3(solMap[0]*10,0.2,solMap[1]*10);
const MIRROR=!!G.mirrorGal;
const EQ2GAL=[[-0.0548755604,-0.8734370902,-0.4838350155],[0.4941094279,-0.4448296300,0.7469822445],[-0.8676661490,-0.1980763734,0.4559837762]];
function radecToScene(ra,dec){const a=ra*DEG,d=dec*DEG;const e=[Math.cos(d)*Math.cos(a),Math.cos(d)*Math.sin(a),Math.sin(d)];
  const g=EQ2GAL.map(r=>r[0]*e[0]+r[1]*e[1]+r[2]*e[2]);return new THREE.Vector3(g[1],g[2],-g[0]).normalize();}
function lbToScene(l,b){l*=DEG;b*=DEG;return new THREE.Vector3(Math.cos(b)*Math.sin(l),Math.sin(b),-Math.cos(b)*Math.cos(l)).normalize();}
const mir=v=>{if(MIRROR)v.x=-v.x;return v;};
const dispR=ly=>3.0*Math.log(1+ly/6);
const MAPPOS=(x,y,h)=>new THREE.Vector3(x*10,(h||0)*10+.2,y*10);
const SECTORS=G.sectors||{};
const WORLD_BY={};
function worldPosition(w,depth){
  if(w.pos3)return new THREE.Vector3(+w.pos3[0]||0,+w.pos3[1]||0,+w.pos3[2]||0);
  if(w.map)return MAPPOS(+w.map[0]||0,+w.map[1]||0,w.map[2]);
  if(w.gal){const d=mir(lbToScene(w.gal.l,w.gal.b));return SOL.clone().add(d.multiplyScalar((w.gal.ly||0)/100));}
  if(w.at&&WORLD_BY[w.at.of]&&(depth||0)<8){const base=WORLD_BY[w.at.of];const p=worldPosition(base,(depth||0)+1).clone();const R=rng(hashStr(w.id));p.add(new THREE.Vector3(R()-.5,(R()-.5)*.5,R()-.5).multiplyScalar(w.at.spread||1.2));return p;}
  let dir=null;
  if(w.star&&w.star.ra!=null)dir=mir(radecToScene(w.star.ra,w.star.dec||0));
  else if(w.dir)dir=mir(lbToScene(w.dir.l||0,w.dir.b||0));
  else if(SECTORS[w.group]){const R=rng(hashStr(w.id));const sec=SECTORS[w.group];const l=(sec.l||0)+(R()-.5)*(sec.dl||0),b=(sec.b||0)+(R()-.5)*(sec.db||0);dir=mir(lbToScene(l,b));}
  if(!dir)return SOL.clone();
  const ly=(w.star&&w.star.ly)||w.ly||(G.groupLy&&G.groupLy[w.group])||G.defaultLy||300;
  return SOL.clone().add(dir.multiplyScalar(dispR(ly)));
}

/* ===================== SCENES & CAMERAS ===================== */
const gal=new THREE.Scene();
const camG=new THREE.PerspectiveCamera(50,1,.05,60000);
const wsc=new THREE.Scene();
const camW=new THREE.PerspectiveCamera(36,1,.005,4000);

/* ---------- the Milky Way ---------- */
const galMat=new THREE.ShaderMaterial({vertexShader:GAL_VS,fragmentShader:GAL_FS,uniforms:{uScale:{value:300},uNear:{value:6},uAlpha:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
const dustMat=new THREE.ShaderMaterial({vertexShader:GAL_VS,fragmentShader:DUST_FS,uniforms:{uScale:{value:300},uNear:{value:6},uAlpha:{value:.55}},transparent:true,depthWrite:false,blending:THREE.NormalBlending});
function pointsGeo(pos,col,size){const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setAttribute("aCol",new THREE.BufferAttribute(col,3));g.setAttribute("aSize",new THREE.BufferAttribute(size,1));return g;}
/* arms: log spirals; `a` is the arm's angle at r=40 units */
const ARMS=(ARR(G.arms).length?ARR(G.arms):[{a:0,name:"Perseus Arm"},{a:Math.PI/2,name:"Norma Arm"},{a:Math.PI,name:"Scutum–Centaurus Arm"},{a:Math.PI*1.5,name:"Sagittarius Arm"}]).map(a=>({a:+a.a||0,name:a.name||""}));
const PITCH=Math.tan((G.pitch||12.5)*DEG);
function armAngle(r,a0){return a0+Math.log(r/40)/PITCH;}
const SAT={core:new THREE.Vector3()};
function buildGalaxy(){
  const N=MOB?70000:150000;const R=rng(G.seed||1977);
  const pos=new Float32Array(N*3),col=new Float32Array(N*3),siz=new Float32Array(N);
  const cOld=[1,.82,.58],cMid=[1,.93,.82],cYoung=[.62,.75,1],cHII=[1,.45,.62];
  for(let i=0;i<N;i++){let x,y,z,c,s;const k=R();
    if(k<.2){ /* bulge + bar */
      const r=Math.abs(gauss(R))*34;const th=R()*TAU;const ph=Math.acos(R()*2-1);
      x=r*Math.sin(ph)*Math.cos(th)*1.0;z=r*Math.sin(ph)*Math.sin(th)*.6;y=r*Math.cos(ph)*.55;
      if(R()<.4){const bl=gauss(R)*55;x+=bl*Math.cos(.45);z+=bl*Math.sin(.45);y*=.6;}
      c=cOld;s=1.6+R()*2.2;
    }else if(k<.8){ /* spiral arms */
      const arm=ARMS[(R()*ARMS.length)|0];const r=42+Math.pow(R(),.85)*430;
      const th=armAngle(r,arm.a)+gauss(R)*(.3+r/1600)+Math.sin(r*.05+arm.a*3)*.12;
      const rr=r*(1+gauss(R)*.06);x=Math.sin(th)*rr;z=Math.cos(th)*rr;y=gauss(R)*(3+r*.012);
      const yb=R();c=yb<.55?cYoung:yb<.9?cMid:cOld;s=1.1+R()*2.4;
      if(R()<.035){c=cHII;s=3+R()*4;}
    }else{ /* thin disc between the arms */
      const r=30+Math.pow(R(),.7)*480;const th=R()*TAU;x=Math.sin(th)*r;z=Math.cos(th)*r;y=gauss(R)*(4+r*.01);c=R()<.6?cMid:cOld;s=.9+R()*1.6;}
    const b=.55+R()*.5;pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;col[i*3]=c[0]*b;col[i*3+1]=c[1]*b;col[i*3+2]=c[2]*b;siz[i]=s;}
  gal.add(new THREE.Points(pointsGeo(pos,col,siz),galMat));
  /* optional spur: a short bridge of young stars (e.g. the Spur of Orion) */
  if(G.spur){const sp0=G.spur;const NS=MOB?(sp0.nMob||Math.round((sp0.n||5500)*2500/5500)):(sp0.n||5500);const rad=(sp0.r||27.1)*10,span=sp0.span||.8;
   const sp=new Float32Array(NS*3),sc=new Float32Array(NS*3),ss=new Float32Array(NS);
   for(let i=0;i<NS;i++){const th=(R()-.5)*span;const r=rad*Math.exp(PITCH*th*.6)*(1+gauss(R)*.05);const x=Math.sin(th)*r,z=Math.cos(th)*r;
     sp[i*3]=x;sp[i*3+1]=gauss(R)*3;sp[i*3+2]=z;const c=R()<.6?[.66,.78,1]:[1,.93,.82];const b=.22+R()*.33;sc.set([c[0]*b,c[1]*b,c[2]*b],i*3);ss[i]=.8+R()*1.6;}
   gal.add(new THREE.Points(pointsGeo(sp,sc,ss),galMat));}
  /* dust lanes trace the inner edge of each arm */
  const ND=MOB?9000:22000;const dp=new Float32Array(ND*3),dc=new Float32Array(ND*3),ds=new Float32Array(ND);
  for(let i=0;i<ND;i++){const arm=ARMS[(R()*ARMS.length)|0];const r=50+Math.pow(R(),.9)*380;const th=armAngle(r,arm.a)-.1+gauss(R)*.09+Math.sin(r*.05+arm.a*3)*.12;
    dp[i*3]=Math.sin(th)*r;dp[i*3+1]=gauss(R)*2;dp[i*3+2]=Math.cos(th)*r;const v=.04+R()*.04;dc[i*3]=v*1.2;dc[i*3+1]=v*.9;dc[i*3+2]=v*.7;ds[i]=5+R()*7;}
  gal.add(new THREE.Points(pointsGeo(dp,dc,ds),dustMat));
  /* satellite galaxies (always at their true positions) */
  [{l:280.5,b:-32.9,d:1600,n:MOB?5000:11000,r:40,name:"lmc"},{l:302.8,b:-44.3,d:2000,n:MOB?2200:5000,r:22,name:"smc"}].forEach(sg=>{
    const ctr=SOL.clone().add(lbToScene(sg.l,sg.b).multiplyScalar(sg.d));const p=new Float32Array(sg.n*3),c=new Float32Array(sg.n*3),s=new Float32Array(sg.n);
    for(let i=0;i<sg.n;i++){const bar=R()<.5;const v=new THREE.Vector3(gauss(R)*sg.r*(bar?1.4:1),gauss(R)*sg.r*.35,gauss(R)*sg.r*(bar?.45:1));
      p[i*3]=ctr.x+v.x;p[i*3+1]=ctr.y+v.y;p[i*3+2]=ctr.z+v.z;const yb=R()<.5;const b=.5+R()*.5;c[i*3]=(yb?.7:1)*b;c[i*3+1]=(yb?.8:.9)*b;c[i*3+2]=(yb?1:.8)*b;s[i]=1.4+R()*2.4;}
    if(G.satellites!==false)gal.add(new THREE.Points(pointsGeo(p,c,s),galMat));SAT[sg.name]=ctr;});
  /* core glow */
  const core=glowSprite(glowTex([[0,"rgba(255,236,200,1)"],[.15,"rgba(255,200,140,.55)"],[.45,"rgba(200,120,80,.12)"],[1,"rgba(0,0,0,0)"]]),220,.75);gal.add(core);
  /* faint stars on the sky in every direction */
  skyStars(gal,MOB?2500:5000,30000,1.3);
  const and=glowSprite(glowTex([[0,"rgba(255,240,220,.9)"],[.3,"rgba(200,190,255,.25)"],[1,"rgba(0,0,0,0)"]]),900,.8);
  and.position.copy(lbToScene(121.2,-21.6).multiplyScalar(25000).add(SOL));and.scale.set(1400,520,1);and.material.rotation=.6;if(G.satellites!==false)gal.add(and);SAT.andromeda=and.position.clone();
}
function glowTex(stops){const cv=document.createElement("canvas");cv.width=cv.height=128;const g=cv.getContext("2d");const gr=g.createRadialGradient(64,64,0,64,64,64);
  stops.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;return t;}
function glowSprite(tex,scale,op){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:op==null?1:op}));s.scale.set(scale,scale,1);return s;}
function skyStars(scene,n,r,size){const g=new THREE.BufferGeometry();const p=new Float32Array(n*3),c=new Float32Array(n*3);const R=rng(n+3);
  for(let i=0;i<n;i++){const u=R()*2-1,t=R()*TAU,s=Math.sqrt(1-u*u);p[i*3]=s*Math.cos(t)*r;p[i*3+1]=u*r;p[i*3+2]=s*Math.sin(t)*r;
    const w=Math.pow(R(),2.4)*.85+.08,warm=R()<.3;c[i*3]=w;c[i*3+1]=w*(warm?.84:.95);c[i*3+2]=w*(warm?.7:1);}
  g.setAttribute("position",new THREE.BufferAttribute(p,3));g.setAttribute("color",new THREE.BufferAttribute(c,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({size,sizeAttenuation:false,vertexColors:true,transparent:true,depthWrite:false}));pts.frustumCulled=false;scene.add(pts);return pts;}
const GLOW_W=glowTex([[0,"rgba(255,255,255,1)"],[.18,"rgba(220,232,255,.55)"],[.5,"rgba(120,160,255,.1)"],[1,"rgba(0,0,0,0)"]]);
const GLOW_R=glowTex([[0,"rgba(255,230,210,1)"],[.2,"rgba(255,90,50,.55)"],[.55,"rgba(160,30,10,.12)"],[1,"rgba(0,0,0,0)"]]);
const RING_T=(function(){const cv=document.createElement("canvas");cv.width=cv.height=128;const g=cv.getContext("2d");g.strokeStyle="#fff";g.lineWidth=5;g.beginPath();g.arc(64,64,52,0,TAU);g.stroke();
  g.lineWidth=2;for(let i=0;i<4;i++){const a=i*Math.PI/2;g.beginPath();g.moveTo(64+Math.cos(a)*40,64+Math.sin(a)*40);g.lineTo(64+Math.cos(a)*30,64+Math.sin(a)*30);g.stroke();}return new THREE.CanvasTexture(cv);})();

/* point specs (PACK_FORMAT 14.4) */
function resolvePoint(p){let v=null;
  if(p==null)return null;
  if(typeof p==="string"){const w=WORLD_BY[p];return w?w.pos.clone():null;}
  if(p.world!=null){const w=WORLD_BY[p.world];v=w?w.pos.clone():null;}
  else if(p.map)v=MAPPOS(+p.map[0]||0,+p.map[1]||0,p.map[2]);
  else if(p.xyz)v=new THREE.Vector3(+p.xyz[0]||0,+p.xyz[1]||0,+p.xyz[2]||0);
  else if(p.sol)v=SOL.clone().add(new THREE.Vector3(+p.sol[0]||0,+p.sol[1]||0,+p.sol[2]||0));
  else if(p.gal){const g=Array.isArray(p.gal)?{l:p.gal[0],b:p.gal[1],ly:p.gal[2]}:p.gal;v=SOL.clone().add(mir(lbToScene(g.l||0,g.b||0)).multiplyScalar((g.ly||0)/100));}
  else if(p.lb)v=SOL.clone().add(mir(lbToScene(+p.lb[0]||0,+p.lb[1]||0)).multiplyScalar(dispR(p.ly||G.defaultLy||300)));
  else if(p.sat){v=SAT[p.sat]?SAT[p.sat].clone():null;}
  else if(p.arm!=null){const arm=typeof p.arm==="number"?ARMS[p.arm]:ARMS.find(a=>a.name===p.arm);if(arm){const r=(p.r||30)*10;const th=armAngle(r,arm.a);v=new THREE.Vector3(Math.sin(th)*r,0,Math.cos(th)*r);}}
  if(v&&p.off)v.add(new THREE.Vector3(+p.off[0]||0,+p.off[1]||0,+p.off[2]||0));
  return v;}

/* ===================== WORLD MARKERS IN THE GALAXY ===================== */
const GMARK={};const GLOWS=[];
const linkMats=[];
const LK=Object.assign({base:.28,gain:1,curveMax:2.4},G.link||{});
function linkMaterial(color,a,speed,dash){const m=new THREE.ShaderMaterial({vertexShader:LINK_VS,fragmentShader:LINK_FS,uniforms:{uC:{value:CL(color)},uTime:{value:0},uA:{value:a},uSpeed:{value:speed},uDash:{value:dash},uBase:{value:LK.base},uGain:{value:LK.gain}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});linkMats.push(m);return m;}
function linkLines(pairs,mat,curve){const P=[],T=[],W=[];
  pairs.forEach((pr,k)=>{const a=pr[0],b=pr[1];const seg=curve?24:1;const mid=a.clone().add(b).multiplyScalar(.5);
    if(curve){const off=new THREE.Vector3().subVectors(b,a);mid.y+=Math.min(off.length()*curve,LK.curveMax);}
    let prev=a.clone();for(let i=1;i<=seg;i++){const t=i/seg;let p;
      if(curve){const u=1-t;p=new THREE.Vector3(u*u*a.x+2*u*t*mid.x+t*t*b.x,u*u*a.y+2*u*t*mid.y+t*t*b.y,u*u*a.z+2*u*t*mid.z+t*t*b.z);}else p=b.clone();
      P.push(prev.x,prev.y,prev.z,p.x,p.y,p.z);T.push((i-1)/seg,t);W.push(k,k);prev=p;}});
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("aT",new THREE.Float32BufferAttribute(T,1));g.setAttribute("aW",new THREE.Float32BufferAttribute(W,1));
  const l=new THREE.LineSegments(g,mat);l.frustumCulled=false;gal.add(l);return l;}

const TERR=[];
function buildTerritories(){const tex=glowTex([[0,"rgba(255,255,255,1)"],[.5,"rgba(255,255,255,.6)"],[1,"rgba(255,255,255,0)"]]);
  ARR(G.territories).forEach(t=>{if(!t||!t.at)return;const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex,color:CL(t.c||"#ffffff"),transparent:true,opacity:t.a==null?.12:t.a,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
    m.rotation.x=-Math.PI/2;m.position.copy(MAPPOS(t.at[0],t.at[1],t.h));m.position.y-=.6;m.scale.set((t.r||5)*20*(t.sx||1),(t.r||5)*20*(t.sy||1),1);m.renderOrder=-1;gal.add(m);m.userData.gate=(t.book!=null||t.first!=null||t.books)?{books:t.books,first:t.first!=null?t.first:t.book}:null;TERR.push(m);});}
let markerPts,markerMat,selRing,hoverRing;const LINKS={};const LINK_DEFS=[];
function buildMarkers(){
  WORLDS.forEach(w=>WORLD_BY[w.id]=w);
  WORLDS.forEach(w=>{w.pos=worldPosition(w);});
  const n=WORLDS.length;const p=new Float32Array(n*3),c=new Float32Array(n*3),s=new Float32Array(n),k=new Float32Array(n);
  WORLDS.forEach((w,i)=>{p.set([w.pos.x,w.pos.y,w.pos.z],i*3);const sc=C((w.star&&w.star.col)||"#fff6e4");c.set([sc.r,sc.g,sc.b],i*3);s[i]=w.major?2.6:1.9;k[i]=w.craft?1:0;});
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(p,3));g.setAttribute("color",new THREE.BufferAttribute(c,3));g.setAttribute("aS",new THREE.BufferAttribute(s,1));g.setAttribute("aK",new THREE.BufferAttribute(k,1));
  g.setAttribute("aDim",new THREE.BufferAttribute(new Float32Array(n).fill(1),1));
  markerMat=new THREE.ShaderMaterial({uniforms:{uPx:{value:renderer.getPixelRatio()}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:"attribute vec3 color;attribute float aS;attribute float aDim;attribute float aK;varying vec3 vC;varying float vD;varying float vK;uniform float uPx;void main(){vC=color;vD=aDim;vK=aK;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aDim<0.?0.:uPx*aS*6.5*(.6+.4*aDim);gl_Position=projectionMatrix*mv;}",
    fragmentShader:"varying vec3 vC;varying float vD;varying float vK;void main(){vec2 c=gl_PointCoord-.5;float d=vK>.5?(abs(c.x)+abs(c.y))*2.3:length(c)*2.;float core=vK>.5?smoothstep(.5,.38,d):smoothstep(.35,0.,d);float halo=exp(-d*d*5.)*.55;float a=(core+halo)*(.25+.75*vD);gl_FragColor=vec4(mix(vC,vec3(1.),core*.6)*a,a);}"});
  markerPts=new THREE.Points(g,markerMat);markerPts.frustumCulled=false;gal.add(markerPts);
  selRing=new THREE.Sprite(new THREE.SpriteMaterial({map:RING_T,color:CL(K.theme.selRing||"#e8cd8a"),transparent:true,depthWrite:false,depthTest:false,opacity:0,sizeAttenuation:false}));selRing.scale.set(.045,.045,1);gal.add(selRing);
  hoverRing=new THREE.Sprite(new THREE.SpriteMaterial({map:RING_T,color:CL(K.theme.hoverRing||"#ece4d2"),transparent:true,depthWrite:false,depthTest:false,opacity:0,sizeAttenuation:false}));hoverRing.scale.set(.032,.032,1);gal.add(hoverRing);
  buildLinks();
  /* swarms: drifting motes around fleets and worldships */
  const SW=Object.assign({n:160,spread:.7,color:[1,.42,.3]},G.swarm||{});
  WORLDS.filter(w=>w.swarm).forEach(w=>{const R=rng(hashStr(w.id+"s"));const n=SW.n;const p=new Float32Array(n*3),c=new Float32Array(n*3),s=new Float32Array(n);
    for(let i=0;i<n;i++){const v=new THREE.Vector3(gauss(R),gauss(R)*.4,gauss(R)).multiplyScalar(SW.spread);p.set([v.x,v.y,v.z],i*3);c.set(SW.color,i*3);s[i]=.4+R()*.7;}
    const pts=new THREE.Points(pointsGeo(p,c,s),galMat);pts.position.copy(w.pos);gal.add(pts);GMARK[w.id+"_swarm"]=pts;});
  /* beacons */
  ARR(G.glows).forEach(gl=>{const at=resolvePoint(gl&&gl.at);if(!at)return;const tex=gl.color==="red"?GLOW_R:gl.color==="white"||!gl.color?GLOW_W:glowTex([[0,"rgba(255,255,255,1)"],[.2,gl.color],[1,"rgba(0,0,0,0)"]]);
    const op=gl.opacity==null?.5:gl.opacity;const s=glowSprite(tex,gl.scale||26,op);s.position.copy(at);gal.add(s);GLOWS.push({def:gl,s,op,pulse:gl.pulse!==false,gate:(gl.book!=null||gl.first!=null||gl.books)?{books:gl.books,first:gl.first!=null?gl.first:gl.book}:null});});
}
/* links are rebuilt when the realm layout moves the worlds */
function buildLinks(){
  /* animated links: routes, networks, raids (PACK_FORMAT 14.6) */
  ARR(G.links).forEach((L,li)=>{if(!L)return;const id=String(L.id!=null?L.id:"link"+li);const pairs=[];
    const netGate=L.network&&CUM&&L.network.gate!==false;const byFirst={};
    if(L.network){const fl=L.network.flag||"web";const net=WORLDS.filter(w=>w[fl]);const seen=new Set();const near=L.network.nearest==null?2:L.network.nearest;
      const add=(a,b)=>{const k=a.id<b.id?a.id+"|"+b.id:b.id+"|"+a.id;if(a===b||seen.has(k))return;seen.add(k);
        if(netGate){const f=Math.max(firstOf(a),firstOf(b));(byFirst[f]=byFirst[f]||[]).push([a.pos,b.pos]);}else pairs.push([a.pos,b.pos]);};
      const hub=L.network.hub&&WORLD_BY[L.network.hub];
      net.forEach(w=>{if(hub&&w!==hub)add(w,hub);net.filter(o=>o!==w).sort((x,y)=>x.pos.distanceTo(w.pos)-y.pos.distanceTo(w.pos)).slice(0,near).forEach(o=>add(w,o));});}
    if(L.path){const ps=ARR(L.path);for(let i=0;i<ps.length-1;i++){const a=resolvePoint(ps[i]),b=resolvePoint(ps[i+1]);if(a&&b)pairs.push([a,b]);}}
    ARR(L.pairs).forEach(pr=>{if(!pr)return;const a=resolvePoint(pr[0]),b=resolvePoint(pr[1]);if(a&&b)pairs.push([a,b]);});
    const col=L.color||(L.book&&BOOKS[L.book]?BOOKS[L.book].c:"#e9cf8f");const op=Object.assign({all:.6,cur:1,past:.22},L.opacity||{});
    const mk=(prs,lid,minBook)=>{const line=linkLines(prs,linkMaterial(col,.85,L.speed==null?.45:L.speed,L.dash==null?2.2:L.dash),L.curve==null?.13:L.curve);line.userData.route=L;
      LINKS[lid]=line;LINK_DEFS.push({id:lid,L,op,minBook});};
    Object.keys(byFirst).forEach(f=>mk(byFirst[f],id+"@"+f,+f));
    if(!pairs.length)return;
    mk(pairs,id,L.first!=null?L.first:null);});
  if(typeof realmThreads==="function")realmThreads();
}
function rebuildLinks(){Object.keys(LINKS).forEach(k=>{const l=LINKS[k];gal.remove(l);l.geometry.dispose();const i=linkMats.indexOf(l.material);if(i>=0)linkMats.splice(i,1);l.material.dispose();delete LINKS[k];});
  LINK_DEFS.length=0;buildLinks();applyBookToScene();}
/* field stars around Sol, so the local volume has depth */
function localField(){const LF=G.localField;if(LF===false)return;const o=Object.assign({},typeof LF==="object"?LF:{});
  const n0=MOB?1400:3000;const n=Math.round(n0*(o.density==null?1:o.density));if(n<=0)return;const ctr=o.at?(resolvePoint(o.at)||SOL):SOL;const spread=o.spread||14;const clear=o.clear||0;
  const R=rng(11);const p=new Float32Array(n*3),c=new Float32Array(n*3),s=new Float32Array(n);let m=0;
  for(let i=0;i<n;i++){const v=new THREE.Vector3(gauss(R),gauss(R)*.6,gauss(R)).multiplyScalar(spread);
    const t=R();const col=t<.6?[1,.9,.78]:t<.85?[.75,.84,1]:[1,.7,.5];const b=.25+R()*.45;const sz=.05+R()*.08;if(clear&&v.length()<clear)continue;
    p.set([ctr.x+v.x,ctr.y+v.y,ctr.z+v.z],m*3);c.set([col[0]*b,col[1]*b,col[2]*b],m*3);s[m]=sz;m++;}
  gal.add(new THREE.Points(pointsGeo(p.subarray(0,m*3),c.subarray(0,m*3),s.subarray(0,m)),galMat));}

/* ===================== ORBIT CONTROLS ===================== */
class Orbit{
  constructor(cam,o){this.cam=cam;this.t=o.target.clone();this.gt=o.target.clone();this.yaw=o.yaw;this.gyaw=o.yaw;this.pitch=o.pitch;this.gpitch=o.pitch;this.dist=o.dist;this.gdist=o.dist;
    this.min=o.min;this.max=o.max;this.pmin=o.pmin==null?-1.45:o.pmin;this.pmax=o.pmax==null?1.45:o.pmax;this.fly=null;this.vy=0;this.vp=0;}
  flyTo(target,dist,yaw,pitch,dur){this.fly={t0:performance.now(),dur:dur||1600,fT:this.t.clone(),fD:this.dist,fY:this.yaw,fP:this.pitch,tT:target.clone(),tD:dist,tY:yaw==null?this.yaw:yaw,tP:pitch==null?this.pitch:pitch};}
  update(dt){
    if(this.fly){const f=this.fly;const k=clamp((performance.now()-f.t0)/f.dur,0,1);const e=ease(k);
      this.t.lerpVectors(f.fT,f.tT,e);
      const ld=lerp(Math.log(f.fD),Math.log(f.tD),e);const bump=Math.sin(k*Math.PI)*Math.max(0,Math.log(f.tT.distanceTo(f.fT)/Math.max(f.tD,f.fD)+1))*.35;
      this.dist=Math.exp(ld+bump);this.yaw=lerp(f.fY,f.tY,e);this.pitch=lerp(f.fP,f.tP,e);
      this.gt.copy(this.t);this.gdist=this.dist;this.gyaw=this.yaw;this.gpitch=this.pitch;if(k>=1)this.fly=null;}
    else{this.gyaw+=this.vy;this.gpitch=clamp(this.gpitch+this.vp,this.pmin,this.pmax);this.vy*=.9;this.vp*=.9;
      const s=1-Math.pow(.0005,dt);this.yaw=lerp(this.yaw,this.gyaw,s);this.pitch=lerp(this.pitch,this.gpitch,s);
      this.dist=Math.exp(lerp(Math.log(this.dist),Math.log(this.gdist),s));this.t.lerp(this.gt,s);}
    const cp=Math.cos(this.pitch);this.cam.position.set(this.t.x+Math.sin(this.yaw)*cp*this.dist,this.t.y+Math.sin(this.pitch)*this.dist,this.t.z+Math.cos(this.yaw)*cp*this.dist);
    this.cam.lookAt(this.t);}
  rotate(dx,dy){this.fly=null;this.gyaw-=dx*.005;this.gpitch=clamp(this.gpitch+dy*.005,this.pmin,this.pmax);}
  zoom(f){this.fly=null;this.gdist=clamp(this.gdist*f,this.min,this.max);}
  pan(dx,dy){this.fly=null;const k=this.dist*.0016;const right=new THREE.Vector3(Math.cos(this.yaw),0,-Math.sin(this.yaw));const fwd=new THREE.Vector3(-Math.sin(this.yaw),0,-Math.cos(this.yaw));
    this.gt.addScaledVector(right,-dx*k).addScaledVector(fwd,dy*k);}
}
const orbG=new Orbit(camG,{target:new THREE.Vector3(0,0,40),yaw:.35,pitch:.95,dist:1100,min:.5,max:5200,pmin:-1.5,pmax:1.5});
const orbW=new Orbit(camW,{target:new THREE.Vector3(),yaw:.6,pitch:.25,dist:4.2,min:1.06,max:14});

/* ===================== HD PLANET BAKING =====================
   Each world's surface is generated on the GPU into equirectangular maps (albedo + water mask,
   object-space normals + city lights, and a cloud layer). A 512px preview bakes instantly; the
   full-resolution maps (4096×2048 on desktop) then bake in strips over a few frames. Past that
   resolution the planet shader adds live procedural detail as the camera closes in. */
const TYPES={terran:0,ocean:1,archipelago:2,desert:3,forest:4,ice:5,gas:6,city:7,barren:8,lava:9,hive:10,toxic:11,dyson:12};
const bakeMat=new THREE.ShaderMaterial({vertexShader:BAKE_VS,fragmentShader:BAKE_FS,depthTest:false,depthWrite:false,
  uniforms:{uPass:{value:0},uType:{value:0},uOct:{value:8},uSeed:{value:new THREE.Vector3()},uFreq:{value:1.6},uWarp:{value:.6},uRough:{value:.6},uSea:{value:.5},uIce:{value:72},
    uLights:{value:0},uBump:{value:1},uCloud:{value:.5},uCloudScale:{value:2.2},uBands:{value:14},uWall:{value:0},uNF:{value:0},uFA:{value:[]},uFB:{value:[]},uFC:{value:[]},uFD:{value:[]},tBase:{value:null},uBase:{value:0},tMapHi:{value:null},tMapLo:{value:null},tMapReg:{value:null},uMapOn:{value:0},uMapMtn:{value:.35},uDune:{value:9},uMoist:{value:0},uEps:{value:.002},
    uP0:{value:new THREE.Color()},uP1:{value:new THREE.Color()},uP2:{value:new THREE.Color()},uP3:{value:new THREE.Color()},uP4:{value:new THREE.Color()},uP5:{value:new THREE.Color()}}});
const bakeScene=new THREE.Scene();const bakeCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const bakeQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),bakeMat);bakeQuad.frustumCulled=false;bakeScene.add(bakeQuad);
function gfxFor(w,book){let g=Object.assign({},w.gfx||{});if(w.eras){Object.keys(w.eras).map(Number).sort((a,b)=>a-b).forEach(k=>{if(book>=k&&w.eras[k]&&w.eras[k].gfx)g=Object.assign(g,w.eras[k].gfx);});}return g;}
function setBakeU(g,seedKey){const u=bakeMat.uniforms;const R=rng(hashStr(seedKey));
  u.uType.value=TYPES[g.type]!=null?TYPES[g.type]:0;u.uSeed.value.set(R()*40-20,R()*40-20,R()*40-20);
  u.uFreq.value=g.freq||1.6;u.uWarp.value=g.warp==null?.6:g.warp;u.uRough.value=g.rough==null?.6:g.rough;u.uSea.value=g.sea==null?.5:g.sea;
  u.uIce.value=g.ice==null?78:g.ice;u.uLights.value=g.lights||0;u.uBump.value=g.bump==null?1:g.bump;u.uCloud.value=g.clouds||0;u.uCloudScale.value=g.cloudScale||2.2;
  u.uBands.value=g.bands||14;u.uWall.value=g.wall||0;u.uDune.value=g.dune||9;u.uMoist.value=g.moist||0;
  setFeatures(g);
  const pal=g.pal&&g.pal.length?g.pal:["#0b1e3d","#2a6f97","#4b6b3a","#7a8a4a","#8a7a62","#f2f2f2"];["uP0","uP1","uP2","uP3","uP4","uP5"].forEach((k,i)=>u[k].value.set(pal[i]||pal[pal.length-1]));}
/* hand-laid terrain features: continents, ranges, biomes, basins, peaks, rivers */
const FK={continent:1,range:2,biome:3,basin:4,peak:5,river:6};
const FEAT_MAX=18; /* matches the uFA..uFD array size in BAKE_FS */
const BS={grass:0,forest:1,rock:2,flame:3,farm:4,snow:5};
for(let i=0;i<FEAT_MAX;i++){["uFA","uFB","uFC","uFD"].forEach(k=>bakeMat.uniforms[k].value.push(new THREE.Vector4()));}
function setFeatures(g){const u=bakeMat.uniforms;const F0=ARR(g.feat).filter(f=>f&&FK[f.k]&&(f.at||f.from));
  if(F0.length>FEAT_MAX&&!g._featWarned){g._featWarned=true;console.warn("Atlas: gfx.feat has "+F0.length+" entries; only the first "+FEAT_MAX+" are drawn (PACK_FORMAT 11.2).");}
  const F=F0.slice(0,FEAT_MAX);u.uNF.value=F.length;
  F.forEach((f,i)=>{const a=latLonDir(...(f.at||f.from));const b=f.to?latLonDir(...f.to):a;
    u.uFA.value[i].set(a.x,a.y,a.z,(f.r||5)*DEG);u.uFB.value[i].set(FK[f.k],f.s==null?.3:f.s,BS[f.style]||0,0);
    const c=new THREE.Color(f.c||"#ffffff");u.uFC.value[i].set(c.r,c.g,c.b,0);u.uFD.value[i].set(b.x,b.y,b.z,(f.w||3)*DEG);});
  u.uBase.value=g.base==="earth"&&EARTH_TEX?1:0;u.tBase.value=EARTH_TEX;
  const MT=g.map?mapTextures(g.map):null;u.uMapOn.value=MT?1:0;u.tMapHi.value=MT?MT.hi:null;u.tMapLo.value=MT?MT.lo:null;u.tMapReg.value=MT?MT.reg:null;
  u.uMapMtn.value=g.map&&g.map.mtn!=null?g.map.mtn:.35;}
/* built-in Earth (gfx.base:"earth"). The bake reads the mask for the surface map and the planet shader reads it
   again up close. Worlds that opt in with gfx.earthMask:"hi" get the Natural Earth 1:10m land-and-lakes mask
   (tools/build_earth_mask.py), 8192x4096 on capable desktops and 4096x2048 elsewhere, so coastlines stay sharp at 4K. */
const EARTH_HI_MASK=!!window.__EARTH_FILE||WORLDS.some(w=>gfxFor(w,99).earthMask==="hi");
const EARTH_FILE=window.__EARTH_FILE||(SMALL||LOWMEM||MAXTEX<8192||(navigator.deviceMemory&&navigator.deviceMemory<8)?"earth-hi-4k.png":"earth-hi.png");
let EARTH_TEX=null;let earthReady=null;
/* TA-01: 4096x2048 land mask (Natural Earth 1:10m, scripts/make-earth-mask.py); any bake below 4096 (phones, low-memory devices, software GL) gets the 2048x1024 copy.
   A world with gfx.earthMask:"hi" instead uses the binary land-and-lakes mask (tools/build_earth_mask.py): 8192x4096 on capable
   desktops (EARTH_FILE), 4096x2048 elsewhere; it falls back to earth-base.png if that file fails to load. */
function loadEarth(){if(!earthReady)earthReady=new Promise(res=>{const im=new Image();im.onload=()=>{const t=new THREE.Texture(im);t.wrapS=THREE.RepeatWrapping;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;EARTH_TEX=t;res();};im.onerror=()=>{if(!im.src.endsWith("earth-base.png"))im.src=ENGINE_BASE+"earth-base.png";else res();};im.src=ENGINE_BASE+(EARTH_HI_MASK?EARTH_FILE:(LOWMEM||HD<4096?"earth-base-2048.png":"earth-base.png"));});return earthReady;}
if(WORLDS.some(w=>gfxFor(w,99).base==="earth"))loadEarth();
/* vector maps (gfx.map): hand-laid coastlines, lakes, rivers, ranges and painted regions, given as
   [lat,lon] outlines, are roughened with deterministic midpoint displacement and drawn into
   equirectangular textures (8192x4096 on capable desktops). The bake reads them for the 4K surface,
   and the planet shader reads the full-size one again up close, so coastlines and rivers stay sharp. */
const MAPW=(()=>{if(window.__MAPW)return window.__MAPW;if(SMALL||LIGHT)return 2048;if(MAXTEX<8192)return 4096;const dm=navigator.deviceMemory;return dm&&dm<8?4096:8192;})();
const MAP_CACHE={};
function fractalLine(pts,closed,rough,depth,seed){const R=rng(seed);let P=ARR(pts).filter(q=>q&&q.length>1).map(q=>[+q[0],+q[1]]);if(P.length<2)return P;
  for(let i=1;i<P.length;i++){while(P[i][1]-P[i-1][1]>180)P[i][1]-=360;while(P[i][1]-P[i-1][1]<-180)P[i][1]+=360;}
  for(let d=0;d<depth;d++){const N=[];const n=P.length;const m=closed?n:n-1;
    for(let i=0;i<m;i++){const a=P[i],b=P[(i+1)%n];let bl=b[1];while(bl-a[1]>180)bl-=360;while(bl-a[1]<-180)bl+=360;
      const dx=bl-a[1],dy=b[0]-a[0];const L=Math.hypot(dx,dy)||1;const k=(R()-.5)*rough*L;
      N.push(a,[(a[0]+b[0])/2+dx/L*k,(a[1]+bl)/2-dy/L*k]);}
    if(!closed)N.push(P[n-1]);P=N;}
  return P;}
function mapPath(ctx,P,W,H,closed){ctx.beginPath();[-360,0,360].forEach(off=>{P.forEach((q,i)=>{const x=(q[1]+off+180)/360*W,y=(90-q[0])/180*H;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});if(closed)ctx.closePath();});}
function mapTextures(M){const key=JSON.stringify(M);if(MAP_CACHE[key])return MAP_CACHE[key];
  const W=MAPW,H=W/2,seed=hashStr(key),rough=M.rough==null?.5:M.rough;
  const land=ARR(M.land).map((q,i)=>fractalLine(q,true,rough,M.depth||6,seed+i));
  const water=ARR(M.water).map((q,i)=>fractalLine(q,true,rough*.8,5,seed+100+i));
  const ranges=ARR(M.ranges).map((r,i)=>({w:r.w||1.6,s:r.s==null?1:r.s,P:fractalLine(r.line,false,.3,4,seed+200+i)}));
  const rivers=ARR(M.rivers).map((r,i)=>({w:r.w||.16,c:r.c||null,P:fractalLine(r.line,false,.55,5,seed+300+i)}));
  const regions=ARR(M.regions).map((r,i)=>({c:r.c||"#7a8a4a",s:r.s==null?.9:r.s,P:fractalLine(r.poly,true,.45,5,seed+400+i)}));
  const px=d=>d/360*W;
  const hi=document.createElement("canvas");hi.width=W;hi.height=H;const h=hi.getContext("2d");
  h.fillStyle="#000";h.fillRect(0,0,W,H);h.globalCompositeOperation="lighter";h.lineCap=h.lineJoin="round";
  h.fillStyle="rgb(255,0,0)";land.forEach(P=>{mapPath(h,P,W,H,true);h.fill();});
  h.fillStyle="rgb(0,0,255)";water.forEach(P=>{mapPath(h,P,W,H,true);h.fill();});
  h.strokeStyle="rgb(0,0,255)";rivers.filter(r=>!r.c).forEach(r=>{h.lineWidth=Math.max(1.2,px(r.w*.8));mapPath(h,r.P,W,H,false);h.stroke();});
  ranges.forEach(r=>{h.strokeStyle="rgb(0,"+Math.round(150*clamp(r.s,0,1))+",0)";h.lineWidth=Math.max(2,px(r.w*.8));mapPath(h,r.P,W,H,false);h.stroke();});
  const LW=1024,LH=512;
  const small=(w,draw)=>{const c=document.createElement("canvas");c.width=w;c.height=w/2;const x=c.getContext("2d");x.fillStyle="#000";x.fillRect(0,0,w,w/2);x.lineCap=x.lineJoin="round";draw(x,w,w/2);return c;};
  const up=c=>{const o=document.createElement("canvas");o.width=LW;o.height=LH;const x=o.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";x.drawImage(c,0,0,LW,LH);return x.getImageData(0,0,LW,LH).data;};
  const landAt=w=>small(w,(x,ww,hh)=>{x.fillStyle="#fff";land.forEach(P=>{mapPath(x,P,ww,hh,true);x.fill();});});
  const rel1=up(landAt(64)),rel2=up(landAt(160));
  const mtn=up(small(320,(x,ww,hh)=>{x.strokeStyle="#fff";ranges.forEach(r=>{x.globalAlpha=clamp(r.s,0,1);x.lineWidth=Math.max(1,r.w*2/360*ww);mapPath(x,r.P,ww,hh,false);x.stroke();});}));
  const reg=up(small(512,(x,ww,hh)=>{x.fillStyle="#fff";regions.forEach(r=>{x.globalAlpha=clamp(r.s,0,1);mapPath(x,r.P,ww,hh,true);x.fill();});x.globalAlpha=1;x.strokeStyle="#fff";rivers.filter(r=>r.c).forEach(r=>{x.lineWidth=Math.max(1.5,r.w*1.6/360*ww);mapPath(x,r.P,ww,hh,false);x.stroke();});}));
  const lo=document.createElement("canvas");lo.width=LW;lo.height=LH;const lx=lo.getContext("2d");const id=lx.createImageData(LW,LH);
  for(let i=0;i<LW*LH;i++){id.data[i*4]=Math.min(255,rel1[i*4]*.6+rel2[i*4]*.4);id.data[i*4+1]=mtn[i*4];id.data[i*4+2]=reg[i*4];id.data[i*4+3]=255;}lx.putImageData(id,0,0);
  const RW=2048,RH=1024;const rg=document.createElement("canvas");rg.width=RW;rg.height=RH;const rx=rg.getContext("2d");rx.fillStyle="#7a7a6a";rx.fillRect(0,0,RW,RH);rx.lineJoin="round";
  regions.forEach(r=>{rx.fillStyle=rx.strokeStyle=r.c;rx.lineWidth=28;mapPath(rx,r.P,RW,RH,true);rx.fill();rx.stroke();});
  rivers.filter(r=>r.c).forEach(r=>{rx.strokeStyle=r.c;rx.lineCap="round";rx.lineWidth=Math.max(2,r.w*1.6/360*RW);mapPath(rx,r.P,RW,RH,false);rx.stroke();});
  const tex=(c,mip)=>{const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.generateMipmaps=!!mip;t.anisotropy=ANISO;return t;};
  return MAP_CACHE[key]={hi:tex(hi,true),lo:tex(lo,false),reg:tex(rg,false)};}
function freeMaps(keep){Object.keys(MAP_CACHE).forEach(k=>{if(k===keep)return;const m=MAP_CACHE[k];m.hi.dispose();m.lo.dispose();m.reg.dispose();delete MAP_CACHE[k];});}
function makeRT(w,h,mip){const rt=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false,stencilBuffer:false,wrapS:THREE.RepeatWrapping,wrapT:THREE.ClampToEdgeWrapping,
  minFilter:mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:!!mip});rt.texture.anisotropy=ANISO;return rt;}
function renderBake(rt,y0,rows){const W=rt.width;renderer.setRenderTarget(rt);
  if(rows!=null){renderer.setScissorTest(true);rt.scissor.set(0,y0,W,rows);rt.scissorTest=true;}
  renderer.render(bakeScene,bakeCam);rt.scissorTest=false;renderer.setScissorTest(false);renderer.setRenderTarget(null);}
/* normal-pass step. The built-in Earth's mask lifts land in one texel at a 4096 bake, so a finer step
   turned every coast and small lake into a steep, dark-shadowed rim (BV2); 2048-texel steps keep it smooth. */
function epsFor(g,W){return TAU/(g&&g.base==="earth"?Math.min(W,2048):W)*.6;}
function octFor(size){return size>=4096?10:size>=2048?9:size>=1024?8:6;}
/* bake a full set synchronously (small sizes only) */
function bakeNow(g,key,W){const H=W/2;const set={alb:makeRT(W,H,true),nrm:makeRT(W,H,true),cld:makeRT(W,H,true),size:W};
  setBakeU(g,key);const u=bakeMat.uniforms;u.uOct.value=octFor(W);u.uEps.value=epsFor(g,W);
  u.uPass.value=0;renderBake(set.alb);u.uPass.value=1;renderBake(set.nrm);u.uPass.value=2;u.uOct.value=7;renderBake(set.cld);return set;}
/* incremental HD bake */
const bakeJobs=[];
/* each job starts with a small probe strip and grows only while frames stay fast (T5-1) */
const BAKE_PROBE=.06;
function queueBake(g,key,W,done,progress){const H=W/2;if(!bakeJobs.length)BAKE_SCALE=Math.min(BAKE_SCALE,BAKE_PROBE);const job={g,key,W,H,set:{alb:makeRT(W,H,true),nrm:makeRT(W,H,!SMALL),cld:makeRT(W/2,H/2,true),size:W},pass:0,row:0,done,progress,cancelled:false};bakeJobs.push(job);return job;}
let BAKE_SCALE=1;
function bakeStep(){
  const job=bakeJobs[0];if(!job){bakeStep.last=0;return;}if(job.cancelled){disposeSet(job.set);bakeJobs.shift();return;}
  setBakeU(job.g,job.key);const u=bakeMat.uniforms;
  const rt=job.pass===0?job.set.alb:job.pass===1?job.set.nrm:job.set.cld;
  /* adapt the strip size to how long frames are taking, so baking never stalls the view */
  /* frame time is the cost of the last strip: scale the next one toward a ~20 ms frame in proportion,
     so one slow strip on a weak GPU is corrected at once instead of by 30% a frame */
  if(bakeStep.last){
    const ft=performance.now()-bakeStep.last;
    BAKE_SCALE=clamp(BAKE_SCALE*clamp(20/Math.max(ft,1),.1,1.15),.002,2.5);
  }
  bakeStep.last=performance.now();
  const budget=(MOB?520000:1900000)*BAKE_SCALE/(job.pass===1?3.2:1);
  const rows=Math.max(8,Math.floor(budget/rt.width/8)*8);
  u.uPass.value=job.pass;u.uOct.value=job.pass===2?8:octFor(job.W);u.uEps.value=epsFor(job.g,job.W);
  renderBake(rt,job.row,Math.min(rows,rt.height-job.row));job.row+=rows;
  const tot=job.H*2+job.H/2;const doneRows=(job.pass>0?job.H:0)+(job.pass>1?job.H:0)+Math.min(job.row,rt.height)*(job.pass===2?2:1);
  if(job.progress)job.progress(clamp(doneRows/tot,0,1));
  if(job.row>=rt.height){job.pass++;job.row=0;if(job.pass>2){bakeJobs.shift();job.done(job.set);}}
}
function disposeSet(s){if(!s)return;["alb","nrm","cld"].forEach(k=>s[k]&&s[k].dispose());}
/* water mask readback from a preview set, used to keep land sites on land */
function waterMask(set){const W=set.alb.width,H=set.alb.height;const buf=new Uint8Array(W*H*4);renderer.readRenderTargetPixels(set.alb,0,0,W,H,buf);
  const m=new Uint8Array(W*H);for(let i=0;i<W*H;i++)m[i]=buf[i*4+3]>40?1:0;return {W,H,m};}
function snapToLand(mask,lat,lon){const {W,H,m}=mask;const toIJ=(la,lo)=>[((((lo/360+.5)%1)+1)%1)*W|0,clamp(((la/180)+.5)*H|0,0,H-1)];
  let [i,j]=toIJ(lat,lon);if(!m[j*W+i])return [lat,lon];
  for(let r=1;r<60;r++){let best=null,bd=1e9;for(let dj=-r;dj<=r;dj++)for(let di=-r;di<=r;di++){if(Math.max(Math.abs(di),Math.abs(dj))!==r)continue;
      const jj=clamp(j+dj,0,H-1),ii=((i+di)%W+W)%W;if(!m[jj*W+ii]){const d=di*di+dj*dj;if(d<bd){bd=d;best=[ii,jj];}}}
    if(best){const lo=((best[0]+.5)/W-.5)*360,la=((best[1]+.5)/H-.5)*180;return [la,lo];}}
  return [lat,lon];}
function latLonDir(lat,lon){const a=(+lat||0)*DEG,o=(+lon||0)*DEG;return new THREE.Vector3(Math.cos(a)*Math.cos(o),Math.sin(a),-Math.cos(a)*Math.sin(o));}

/* ===================== WORLD VIEW ===================== */
const SUN_DIR=new THREE.Vector3(-.78,.24,.62).normalize();
wsc.add(new THREE.AmbientLight(0x202430,.4));
skyStars(wsc,MOB?2200:4200,1500,1.4);
(function band(){const n=MOB?7000:16000,R=rng(77);const p=new Float32Array(n*3),c=new Float32Array(n*3);const tilt=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(1.0,.4,.3));const v=new THREE.Vector3();
  for(let i=0;i<n;i++){const a=R()*TAU;const sp=gauss(R)*.09;v.set(Math.cos(a),sp,Math.sin(a)).normalize().multiplyScalar(1400).applyMatrix4(tilt);p.set([v.x,v.y,v.z],i*3);
    const w=.05+R()*.16*(1+Math.cos(a-1)*.6);c.set([w,w*.93,w*.86],i*3);}
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(p,3));g.setAttribute("color",new THREE.BufferAttribute(c,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({size:1.2,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:.85,depthWrite:false}));pts.frustumCulled=false;wsc.add(pts);})();
const WSKY=wsc.children.filter(o=>o.isPoints);
const sunSprite=glowSprite(GLOW_W,140,.95);sunSprite.position.copy(SUN_DIR).multiplyScalar(600);wsc.add(sunSprite);
const sunHalo=glowSprite(GLOW_W,520,.18);sunHalo.position.copy(sunSprite.position);wsc.add(sunHalo);
const planetGroup=new THREE.Group();wsc.add(planetGroup);
const SPHERE=new THREE.SphereGeometry(1,SMALL?160:256,SMALL?110:176);
const SPHERE_LO=new THREE.SphereGeometry(1,96,64);
function planetMaterial(set,g,w){const u={tAlb:{value:set.alb.texture},uAlbN:{value:new THREE.Vector2(set.alb.width,set.alb.height)},tNrm:{value:set.nrm.texture},tCld:{value:set.cld.texture},
    uSun:{value:SUN_DIR.clone()},uSunCol:{value:CL((w.star&&w.star.col)||"#fff4e0").multiplyScalar(1.12)},uAtmo:{value:CL(g.atmo||"#6fa8ff")},uAtmoK:{value:g.atmoK==null?1:g.atmoK},
    uLightCol:{value:CL(g.lightCol||"#ffc27a")},uLava:{value:CL(g.lava||"#ff5a1a")},uLavaOn:{value:(g.type==="lava"||g.type==="dyson")?1:0},uSeed:{value:new THREE.Vector3(hashStr(w.id)%97,3,7)},
    uCloudShift:{value:0},uDetail:{value:0},uHasSea:{value:(g.sea>0&&g.type!=="gas")?1:0},uWaterCol:{value:CL((g.pal||[])[1]||"#2a6f97")},uLandCol:{value:CL((g.pal||[])[2]||"#4b6b3a")},uAmb:{value:g.amb==null?.018:g.amb},uHasCld:{value:g.clouds?1:0},uTime:{value:0},uRot:{value:new THREE.Matrix3()},
    tMapHi:{value:g.map?mapTextures(g.map).hi:null},uMapOn:{value:g.map?1:0},tBase:{value:g.base==="earth"?EARTH_TEX:null},uBase:{value:g.base==="earth"&&EARTH_TEX?1:0},uRealm:{value:0},uRStyle:{value:0},uRC1:{value:new THREE.Color()},uRC2:{value:new THREE.Color()},uRC3:{value:new THREE.Color()}};
  return new THREE.ShaderMaterial({vertexShader:PLANET_VS,fragmentShader:PLANET_FS,uniforms:u,extensions:{derivatives:true}});}
function cloudMaterial(set,g,w){return new THREE.ShaderMaterial({vertexShader:PLANET_VS,fragmentShader:CLOUD_FS,transparent:true,depthWrite:false,extensions:{derivatives:true},
  uniforms:{tCld:{value:set.cld.texture},uSun:{value:SUN_DIR.clone()},uSunCol:{value:CL((w.star&&w.star.col)||"#fff4e0").multiplyScalar(1.2)},uCloudCol:{value:CL(g.cloudCol||"#ffffff")},
    uAtmo:{value:CL(g.atmo||"#6fa8ff")},uCloudShift:{value:0},uOpacity:{value:g.cloudOp||.95},uRot:{value:new THREE.Matrix3()}}});}
function atmoMesh(g,r){const m=new THREE.Mesh(new THREE.SphereGeometry(r,96,64),new THREE.ShaderMaterial({vertexShader:ATMO_VS,fragmentShader:ATMO_FS,side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  uniforms:{uC:{value:CL(g.atmo||"#6fa8ff")},uSun:{value:SUN_DIR.clone()},uK:{value:(g.atmoK==null?1:g.atmoK)*.62},uEdge:{value:1/Math.sqrt(1-1/(r*r))}}}));return m;}
function ringMesh(rg){const inner=rg.inner||1.4,outer=rg.outer||2.4;const geo=new THREE.RingGeometry(inner,outer,256,1);const pos=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<pos.count;i++){const r=Math.hypot(pos.getX(i),pos.getY(i));uv.setXY(i,(r-inner)/(outer-inner),.5);}
  const m=new THREE.Mesh(geo,new THREE.ShaderMaterial({vertexShader:RING_VS,fragmentShader:RING_FS,transparent:true,depthWrite:false,side:THREE.DoubleSide,
    uniforms:{uC1:{value:CL(rg.c1||"#cbb894")},uC2:{value:CL(rg.c2||"#8a7a62")},uSun:{value:SUN_DIR.clone()},uIn:{value:rg.inner},uOut:{value:rg.outer},uSeed:{value:rg.seed||3}}}));
  m.rotation.x=-Math.PI/2+(rg.tilt||.35);return m;}

let PL=null; /* current planet assembly */
const setCache={};
function cacheKey(w,g){return w.id+"|"+JSON.stringify(g);}
function buildPlanet(w,book,onProgress){
  clearPlanet();
  const g=gfxFor(w,book);const key=cacheKey(w,g);freeMaps(g.map?JSON.stringify(g.map):null);
  const P={w,g,key,root:new THREE.Group(),moons:[],spin:0,jobs:[]};
  planetGroup.add(P.root);
  let set=setCache[key];
  const pre=set&&set.hd?set.hd:bakeNow(g,w.id,512);
  if(!setCache[key])setCache[key]={pre,hd:null,mask:waterMask(pre)};
  set=setCache[key];P.mask=set.mask;
  const use=set.hd||set.pre;
  P.mat=planetMaterial(use,g,w);P.mesh=new THREE.Mesh(SPHERE,P.mat);P.root.add(P.mesh);
  if(g.clouds){P.cmat=cloudMaterial(use,g,w);P.clouds=new THREE.Mesh(SPHERE,P.cmat);P.clouds.scale.setScalar(1.012);P.root.add(P.clouds);}
  if(g.atmoK!==0){P.atmo=atmoMesh(g,g.type==="gas"?1.05:1.075);P.root.add(P.atmo);}
  if(w.ring){P.ring=ringMesh(w.ring);P.root.add(P.ring);}
  /* moons */
  ARR(w.moons).forEach((m,i)=>{m=m||{};const mg=Object.assign({type:"barren",pal:["#2a2a2a","#3a3836","#5a5550","#7a736a","#9a9288","#c8c2b8"],rough:.9,sea:0,atmoK:0,bump:1.6},m.gfx||{});
    const ms=bakeNow(mg,w.id+"_m"+i,256);const mm=new THREE.Mesh(SPHERE_LO,planetMaterial(ms,mg,w));const mo={};mo.job=()=>queueBake(mg,w.id+"_m"+i,SMALL?1024:2048,s=>{const u=mm.material.uniforms;u.tAlb.value=s.alb.texture;u.uAlbN.value.set(s.alb.width,s.alb.height);u.tNrm.value=s.nrm.texture;u.tCld.value=s.cld.texture;disposeSet(mo.cur);mo.cur=s;});mo.cur=ms;const r=m.size||.18;mm.scale.setScalar(r);
    const piv=new THREE.Object3D();piv.rotation.set((i%2?.25:-.18),i*2.1+.6,(i%2?-.1:.12));const d=m.dist||(2.4+i*1.1);mm.position.x=d;piv.add(mm);planetGroup.add(piv);
    P.moons.push({piv,mesh:mm,mo,speed:(m.speed||.05)/(1+i*.6),name:m.name});});
  /* sun colour */
  const sc=C((w.star&&w.star.col)||"#fff4e0");sunSprite.material.color.copy(sc);sunHalo.material.color.copy(sc);
  /* queue the HD bake */
  if(!set.hd){const job=queueBake(g,w.id,HD,s=>{set.hd=s;disposeSet(set.pre);set.pre=null;if(PL===P)applySet(P,s);},onProgress);P.jobs.push(job);}
  else if(onProgress)onProgress(1);
  P.moons.forEach(m=>P.jobs.push(m.mo.job()));
  /* free other worlds' maps */
  Object.keys(setCache).forEach(k=>{if(k!==key){const s=setCache[k];if(s.hd)disposeSet(s.hd);if(s.pre)disposeSet(s.pre);delete setCache[k];}});
  PL=P;applyRealmToPlanet();return P;
}
function applySet(P,s){P.mat.uniforms.tAlb.value=s.alb.texture;P.mat.uniforms.uAlbN.value.set(s.alb.width,s.alb.height);P.mat.uniforms.tNrm.value=s.nrm.texture;P.mat.uniforms.tCld.value=s.cld.texture;if(P.cmat)P.cmat.uniforms.tCld.value=s.cld.texture;}
function clearPlanet(){if(!PL)return;bakeJobs.forEach(j=>{if(PL.jobs.includes(j))j.cancelled=true;});
  PL.moons.forEach(m=>{planetGroup.remove(m.piv);disposeSet(m.mo.cur);m.mesh.material.dispose();});
  planetGroup.remove(PL.root);PL.root.traverse(o=>{if(o.material&&o.material.dispose)o.material.dispose();if(o.geometry&&o.geometry!==SPHERE&&o.geometry!==SPHERE_LO)o.geometry.dispose();});PL=null;}
const _m4=new THREE.Matrix4();
function updatePlanet(dt,t,spinOn){if(!PL)return;
  if(PL.turn){const k=clamp((performance.now()-PL.turn.t0)/1500,0,1);PL.root.rotation.y=lerp(PL.turn.from,PL.turn.to,ease(k));if(k>=1)PL.turn=null;}
  else if(spinOn)PL.root.rotation.y+=dt*.018;
  PL.root.updateMatrixWorld();const rot=new THREE.Matrix3().setFromMatrix4(_m4.extractRotation(PL.mesh.matrixWorld));
  PL.mat.uniforms.uRot.value.copy(rot);PL.mat.uniforms.uTime.value=t;
  const near=clamp((2.3-orbW.dist)/1.1,0,1);PL.mat.uniforms.uDetail.value=near;
  PL.mat.uniforms.uCloudShift.value+=dt*.0035;if(PL.cmat){PL.cmat.uniforms.uCloudShift.value=PL.mat.uniforms.uCloudShift.value;PL.cmat.uniforms.uRot.value.copy(rot);}
  PL.moons.forEach(m=>{m.piv.rotation.y+=dt*m.speed;m.mesh.rotation.y+=dt*.05;m.mesh.updateMatrixWorld();m.mesh.material.uniforms.uRot.value.setFromMatrix4(_m4.extractRotation(m.mesh.matrixWorld));});
}

/* ===================== STATE & SPOILER RULES (PACK_FORMAT 6) ===================== */
const S={view:"galaxy",sel:null,site:null,lm:null,book:0,chapter:null,ev:null,hover:null,interacted:false,realm:"physical",layers:null,range:null,route:null};
/* EC-1: a pack without "All" (or with a numeric spoilers.start) opens at its starting book, never at everything;
   start:"choose" has no chooser dialog in the galactic view and falls back to the first book */
const GATE_FIRST=Math.min(...K.bookIds);
S.book=K.gate.start==="choose"?GATE_FIRST:K.gate.start;
document.querySelectorAll('#books [data-b]').forEach(x=>x.setAttribute("aria-pressed",String(+x.dataset.b===S.book)));
/* layers and timeline (PACK_FORMAT 20; helpers in layers.js) */
const LY=window.AtlasLayers||null;
const LAY=LY?LY.normLayers(K.raw):null;
const TL=LY?LY.normTimeline(K.raw,[].concat(WORLDS,EVENTS,...WORLDS.map(w=>w.sites||[]))):null;
if(LAY)S.layers=LY.defaultActive(LAY);
const filterOk=it=>!LY||(LY.layerOk(it,S.layers)&&LY.timeOk(it,S.range));
/* the family-tree view (PACK_FORMAT 21), created further down once the panels exist */
let TRV=null,TLV=null;
const EV_BY={};EVENTS.forEach((e,i)=>{e.ord=i;EV_BY[e.id]=e;});
const EFF=()=>S.book||99;
/* independent works (PACK_FORMAT 6.2): visible only when picked in #also, whatever the sequence position.
   Without them every test below is the plain cumulative "book <= S.book" one. */
const INDEP=new Set(K.indep||[]);S.also=new Set();
const upTo=b=>!S.book||(INDEP.has(+b)?S.also.has(+b):+b<=S.book);
const anyUp=arr=>ARR(arr).some(upTo);
const eraOn=(k,cur)=>INDEP.size?upTo(k):cur>=k;
const firstOf=w=>w.first||(w.books&&w.books.length?Math.min(...w.books):1);
/* optional book gating for labels, glows, territories and links: `books:[..]` = only in those books, `book`/`first` = from that book on */
const gateOk=(it,b)=>{if(!it||!b)return true;if(it.books)return ARR(it.books).includes(b);const f=it.first!=null?it.first:it.gateBook;return f==null||(INDEP.size&&b===S.book?upTo(f):b>=f);};
const eraVal=(o,key)=>{let v=o[key];const cur=CUM?EFF():S.book;eraKeys(o).forEach(k=>{if(eraOn(k,cur)&&o.eras[k][key]!=null)v=o.eras[k][key];});return v;};
const realmOk=it=>{if(!it)return true;const r=it.realm||it.realms;if(!r||typeof r!=="string"&&!Array.isArray(r))return true;return ARR(r).includes(S.realm||"physical");};
const firstUp=w=>INDEP.size?upTo(firstOf(w))||anyUp(w.books):firstOf(w)<=S.book;
const seen=w=>(!CUM||!S.book||firstUp(w))&&realmOk(w)&&filterOk(w);
const inBook=w=>!S.book||(w.books||[]).includes(S.book);
const siteEraOk=s=>{const b=S.book||0;return !(s.until&&b>=s.until)&&!(s.since&&b<s.since)&&filterOk(s);};
const siteSeen=s=>siteEraOk(s)&&(!CUM||!S.book||!(s.books&&s.books.length)||(INDEP.size?anyUp(s.books):Math.min(...s.books)<=S.book))&&realmOk(s);
/* DWO-E2-F2: what may be shown for the current selection under the current book. A selected world (or site) the
   book does not reach yet - e.g. while a downgrade's leave/ascend is still in flight - is presented and written to
   the URL as if nothing (or only the world) were selected, so no later-book name or text appears meanwhile. */
/* book gating only: layer filters and realms keep their own existing behaviour */
const worldBookOk=w=>!CUM||!S.book||firstUp(w);
const siteBookOk=s=>{const b=S.book||0;return !(s.until&&b>=s.until)&&!(s.since&&b<s.since)&&(!CUM||!b||!(s.books&&s.books.length)||(INDEP.size?anyUp(s.books):Math.min(...s.books)<=b));};
function hideUnseen(o){const w=o.sel&&WORLD_BY[o.sel];
  if(w&&!worldBookOk(w)){o.sel=null;o.site=null;o.lm=null;if(o.view!=="galaxy")o.view="galaxy";return o;}
  /* DWO-S1: a site id the world no longer has (stale link) is dropped like one the book does not reach yet */
  if(w&&o.site){const st=siteOf(w,o.site);if(!st||!siteBookOk(st)){o.site=null;o.lm=null;if(o.view==="place")o.view="world";}}
  return o;}
function selHidden(){const v=hideUnseen({sel:S.sel,site:S.site,lm:S.lm,view:S.view});return v.sel!==S.sel||v.site!==S.site;}
function asVisible(fn){const was={sel:S.sel,site:S.site,lm:S.lm,view:S.view};const v=hideUnseen(Object.assign({},was));
  if(v.sel===was.sel&&v.site===was.site)return fn();Object.assign(S,v);try{return fn();}finally{Object.assign(S,was);}}
const evFor=(wid,site)=>EVENTS.filter(e=>e.world===wid&&(site==null||e.site===site)&&filterOk(e)&&(!S.book||(CUM?upTo(e.book):e.book===S.book)));
const eraKeys=w=>w.eras?Object.keys(w.eras).map(Number).filter(k=>isFinite(k)&&w.eras[k]).sort((a,b)=>a-b):[];
function statusFor(w){let s=w.status;eraKeys(w).forEach(k=>{if((INDEP.size?upTo(k):S.book>=k)&&w.eras[k].status)s=w.eras[k].status;});
  if(!S.book&&w.eras){
    if(CUM){const ks=eraKeys(w).filter(k=>w.eras[k].status);if(ks.length){const k=Math.max(...ks);s=w.status+" → "+w.eras[k].status;}}
    else{const ks=eraKeys(w);if(ks.length){const k=Math.max(...ks);if(w.eras[k].status)s=w.status+" → "+w.eras[k].status;}}}
  return s;}
const bk1=b=>'<span class="bk bk'+b+'">'+esc(BOOKS[b].n)+'</span>';
/* more than 12 badges (packs with many books) collapse to "first … last · N" */
const bks=arr=>{const l=(arr||[]).filter(b=>BOOKS[b]&&(!CUM||!S.book||upTo(b)));
  if(l.length>12)return '<span class="bks">'+bk1(l[0])+'<span class="bkgap">…</span>'+bk1(l[l.length-1])+'<span class="bkgap">'+l.length+'</span></span>';
  return '<span class="bks">'+l.map(bk1).join("")+'</span>';};
const groupOpt=(w,k,def)=>{const g=GROUP_BY[w.group];return g&&g[k]!=null?g[k]:def;};
const flyDistFor=w=>groupOpt(w,"flyDist",G.flyDist||24);
const FLY_PITCH=G.flyPitch==null?.5:G.flyPitch;
const LBL_FAR=Object.assign({major:1500,minor:560},G.labelFar||{});
buildGalaxy();buildMarkers();buildTerritories();localField();

/* ===================== LABELS ===================== */
const labelsEl=$("#labels");
/* enterable places (PACK_FORMAT 22; places.js) */
const PLACES=placesOn(K.raw)&&window.AtlasPlaces?window.AtlasPlaces.create({THREE,renderer,labelsEl,small:SMALL,lowMem:LOWMEM,accent:(K.theme&&K.theme.accentHi)||"#e8cd8a",
  onPick:id=>selectLandmark(id===S.lm?null:id),onFxEnd:()=>{}}):null;
const GL_LBL={};
WORLDS.forEach(w=>{const b=document.createElement("button");b.className="lbl"+(w.major?" major":"");b.tabIndex=-1;b.setAttribute("aria-hidden","true");b.textContent=w.name;b.dataset.id=w.id;labelsEl.appendChild(b);GL_LBL[w.id]=b;
  b.addEventListener("click",ev=>{ev.stopPropagation();if(S.sel===w.id&&S.view==="galaxy"&&!noSurface(w))descend(w.id);else selectWorld(w.id,true);});
  b.addEventListener("dblclick",ev=>{ev.stopPropagation();if(!noSurface(w))descend(w.id);});
  b.addEventListener("mouseenter",ev=>{S.hover=w.id;showTipWorld(w,ev.clientX,ev.clientY);});b.addEventListener("mousemove",ev=>placeTip(ev.clientX,ev.clientY));
  b.addEventListener("mouseleave",()=>{S.hover=null;hideTip();});});
const REGIONS=[];
function regionLabel(text,pos,minD,maxD,big){if(!pos||!text)return;const el=document.createElement("div");el.className="lbl region"+(big?" big":"");el.textContent=text;labelsEl.appendChild(el);
  const spec=arguments[6]||null;const off=spec&&spec.off?new THREE.Vector3(+spec.off[0]||0,+spec.off[1]||0,+spec.off[2]||0):new THREE.Vector3();
  REGIONS.push({el,pos,minD,maxD,gate:arguments[5]||null,spec,off});}
function regionLabels(){
  const core=G.coreLabels!==false;
  if(core)regionLabel("Galactic core",new THREE.Vector3(0,14,0),250,6000,true);
  ARR(G.labels).forEach(r=>{if(!r)return;let text=r.text;if(!text&&r.at&&r.at.arm!=null){const a=typeof r.at.arm==="number"?ARMS[r.at.arm]:{name:r.at.arm};text=a&&a.name;}
    const at=r.at?Object.assign({},r.at):null;if(at&&r.off&&!at.off)at.off=r.off;regionLabel(text,resolvePoint(at),r.min==null?60:r.min,r.max==null?1500:r.max,!!r.big,(r.book!=null||r.first!=null||r.books)?{books:r.books,first:r.first!=null?r.first:r.book}:null,{world:at&&at.world,off:at&&at.off,realm:r.realm||r.realms});});
  if(core){regionLabel("Large Magellanic Cloud",SAT.lmc.clone().add(new THREE.Vector3(0,60,0)),300,9000,true);
    regionLabel("Small Magellanic Cloud",SAT.smc.clone().add(new THREE.Vector3(0,40,0)),300,9000);}
}
regionLabels();
const _v=new THREE.Vector3();
function project(p,cam,W,H){_v.copy(p).project(cam);return {x:(_v.x*.5+.5)*W,y:(-_v.y*.5+.5)*H,z:_v.z};}
/* Galaxy-view world labels. On compact layouts (S51) a shown name must sit wholly inside the window and clear of the
   phone chrome, like the surface labels: a name running off the right edge flips to the left of its point when it
   fits there, otherwise it is hidden (the world stays selectable and listed). On every layout a focused label that is
   hidden hands focus to a visible control (recoverLabelFocus); desktop placement is otherwise unchanged. */
function galaxyLabelBox(el, name) {
  if (el._ep !== labelEpoch) {
    const w = el.offsetWidth,
      h = el.offsetHeight;
    if (w > 0) {
      el._fw = w;
      el._fh = h;
      el._ep = labelEpoch;
    }
  }
  return [el._fw || name.length * 8 + 14, el._fh || 22];
}
function layoutGalaxyLabels(W, H) {
  const camPos = camG.position;
  const placed = [];
  const bands = chromeBands(W, H);
  const m = LBL_RING;
  const order = WORLDS.slice().sort(
    (a, b) =>
      (b.id === S.sel) - (a.id === S.sel) ||
      (b.id === S.hover) - (a.id === S.hover) ||
      (b.major ? 1 : 0) - (a.major ? 1 : 0) ||
      camPos.distanceTo(a.pos) - camPos.distanceTo(b.pos),
  );
  order.forEach((w) => {
    const el = GL_LBL[w.id];
    const pr = project(w.pos, camG, W, H);
    const cd = camPos.distanceTo(w.pos);
    let show = pr.z < 1 && pr.x > -50 && pr.x < W + 50 && pr.y > -20 && pr.y < H + 20;
    const far = groupOpt(w, "labelFar", w.major ? LBL_FAR.major : LBL_FAR.minor);
    if (cd > far && w.id !== S.sel) show = false;
    if (!seen(w)) show = false;
    let x = pr.x + 7,
      flip = false;
    if (show && MOB) {
      const [fw, fh] = galaxyLabelBox(el, w.name);
      if (x + fw > W - m && pr.x - 7 - fw >= m) {
        flip = true;
        x = pr.x - 7 - fw;
      }
      const r = { x, y: pr.y - 11, w: fw, h: fh };
      if (r.x < m || r.x + r.w > W - m || r.y < 0 || r.y + r.h > H || underChrome(r, bands)) show = false;
    }
    if (show) {
      const bw = MOB ? el._fw || w.name.length * 8 + 14 : w.name.length * 8 + 14,
        bh = 20;
      const r = { x: MOB ? x : pr.x + 8, y: pr.y - 10, w: bw, h: bh };
      if (w.id !== S.sel && placed.some((o) => r.x < o.x + o.w && r.x + r.w > o.x && r.y < o.y + o.h && r.y + r.h > o.y))
        show = false;
      else placed.push(r);
    }
    if (!show && document.activeElement === el) recoverLabelFocus({ s: { id: null }, el });
    el.style.opacity = show ? (inBook(w) ? 1 : K.spoil.dimLabel) : 0;
    el.style.pointerEvents = show ? "auto" : "none";
    if (el._tab !== show) {
      el._tab = show;
      el.tabIndex = show ? 0 : -1;
      el.setAttribute("aria-hidden", String(!show));
    }
    if (show) el.style.transform = "translate(" + x + "px," + (pr.y - 11) + "px)";
    el.classList.toggle("sel", w.id === S.sel);
    el.classList.toggle("flip", flip);
  });
  REGIONS.forEach(r=>{if(r.spec&&r.spec.world&&WORLD_BY[r.spec.world])r.pos=WORLD_BY[r.spec.world].pos.clone().add(r.off);
    const pr=project(r.pos,camG,W,H);const cd=camPos.distanceTo(r.pos);const show=pr.z<1&&cd>r.minD&&cd<r.maxD&&gateOk(r.gate,S.book)&&realmOk(r.spec);
    let vis=show;if(vis&&MOB){if(r._ep!==labelEpoch||!r._w){r._w=r.el.offsetWidth;r._h=r.el.offsetHeight;r._ep=labelEpoch;}const rw=r._w,rh=r._h;vis=!underChrome({x:pr.x-rw/2,y:pr.y-rh/2,w:rw,h:rh},bands);}
    r.el.style.opacity=vis?1:0;if(vis)r.el.style.transform="translate(-50%,-50%) translate("+pr.x+"px,"+pr.y+"px)";});
}

/* ===================== SITE MARKERS (world view) ===================== */
let SITE_EL=[];
function buildSiteLabels(w){SITE_EL.forEach(s=>s.el.remove());SITE_EL=[];
  const pos={};const land=PL&&PL.mask&&PL.g.type!=="gas";
  const place=(s,depth)=>{if(!s)return [0,0];if(pos[s.id])return pos[s.id];let lat,lon;
    if(s.rel&&(depth||0)<8){const a=place((w.sites||[]).find(x=>x.id===s.rel.to),(depth||0)+1);lat=a[0]+(s.rel.dlat||0)*.32;lon=a[1]+(s.rel.dlon||0)*.32;}else{lat=+s.lat||0;lon=+s.lon||0;}
    if(!s.sea&&land)[lat,lon]=snapToLand(PL.mask,lat,lon);return pos[s.id]=[lat,lon];};
  (w.sites||[]).filter(siteSeen).forEach(s=>{const [lat,lon]=place(s);
    const el=document.createElement("button");el.className="plbl";el.tabIndex=-1;el.innerHTML='<span class="pip"></span><span class="tx">'+esc(s.name)+'</span>';el.setAttribute("aria-label",s.name);labelsEl.appendChild(el);
    el.addEventListener("click",ev=>{ev.stopPropagation();if(S.site===s.id&&canEnter(w,s))enterPlace(s.id);else selectSite(s.id);});
    SITE_EL.push({s,el,ll:[lat,lon],dir:latLonDir(lat,lon)});});
  buildRoutes(w);}
const _w=new THREE.Vector3(),_n=new THREE.Vector3();
/* Site labels: the selected site wins, then `major` sites, then pack order. A label whose text would
   overlap one already placed collapses to its marker (still clickable), so dense regions keep every pin. */
const sitePri = (o) => (o.s.id === S.site ? 2 : 0) + (o.s.major ? 1 : 0);
const hit = (r, q) => r.x < q.x + q.w && r.x + r.w > q.x && r.y < q.y + q.h && r.y + r.h > q.y;
/* Compact layouts (S46-O1): the top chrome rows, an open worlds list and the bottom sheet / chronicle sit over the
   globe edge to edge. A site label inside one of those horizontal bands would only peek out as a text fragment in the
   gaps between controls, so it is hidden there (marker included) until the globe turns it into open view. */
const CHROME_TOP = ["header.top", "#crumbs", "#realms", "#filters"];
const CHROME_MID = ["#index", "#skyBtn"];
const CHROME_BOTTOM = ["#dossier", "#chron"];
function chromeRect(sel, W, H) {
  const el = document.querySelector(sel);
  if (!el || el.hidden || !el.getClientRects().length) return null;
  const r = el.getBoundingClientRect();
  if (r.width < 1 || r.height < 1 || r.right <= 0 || r.left >= W || r.bottom <= 0 || r.top >= H) return null;
  return r;
}
/* The globe area left open on a compact layout: below the lowest top chrome row, above the sheet / chronicle. */
function compactOpenArea(W, H) {
  let top = 0;
  CHROME_TOP.forEach((s) => {
    const r = chromeRect(s, W, H);
    if (r) top = Math.max(top, r.bottom);
  });
  let bottom = H;
  CHROME_BOTTOM.forEach((s) => {
    const r = chromeRect(s, W, H);
    if (r) bottom = Math.min(bottom, r.top);
  });
  return [top, bottom];
}
function chromeBands(W, H) {
  if (!MOB) return [];
  const [top, bottom] = compactOpenArea(W, H);
  const bands = [];
  if (top > 0) bands.push([0, top]);
  CHROME_MID.forEach((s) => {
    const r = chromeRect(s, W, H);
    if (r) bands.push([r.top, r.bottom]);
  });
  if (bottom < H) bands.push([bottom, H]);
  return bands;
}
const underChrome = (r, bands) => bands.some(([a, b]) => r.y < b && r.y + r.h > a);
/* Measured label boxes (S46-C2): the full name's width/height is read once from the DOM (the estimate is only a
   fallback before layout) and re-read after a resize or web-font load, so edge and overlap decisions use real bounds. */
let labelEpoch = 0;
const bumpLabelEpoch = () => labelEpoch++;
addEventListener("resize", bumpLabelEpoch);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(bumpLabelEpoch);
function labelBox(o) {
  if (o._ep !== labelEpoch && !o.el.classList.contains("dot")) {
    const w = o.el.offsetWidth,
      h = o.el.offsetHeight;
    if (w > 0) {
      o._fw = w;
      o._fh = h;
      o._ep = labelEpoch;
    }
  }
  return [o._fw || String(o.s.name).length * 8 + 30, o._fh || 24];
}
/* Focus recovery (S46-C1): a label that is about to be hidden while it owns keyboard focus hands focus to its own
   visible row in the place list, or failing that to the sheet's grab bar, the worlds button or the first visible
   header control. Labels that are not
   focused are never touched, and the selected place is left as it was. */
function visibleControl(el) {
  if (!el || el.disabled || el.closest("[hidden],[aria-hidden='true'],[inert]")) return false;
  if (!el.getClientRects().length) return false;
  if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
  const r = el.getBoundingClientRect();
  if (r.width < 1 || r.height < 1) return false;
  /* S47-C1: the visible part is the box cut by the viewport and by every clipping ancestor (a scrolled dossier
     list can leave a row "on screen" but outside its own scroll window), and ancestors must not be faded out. */
  let L = Math.max(r.left, 0),
    T = Math.max(r.top, 0),
    R = Math.min(r.right, innerWidth),
    B = Math.min(r.bottom, innerHeight),
    op = 1;
  for (let a = el; a && a.nodeType === 1; a = a.parentElement) {
    const cs = getComputedStyle(a);
    op *= parseFloat(cs.opacity);
    if (a === el && (cs.visibility === "hidden" || cs.display === "none")) return false;
    if (a === el || a === document.body || a === document.documentElement) continue;
    const cx = /hidden|scroll|auto|clip/.test(cs.overflowX),
      cy = /hidden|scroll|auto|clip/.test(cs.overflowY);
    if (!cx && !cy) continue;
    const c = a.getBoundingClientRect();
    if (cx) (L = Math.max(L, c.left)), (R = Math.min(R, c.right));
    if (cy) (T = Math.max(T, c.top)), (B = Math.min(B, c.bottom));
  }
  if (op <= 0.05) return false;
  /* most of the control must be showing, not a sliver at a scroll edge */
  if (R - L < Math.min(r.width, 24) || B - T < Math.min(r.height, 20) * 0.8) return false;
  /* and nothing opaque may sit on top of it */
  const hitEl = document.elementFromPoint((L + R) / 2, (T + B) / 2);
  return !hitEl || el.contains(hitEl) || hitEl.contains(el);
}
function recoverLabelFocus(o) {
  const id = o.s.id;
  const rows = [...document.querySelectorAll("#dossier .place[data-site], #dossier .stop[data-site]")].filter(
    (b) => b.dataset.site === id,
  );
  const nav = [$("#grab"), $("#idxBtn"), ...document.querySelectorAll("header.top button, header.top a[href]")];
  const target = rows.find(visibleControl) || nav.find(visibleControl);
  if (target) target.focus({ preventScroll: true });
  else o.el.blur();
}
/* Label geometry for compact layouts (S46-C2, S47-C2), pure so it can be tested on its own. px is the pin's screen x,
   W the window width, fw the measured full-name button width. A button starts 7 px left of its pin; its focus ring
   reaches LBL_RING px beyond the box, so every shown box, ring included, stays inside the window:
   - a pin too near either edge for its collapsed (pin-only) button is hidden (edgeOut);
   - a name that would run off the right edge collapses to its pin (edgeDot), except the selected name, which flips
     to the left of its pin when it fits there; only when neither side fits does it collapse to a selected pin,
     whose name stays in the sheet, the aria-label and a bounded tooltip. A few px of hysteresis keep a flip steady. */
const LBL_RING = 4;
const LBL_DOTW = 20;
function labelPlacement(px, W, fw, wasFlip, sel, compact) {
  const m = LBL_RING;
  const edgeOut = compact && (px - 7 < m || px - 7 + LBL_DOTW > W - m);
  const runsOff = px - 7 + fw > W - m - (wasFlip ? 8 : 0);
  const fitsLeft = px + 7 - fw >= m;
  const flip = compact && sel && runsOff && fitsLeft;
  const edgeDot = compact && runsOff && !flip;
  return { edgeOut, edgeDot, flip, x0: flip ? px + 7 - fw : px - 7 };
}
/* The tooltip of a collapsed pin: it sits 24 px from the button on the side with more room and may not be wider
   than that room, so a long name wraps instead of leaving the window. */
function dotTip(px, W) {
  const m = LBL_RING;
  const bl = px - 7;
  const right = W - m - (bl + 24);
  const left = bl + LBL_DOTW - 24 - m;
  return { left: left > right, room: Math.max(40, Math.floor(Math.max(left, right))) };
}
/* Compact vertical framing (S47, corrected for G55-O1): centre the view in the open globe area [a, b] between the top
   chrome and the sheet whenever that strip can still hold the selected label with its focus ring and a margin on both
   sides. The minimum is derived from the label's measured height (compactFit), not a fixed constant, so there is no
   jump while usable space remains. The centring shift is clamped to +/-30 % of the height, as before. With no usable
   strip the slight upward shift is kept, and labels under the chrome hide as before. */
const LBL_MARGIN = 8;
const compactFit = (labelH) => labelH + 2 * (LBL_RING + LBL_MARGIN);
function compactOffsetY(H, a, b, fit) {
  const need = fit == null ? compactFit(24) : fit;
  if (b - a < need) return H * 0.07;
  return Math.max(-H * 0.3, Math.min(H * 0.3, H / 2 - (a + b) / 2));
}
function selectedLabelH() {
  const o = SITE_EL.find((q) => q.s.id === S.site);
  return o ? labelBox(o)[1] : 24;
}
/* Wide layouts: screen areas covered by the page chrome; a non-selected surface label under them is hidden */
const CHROME_SEL=[".gl-home",".brand",".controls","#crumbs","#filters","#dossier","#chron","#index.open"];
function chromeRects(){const out=[];CHROME_SEL.forEach(q=>{const el=document.querySelector(q);if(!el||el.hidden)return;const b=el.getBoundingClientRect();if(b.width>0&&b.height>0)out.push({x:b.left,y:b.top,w:b.width,h:b.height});});return out;}
const hitsAny=(r,list)=>list.some(q=>r.x<q.x+q.w&&r.x+r.w>q.x&&r.y<q.y+q.h&&r.y+r.h>q.y);
function layoutSiteLabels(W, H) {
  if (!PL || S.view === "place") return;
  const bands = chromeBands(W, H);
  const chrome = MOB ? [] : chromeRects();
  const placed = [];
  const order = SITE_EL.map((o, i) => [o, i]).sort((a, b) => sitePri(b[0]) - sitePri(a[0]) || a[1] - b[1]);
  order.forEach(([o]) => {
    _n.copy(o.dir).applyQuaternion(PL.root.quaternion);
    _w.copy(_n).multiplyScalar(1.004);
    const facing = _n.dot(camW.position.clone().sub(_w).normalize());
    const pr = project(_w, camW, W, H);
    const sel = o.s.id === S.site;
    const [fw, fh] = labelBox(o);
    const P = labelPlacement(pr.x, W, fw, o._flip, sel, MOB);
    o._flip = P.flip;
    const { edgeOut, edgeDot, flip, x0 } = P;
    const r = { x: x0, y: pr.y - fh / 2, w: fw, h: fh };
    /* R0-2: on an opted-in pack a label the current book does not reach is never shown, focusable or exposed */
    const show = (!PLACES || siteSeen(o.s)) && facing > 0.12 && pr.z < 1 && !edgeOut && !underChrome(r, bands) && !(!sel && hitsAny(r, chrome));
    const dot = show && (edgeDot || (!sel && placed.some((q) => hit(r, q))));
    if (show) placed.push(dot ? { x: pr.x - 6, y: pr.y - 6, w: 12, h: 12 } : r);
    if (!show && document.activeElement === o.el) recoverLabelFocus(o);
    o.el.style.opacity = show ? clamp((facing - 0.12) * 5, 0, 1) : 0;
    o.el.style.pointerEvents = show ? "auto" : "none";
    o.el.classList.toggle("dot", dot);
    o.el.classList.toggle("flip", flip && !dot);
    o.el.classList.toggle("edge", dot && edgeDot);
    if (o.el.title !== (dot ? o.s.name : "")) o.el.title = dot ? o.s.name : "";
    if (dot) {
      /* S47-C2: a collapsed pin's name opens on whichever side has more room, wrapped to fit inside the window */
      const tip = dotTip(pr.x, W);
      o.el.classList.toggle("tipl", tip.left);
      const mw = tip.room + "px";
      if (o.el._tipw !== mw) o.el.style.setProperty("--tipw", (o.el._tipw = mw));
    }
    if (o.el._tab !== show) {
      o.el._tab = show;
      o.el.tabIndex = show ? 0 : -1;
      o.el.setAttribute("aria-hidden", String(!show));
    }
    if (show) o.el.style.transform = "translate(" + (flip && !dot ? x0 : pr.x - 7) + "px," + (pr.y - 13) + "px)";
    o.el.classList.toggle("sel", sel);
  });
}

/* ===================== SURFACE JOURNEYS (PACK_FORMAT 20.6) ===================== */
/* Ordered stops on one world, drawn as dashed great-circle legs between placed sites only. */
let ROUTE_EL = [];
let routeSvg = null;
const routeFirst = (r) => (r.first != null ? r.first : r.books && r.books.length ? Math.min(...r.books) : 1);
const routeSeen = (r) => !!r && filterOk(r) && (!CUM || !S.book || upTo(routeFirst(r)));
function worldRoutes(w) {
  return ARR(w && w.routes).filter((r) => r && r.id && routeSeen(r));
}
function routeColor(r) {
  const id = LY ? LY.itemLayers(r)[0] : null;
  return LAY && id && LAY.by[id] ? LAY.by[id].c : "var(--lapis-hi)";
}
function clearRoutes() {
  ROUTE_EL.forEach((o) => o.el.remove());
  ROUTE_EL = [];
}
function buildRoutes(w) {
  clearRoutes();
  if (!LY || !w || !ARR(w.routes).length) return;
  if (!routeSvg) {
    routeSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    routeSvg.setAttribute("class", "routes");
    routeSvg.setAttribute("aria-hidden", "true");
    labelsEl.prepend(routeSvg);
  }
  const at = {};
  SITE_EL.forEach((o) => (at[o.s.id] = o));
  worldRoutes(w).forEach((r) => {
    LY.routeLegs(r, (id) => !!at[id]).forEach(([a, b]) => {
      const A = at[a].ll;
      const B = at[b].ll;
      const deg = latLonDir(A[0], A[1]).angleTo(latLonDir(B[0], B[1])) / DEG;
      const dirs = LY.greatCircle(A, B, Math.min(96, Math.ceil(deg * 2) + 4)).map((p) => latLonDir(p[0], p[1]));
      const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
      el.setAttribute("class", "rleg");
      el.style.setProperty("--rc", routeColor(r));
      routeSvg.appendChild(el);
      ROUTE_EL.push({ r, el, dirs });
    });
  });
}
const _rp = new THREE.Vector3();
const _rc = new THREE.Vector3();
function layoutRoutes(W, H) {
  if (!PL || !ROUTE_EL.length) return;
  ROUTE_EL.forEach((o) => {
    let d = "";
    let pen = false;
    o.dirs.forEach((dir) => {
      _rp.copy(dir).applyQuaternion(PL.root.quaternion);
      _rc.copy(camW.position).sub(_rp).normalize();
      const front = _rp.dot(_rc) > 0.03;
      if (!front) {
        pen = false;
        return;
      }
      const pr = project(_rp.multiplyScalar(1.003), camW, W, H);
      d += (pen ? "L" : "M") + pr.x.toFixed(1) + " " + pr.y.toFixed(1);
      pen = true;
    });
    o.el.setAttribute("d", d);
    o.el.classList.toggle("sel", S.route === o.r.id);
    o.el.classList.toggle("dim", !!S.route && S.route !== o.r.id);
  });
}
/* the Journeys list in the details panel (world view only) */
function routesHtml(w) {
  if (S.view !== "world" || !LY) return "";
  let rs = worldRoutes(w);
  if (S.site) rs = rs.filter((r) => r.id === S.route || ARR(r.stops).some((st) => LY.stopSite(st) === S.site));
  if (!rs.length) return "";
  const placed = new Set(SITE_EL.map((o) => o.s.id));
  const known = new Set((w.sites || []).map((x) => x.id));
  let h = '<div class="rule"><span class="eyebrow">' + esc(UI.routesTitle || "Journeys") + "</span></div>";
  h += '<p class="srcnote">' + esc(UI.routeNote || "Dashed lines join known places in the order the account gives. They are schematic, not recovered roads.") + "</p>";
  rs.forEach((r) => {
    const open = S.route === r.id;
    h += '<div class="route' + (open ? " open" : "") + '" style="--rc:' + esc(routeColor(r)) + '">';
    h += '<button class="rt" data-route="' + esc(r.id) + '" aria-expanded="' + open + '"><span class="rl"></span>' + esc(r.name || r.id);
    h += '<span class="pc">' + bks(r.books || []) + LY.itemMeta(LAY, TL, r) + "</span></button>";
    if (open) {
      if (r.desc) h += '<p class="pd">' + esc(r.desc) + "</p>";
      h += '<ol class="stops">' + ARR(r.stops).map((st) => stopHtml(w, st, placed, known)).join("") + "</ol>";
      if (r.ref) h += '<p class="srcnote">' + esc(r.ref) + "</p>";
    }
    h += "</div>";
  });
  return h;
}
function stopHtml(w, st, placed, known) {
  const id = LY.stopSite(st);
  const nm = (id && siteName(w, id)) || (st && st.name) || id || "";
  const note = st && typeof st === "object" && st.note ? " <i>" + esc(st.note) + "</i>" : "";
  if (id && placed.has(id)) return '<li><button class="stop" data-site="' + esc(id) + '">' + esc(nm) + "</button>" + note + "</li>";
  const why = id && known.has(id) ? UI.hiddenStop || "hidden by the current filter" : UI.unplacedStop || "location unknown, not drawn";
  return '<li class="unplaced">' + esc(nm) + " <span>" + esc(why) + "</span>" + note + "</li>";
}
/* turn the open world so a route's first placed stop faces the viewer */
function showRoute(id) {
  S.route = id;
  renderDossier();
  const open = dos.querySelector(".route.open");
  if (open) open.scrollIntoView({ block: "nearest" });
  const w = WORLD_BY[S.sel];
  const r = id && w && ARR(w.routes).find((x) => x.id === id);
  if (!r || !PL) return;
  const first = ARR(r.stops).map(LY.stopSite).find((sid) => SITE_EL.some((o) => o.s.id === sid));
  const o = first && SITE_EL.find((x) => x.s.id === first);
  if (o) turnToSite(o, Math.max(orbW.dist, 2.6));
}

/* ===================== TOOLTIP ===================== */
const tip=$("#tip");
function placeTip(x,y){const r=tip.getBoundingClientRect();let tx=x+18,ty=y+16;if(tx+r.width>innerWidth-12)tx=x-r.width-18;if(ty+r.height>innerHeight-12)ty=innerHeight-r.height-12;tip.style.left=tx+"px";tip.style.top=ty+"px";}
function showTipWorld(w,x,y){if(MOB)return;tip.innerHTML='<p class="eyebrow">'+esc(GROUP_NAME(w.group))+'</p><h3>'+esc(w.name)+'</h3>'+bks(w.books)+'<p>'+esc(eraVal(w,"short")||(w.blurb?w.blurb.split(". ")[0]+".":""))+'</p><div class="cta">'+(noSurface(w)?"A star: click to select":S.sel===w.id?"Click to descend to the surface":"Click to select · double-click to descend")+'</div>';tip.hidden=false;placeTip(x,y);}
function hideTip(){tip.hidden=true;}

/* ===================== INDEX ===================== */
const idx=$("#index");
function renderIndex(){let h='<h2 class="eyebrow">'+esc(UI.indexTitle)+'</h2>';
  K.groups.forEach(gr=>{const g=gr.id;const ws=WORLDS.filter(w=>w.group===g&&seen(w));if(!ws.length)return;h+='<div class="grp">'+esc(GROUP_NAME(g))+'</div>';
    ws.forEach(w=>{const n=evFor(w.id).length;h+='<button class="world'+(inBook(w)?"":" dim")+(S.sel===w.id?" sel":"")+(w.craft?" craft":"")+'" data-id="'+esc(w.id)+'"><span class="sw" style="background:'+esc((w.gfx&&w.gfx.sw)||(w.gfx&&w.gfx.pal&&w.gfx.pal[3])||"#889")+'"></span>'+esc(w.name)+'<span class="n">'+(n?n+UI.evCount:"")+'</span></button>';});});
  if(S.book){const hid=WORLDS.filter(w=>realmOk(w)&&!seen(w)).length;if(hid)h+='<p class="locked-note">'+hid+' more world'+(hid===1?" appears":"s appear")+' in later books.</p>';}
  idx.innerHTML=h;}
idx.addEventListener("click",e=>{const b=e.target.closest(".world");if(!b)return;if(MOB){idx.classList.remove("open");$("#idxBtn").setAttribute("aria-expanded","false");}
  if(S.view==="world")descend(b.dataset.id);else selectWorld(b.dataset.id,true);});
$("#idxBtn").addEventListener("click",()=>{
  /* S51-C1: Worlds leaves the Sky view and opens the (gated) list, rather than reporting it open while Sky hides it */
  if(skyOn){setSky(false);idx.classList.add("open");$("#idxBtn").setAttribute("aria-expanded","true");return;}
  const o=idx.classList.toggle("open");$("#idxBtn").setAttribute("aria-expanded",o);});

/* ===================== DOSSIER ===================== */
const dos=$("#dossier");let dosCollapsed=MOB;
const nBooksWord=BOOK_IDS.length<=12?NUMW[BOOK_IDS.length]:String(BOOK_IDS.length);
function grab(title,sub,go){return '<div class="grab" id="grab" role="button" tabindex="0" aria-label="Show or hide details">'+(go?'<button class="btn primary go" data-act="descend">Descend</button>':'')+'<span>'+esc(title)+'</span><em>'+esc(sub||"")+'</em></div>';}
function chipStyle(w){const g=GROUP_BY[w.group];const c=g&&g.chip;return c?' style="'+(c.border?"--chip-b:"+esc(c.border)+";":"")+(c.color?"--chip-c:"+esc(c.color):"")+'"':"";}
function renderDossier(){asVisible(renderDossierNow);}
function renderDossierNow(){let h="";const M=K.meta,IN=K.intro;
  if(S.view==="place"&&PLACES&&PLACES.place&&S.sel)h=placeDossier();
  else if(!S.sel){
    h=grab(M.title,"About")+'<p class="eyebrow">'+esc([M.author,M.years].filter(Boolean).join(" · "))+'</p><h2>'+esc(M.series)+'</h2>'+realmCard(null)+
      (IN.text?'<p class="blurb">'+esc(IN.text)+'</p>':"")+
      (CUM?'<div class="rule"><span class="eyebrow">Reading through</span></div>'+
      '<p class="shield">'+(S.book?'Showing <b>'+esc(BOOKS[S.book].title)+'</b> and the books before it'+alsoNote()+'. Worlds, events and fates from later books are hidden.':
        (BOOK_IDS.length>1?'Showing all '+nBooksWord+' books. <b>Pick the book you are reading</b> in the bar above to hide later spoilers.':'Showing the whole book.'))+'</p>':"")+
      (ARR(IN.legend).length?'<div class="rule"><span class="eyebrow">How to read the map</span></div>'+
      '<dl class="facts">'+ARR(IN.legend).map(r=>'<dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd>').join("")+'</dl>':"")+
      '<div class="actions"><button class="btn primary" data-act="web">'+esc(UI.homeAction)+'</button>'+(UI.go?'<button class="btn" data-act="go" data-id="'+esc(UI.go.id)+'">'+esc(UI.go.label||("Go to "+WORLD_BY[UI.go.id].name))+'</button>':"")+'</div>'+
      (M.srcnote?'<p class="srcnote">'+esc(M.srcnote)+'</p>':"")+'<p class="srcnote fan">'+esc(fanNotice(M))+'</p>';
  } else {const w=WORLD_BY[S.sel];const status=statusFor(w);
    const ns=noSurface(w);
    h=grab(w.name,S.view==="world"?"On the surface":"Selected",S.view==="galaxy"&&!ns)+
      '<p class="eyebrow">'+esc(GROUP_NAME(w.group))+'</p><h2>'+esc(w.name)+'</h2>'+(w.aka&&w.aka.length?'<p class="aka">'+esc(ARR(w.aka).join(" · "))+'</p>':"")+
      '<div class="chips">'+(status?'<span class="chip"'+chipStyle(w)+'>'+esc(status)+'</span>':"")+bks(w.books)+'</div>'+
      realmCard(w)+(S.realm!=="physical"?'<div class="rule"><span class="eyebrow">In the Physical Realm</span></div>':"")+'<p class="blurb">'+esc(eraBlurb(w))+'</p>'+
      '<dl class="facts">'+(w.star&&w.star.name?'<dt>Star</dt><dd>'+esc(w.star.name)+'</dd>':"")+ARR(eraVal(w,"facts")).map(f=>'<dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd>').join("")+
        '<dt>Distance</dt><dd>'+esc(distText(w))+'</dd></dl>'+
      (ns?'<p class="srcnote">A star: there is no surface to land on.</p>':'')+
      '<div class="actions">'+(S.view==="galaxy"?(ns?'':'<button class="btn primary" data-act="descend">Descend to the surface</button>'):'<button class="btn primary" data-act="ascend">Return to the galaxy</button>')+
        (!ns&&PLACES&&!(w.sites||[]).some(siteSeen)?'<button class="btn" data-act="enter" data-id="__surface">Walk the surface ›</button>':"")+
        (S.view==="world"?'':'<button class="btn" data-act="web">'+esc(UI.homeLink)+'</button>')+'</div>';
    const all=(w.sites||[]).filter(siteEraOk);
    if(CUM){const sites=all.filter(siteSeen);
      if(sites.length){h+='<div class="rule"><span class="eyebrow">Places</span></div>';
        sites.forEach(s=>{h+='<button class="place'+(S.site===s.id?" sel":"")+'" data-site="'+esc(s.id)+'"'+(!S.book||(s.books||[]).includes(S.book)?"":' style="opacity:.55"')+'><span class="pn"><span class="pip"></span>'+esc(s.name)+'<span class="pc">'+bks(s.books||[])+placeMeta(s)+'</span></span><span class="pd">'+esc(s.desc)+'</span>'+siteExtra(s)+enterBtn(w,s)+'</button>';});}}
    else{const vis=all.filter(s=>!S.book||!s.book||s.book===S.book||(s.books||[]).includes(S.book));
      if(all.length){h+='<div class="rule"><span class="eyebrow">Places</span></div>';
        all.forEach(s=>{h+='<button class="place'+(S.site===s.id?" sel":"")+'" data-site="'+esc(s.id)+'"'+(vis.includes(s)?"":' style="opacity:.45"')+'><span class="pn"><span class="pip"></span>'+esc(s.name)+'<span class="pc">'+bks(s.books||(s.book?[s.book]:[]))+placeMeta(s)+'</span></span><span class="pd">'+esc(s.desc)+'</span>'+siteExtra(s)+enterBtn(w,s)+'</button>';});}}
    h+=routesHtml(w);
    h+=refPlacesHtml(w);
    const evs=evFor(w.id);h+='<div class="rule"><span class="eyebrow">In the Chronicle</span></div>';
    h+=evs.length?evs.map(evItem).join("")
      :'<p class="empty">'+(S.book?(CUM?"Nothing happens here up to "+BOOKS[S.book].title+".":"No events here in "+BOOKS[S.book].title+"."):"No major events take place here.")+'</p>';
    /* the Chronicle credits (and the notice in them) are hidden at narrow widths: repeat the notice here there */
    h+='<p class="srcnote fan narrow-notice">'+esc(fanNotice(M))+'</p>';
  }
  dos.innerHTML=h;dos.classList.toggle("collapsed",MOB&&dosCollapsed);dos.scrollTop=0;
  const gb=$("#grab");
  if(gb){const toggleSheet=()=>{dosCollapsed=!dosCollapsed;dos.classList.toggle("collapsed",dosCollapsed);if(!dosCollapsed)closeChron();};
    gb.addEventListener("click",e=>{if(e.target.closest("[data-act]"))return;toggleSheet();});
    gb.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleSheet();}});}
}
/* E4: places without a map point live in a codex tab; the world lists how many and opens it */
/* the shield sentence for independent works: which are picked, and that the others stay hidden */
function alsoNote(){if(!INDEP.size)return "";const on=[...INDEP].filter(b=>S.also.has(b)).map(b=>'<b>'+esc(BOOKS[b].title)+'</b>');
  return (on.length?', plus '+on.join(", "):'')+' ('+esc(UI.alsoNote||"independent works count only when picked under Also")+')';}
function refPlacesHtml(w){
  const tab=w.refPlaces&&K.codex.find(t=>t.id===w.refPlaces);if(!tab)return "";
  const n=tab.list.filter(x=>!CUM||!S.book||cxUp(x)).length;
  if(!n)return "";
  return '<div class="rule"><span class="eyebrow">'+esc(UI.refPlacesTitle||"Places without a map point")+'</span></div>'+
    '<p class="srcnote">'+esc(UI.refPlacesNote||"These places have no sourced coordinates yet, so they are listed as reference cards instead of pins.")+'</p>'+
    '<div class="actions"><button class="btn" data-cxtab="'+esc(tab.id)+'">'+esc(tab.t)+' ('+n+')</button></div>';
}
function refBtn(e){
  if(!e.ref||S.ev!==e.id||!CX_BY[e.ref])return "";
  return '<button class="btn cxref" data-cx="'+esc(e.ref)+'">Reference card: '+esc(cxName(e.ref))+'</button>';
}
function eraBlurb(w){let b=w.blurb;const cur=CUM?EFF():S.book;eraKeys(w).forEach(k=>{if(cur>=k&&w.eras[k].blurb)b=w.eras[k].blurb;});return b;}
/* Track A details for a place (PACK_FORMAT 20.3): layer chips and dates, modern name, labelled notes */
const NOTE_LBL=Object.assign({text:"The text",tradition:"Tradition",scholarship:"Scholarship",notsame:"Not the same as",note:"Note"},UI.noteLabels||{});
/* one labelled note; layer chips only when the note has its own layers */
function noteHtml(n){const lm=LY&&(n.layers||n.layer)?' <span class="lmeta">'+LY.itemMeta(LAY,null,{layers:n.layers,layer:n.layer})+'</span>':"";
  return '<span class="pnote"><b>'+esc(NOTE_LBL[n.k]||n.k||NOTE_LBL.note)+'</b>'+esc(n.t)+(n.ref?' <i>'+esc(n.ref)+'</i>':"")+lm+'</span>';}
function placeMeta(s){return LY?LY.itemMeta(LAY,TL,s):"";}
function siteExtra(s){let h="";if(s.modern)h+='<span class="pm">'+esc(UI.modernLabel||"Today")+': '+esc(s.modern)+'</span>';
  if(S.site===s.id&&TRV&&S.sel){const tn=TRV.nodeFor(S.sel,s.id);if(tn&&treeNodeSeen(tn))h+='<span class="tr-from" data-tree-node="'+esc(tn.id)+'">Show '+esc(tn.name)+' in the '+esc(TRV.T.title.toLowerCase())+'</span>';}
  if(S.site===s.id){const ns=LY?LY.visibleNotes(s.notes,S.layers,S.range,CUM,S.book):ARR(s.notes).filter(n=>n&&n.t);
    if(ns.length)h+='<span class="pnotes">'+ns.map(noteHtml).join("")+'</span>';}
  return h;}
function evItem(e){const w=WORLD_BY[e.world];return '<button class="evitem'+(S.ev===e.id?" open":"")+(S.book&&e.book<S.book?" past":"")+'" data-ev="'+esc(e.id)+'"><span class="et"><span class="bk bk'+e.book+'">'+esc(BOOKS[e.book].n)+'</span>'+esc(e.title)+(e.fx&&PLACES?'<span class="fxm" title="Plays a scene inside the place">▶</span>':"")+'</span>'+(LY&&(e.when!=null||e.layers||e.layer)?'<span class="ep lmeta">'+LY.itemMeta(LAY,TL,e)+'</span>':"")+'<span class="ex">'+esc(e.text)+'</span>'+(e.side?'<span class="ep">'+esc(e.side)+'</span>':e.site?'<span class="ep">'+esc(siteName(w,e.site))+'</span>':e.ref?'<span class="ep">'+esc(cxName(e.ref))+' · no map point</span>':"")+(S.ev===e.id&&e.site&&S.view!=="place"&&canEnterEv(e)?'<span class="goev btn" role="button" tabindex="0" data-act="goev" data-id="'+esc(e.id)+'">Go there ›</span>':"")+(S.ev===e.id&&S.view==="place"&&e.fx?'<span class="goev btn" role="button" tabindex="0" data-act="replay" data-id="'+esc(e.id)+'">▶ Replay</span>':"")+'</button>'+refBtn(e);}
function siteName(w,id){if(id==="__surface"&&w)return surfaceSite(w).name;const s=(w.sites||[]).find(x=>x.id===id);return s?s.name:"";}
const HOOK_API={get worldBy(){return WORLD_BY;},sol:SOL,get state(){return {book:S.book,sel:S.sel,view:S.view};},books:BOOKS,worlds:WORLDS};
function distText(w){
  if(w.distText)return w.distText;
  if(typeof K.hooks.distText==="function"){try{const t=K.hooks.distText(w,HOOK_API);if(t!=null)return t;}catch(e){console.warn(e);}}
  if(w.pos3)return "Not in our time or space";
  if(w.gal)return "About "+Math.round(w.gal.ly||0).toLocaleString()+" light-years from Sol (real star)";
  if(w.star&&w.star.ly)return w.star.ly.toLocaleString()+" light-years from Sol (real star)";
  if(w.ly)return "About "+w.ly.toLocaleString()+" light-years from Sol (placement estimated)";
  const ly=Math.round(w.pos.distanceTo(SOL))*100;if(!ly)return "At Sol";
  return "About "+ly.toLocaleString()+" light-years from Sol"+(w.est?" · position estimated":"");}
dos.addEventListener("click",e=>{const a=e.target.closest("[data-act]");if(a){const k=a.dataset.act;
    if(k==="descend")descend(S.sel);else if(k==="ascend")ascend();else if(k==="web")flyHuman();else if(k==="go")selectWorld(a.dataset.id,true);
    else if(k==="enter")enterPlace(a.dataset.id);else if(k==="leave")leavePlace();else if(k==="overview")selectLandmark(null);
    else if(k==="hop")enterPlace(a.dataset.id);else if(k==="goev")openEvent(a.dataset.id,true);
    else if(k==="sound"&&AUD){soundOn=!(soundOn&&AUD.on);AUD.set(soundOn,PLACES.place&&PLACES.place.sc.kind);try{localStorage.setItem("atlas-sound",soundOn?"1":"0");}catch(er){}renderDossier();}
    else if(k==="replay"){const ev0=EV_BY[a.dataset.id];if(ev0)evInPlace(ev0);}
    e.stopPropagation();return;}
  const td=e.target.closest("[data-tod]");if(td&&PLACES){PLACES.setTod(td.dataset.tod);td.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===td));return;}
  const lm=e.target.closest("[data-lm]");if(lm){selectLandmark(lm.dataset.lm===S.lm?null:lm.dataset.lm);return;}
  const rt=e.target.closest("[data-route]");if(rt){showRoute(S.route===rt.dataset.route?null:rt.dataset.route);return;}
  const cx=e.target.closest("[data-cx],[data-cxtab]");if(cx){openCodex(cx.dataset.cxtab,cx.dataset.cx);return;}
  const p=e.target.closest("[data-site]");if(p){selectSite(p.dataset.site===S.site&&!p.classList.contains("stop")?null:p.dataset.site);return;}
  const ev=e.target.closest("[data-ev]");if(ev){const id=ev.dataset.ev===S.ev?null:ev.dataset.ev;
    if(S.view==="place"&&id&&EV_BY[id]&&EV_BY[id].site===S.site){evInPlace(EV_BY[id]);return;}
    if(S.view==="place"&&!id&&PLACES)PLACES.stopFx();
    openEvent(id,false);}});
dos.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches('span[role="button"][data-act]')){e.preventDefault();e.target.click();}});

/* ===================== CHRONICLE ===================== */
const track=$("#track");const chron=$("#chron");
function renderChron(){let h="";BOOK_IDS.forEach(b=>{
  if(CUM&&S.book&&!upTo(b)){h+='<div class="book locked"><div class="book-t" style="color:var(--b'+b+')"><i>'+esc(BOOKS[b].n)+'</i>'+esc(BOOKS[b].title)+'</div><div class="lockmsg">'+(INDEP.has(b)?esc(UI.alsoLocked||"Hidden unless picked under Also"):"Hidden until you reach it")+'</div></div>';return;}
  const evs=EVENTS.filter(e=>e.book===b&&filterOk(e));
  h+='<div class="book'+(CUM&&S.book&&b<S.book?" past":"")+'"><div class="book-t" style="color:var(--b'+b+')"><i>'+esc(BOOKS[b].n)+'</i>'+esc(BOOKS[b].title)+'</div><div class="evs">'+
    evs.map(e=>'<button class="ev'+(!CUM&&S.book&&S.book!==b?" dim":"")+(S.ev===e.id?" hl":"")+(e.side?" side":"")+'" data-ev="'+esc(e.id)+'" style="--c:var(--b'+b+')"><span class="d"></span><span class="tt">'+esc(e.title)+'</span><span class="pl">'+esc(WORLD_BY[e.world]?WORLD_BY[e.world].name:"")+'</span></button>').join("")+'</div></div>';});
  track.innerHTML=h;if(typeof chronH==="function")requestAnimationFrame(chronH);
  if(CUM&&S.book){const cur=track.querySelectorAll(".book")[BOOK_IDS.indexOf(S.book)];if(cur&&!MOB)track.scrollLeft=Math.max(0,cur.offsetLeft-40);}}
track.addEventListener("click",e=>{const b=e.target.closest(".ev");if(b){openEvent(b.dataset.ev,true);if(MOB)closeChron();}});
function closeChron(){if(MOB){chron.classList.add("closed");chron.classList.remove("open-c");chronH();}}
/* Compact sky view (S50-V1). On phones the galaxy view's panels (filter rows, worlds list, sheet, chronicle) can
   leave no open sky at all (an expanded sheet, or any landscape phone), so every world name is hidden by rule. The
   Sky button, shown only in the compact galaxy view, hides those panels while pressed; the header (back link, book /
   reading gate, view buttons) and the location crumbs stay, and the world names lay out in the freed sky. Selecting a
   world, leaving the galaxy view or leaving the compact layout turns it off again; gates and filters are unchanged. */
let skyOn = false;
let skyAvail = null;
function setSky(on) {
  const avail = MOB && S.view === "galaxy";
  skyOn = !!on && avail;
  const app = document.getElementById("app");
  if (app) app.classList.toggle("sky", skyOn);
  const b = $("#skyBtn");
  if (b) {
    const hadFocus = document.activeElement === b;
    b.hidden = !avail;
    if (hadFocus && !avail) skyFocusFallback();
    b.setAttribute("aria-pressed", String(skyOn));
  }
  if (skyOn) {
    idx.classList.remove("open");
    $("#idxBtn").setAttribute("aria-expanded", "false");
    dosCollapsed = true;
    dos.classList.add("collapsed");
    closeChron();
  }
  skyAvail = avail;
  bumpLabelEpoch();
}
/* S51-C2 / S52-C1: when leaving the compact galaxy view hides the focused Sky button, move focus to a control that
   is effectively visible (visibleControl: on screen, not clipped by a scrolling ancestor, not faded or covered): the
   last location crumb (then the earlier ones), Worlds, the Space button, the Codex, then any other header control.
   A header control that is only scrolled out of its own controls row is scrolled wholly into view and checked again.
   Nothing that is still off screen is ever focused; if no candidate is visible yet (a layout still settling), one
   more try runs on the next frame, but only while focus is still lost. Focus that is elsewhere is left alone, and
   selection is never changed. */
function skyFocusCandidates() {
  const crumbs = [...document.querySelectorAll("#crumbs a[href],#crumbs button")].reverse();
  const head = [...document.querySelectorAll("header.top button, header.top a[href]")];
  const all = [...crumbs, $("#idxBtn"), $("#galBtn"), $("#cxBtn"), ...head];
  return all.filter(
    (e, i) => e && e.id !== "skyBtn" && !e.hidden && e.getAttribute("tabindex") !== "-1" && all.indexOf(e) === i,
  );
}
function revealInControls(e) {
  const row = e.closest(".top .controls");
  if (!row || row.scrollWidth <= row.clientWidth + 2 || !e.getClientRects().length) return false;
  const r = e.getBoundingClientRect(),
    c = row.getBoundingClientRect(),
    pad = 28;
  if (r.left < c.left + pad) row.scrollLeft -= c.left + pad - r.left;
  else if (r.right > c.right - pad) row.scrollLeft += r.right - (c.right - pad);
  else return false;
  return visibleControl(e);
}
function skyFocusTarget() {
  const pick = skyFocusCandidates();
  return pick.find(visibleControl) || pick.find(revealInControls) || null;
}
function skyFocusFallback() {
  const t = skyFocusTarget();
  if (t) return t.focus({ preventScroll: true });
  const b = $("#skyBtn");
  if (b && document.activeElement === b) b.blur();
  requestAnimationFrame(() => {
    const a = document.activeElement;
    if (a && a !== document.body && a !== b) return;
    const t2 = skyFocusTarget();
    if (t2) t2.focus({ preventScroll: true });
  });
}
/* Landscape phones (S51 header access): the desktop header row's controls scroll inside the header. When they
   overflow, the hidden side fades and an arrow button pages the row, so the off-screen controls are signposted and
   reachable by touch as well as by swiping; a focused control is scrolled wholly into view. The arrows are pointer
   aids kept out of the Tab order, since every control they reveal is itself focusable. */
function syncCtlMore() {
  const c = document.querySelector(".top .controls");
  const L = $("#ctlMoreL"), R = $("#ctlMoreR");
  if (!c || !L || !R) return;
  const scrolls = getComputedStyle(c).overflowX === "auto" && c.scrollWidth > c.clientWidth + 2;
  const l = scrolls && c.scrollLeft > 2;
  const r = scrolls && c.scrollLeft < c.scrollWidth - c.clientWidth - 2;
  c.classList.toggle("more-l", l);
  c.classList.toggle("more-r", r);
  L.classList.toggle("on", l);
  R.classList.toggle("on", r);
  if (l) document.documentElement.style.setProperty("--ctl-l", Math.max(0, c.getBoundingClientRect().left - 4) + "px");
}
function bindCtlMore() {
  const c = document.querySelector(".top .controls");
  if (!c) return;
  const page = d => c.scrollBy({ left: d * Math.max(120, c.clientWidth * 0.7), behavior: "smooth" });
  $("#ctlMoreL").addEventListener("click", () => page(-1));
  $("#ctlMoreR").addEventListener("click", () => page(1));
  c.addEventListener("scroll", syncCtlMore, { passive: true });
  /* a control that is only partly in view is not scrolled by focus alone; bring the focused one wholly into view */
  c.addEventListener("focusin", e => {
    if (c.scrollWidth > c.clientWidth + 2 && e.target.scrollIntoView)
      e.target.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  addEventListener("resize", syncCtlMore);
  if (window.ResizeObserver) new ResizeObserver(syncCtlMore).observe(c);
  syncCtlMore();
}
function syncSky() {
  const avail = MOB && S.view === "galaxy";
  if (avail !== skyAvail || (skyOn && !avail)) setSky(skyOn && avail);
}
$("#skyBtn").addEventListener("click", () => setSky(!skyOn));
bindCtlMore();
$("#chronT").addEventListener("click",()=>{if(!MOB)return;const open=chron.classList.contains("closed");chron.classList.toggle("closed",!open);chron.classList.toggle("open-c",open);if(open){dosCollapsed=true;dos.classList.add("collapsed");}chronH();});
if(MOB)chron.classList.add("closed");

/* ===================== LEGEND (PACK_FORMAT 15) ===================== */
function renderLegend(){const b=S.book;let L=[];
  if(typeof K.legend==="function"){try{L=ARR(K.legend(b,HOOK_API));}catch(e){console.warn(e);}}
  else ARR(K.legend).forEach(it=>{if(!it)return;
    if(it.bookColors){if(b){L.push([BOOKS[b].c,(it.label||"")+" · "+BOOKS[b].title]);[...S.also].forEach(x=>L.push([BOOKS[x].c,BOOKS[x].title]));}else L.push(["linear-gradient(90deg,"+BOOK_IDS.map(k=>BOOKS[k].c).join(",")+")",it.allLabel||it.label||""]);return;}
    if(it.books&&b&&!ARR(it.books).includes(b))return;if(it.book!=null&&b&&b<it.book)return;
    L.push([it.color||"#fff",it.label||""]);});
  $("#legend").innerHTML=L.map(l=>'<span><i style="background:'+esc(l[0])+'"></i>'+esc(l[1])+'</span>').join("");}

/* ===================== CODEX ===================== */
let cxTab=K.codex.length?K.codex[0].id:null;
/* reference cards (PACK_FORMAT 13.1): codex entries with an id can be opened directly */
let cxHl=null;
const CX_BY={};
K.codex.forEach(t=>t.list.forEach(x=>{if(x.id)CX_BY[x.id]={tab:t.id,x};}));
function cxName(id){return CX_BY[id]?CX_BY[id].x.name:id;}
function cxFirst(x){return x.first||(x.books&&x.books.length?Math.min(...x.books):1);}
/* reached under the current gate; with independent works an entry also opens through any of its `books` */
function cxUp(x){return INDEP.size?upTo(cxFirst(x))||anyUp(x.books):cxFirst(x)<=S.book;}
/* codexSplit compares a number with the gate: with independent works pass 0 (reached) or Infinity (locked) */
const cxGateOf=x=>INDEP.size?(cxUp(x)?0:Infinity):cxFirst(x);
/* one codex entry; Track A entries also show their layer chips and dates. A reference card (x.id, PACK_FORMAT 13.1)
   keeps its cx-<id> element id, and gets the "hl" class when it is the card a reference-card link asked for
   (openCodex sets cxHl, then scrolls the codex body to that id). */
function cxItem(x){const more=ARR(x.more).filter(m=>m&&(INDEP.size?upTo(m[0]):m[0]<=EFF())).map(m=>m[1]).join(" ");
  const lm=LY&&(x.layers||x.layer||x.when!=null)?'<span class="lmeta">'+LY.itemMeta(LAY,TL,x)+'</span>':"";
  const dk=x.key!=null?' data-key="'+esc(x.key)+'"':"";
  const hl=x.id&&x.id===cxHl?" hl":"",id=x.id?' id="cx-'+esc(x.id)+'"':"";
  return '<div class="cx-item'+hl+'"'+id+dk+'><h3 tabindex="-1">'+esc(x.name)+'</h3>'+(x.role||x.books||lm?'<div class="r">'+esc(x.role||"")+(x.books?" "+bks(x.books):"")+lm+'</div>':"")+'<p>'+esc((cxDesc(x)||"")+(more?" "+more:""))+'</p>'+cxSrc(x)+cxSee(x)+'</div>';}
/* PACK_FORMAT 6.2: with independent works an entry's `eras:{book:{desc}}` replaces its text once that book is shown */
function cxDesc(x){return INDEP.size&&x.eras?eraVal(x,"desc"):x.desc;}
/* optional source locators on a codex entry: src:[{t:"Moses 2",u:"https://…"}]; only https links are made */
function cxSrc(x){const s=ARR(x.src).filter(r=>r&&r.t);if(!s.length)return"";
  return '<p class="cx-src">Source: '+s.map(r=>/^https:\/\/[^\s"<>]+$/.test(String(r.u||""))?'<a href="'+esc(r.u)+'" target="_blank" rel="noopener noreferrer">'+esc(r.t)+'</a>':esc(r.t)).join(" · ")+'</p>';}
/* optional See-also links between codex entries: see:["key", {k:"key",r:"same place"}, "ev:eventId", …]
   (PACK_FORMAT 20.5). A link opens the target's section and scrolls to it; an "ev:" link closes the codex and opens
   that Chronicle event. `r` is an optional relation label shown before the link. A target the reader has not reached
   yet is left out (only counted); one hidden by the layer or year filter is named but not linked. A link never
   lowers the target's own work gate. */
const CXK=new Map();
K.codex.forEach(t=>t.list.forEach(x=>{if(x.key!=null&&!CXK.has(String(x.key)))CXK.set(String(x.key),{tab:t.id,x});}));
function cxReach(x){
  if(!LY)return CUM&&S.book&&!cxUp(x)?"locked":"ok";
  const sp=LY.codexSplit([x],S.layers,S.range,CUM,S.book,cxGateOf);
  return sp.shown.length?"ok":sp.locked?"locked":"filtered";}
function evReach(e){
  if(CUM&&S.book&&!upTo(e.book))return"locked";
  return filterOk(e)&&(!S.book||CUM||e.book===S.book)?"ok":"filtered";}
/* one See-also entry -> {kind,key,name,reach,rel} or null for an unknown key */
function cxSeeRef(v){
  const k=String(v&&typeof v==="object"?v.k:v);const rel=v&&typeof v==="object"&&v.r?String(v.r):"";
  if(k.startsWith("ev:")){const e=EV_BY[k.slice(3)];return e?{kind:"ev",key:e.id,name:e.title,reach:evReach(e),rel}:null;}
  const t=CXK.get(k);return t?{kind:"cx",key:String(t.x.key),name:t.x.name,reach:cxReach(t.x),rel}:null;}
function cxSee(x){
  const t=ARR(x.see).map(cxSeeRef).filter(Boolean);if(!t.length)return"";
  let later=0;const parts=[];
  t.forEach(r=>{const rl=r.rel?'<span class="cx-rel">'+esc(r.rel)+':</span> ':"";
    const nm=r.kind==="ev"?"In the Chronicle: "+r.name:r.name;
    if(r.reach==="locked")later++;
    else if(r.reach==="filtered")parts.push('<span class="cx-ref">'+rl+'<span class="cx-off">'+esc(nm)+' (hidden by the layer or year filter)</span></span>');
    else parts.push('<span class="cx-ref">'+rl+'<button type="button" class="cx-see" '+(r.kind==="ev"?"data-see-ev":"data-see")+'="'+esc(r.key)+'">'+esc(nm)+'</button></span>');});
  if(!parts.length&&!later)return"";
  const lt=later?'<span class="cx-off">'+later+' more unlock'+(later===1?"s":"")+' in later books</span>':"";
  return '<p class="cx-also"><span>See also:</span>'+parts.concat(lt?[lt]:[]).join("")+'</p>';}
function cxGo(key){const t=CXK.get(String(key));if(!t||cxReach(t.x)!=="ok")return;
  cxTab=t.tab;cxHl=null;renderCodex();
  const el=[...$("#cxBody").querySelectorAll(".cx-item[data-key]")].find(e=>e.dataset.key===String(key));if(!el)return;
  el.scrollIntoView({block:"start"});el.classList.add("cx-hit");setTimeout(()=>el.classList.remove("cx-hit"),1600);
  el.querySelector("h3").focus({preventScroll:true});}
function cxGoEvent(id){const e=EV_BY[id];if(!e||evReach(e)!=="ok")return;
  $("#codex").hidden=true;openEvent(id,true);
  /* the queued focus belongs to this activation only: any codex open/close, event, world, site, book or filter change
     in the meantime bumps the generation (cancelEvFocus) and the callback does nothing. The state checks stay as a
     second guard. */
  const gen=++cxFocusGen;
  setTimeout(()=>{if(gen!==cxFocusGen||!$("#codex").hidden||S.ev!==id||evReach(e)!=="ok")return;
    const it=dos.querySelector('[data-ev="'+id+'"]');if(it)it.focus({preventScroll:true});},60);}
let cxFocusGen=0;
function cancelEvFocus(){cxFocusGen++;}
$("#cxBody").addEventListener("click",e=>{const b=e.target.closest("[data-see],[data-see-ev]");if(!b)return;
  if(b.dataset.seeEv!=null)cxGoEvent(b.dataset.seeEv);else cxGo(b.dataset.see);});
function renderCodex(){if(!cxTab)return;$("#cxTabs").innerHTML=K.codex.map(t=>'<button class="btn" data-tab="'+esc(t.id)+'" aria-pressed="'+(t.id===cxTab)+'">'+esc(t.t)+'</button>').join("");
  /* narrow screens show the same sections as one compact chooser instead of a wall of stacked tab buttons */
  $("#cxPick").innerHTML=K.codex.map(t=>'<option value="'+esc(t.id)+'"'+(t.id===cxTab?" selected":"")+'>'+esc(t.t)+'</option>').join("");
  const tab=K.codex.find(t=>t.id===cxTab)||K.codex[0];
  const sp=LY?LY.codexSplit(tab.list,S.layers,S.range,CUM,S.book,cxGateOf):null;
  const list=sp?sp.shown:tab.list.filter(x=>!CUM||!S.book||cxUp(x));const hid=sp?sp.locked:tab.list.length-list.length;const flt=sp?sp.filtered:0;
  $("#cxBody").innerHTML=list.map(cxItem).join("")+
    (hid?'<p class="cx-hid">'+hid+' more entr'+(hid===1?"y unlocks":"ies unlock")+' in later books.</p>':"")+
    (flt?'<p class="cx-hid">'+flt+' entr'+(flt===1?"y is":"ies are")+' hidden by the layer or year filter.</p>':"");
  $("#cxNote").textContent=CUM?(S.book?"Reading through "+BOOKS[S.book].title+[...S.also].map(b=>" + "+BOOKS[b].title).join(""):(BOOK_IDS.length>1?"All "+nBooksWord+" books · spoilers":"")):"";}
/* RC64-O1: on wider screens, if the section buttons wrap past two rows, switch to the compact chooser. Measured with
   the buttons shown, so it adapts to label length, section count and window size; phones always use the chooser. */
function cxFit(){const panel=$("#codex .panel"),tabs=$("#cxTabs");if(!panel||$("#codex").hidden)return;
  panel.classList.remove("cx-compact");if(tabs.offsetParent===null)return;
  const rows=new Set([...tabs.querySelectorAll(".btn")].map(b=>b.offsetTop)).size;
  if(rows>2)panel.classList.add("cx-compact");}
addEventListener("resize",()=>{if(!$("#codex").hidden)cxFit();});
$("#cxTabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b){cxTab=b.dataset.tab;renderCodex();cxFit();}});
$("#cxPick").addEventListener("change",e=>{cxTab=e.target.value;renderCodex();$("#cxBody").scrollTop=0;});
function openCodex(tab,entry){cancelEvFocus();cxHl=null;
  if(entry&&CX_BY[entry]){cxTab=CX_BY[entry].tab;cxHl=entry;}
  else if(tab&&K.codex.some(t=>t.id===tab))cxTab=tab;
  renderCodex();$("#codex").hidden=false;cxFit();$("#cxClose").focus();
  /* scroll only the codex body (scrollIntoView would also scroll the page) */
  const it=cxHl&&document.getElementById("cx-"+cxHl);const body=$("#cxBody");
  if(body)body.scrollTop=it?Math.max(0,it.offsetTop-body.offsetTop-12):0;
}
function closeCodex(){if($("#codex").hidden)return;cancelEvFocus();$("#codex").hidden=true;$("#cxBtn").focus();}
$("#cxBtn").addEventListener("click",()=>openCodex());
$("#cxClose").addEventListener("click",closeCodex);
$("#codex").addEventListener("click",e=>{if(e.target.id==="codex")closeCodex();});
/* keep Tab inside the Codex dialog while it is open */
$("#codex").addEventListener("keydown",e=>{
  if(e.key!=="Tab")return;
  const f=[...$("#codex").querySelectorAll("button,select,[href],[tabindex]:not([tabindex='-1'])")].filter(x=>!x.disabled&&x.offsetParent!==null);
  if(!f.length)return;const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
addEventListener("keydown",e=>{if(e.key==="Escape"){if(TOUR.on)tourStop();else if(TRV&&TRV.open)TRV.close();else if(!$("#codex").hidden)closeCodex();else if(S.view==="place"){if(S.lm)selectLandmark(null);else leavePlace();}else if(S.view==="world")ascend();}});

/* ===================== CRUMBS & HINT ===================== */
function renderCrumbs(){asVisible(renderCrumbsNow);}
function renderCrumbsNow(){const c=$("#crumbs");let h='<button data-c="gal">'+esc(UI.galaxyCrumb)+'</button><i>›</i>';
  const w=S.sel&&WORLD_BY[S.sel];const gc=w&&groupOpt(w,"crumb",null);
  if(gc)h+='<button data-c="'+(gc.ascendOnly?"sat":"web")+'">'+esc(gc.label||GROUP_NAME(w.group))+'</button>';
  else if(UI.crumbGroups)h+='<button data-c="web"'+(!w?' class="here"':"")+'>'+(w?esc(GROUP_NAME(w.group)):esc(UI.homeCrumb))+'</button>';
  else h+='<button data-c="web"'+(!w?' class="here"':"")+'>'+esc(UI.homeCrumb)+'</button>';
  if(w)h+='<i>›</i><button data-c="world" class="'+(S.view==="world"&&!S.site?"here":S.view==="galaxy"?"here":"")+'">'+esc(w.name)+'</button>';
  if(S.view==="world"&&S.site)h+='<i>›</i><span class="here">'+esc(siteName(w,S.site))+'</span>';
  if(S.view==="place"&&S.site){const lm=S.lm&&PLACES&&PLACES.landmarks().find(l=>l.id===S.lm);
    h+='<i>›</i>'+(lm?'<button data-c="place">'+esc(siteName(w,S.site))+'</button><i>›</i><span class="here">'+esc(lm.name)+'</span>':'<span class="here">'+esc(siteName(w,S.site))+'</span>');}
  c.innerHTML=h;}
$("#crumbs").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;const k=b.dataset.c;
  if(k==="gal")flyGalaxy();else if(k==="web")flyHuman();else if(k==="sat"){if(S.view!=="galaxy")ascend();}else if(k==="place")selectLandmark(null);
  else if(k==="world"){if(S.view==="place")leavePlace();else if(S.view==="world")selectSite(null);else descend(S.sel);}});
let hintT=0;function hint(t){const h=$("#navhint");h.textContent=t;h.style.opacity=1;clearTimeout(hintT);hintT=setTimeout(()=>h.style.opacity=0,5200);}

/* ===================== REALMS (PACK_FORMAT 19) =====================
   One space, three views. Physical: the map as drawn. Cognitive: the same worlds with the empty
   space between them compressed, each world shown as its subastral. Spiritual: no distance at all;
   worlds gather by Connection around the Shards that invest them. */
const RL=K.raw.realms||null;const RCOG=(RL&&RL.cognitive)||{},RSPI=(RL&&RL.spiritual)||{};
const REALM_FX=[];
WORLDS.forEach(w=>{w.posP=w.pos.clone();});
const RCENTER=resolvePoint(RL&&RL.center)||SOL.clone();
function groupAnchor(gid){const gr=GROUP_BY[gid];if(gr&&gr.anchor&&WORLD_BY[gr.anchor])return WORLD_BY[gr.anchor].posP.clone();
  const ws=WORLDS.filter(w=>w.group===gid);const c=new THREE.Vector3();ws.forEach(w=>c.add(w.posP));return c.multiplyScalar(1/Math.max(1,ws.length));}
const ANCH={};K.groups.forEach(gr=>ANCH[gr.id]=groupAnchor(gr.id));
const anchorOf=w=>w.realmAnchor&&WORLD_BY[w.realmAnchor]?ANCH[WORLD_BY[w.realmAnchor].group]:ANCH[w.group];
{const kO=RCOG.compress==null?.4:RCOG.compress,kI=RCOG.compressInner==null?.75:RCOG.compressInner;
  WORLDS.forEach(w=>{const a=anchorOf(w);w.posC=RCENTER.clone().add(a.clone().sub(RCENTER).multiplyScalar(kO)).add(w.posP.clone().sub(a).multiplyScalar(kI));});}
const SHARDS=ARR(RSPI.shards).filter(x=>x&&x.id);const SNODE={};
{const n=SHARDS.length||1,R0=RSPI.radius||14,lift=RSPI.lift==null?1.5:RSPI.lift;
  SHARDS.forEach((sh,i)=>{const a=i/n*TAU+(RSPI.rot||0);SNODE[sh.id]=RCENTER.clone().add(new THREE.Vector3(Math.sin(a)*R0,lift,Math.cos(a)*R0));});
  WORLDS.forEach(w=>{const gr=GROUP_BY[w.group]||{};const own=w.realms&&w.realms.spiritual&&w.realms.spiritual.shards;
    const sp=ARR(own||w.spirit||gr.spirit).filter(id=>SNODE[id]);w.spiritShards=sp;let an;
    if(sp.length){an=new THREE.Vector3();sp.forEach(id=>an.add(SNODE[id]));an.multiplyScalar(1/sp.length);an=RCENTER.clone().add(an.sub(RCENTER).multiplyScalar(RSPI.pull==null?.58:RSPI.pull));}
    else{const R=rng(hashStr(w.group+"sp"));const a=R()*TAU;an=RCENTER.clone().add(new THREE.Vector3(Math.sin(a)*R0*.2,lift*.6,Math.cos(a)*R0*.2));}
    w.posS=an.add(w.posP.clone().sub(anchorOf(w)).multiplyScalar(RSPI.inner==null?.45:RSPI.inner));});}
/* Cognitive extras: embers in the dark between subastrals, glows for each subastral and perpendicularity */
function realmSprite(tex,scale,op,realm,world,off,first,pulse,stretch){const sp=glowSprite(tex,scale,op);if(stretch)sp.scale.set(scale*stretch[0],scale*stretch[1],1);
  sp.visible=false;if(!world&&off)sp.position.copy(off);gal.add(sp);const f={s:sp,op,realm,world,off:world?(off||new THREE.Vector3()):new THREE.Vector3(),first,pulse,ph:Math.random()*6};REALM_FX.push(f);return f;}
if(RL){
  if(RL.cognitive){const n=MOB?1600:3600,R=rng(5);const p=new Float32Array(n*3),c=new Float32Array(n*3),z=new Float32Array(n);const spread=RCOG.emberSpread||12;
    for(let i=0;i<n;i++){const v=new THREE.Vector3(gauss(R),gauss(R)*.35,gauss(R)).multiplyScalar(spread);p.set([RCENTER.x+v.x,RCENTER.y+v.y,RCENTER.z+v.z],i*3);
      const t=R();const col=t<.7?[1,.45,.18]:t<.9?[1,.7,.35]:[.8,.6,1];const b=.25+R()*.5;c.set([col[0]*b,col[1]*b,col[2]*b],i*3);z[i]=.05+R()*.12;}
    const em=new THREE.Points(pointsGeo(p,c,z),galMat.clone());em.material.uniforms.uAlpha.value=1;em.visible=false;em.frustumCulled=false;gal.add(em);REALM_FX.push({s:em,realm:"cognitive",op:1});
    const SAS=ARR(RCOG.subastrals).filter(sa=>sa&&WORLD_BY[sa.world]&&WORLD_BY[sa.world].posC);const SAC=new THREE.Vector3();SAS.forEach(sa=>SAC.add(WORLD_BY[sa.world].posC));if(SAS.length)SAC.multiplyScalar(1/SAS.length);
    /* subastral names fan outward from the middle of the cluster so they do not pile up */
    const saOff=sa=>{if(sa.off)return sa.off;const w=WORLD_BY[sa.world];const r=sa.r||2.2;if(!w.posC)return [0,-r*.42,0];const d=w.posC.clone().sub(SAC);d.y=0;if(d.length()<1e-3)return [0,-r*.42,0];d.normalize().multiplyScalar(r*1.25+1.1);return [d.x,-r*.2,d.z];};
    ARR(RCOG.subastrals).forEach(sa=>{if(!sa||!WORLD_BY[sa.world])return;const tex=glowTex([[0,"rgba(255,255,255,.9)"],[.35,sa.color||"#8a6fe8"],[1,"rgba(0,0,0,0)"]]);
      realmSprite(tex,sa.r||2.2,sa.op==null?.42:sa.op,"cognitive",sa.world,new THREE.Vector3(),sa.first,true);
      if(sa.name)regionLabel(sa.name,WORLD_BY[sa.world].pos.clone(),.6,60,false,sa.first?{first:sa.first}:null,{world:sa.world,off:saOff(sa),realm:"cognitive"});});
    ARR(RCOG.perps).forEach(pp=>{if(!pp||!WORLD_BY[pp.world])return;const tex=glowTex([[0,"rgba(255,255,255,1)"],[.25,pp.color||"rgba(200,220,255,.6)"],[1,"rgba(0,0,0,0)"]]);
      realmSprite(tex,.5,.85,"cognitive",pp.world,new THREE.Vector3(0,.35,0),pp.first,true,[.35,2.4]);});}
  if(RL.spiritual){const core=glowTex([[0,"rgba(255,250,235,1)"],[.25,"rgba(255,220,150,.45)"],[1,"rgba(0,0,0,0)"]]);
    realmSprite(core,RSPI.coreSize||6,.75,"spiritual",null,RCENTER.clone().add(new THREE.Vector3(0,RSPI.lift==null?1.5:RSPI.lift,0)),null,true);
    if(RSPI.coreLabel)regionLabel(RSPI.coreLabel,RCENTER.clone().add(new THREE.Vector3(0,(RSPI.lift==null?1.5:RSPI.lift)+1.6,0)),2,400,true,RSPI.coreFirst?{first:RSPI.coreFirst}:null,{realm:"spiritual"});
    SHARDS.forEach(sh=>{const tex=glowTex([[0,"rgba(255,255,255,1)"],[.3,sh.color||"#f0d890"],[1,"rgba(0,0,0,0)"]]);realmSprite(tex,sh.size||2.4,.8,"spiritual",null,SNODE[sh.id].clone(),sh.first,true);
      regionLabel(sh.name||sh.id,SNODE[sh.id].clone().add(new THREE.Vector3(0,1.1,0)),2,400,!!sh.major,sh.first?{first:sh.first}:null,{realm:"spiritual"});});}
}
/* Connection threads in the Spiritual Realm: each Shard to the Shattering, each world to the Shards that invest it */
function realmThreads(){if(S.realm!=="spiritual"||!RL||!RL.spiritual)return;const mid=RCENTER.clone().add(new THREE.Vector3(0,RSPI.lift==null?1.5:RSPI.lift,0));
  SHARDS.forEach(sh=>{const id="sp_"+sh.id;const m=linkMaterial(sh.color||"#f0d890",.85,.25,1.2);const l=linkLines([[mid,SNODE[sh.id]]],m,.02);LINKS[id]=l;
    LINK_DEFS.push({id,L:{realm:"spiritual"},op:{all:.35,cur:.35,past:.35},minBook:sh.first||null});});
  WORLDS.filter(w=>w.spiritShards&&w.spiritShards.length&&(w.major||w.spiritThread)).forEach(w=>w.spiritShards.forEach(sid=>{const sh=SHARDS.find(x=>x.id===sid);const id="spw_"+w.id+"_"+sid;
    const m=linkMaterial((sh&&sh.color)||"#f0d890",.85,.5,2);const l=linkLines([[w.pos.clone(),SNODE[sid]]],m,.06);LINKS[id]=l;
    LINK_DEFS.push({id,L:{realm:"spiritual"},op:{all:.6,cur:.6,past:.6},minBook:Math.max(firstOf(w),(sh&&sh.first)||0)||null});}));}
let RT=null;
const realmTarget=w=>S.realm==="cognitive"?w.posC:S.realm==="spiritual"?w.posS:w.posP;
function placeWorlds(k){const pa=markerPts.geometry.attributes.position;WORLDS.forEach((w,i)=>{if(RT)w.pos.lerpVectors(RT.from[i],RT.to[i],k);else w.pos.copy(realmTarget(w));pa.setXYZ(i,w.pos.x,w.pos.y,w.pos.z);});pa.needsUpdate=true;}
function stepRealmTween(){if(!RT)return;const k=clamp((performance.now()-RT.t0)/RT.dur,0,1);placeWorlds(ease(k));if(k>=1){RT=null;rebuildLinks();}}
const STYLE_IX={beads:0,mist:1,plasma:2,paint:3,unsea:4};
function realmLook(w){const r=S.realm;if(r==="cognitive"){const c=Object.assign({},RCOG.look||{},(w.realms&&w.realms.cognitive)||{});return {i:1,st:STYLE_IX[c.style]!=null?STYLE_IX[c.style]:0,c1:c.c1||"#6a4ab0",c2:c.c2||"#b8a0ff",c3:c.c3||"#121018"};}
  if(r==="spiritual"){const cs=(w.spiritShards||[]).map(id=>(SHARDS.find(x=>x.id===id)||{}).color).filter(Boolean);const d=RSPI.color||"#f0d890";return {i:2,st:0,c1:cs[0]||d,c2:cs[1]||cs[0]||d,c3:"#0a0810"};}
  return {i:0,st:0,c1:"#000",c2:"#000",c3:"#000"};}
function applyRealmToPlanet(){if(!PL)return;const L=realmLook(PL.w);const u=PL.mat.uniforms;u.uRealm.value=L.i;u.uRStyle.value=L.st;u.uRC1.value.copy(CL(L.c1));u.uRC2.value.copy(CL(L.c2));u.uRC3.value.copy(CL(L.c3));
  const phys=S.realm==="physical";if(PL.clouds)PL.clouds.visible=phys;if(PL.atmo)PL.atmo.visible=S.realm!=="spiritual";if(PL.atmo&&PL.atmo.material.uniforms){if(!PL.atmoC)PL.atmoC=PL.atmo.material.uniforms.uC.value.clone();PL.atmo.material.uniforms.uC.value.copy(phys?PL.atmoC:CL(L.c2).multiplyScalar(.6));}
  if(PL.ring)PL.ring.visible=S.realm!=="spiritual";PL.moons.forEach(m=>m.piv.visible=phys);
  WSKY.forEach(o=>o.visible=phys);sunSprite.visible=S.realm!=="spiritual";sunHalo.visible=phys;sunSprite.scale.setScalar(phys?140:38);
  if(!phys)sunSprite.material.color.copy(C("#ffffff"));else sunSprite.material.color.copy(C((PL.w.star&&PL.w.star.col)||"#fff4e0"));
  renderer.setClearColor(S.realm==="cognitive"?0x030206:S.realm==="spiritual"?0x06040a:0x04050b,1);}
const REALM_GAL={physical:{g:1,d:.55,clear:0x04050b},cognitive:{g:.1,d:.05,clear:0x030206},spiritual:{g:.04,d:0,clear:0x06040a}};
function setRealmLook(){const L=REALM_GAL[S.realm];galMat.uniforms.uAlpha.value=L.g;dustMat.uniforms.uAlpha.value=L.d;renderer.setClearColor(L.clear,1);}
const realmFirst=r=>RL&&RL[r]&&RL[r].first||0;
const realmOpen=r=>r==="physical"||!CUM||!S.book||S.book>=realmFirst(r);
function renderRealmBar(){const bar=$("#realms");if(!bar)return;if(!realmOpen(S.realm)){setRealm("physical",true);}
  bar.querySelectorAll("button").forEach(b=>{const r=b.dataset.r;const open=realmOpen(r);b.disabled=!open;b.setAttribute("aria-pressed",String(r===S.realm));
    b.title=open?((RL[r]||{}).tip||""):("Appears from "+(BOOKS[realmFirst(r)]?BOOKS[realmFirst(r)].title:"a later book"));});}
function setRealm(r,quiet){if(!RL||r===S.realm||(r!=="physical"&&!RL[r]))return;S.realm=r;setRealmLook();
  if(S.view==="galaxy"){RT={t0:performance.now(),dur:1500,from:WORLDS.map(w=>w.pos.clone()),to:WORLDS.map(realmTarget)};
    Object.values(LINKS).forEach(l=>l.visible=false);
    if(S.sel&&WORLD_BY[S.sel]){const w=WORLD_BY[S.sel];orbG.flyTo(realmTarget(w),flyDistFor(w),orbG.gyaw,orbG.pitch,1500);}
    else if(!quiet)orbG.flyTo(HOME_AT.clone().lerp(RCENTER,S.realm==="physical"?0:1),S.realm==="spiritual"?(RSPI.dist||52):HOME.dist*(S.realm==="cognitive"?(RCOG.zoom||.7):1),orbG.gyaw,HOME.pitch,1500);}
  else{RT=null;placeWorlds(1);rebuildLinks();applyRealmToPlanet();const w=WORLD_BY[S.sel];if(w)buildSiteLabels(w);}
  if(S.sel&&!seen(WORLD_BY[S.sel])){if(S.view==="world")ascend(()=>{S.sel=null;refreshAll();});else S.sel=null;}
  if(!quiet)refreshAll();}
function realmCard(w){if(!RL||S.realm==="physical")return "";const R=RL[S.realm]||{};
  if(!w)return '<div class="realmcard"><p class="eyebrow">'+esc(R.title||S.realm)+'</p><p>'+esc(R.text||"")+'</p></div>';
  const rw=w.realms&&w.realms[S.realm];const t=rw&&rw.blurb?rw.blurb:(R.unknown||"");if(!t&&!(rw&&rw.name))return "";
  return '<div class="realmcard"><p class="eyebrow">'+esc((rw&&rw.name)||R.title||S.realm)+'</p><p>'+esc(t)+'</p></div>';}
if($("#realms"))$("#realms").addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(!b||b.disabled)return;setRealm(b.dataset.r);});

/* ===================== LAYERS & TIMELINE (PACK_FORMAT 20) ===================== */
const filtersEl=$("#filters");let fDrag=false,fPend=false;
/* rebuilding the bar keeps keyboard focus on the same control (a year handle or layer chip), so arrow keys keep working */
function renderFilters(){if(!filtersEl||!LY||fDrag)return;const fa=document.activeElement,ds=fa&&filtersEl.contains(fa)?fa.dataset:null;
  filtersEl.innerHTML=LY.renderBar(LAY,TL,S.layers,S.range);
  const k=ds&&(ds.tl?'[data-tl="'+CSS.escape(ds.tl)+'"]':ds.layer?'[data-layer="'+CSS.escape(ds.layer)+'"]':null),n=k&&filtersEl.querySelector(k);if(n)n.focus({preventScroll:true});}
function applyFilters(){cancelEvFocus();
  if(S.sel&&!seen(WORLD_BY[S.sel])){if(S.view==="world"){ascend(()=>{S.sel=null;refreshAll();});return;}S.sel=null;}
  if(S.view==="world"&&S.sel){const w=WORLD_BY[S.sel];if(S.site){const st=(w.sites||[]).find(x=>x.id===S.site);if(st&&!siteSeen(st))S.site=null;}buildSiteLabels(w);}
  if(S.ev&&EV_BY[S.ev]&&!filterOk(EV_BY[S.ev]))S.ev=null;
  refreshAll();}
/* read the two year handles (they never cross) and update the readout without rebuilding the bar mid-drag */
function readRange(moved){const ins=filtersEl.querySelectorAll("input[data-tl]");if(ins.length<2)return;let a=+ins[0].value,b=+ins[1].value;
  if(a>b){if(moved===ins[0]){a=b;ins[0].value=b;}else{b=a;ins[1].value=a;}}
  S.range=LY.rangeFromHandles(TL,S.range,a,b);const r=S.range||[TL.min,TL.max];
  const mn=+ins[0].min,mx=+ins[0].max,pc=v=>(mx===mn?0:(v-mn)/(mx-mn)*100).toFixed(2)+"%";
  const tr=filtersEl.querySelector(".tl-track");if(tr){tr.style.setProperty("--a",pc(a));tr.style.setProperty("--b",pc(b));}
  ins[0].setAttribute("aria-valuetext",LY.fmtYear(r[0],TL.style));ins[1].setAttribute("aria-valuetext",LY.fmtYear(r[1],TL.style));
  const y=filtersEl.querySelector(".tl-y");if(y)y.textContent=LY.fmtRange(S.range,TL);}
if(filtersEl&&LY){
  filtersEl.addEventListener("click",e=>{const b=e.target.closest("[data-layer]");if(b){S.layers=LY.toggleLayer(LAY,S.layers,b.dataset.layer);applyFilters();return;}
    if(e.target.closest('[data-tl="all"]')){S.range=null;applyFilters();}});
  filtersEl.addEventListener("input",e=>{const i=e.target.closest("input[data-tl]");if(!i)return;fDrag=true;readRange(i);
    if(!fPend){fPend=true;requestAnimationFrame(()=>{fPend=false;applyFilters();});}});
  filtersEl.addEventListener("change",e=>{if(!e.target.closest("input[data-tl]"))return;readRange(e.target);fDrag=false;applyFilters();});}

/* ===================== FAMILY TREE (PACK_FORMAT 21; tree.js) ===================== */
/* A node is hidden by the spoiler gate (book) and only faded by the layer and year filters, so the
   shape of the tree stays readable while the filters point at part of it. */
function treeNodeSeen(n){
  if(!S.book)return true;
  if(n.first!=null&&S.book<n.first)return false;
  if(n.books&&n.books.length)return CUM?Math.min(...n.books)<=S.book:n.books.includes(S.book);
  return true;}
function goPlace(wid,sid){
  if(!WORLD_BY[wid])return;
  if(!sid||noSurface(WORLD_BY[wid])){if(S.view==="world"&&S.sel!==wid)ascend(()=>selectWorld(wid,true));else if(S.view!=="world")selectWorld(wid,true);return;}
  if(S.view==="world"&&S.sel===wid){selectSite(sid);return;}
  if(S.view==="world"){S.sel=wid;descend(wid);}else descend(wid);
  selectSiteLater(wid,sid,1000);}
TRV=K.raw.tree&&window.AtlasTree?window.AtlasTree.createView({
  el:$("#tree"),pack:K.raw,LY,LAY,TL,noteLabels:NOTE_LBL,
  visible:treeNodeSeen,filterOk,
  placeName:(wid,sid)=>{const w=WORLD_BY[wid];const st=w&&(w.sites||[]).find(x=>x.id===sid);return st&&siteSeen(st)?st.name:"";},
  onShow:(n,sid)=>goPlace(n.world,sid),
  onChange:()=>syncURL()}):null;
if(TRV)$("#trBtn").addEventListener("click",()=>TRV.show());
/* synchronoptic timeline (timeline.js / timeline-view.js): same spoiler and layer gates as the atlas */
TLV=$("#timeline")&&window.AtlasTimelineView?window.AtlasTimelineView.createView({
  el:$("#timeline"),pack:K.raw,axis:TL,
  /* the pack's own adapter (checkpoint 22): Standard Works records keep their book/layer/chapter gates below */
  model:window.AtlasTimeline.adapterFor(K.raw)(K.raw),
  /* relationship review sidecar (checkpoint 21): only a pack that declares one opts in; promotions still pass ok() */
  ...("timelineReview" in K.raw?{sidecar:K.raw.timelineReview,sourceVersion:K.raw.timelineSourceVersion}:{}),
  /* chapter-aware: S.chapter is null unless the current book declares chapters and the reader chose one, so a
     record gated to a chapter of the current book stays hidden until then (checkpoint 25) */
  ok:g=>treeNodeSeen(g)&&(!window.AtlasTimeline||window.AtlasTimeline.chapterOk(g,{book:S.book,chapter:S.chapter,cumulative:CUM}))&&(!LY||LY.layerOk(g,S.layers)),
  fmt:(y,ap)=>LY?LY.fmtYear(y,TL?TL.style:"BCE/CE",ap):String(y),
  colorFor:id=>{const l=(K.raw.layers||[]).find(x=>x.id===id);return l&&l.c||"#9db8ff";},
  /* internal codex references are navigation, never citations (timeline review TL-R01) */
  refName:id=>CX_BY[id]?(CX_BY[id].x.name||CX_BY[id].x.title||id):null,
  openRef:id=>{if(CX_BY[id])openCodex(null,id);},
  onChange:()=>tlChanged()}):null;
/* Back/Forward: opening the timeline pushes a history entry, so Back closes it and Forward reopens it (with its
   selection); closing it with its own button or Escape steps back over that entry, keeping the two in step. */
let tlWasOpen=false,tlFromHistory=false;
function tlChanged(){const o=!!(TLV&&TLV.open);
  if(o!==tlWasOpen){tlWasOpen=o;
    if(urlReady&&!tlFromHistory){
      if(o){try{history.pushState({atlasTimeline:true},"",urlFor());}catch(e){}return;}
      if(history.state&&history.state.atlasTimeline){try{history.back();}catch(e){}return;}}}
  syncURL();}
/* also restores between two open timeline states (different order/collapse/selection) — TL-R05 */
function tlKey(q){return ["tl","tlc","tlsel"].map(k=>k+"="+(q.get(k)||"")).join("&");}
/* `hash` is the incoming URL captured before anything else ran (TL25-R1), so an earlier refresh cannot overwrite it */
function tlFromURL(hash){if(!TLV)return;if(hash==null)hash=location.hash;const q=new URLSearchParams((hash||"").replace(/^#/,""));const tl=q.has("tl");
  if(TLV.open===tl&&(!tl||tlKey(q)===tlKey(new URLSearchParams(urlFor().split("#")[1]||""))))return;tlFromHistory=true;try{if(tl)TLV.restore(hash);else TLV.close();}finally{tlFromHistory=false;}}
/* ===================== CHAPTER SELECTOR (timeline checkpoint 25) =====================
   Shown only in a cumulative atlas, for a selected book that declares `chapters` (AtlasTimeline.chapterCount).
   "Not set" (null) is the default and the fail-closed state: the current book's chapter-gated timeline records
   stay hidden. Changing book resets it; a link's `ch` is accepted only for the book that link names. The atlas's
   own world/event panels do not gate on chapters (no pack declares chapter gates outside the timeline yet). */
function chapterPosOf(b,raw){const T=window.AtlasTimeline;return CUM&&T&&T.chapterPos?T.chapterPos(BOOKS,b,raw):null;}
function chapterCountOf(b){const T=window.AtlasTimeline;return CUM&&b&&T&&T.chapterCount?T.chapterCount(BOOKS,b):0;}
let chapterSelFor=null;
function renderChapterSel(){
  const wrap=$("#chapterWrap"),sel=$("#chapterSel");
  const n=chapterCountOf(S.book);
  if(!n)S.chapter=null;
  else if(S.chapter!=null&&chapterPosOf(S.book,S.chapter)!==S.chapter)S.chapter=null;
  if(!wrap||!sel)return;
  wrap.hidden=!n;
  const key=n?S.book+":"+n:null;
  if(key!==chapterSelFor){chapterSelFor=key;
    let h='<option value="">Not set</option>';
    for(let c=1;c<=n;c++)h+='<option value="'+c+'">Through '+c+'</option>';
    sel.innerHTML=n?h:"";}
  sel.value=S.chapter==null?"":String(S.chapter);}
if($("#chapterSel"))$("#chapterSel").addEventListener("change",e=>{S.chapter=chapterPosOf(S.book,e.target.value);refreshAll();});
/* same-document link or Back/Forward: apply `ch` only when the link names the book on screen; a missing or invalid
   `ch` there means "not set" */
function chapterFromURL(st){if(!S.book||st.book!==S.book)return;const c=chapterPosOf(S.book,st.ch);if(c!==S.chapter){S.chapter=c;refreshAll();}}
if(TLV)$("#tlBtn").addEventListener("click",()=>TLV.show());
else if($("#tlBtn"))$("#tlBtn").hidden=true;
else if($("#trBtn"))$("#trBtn").hidden=true;
/* "Show in the tree" from an open place */
dos.addEventListener("click",e=>{const t=e.target.closest("[data-tree-node]");if(!t||!TRV)return;e.stopPropagation();TRV.show(t.dataset.treeNode);},true);

/* ===================== ACTIONS ===================== */
const HOME=Object.assign({at:{sol:[0,0,0]},dist:58,pitch:.62,dur:2000},G.home||{},MOB&&G.homeMob?G.homeMob:{});
const OVER=Object.assign({at:{xyz:[0,0,40]},dist:1100,pitch:.95,dur:2200},G.overview||{});
const HOME_AT=resolvePoint(HOME.at)||SOL.clone(),OVER_AT=resolvePoint(OVER.at)||new THREE.Vector3(0,0,40);
function refreshAll(){document.body.classList.toggle("inplace",S.view==="place");renderChapterSel();renderRealmBar();renderFilters();renderIndex();renderDossier();renderChron();renderCrumbs();renderLegend();applyBookToScene();if(TRV)TRV.refresh();if(TLV)TLV.refresh();
  if(!$("#codex").hidden)renderCodex();afterRefresh();}
/* the realm a world (or one of its sites) is visible in, when the current realm hides it */
function needRealm(w,site){const rr=(site&&(site.realm||site.realms))||(w&&(w.realm||w.realms));if(!RL||!rr||typeof rr!=="string"&&!Array.isArray(rr))return null;const a=ARR(rr);return a.includes(S.realm)?null:a[0];}
function selectWorld(id,fly){if(!WORLD_BY[id])return;cancelEvFocus();if(id!==S.sel)placeGen++;if(S.view==="place"){if(id===S.sel){leavePlace();return;}leavePlace(()=>selectWorld(id,fly));return;}if(skyOn)setSky(false);const nr=needRealm(WORLD_BY[id]);if(nr)setRealm(nr,true);S.sel=id;S.site=null;S.ev=null;if(MOB)dosCollapsed=true;refreshAll();
  const w=WORLD_BY[id];if(fly&&S.view==="galaxy"){orbG.flyTo(w.pos,flyDistFor(w),orbG.gyaw,FLY_PITCH,1900);}
  if(S.view==="world")descend(id);}
function flyGalaxy(){if(S.view!=="galaxy"){ascend(()=>flyGalaxy());return;}orbG.flyTo(OVER_AT,OVER.dist,orbG.gyaw,OVER.pitch,OVER.dur);}
function flyHuman(){if(S.view!=="galaxy"){ascend(()=>flyHuman());return;}orbG.flyTo(HOME_AT,HOME.dist,orbG.gyaw,HOME.pitch,HOME.dur);}
const fade=$("#fade");
function transition(fn){fade.classList.add("on");setTimeout(()=>{fn();requestAnimationFrame(()=>fade.classList.remove("on"));},430);}
function fitDist(r){const hf=2*Math.atan(Math.tan(camW.fov*DEG/2)*camW.aspect);return r/Math.sin(Math.min(hf,camW.fov*DEG)/2);}
function descend(id,fromHistory){const w=WORLD_BY[id];if(!w)return;
  if(noSurface(w)){if(S.view==="world")ascend(()=>selectWorld(id,true));else selectWorld(id,true);return;}
  if(needRealm(w))setRealm(needRealm(w),true);
  S.sel=id;S.site=null;S.route=null;if(MOB)dosCollapsed=true;
  /* one history entry per visit to a surface, so Back returns to the galaxy */
  if(!fromHistory&&urlReady){const st={atlasSurface:true};if(history.state&&history.state.atlasSurface)history.replaceState(st,"",urlFor({view:"world",sel:id}));else history.pushState(st,"",urlFor({view:"world",sel:id}));}
  transition(()=>{S.view="world";hideTip();syncURL();
    const bk=$("#bake");bk.hidden=false;const bi=bk.querySelector("i");
    const go=()=>{buildPlanet(w,S.book,p=>{bi.style.width=(p*100).toFixed(0)+"%";if(p>=1)setTimeout(()=>bk.hidden=true,400);});buildSiteLabels(w);
      /* open with the world's best-known place turned toward the sun */
      const hero=SITE_EL.find(o=>o.s.id===w.hero)||SITE_EL[0];
      if(hero&&PL){const V=SUN_DIR.clone().multiplyScalar(.55).add(new THREE.Vector3(Math.sin(orbW.gyaw),0,Math.cos(orbW.gyaw)).multiplyScalar(.45));
        PL.root.rotation.y=Math.atan2(V.x,V.z)-Math.atan2(hero.dir.x,hero.dir.z);orbW.pitch=orbW.gpitch=clamp(Math.asin(hero.dir.y)*.6,-.6,.6);}};
    orbW.min=gfxFor(w,S.book).map?1.012:1.06;orbW.t.set(0,0,0);orbW.gt.set(0,0,0);orbW.dist=orbW.gdist=Math.max(w.view||(w.gfx&&w.gfx.type==="gas"?4.8:4.0),fitDist(w.ring?2.3:1.15));orbW.yaw=orbW.gyaw=.45;orbW.pitch=orbW.gpitch=.18;
    if(gfxFor(w,S.book).base==="earth"&&!EARTH_TEX)loadEarth().then(go);else go();
    S.interacted=false;
    Object.values(GL_LBL).forEach(l=>{l.style.opacity=0;l.style.pointerEvents="none";});REGIONS.forEach(r=>r.el.style.opacity=0);
    refreshAll();hint(MOB?UI.hints.worldMob:UI.hints.world);});}
/* Back from the surface. If descending pushed a history entry, go back through history so the browser's
   Back button and this button stay in step; popstate then does the work. */
let afterAscend=null;
/* DWT-01: one in-app history.back() at a time. history.state only changes when popstate arrives, so a second
   Back issued before then would step past the atlas's own entries (and can leave the document). A newer request
   made while a Back is pending replaces the pending continuation instead of issuing another Back.
   DWT-01b: the Back stays owned until its popstate (or a bfcache pageshow) arrives - no wall-clock expiry, so a
   slow traversal can never be followed by a second unresolved Back. A late traversal is only reported. */
let backPending=false;
function goBack(){if(backPending)return;backPending=true;history.back();
  setTimeout(()=>{if(backPending)console.warn("Atlas: history Back still pending; holding travel until it completes");},5000);}
/* DWT-01: while a Back or a leave/ascend fade is in flight the current view is about to change, so a newer travel
   request waits (only the latest is kept) and runs once the view has settled. */
let navBusy=0,navNext=null;
function navIdle(){return !navBusy&&!backPending;}
function navKick(){if(navNext&&navIdle()){const n=navNext;navNext=null;goEvent(n);}}
function navDone(){navBusy=Math.max(0,navBusy-1);navKick();}
function ascend(after){if(S.view==="place"){leavePlace(()=>ascend(after));return;}if(history.state&&history.state.atlasSurface){afterAscend=after||null;goBack();return;}doAscend(after);}
function doAscend(after){navBusy++;transition(()=>{S.view="galaxy";S.site=null;clearPlanet();freeMaps(null);SITE_EL.forEach(s=>s.el.remove());SITE_EL=[];clearRoutes();S.route=null;$("#bake").hidden=true;
  const w=WORLD_BY[S.sel];if(w){orbG.t.copy(w.pos);orbG.gt.copy(w.pos);orbG.dist=orbG.gdist=flyDistFor(w);}refreshAll();if(after)setTimeout(after,60);navDone();});}
/* DWT-03: a site selection delayed until a descent settles only runs if no newer navigation (place entry, site/world
   selection, event, book change) bumped placeGen meanwhile and the same world is still selected, so a late timer can
   never rename the site of a newer, committed or pending place entry. */
function selectSiteLater(wid,sid,ms){const g=placeGen;setTimeout(()=>{if(g===placeGen&&S.sel===wid)selectSite(sid);},ms);}
function selectSite(id){placeGen++;cancelEvFocus();
  /* DWO-S1: never keep an id that names no site of the selected world */
  const sw=S.sel&&WORLD_BY[S.sel];if(id&&sw&&!siteOf(sw,id))id=null;S.site=id;if(id&&MOB)dosCollapsed=false;renderDossier();renderCrumbs();syncURL();
  if(id&&PL){const o=SITE_EL.find(x=>x.s.id===id);if(o)turnToSite(o,Math.min(orbW.dist,2.4));}}
/* turn the world so the place sits in daylight, between the sun and the viewer */
function turnToSite(o,dist){S.interacted=true;
    const V=SUN_DIR.clone().multiplyScalar(.55).add(new THREE.Vector3(Math.sin(orbW.gyaw),0,Math.cos(orbW.gyaw)).multiplyScalar(.45));V.y=0;V.normalize();
    const vy=Math.atan2(V.x,V.z);const sy=Math.atan2(o.dir.x,o.dir.z);const r0=PL.root.rotation.y;PL.turn={t0:performance.now(),from:r0,to:r0+((((vy-sy)-r0+Math.PI)%TAU+TAU)%TAU-Math.PI)};
    const pitch=Math.asin(clamp(o.dir.y,-1,1));const dy=((vy-orbW.gyaw+Math.PI)%TAU+TAU)%TAU-Math.PI;
    orbW.flyTo(new THREE.Vector3(),dist,orbW.gyaw+dy,clamp(pitch,-1.2,1.2),1500);}
/* ===================== PLACES: ENTERING A SITE (PACK_FORMAT 22) ===================== */
/* a world the books give no named places still has a surface to stand on: an unnamed, schematic view */
const SURF={};
function surfaceSite(w){return SURF[w.id]||(SURF[w.id]={id:"__surface",name:w.name+" surface",surface:true,lat:0,lon:0,
  desc:"An unnamed stretch of "+w.name+"’s surface. The books name no places here, so this view is schematic: the land, sky and light come from the world’s own map."});}
const siteOf=(w,id)=>w&&(id==="__surface"?surfaceSite(w):(w.sites||[]).find(x=>x.id===id));
function canEnter(w,s){return !!(PLACES&&w&&s&&!noSurface(w)&&siteSeen(s));}
function canEnterEv(e){const w=WORLD_BY[e.world];return canEnter(w,siteOf(w,e.site));}
function enterBtn(w,s){return canEnter(w,s)&&S.site===s.id?'<span class="enter btn primary" role="button" tabindex="0" data-act="enter" data-id="'+esc(s.id)+'">Enter '+esc(s.name)+' ›</span>':"";}
/* landmarks follow the same book gating as sites */
function lmOk(l){if(!realmOk(l)||!filterOk(l))return false;const b=S.book||0;if(l.until&&b&&b>=l.until)return false;if(l.since&&b&&b<l.since)return false;
  if(!CUM||!b)return true;const f=l.first||(l.books&&l.books.length?Math.min(...l.books):null);return f==null||f<=b;}
let afterLeave=null,placeThen=null;
/* DWR-B: navigation generation. Book, selection, world and place changes bump it; delayed place-entry
   continuations and event effects only commit if it is unchanged and the event is still eligible. */
let placeGen=0;
/* DWT-01c: snapshot of the last committed (rendered) place while any in-place entry is still pending; overlapping
   requests inherit it so a cancellation never restores another uncommitted destination. Cleared on commit/leave. */
let pendPrev=null,pendGen=0;
/* DWT-02: an entry started from inside a place is still in flight (its fade has not committed and nothing newer
   superseded it), so S.site names a pending destination, not the rendered place */
const entryPending=()=>!!pendPrev&&pendGen===placeGen;
function evEligible(e){if(!e||!filterOk(e))return false;const w=WORLD_BY[e.world];if(!w||!seen(w))return false;
  if(S.book&&!(CUM?upTo(e.book):e.book===S.book))return false;return !e.site||canEnterEv(e);}
const AUD=window.AtlasPlacesAudio||null;let soundOn=false;try{soundOn=localStorage.getItem("atlas-sound")==="1";}catch(e){}
/* DWT-01a: `own` (optional) is the caller's ownership check; a tour/event travel passes one so tour Stop or a newer
   step cancels an entry whose fade has not committed yet (nothing is built and its history marker is dropped). */
function enterPlace(id,fromHistory,then,own){const w=WORLD_BY[S.sel];const s=siteOf(w,id);if(!canEnter(w,s))return;const gen=++placeGen;
  /* straight from the galaxy: no planet is baked; leaving the place descends to the surface then */
  const fromGal=S.view==="galaxy";if(needRealm(w,s))setRealm(needRealm(w,s),true);
  /* DWT-01c: entering from inside a place keeps the rendered place until the fade commits; remember what it was
     so a cancelled entry can put state and history back to the place still on screen */
  const prev=S.view==="place"?(pendPrev||{site:S.site,lm:S.lm,ev:S.ev,hs:history.state,href:location.href}):null;pendPrev=prev;pendGen=prev?gen:0;
  S.site=id;S.lm=null;S.ev=null;if(MOB)dosCollapsed=true;
  if(!fromHistory&&urlReady){const st={atlasSurface:true,atlasPlace:true,atlasEntry:gen};const u=urlFor({view:"place",site:id});
    if(fromGal)history.pushState({atlasSurface:true},"",urlFor({view:"world",site:id}));
    if(history.state&&history.state.atlasPlace)history.replaceState(st,"",u);else history.pushState(st,"",u);}
  const fe=$("#fade");if(fe)fe.dataset.label=s.name;
  transition(()=>{if(gen!==placeGen||(own&&!own())||S.site!==id||S.sel!==w.id||!canEnter(WORLD_BY[S.sel]||w,s)){cancelEntry(fromHistory,gen,id,prev);return;}
    S.view="place";pendPrev=null;hideTip();SITE_EL.forEach(o=>{o.el.style.opacity=0;o.el.style.pointerEvents="none";});
    Object.values(GL_LBL).forEach(l=>{l.style.opacity=0;l.style.pointerEvents="none";});REGIONS.forEach(r=>r.el.style.opacity=0);
    try{PLACES.enter(w,s,{book:S.book,gfx:gfxFor(w,S.book),defaults:K.raw.places||{},landmarkOk:lmOk});}
    catch(err){console.error("Atlas: could not build",s.id,err);S.view="world";refreshAll();return;}
    PLACES.setIdle(true);viewOffset();S.interacted=false;refreshAll();hint(MOB?UI.hints.placeMob:UI.hints.place);
    if(AUD&&soundOn){if(AUD.on)AUD.place(PLACES.place.sc.kind);}
    if(then)setTimeout(()=>{if(gen===placeGen&&S.view==="place"&&S.sel===w.id&&S.site===id)then();},500);});}
/* DWR-B: a pending entry superseded before its fade commits builds nothing; drop the place history entry it pushed.
   DWH-01: only the entry this call created (atlasEntry===gen) is dropped, never a newer pending entry's marker.
   DWT-01c: cancelled while still inside a place, restore the rendered place's state and history only if this entry
   still owns them (no newer navigation bumped placeGen and state still names this destination). */
function cancelEntry(fromHistory,gen,id,prev){if(S.view==="place"){if(!prev||gen!==placeGen||S.site!==id)return;
    pendPrev=null;S.site=prev.site;S.lm=prev.lm;S.ev=prev.ev;const hs=!fromHistory&&urlReady?history.state:null;
    if(hs&&hs.atlasPlace&&hs.atlasEntry===gen){try{history.replaceState(prev.hs,"",prev.href);}catch(e){}}
    if(PLACES){PLACES.focus(S.lm);if(!S.lm)PLACES.overview();}refreshAll();return;}
  const hs=!fromHistory&&urlReady?history.state:null;
  if(hs&&hs.atlasPlace&&hs.atlasEntry===gen){try{history.replaceState({atlasSurface:true},"",urlFor());}catch(e){}}
  refreshAll();}
function leavePlace(after){if(S.view!=="place"){if(after)after();return;}if(history.state&&history.state.atlasPlace){afterLeave=after||null;goBack();return;}doLeavePlace(after);}
function doLeavePlace(after){placeGen++;pendPrev=null;if(AUD)AUD.leave();
  if(!PL||!PL.w||PL.w.id!==S.sel){if(PLACES)PLACES.exit();S.lm=null;S.ev=null;S.view="galaxy";const site=S.site;descend(S.sel,true);if(site)selectSiteLater(S.sel,site,900);if(after)setTimeout(after,1000);return;}
  navBusy++;transition(()=>{if(PLACES)PLACES.exit();S.view="world";S.lm=null;S.ev=null;if(PL&&!(S.sel&&!worldBookOk(WORLD_BY[S.sel])))buildSiteLabels(WORLD_BY[S.sel]);else if(PL){SITE_EL.forEach(o=>o.el.remove());SITE_EL=[];}refreshAll();if(after)setTimeout(after,60);navDone();});}
function selectLandmark(id,quiet){if(S.view!=="place")return;
  /* R0-1: only a landmark the rendered place shows can be selected; a stale or later-book id (e.g. a deep link's lm) is dropped */
  S.lm=id&&PLACES.landmarks().some(l=>l.id===id)?id:null;PLACES.focus(S.lm);if(!S.lm)PLACES.overview();if(MOB&&id)dosCollapsed=false;
  if(!quiet){renderDossier();renderCrumbs();syncURL();const it=dos.querySelector('[data-lm="'+id+'"]');if(it&&!MOB)it.scrollIntoView({block:"nearest"});}}
/* an event inside the place: fly to its landmark, then play its scene */
function evInPlace(e,own){if(!e||S.view!=="place"||!evEligible(e)||S.sel!==e.world||(e.site&&S.site!==e.site))return;S.ev=e.id;const gen=placeGen;const has=e.lm&&PLACES.landmarks().some(l=>l.id===e.lm);
  if(has)selectLandmark(e.lm,true);else{S.lm=null;PLACES.focus(null);PLACES.overview();}
  PLACES.stopFx();if(e.fx)setTimeout(()=>{if(gen===placeGen&&(!own||own())&&S.view==="place"&&S.ev===e.id&&evEligible(e)&&S.site===(e.site||S.site)){PLACES.play(e.fx,has?e.lm:null);if(AUD)AUD.burst(e.fx);}},has?1300:600);
  renderDossier();renderCrumbs();syncURL();}
const PLACE_KIND={city:"City",capital:"Capital",town:"Town",village:"Village",palace:"Palace",fortress:"Fortress",castle:"Castle",port:"Port",spaceport:"Spaceport",station:"Station",habitat:"Habitat",
  underground:"Underground",sietch:"Sietch",desert:"Desert",ruins:"Ruins",battlefield:"Battlefield",wilds:"Wilds",forest:"Forest",mountain:"Mountains",ice:"Ice",sea:"Sea",temple:"Temple",
  monastery:"Monastery",library:"Library",arena:"Arena",camp:"Camp",crater:"Crater",tombs:"Tombs",farm:"Farmland",dome:"Domes",wreck:"Wreck",industrial:"Works"};
function placeDossier(){const w=WORLD_BY[S.sel];const s=siteOf(w,S.site)||{name:"",desc:""};const P=PLACES.place;const lms=PLACES.landmarks();
  const auto=lms.length===1&&lms[0].auto;const evs=s.surface?evFor(w.id).filter(e=>!e.site):evFor(w.id,s.id);
  let h=grab(s.name,"Inside "+w.name)+'<p class="eyebrow">'+esc(w.name)+' · '+esc(PLACE_KIND[P.sc.kind]||"Place")+'</p><h2>'+esc(s.name)+'</h2>'+
    '<div class="chips">'+bks(s.books||[])+'</div><p class="blurb">'+esc(s.desc)+'</p>'+siteExtra(s);
  if(!P.sc.under&&!P.sc.space||P.sc.space)h+='<div class="seg tod" role="group" aria-label="Light">'+(P.sc.under?[]:["day","dusk","night","dawn"]).map(k=>'<button data-tod="'+k+'" aria-pressed="'+(PLACES.tod===k)+'">'+k.charAt(0).toUpperCase()+k.slice(1)+'</button>').join("")+'</div>';
  h+='<div class="actions"><button class="btn primary" data-act="leave">Back to '+esc(w.name)+'</button><button class="btn" data-act="overview">Overview</button>'+
    (AUD?'<button class="btn" data-act="sound" aria-pressed="'+(soundOn&&AUD.on)+'">'+(soundOn&&AUD.on?"Sound on":"Sound off")+'</button>':"")+'</div>';
  if(!auto&&lms.length){h+='<div class="rule"><span class="eyebrow">Landmarks</span></div>';
    lms.forEach(l=>{const le=evs.filter(e=>e.lm===l.id);
      h+='<button class="place lmk'+(S.lm===l.id?" sel":"")+'" data-lm="'+esc(l.id)+'"><span class="pn"><span class="pip"></span>'+esc(l.name)+'<span class="pc">'+bks(l.books||[])+'</span></span><span class="pd">'+esc(l.desc)+'</span>'+
        (le.length?'<span class="pm">'+le.map(e=>esc(BOOKS[e.book].n)+' · '+esc(e.title)).join("<br>")+'</span>':"")+'</button>';});}
  h+='<div class="rule"><span class="eyebrow">What happened here</span></div>';
  h+=evs.length?evs.map(evItem).join(""):'<p class="empty">'+(S.book?"Nothing recorded here up to "+esc(BOOKS[S.book].title)+".":"No events are recorded at this place.")+'</p>';
  const others=(w.sites||[]).filter(x=>x.id!==s.id&&canEnter(w,x));
  if(others.length)h+='<div class="rule"><span class="eyebrow">Elsewhere on '+esc(w.name)+'</span></div><div class="hops">'+others.map(x=>'<button class="btn" data-act="hop" data-id="'+esc(x.id)+'">'+esc(x.name)+'</button>').join("")+'</div>';
  return h;}
/* ===================== TOUR: the Chronicle played in order ===================== */
const TOUR={on:false,list:[],i:0,paused:false,timer:0};
function tourList(){return EVENTS.filter(e=>filterOk(e)&&WORLD_BY[e.world]&&seen(WORLD_BY[e.world])&&(!S.book||e.book===S.book));}
/* travel to an event: into its place when it has one, otherwise to its world */
/* DWT-01: each travel request owns a token. Its delayed leave/ascend/entry/event continuations run only while it is
   still the latest request; a newer tour step, tour Stop or a book change supersedes it, so older work can never
   reassign the world/site/event or push history after a newer step. */
let evNav=0;
function goEvent(e){const w=WORLD_BY[e.world];if(!w)return;const t=++evNav;if(!navIdle()){navNext=e;return;}const own=()=>t===evNav;const live=f=>()=>{if(own())f();};
  const inPlace=live(()=>evInPlace(e,own));const into=live(()=>{S.sel=e.world;enterPlace(e.site,false,inPlace,own);});
  if(e.site&&canEnterEv(e)){
    if(S.view==="place"&&S.sel===e.world){
      /* DWT-02: a repeated request for a destination still pending re-issues the entry (keeping the committed
         rollback baseline) so the latest request arrives once, instead of treating it as already rendered */
      if(S.site===e.site&&!entryPending())evInPlace(e,own);else enterPlace(e.site,false,inPlace,own);}
    else if(S.view==="place"){leavePlace(live(()=>ascend(into)));}
    else if(S.view==="world"&&S.sel===e.world){selectSite(e.site);enterPlace(e.site,false,inPlace,own);}
    else if(S.view==="world"){ascend(into);}
    else into();}
  else if(S.view==="place")leavePlace(live(()=>{if(S.sel===e.world)openEvent(e.id,false);else ascend(live(()=>openEvent(e.id,true)));}));
  else openEvent(e.id,true);}
function tourShow(){const e=TOUR.list[TOUR.i];if(!e)return;const w=WORLD_BY[e.world];
  $("#tourE").textContent=BOOKS[e.book].title+" · "+(e.site?siteName(w,e.site)+", ":"")+w.name;$("#tourT").textContent=e.title;$("#tourX").textContent=e.text;
  $("#tourN").textContent=(TOUR.i+1)+" / "+TOUR.list.length;$("#tourBox").querySelector('[data-tour="pause"]').textContent=TOUR.paused?"Play":"Pause";}
function tourStep(d){if(!TOUR.on)return;clearTimeout(TOUR.timer);TOUR.i=clamp(TOUR.i+d,0,TOUR.list.length-1);const e=TOUR.list[TOUR.i];tourShow();goEvent(e);tourArm();}
function tourArm(){clearTimeout(TOUR.timer);if(TOUR.paused||!TOUR.on)return;const e=TOUR.list[TOUR.i];
  TOUR.timer=setTimeout(()=>{if(TOUR.i>=TOUR.list.length-1){tourStop();return;}tourStep(1);},(e&&e.fx?15000:10000)+Math.min(6000,(e&&e.text||"").length*25));}
function tourStart(){TOUR.list=tourList();if(!TOUR.list.length){hint("No events to tour in this selection.");return;}TOUR.on=true;TOUR.paused=false;TOUR.i=0;
  $("#tourBox").hidden=false;document.body.classList.add("touring");if($("#tourBtn"))$("#tourBtn").setAttribute("aria-pressed","true");if(MOB)closeChron();tourStep(0);}
function tourStop(){const was=TOUR.on;TOUR.on=false;evNav++;navNext=null;if(was&&PLACES)PLACES.stopFx();clearTimeout(TOUR.timer);$("#tourBox").hidden=true;document.body.classList.remove("touring");if($("#tourBtn"))$("#tourBtn").setAttribute("aria-pressed","false");}
if($("#tourBtn"))$("#tourBtn").addEventListener("click",e=>{e.stopPropagation();if(TOUR.on)tourStop();else tourStart();});
$("#tourBox").addEventListener("click",e=>{const b=e.target.closest("[data-tour]");if(!b)return;const k=b.dataset.tour;
  if(k==="stop")tourStop();else if(k==="next")tourStep(1);else if(k==="prev")tourStep(-1);else if(k==="pause"){TOUR.paused=!TOUR.paused;tourShow();tourArm();}});
/* any hand on the controls pauses the tour rather than fighting it */
canvas.addEventListener("pointerdown",()=>{if(TOUR.on&&!TOUR.paused){TOUR.paused=true;tourShow();clearTimeout(TOUR.timer);}});
function openEvent(id,travel){placeGen++;cancelEvFocus();S.ev=id;if(!id){renderDossier();renderChron();return;}const e=EV_BY[id];if(!e)return;
  if(travel&&RL){const ew=WORLD_BY[e.world];const st=ew&&e.site&&(ew.sites||[]).find(x=>x.id===e.site);const nr=needRealm(ew,st);if(nr)setRealm(nr);}
  if(travel&&noSurface(WORLD_BY[e.world])){if(S.view==="world")ascend(()=>selectWorld(e.world,true));else selectWorld(e.world,true);}
  else if(travel&&S.view==="place"&&S.sel===e.world){if(e.site&&e.site!==S.site&&canEnterEv(e))enterPlace(e.site,false,()=>evInPlace(e));else if(e.site===S.site)evInPlace(e);else leavePlace();return;}
  else if(travel&&S.view==="place"){leavePlace(()=>openEvent(id,true));return;}
  else if(travel){if(S.view==="world"&&S.sel===e.world){if(e.site){selectSite(e.site);if(canEnterEv(e)){enterPlace(e.site,false,()=>evInPlace(e));return;}}}
    else if(S.view==="world"){S.sel=e.world;descend(e.world);if(e.site)selectSiteLater(e.world,e.site,900);}
    else{S.sel=e.world;const w=WORLD_BY[e.world];orbG.flyTo(w.pos,flyDistFor(w),orbG.gyaw,FLY_PITCH,1900);}}
  if(MOB)dosCollapsed=false;refreshAll();S.ev=id;renderDossier();
  const it=dos.querySelector('[data-ev="'+id+'"]');if(it&&!MOB)it.scrollIntoView({block:"nearest"});}

/* book filter */
/* R0-2 (opted-in packs only): a book change that keeps the planet mesh does not rebuild the surface, so the globe's
   site buttons would keep the previous book's names, tab stops and aria exposure. Clear a selection the new book
   does not reach and rebuild the labels from the sites it does: a downgrade drops later-book markers, an upgrade
   restores them. A pending place entry is cancelled by its own generation check (placeGen), so nothing it needs
   for cancellation is lost here. */
function syncSurfaceSites(w){if(!PL||!w)return;const st=S.site&&siteOf(w,S.site);if(S.site&&(!st||!siteSeen(st))){S.site=null;S.lm=null;}buildSiteLabels(w);}
$("#books").addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(!b)return;cancelEvFocus();
  /* another book: its chapter position is unknown until chosen again (fail closed) */
  if(+b.dataset.b!==S.book){S.chapter=null;placeGen++;evNav++;navNext=null;if(TOUR.on)tourStop();if(PLACES)PLACES.stopFx();}
  if(S.view==="place"){const nb=+b.dataset.b;const w=WORLD_BY[S.sel];S.book=nb;$("#books").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
    const st=siteOf(w,S.site);if(!seen(w)||!st||!siteSeen(st)){
      /* DWO-E2-F1: the place is not visible in the new book; while its leave is in flight, drop the event/landmark
         and blank the place copy so no later-book dossier, chronicle or breadcrumb text shows under the earlier book */
      S.ev=null;S.lm=null;if(PLACES)PLACES.stopFx();dos.innerHTML="";$("#crumbs").innerHTML='<button data-c="gal">'+esc(UI.galaxyCrumb)+'</button>';renderChron();
      /* DWO-E2-F2: neutral presentation and an earlier-book URL for the whole leave/ascend, not only until it starts */
      renderDossier();renderCrumbs();announce();syncURL();
      leavePlace(()=>{if(!seen(w))ascend(()=>{S.sel=null;refreshAll();});else{S.site=null;refreshAll();}});return;}
    const lm=S.lm;PLACES.enter(w,st,{book:S.book,gfx:gfxFor(w,S.book),defaults:K.raw.places||{},landmarkOk:lmOk});viewOffset();S.ev=null;
    if(lm&&PLACES.landmarks().some(l=>l.id===lm))selectLandmark(lm,true);else S.lm=null;refreshAll();return;}
  S.book=+b.dataset.b;if(S.sel&&!seen(WORLD_BY[S.sel])){if(S.view==="world"){S.book=+b.dataset.b;$("#books").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
      /* DWO-E2-F2: the hidden world's copy goes now, not when the ascent finishes */
      S.ev=null;S.lm=null;if(PLACES){SITE_EL.forEach(o=>o.el.remove());SITE_EL=[];clearRoutes();}renderDossier();renderCrumbs();renderChron();announce();syncURL();ascend(()=>{S.sel=null;refreshAll();});return;}S.sel=null;}S.ev=null;
  $("#books").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  if(S.view==="world"&&S.sel){const w=WORLD_BY[S.sel];const k1=cacheKey(w,gfxFor(w,S.book));if(!PL||PL.key!==k1){descend(S.sel);return;}if(PLACES)syncSurfaceSites(w);}
  refreshAll();});
/* independent works (PACK_FORMAT 6.2): each #also button adds or removes one work without moving the sequence
   position. A selection the new choice hides is dropped the same way a lower book drops it. */
function alsoChanged(){
  document.querySelectorAll("#also [data-x]").forEach(x=>x.setAttribute("aria-pressed",String(S.also.has(+x.dataset.x))));
  cancelEvFocus();placeGen++;evNav++;navNext=null;if(TOUR.on)tourStop();if(PLACES)PLACES.stopFx();
  if(S.ev&&EV_BY[S.ev]&&!upTo(EV_BY[S.ev].book))S.ev=null;
  if(S.sel&&!seen(WORLD_BY[S.sel])){
    if(S.view==="world"||S.view==="place"){S.ev=null;S.lm=null;if(PLACES){SITE_EL.forEach(o=>o.el.remove());SITE_EL=[];clearRoutes();}
      renderDossier();renderCrumbs();renderChron();announce();syncURL();ascend(()=>{S.sel=null;refreshAll();});return;}
    S.sel=null;}
  if(S.view==="world"&&S.sel&&PLACES)syncSurfaceSites(WORLD_BY[S.sel]);
  refreshAll();}
if($("#also"))$("#also").addEventListener("click",e=>{const b=e.target.closest("[data-x]");if(!b)return;const x=+b.dataset.x;
  if(S.also.has(x))S.also.delete(x);else S.also.add(x);alsoChanged();});
/* compact work picker (more than 12 books): the select and step buttons press the hidden data-b buttons */
function bindBookPicker(){
  const box=$("#books"),sel=box.querySelector(".bkpick");if(!sel)return;
  const press=b=>{const el=box.querySelector('[data-b="'+b+'"]');if(el)el.click();};
  sel.addEventListener("change",()=>press(+sel.value));
  box.querySelectorAll(".bkstep").forEach(btn=>btn.addEventListener("click",()=>
    press(window.AtlasLayers.stepBook(K.seqIds,S.book,+btn.dataset.step))));
  box.addEventListener("click",()=>{sel.value=String(S.book);});
  sel.value=String(S.book);}
bindBookPicker();
$("#galBtn").addEventListener("click",flyGalaxy);
$("#webBtn").addEventListener("click",flyHuman);
function applyBookToScene(){const b=S.book;
  LINK_DEFS.forEach(d=>{const L=LINKS[d.id];if(!L)return;const op=d.op,R=d.L;
    let a=!b?op.all:R.books?(ARR(R.books).includes(b)?op.cur:0):R.book!=null?(R.book===b||INDEP.has(R.book)&&S.also.has(R.book)?op.cur:(INDEP.size?upTo(R.book):R.book<b)?op.past:0):op.cur;if(d.minBook!=null&&b&&b<d.minBook)a=0;if(!realmOk(R)||!filterOk(R))a=0;
    L.material.uniforms.uA.value=a;L.visible=a>0;});
  const dim=markerPts.geometry.attributes.aDim;WORLDS.forEach((w,i)=>dim.setX(i,!seen(w)?-1:inBook(w)?1:K.spoil.dimMarker));dim.needsUpdate=true;
  WORLDS.filter(w=>w.swarm).forEach(w=>{const s=GMARK[w.id+"_swarm"];if(s)s.visible=CUM?seen(w):(!b||inBook(w));});
  GLOWS.forEach(g=>{g.s.visible=gateOk(g.gate,b)&&realmOk(g.def);});
  REALM_FX.forEach(f=>{f.s.visible=f.realm===S.realm&&(!f.first||!CUM||!b||b>=f.first);});TERR.forEach(m=>{m.visible=gateOk(m.userData.gate,b);});}

/* ===================== POINTER INPUT ===================== */
const ptrs=new Map();let dragMoved=0,pinch0=0,lastTap=0,downAt=0;
canvas.addEventListener("pointerdown",e=>{canvas.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});dragMoved=0;downAt=performance.now();
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y);}canvas.classList.add("dragging");S.interacted=true;});
canvas.addEventListener("pointermove",e=>{const p=ptrs.get(e.pointerId);
  if(!p){if(S.view==="galaxy"&&e.pointerType==="mouse")hoverPick(e.clientX,e.clientY);return;}
  const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;dragMoved+=Math.abs(dx)+Math.abs(dy);
  if(S.view==="place"&&PLACES){if(ptrs.size===1){if(e.shiftKey||e.buttons===2||e.buttons===4)PLACES.pan(dx,dy);else PLACES.rotate(dx,dy);}
    else if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0>0)PLACES.zoom(Math.pow(pinch0/d,1.3));pinch0=d;PLACES.pan(dx*.5,dy*.5);}return;}
  const orb=S.view==="world"?orbW:orbG;
  if(ptrs.size===1){if(e.shiftKey||e.buttons===2||e.buttons===4){if(S.view==="galaxy")orb.pan(dx,dy);}else{const k=S.view==="world"?clamp((orb.dist-1)/3,.12,1):1;orb.rotate(dx*k,dy*k);}}
  else if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0>0){orb.zoom(Math.pow(pinch0/d,1.2));}pinch0=d;
    if(S.view==="galaxy")orb.pan(dx*.5,dy*.5);}});
function endPtr(e){if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);if(ptrs.size<2)pinch0=0;canvas.classList.remove("dragging");
  if(ptrs.size===0&&dragMoved<8&&performance.now()-downAt<500)tapAt(e.clientX,e.clientY);}
canvas.addEventListener("pointerup",endPtr);canvas.addEventListener("pointercancel",endPtr);
canvas.addEventListener("contextmenu",e=>e.preventDefault());
canvas.addEventListener("wheel",e=>{e.preventDefault();if(S.view==="place"&&PLACES){PLACES.zoom(Math.exp(e.deltaY*.0014));S.interacted=true;return;}const orb=S.view==="world"?orbW:orbG;const f=Math.exp(e.deltaY*(S.view==="world"?.0012:.0016));
  if(S.view==="world"){const dd=orbW.gdist-1;orbW.gdist=clamp(1+dd*f,orbW.min,orbW.max);orbW.fly=null;}else orb.zoom(f);S.interacted=true;},{passive:false});
function pickWorld(x,y){const W=innerWidth,H=innerHeight;let best=null,bd=MOB?26:16;
  WORLDS.forEach(w=>{if(!seen(w))return;const pr=project(w.pos,camG,W,H);if(pr.z>=1)return;const d=Math.hypot(pr.x-x,pr.y-y);if(d<bd){bd=d;best=w;}});return best;}
function hoverPick(x,y){const w=pickWorld(x,y);if((w&&w.id)!==S.hover){S.hover=w?w.id:null;if(w)showTipWorld(w,x,y);else hideTip();}else if(w)placeTip(x,y);canvas.classList.toggle("pointing",!!w);}
function tapAt(x,y){const now=performance.now();const dbl=now-lastTap<320;lastTap=now;
  if(S.view==="galaxy"){const w=pickWorld(x,y);if(w){if((dbl||S.sel===w.id)&&!noSurface(w))descend(w.id);else selectWorld(w.id,true);}}
  else if(S.view==="place"&&PLACES){const id=PLACES.pick(x,y,innerWidth,innerHeight);if(id){selectLandmark(id===S.lm&&!dbl?null:id);return;}
    if(MOB){dosCollapsed=true;dos.classList.add("collapsed");closeChron();}}
  else if(MOB){dosCollapsed=true;dos.classList.add("collapsed");closeChron();}}

/* ===================== RESIZE & LOOP ===================== */
/* View offset. Desktop centres the view between the side panels. Compact layouts (S47) centre it in the globe area
   left open between the top chrome and the bottom sheet, so the selected place and its neighbours sit in open view
   instead of under the controls; with the sheet up and no open area the old slight upward shift is kept. A change
   caused by the sheet or chrome resizing eases over a few frames (unless reduced motion), so a sheet toggle glides. */
const VO = { ox: 0, oy: 0, tx: 0, ty: 0 };
function applyViewOffset() {
  const W = innerWidth,
    H = innerHeight;
  [camG, camW].forEach((c) => {
    if (VO.ox || VO.oy) c.setViewOffset(W, H, VO.ox, VO.oy, W, H);
    else c.clearViewOffset();
  });
  if (PLACES) PLACES.resize(W, H, VO.ox, VO.oy);
}
function viewOffset(ease) {
  const W = innerWidth,
    H = innerHeight;
  let ox = 0,
    oy = 0;
  if (!MOB && W > 900) {
    const L = idx.getBoundingClientRect().right || 0,
      R = dos.getBoundingClientRect().left || W;
    ox = clamp(W / 2 - (L + R) / 2, -W * 0.2, W * 0.2);
  }
  if (MOB) {
    const [a, b] = compactOpenArea(W, H);
    oy = compactOffsetY(H, a, b, compactFit(selectedLabelH()));
  }
  VO.tx = ox;
  VO.ty = oy;
  if (!ease || !MOB || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    VO.ox = ox;
    VO.oy = oy;
  }
  applyViewOffset();
}
function easeViewOffset(dt) {
  if (VO.ox === VO.tx && VO.oy === VO.ty) return;
  const k = 1 - Math.exp(-dt * 9);
  VO.ox += (VO.tx - VO.ox) * k;
  VO.oy += (VO.ty - VO.oy) * k;
  if (Math.abs(VO.tx - VO.ox) < 0.5 && Math.abs(VO.ty - VO.oy) < 0.5) {
    VO.ox = VO.tx;
    VO.oy = VO.ty;
  }
  applyViewOffset();
}
function chronH(){document.documentElement.style.setProperty('--ch',chron.offsetHeight+'px');}
/* the header may wrap onto two rows: panels below it follow its real height */
const topEl=document.querySelector(".top");
function hdrH(){if(!topEl)return;
  /* desktop: if any header control would run past the window edge, give the controls their own row */
  if(!MOB){topEl.classList.remove("wrapbooks");const ctr=topEl.querySelector(".controls");
    const over=[...ctr.children].some(c=>c.offsetParent!==null&&c.getBoundingClientRect().right>innerWidth-8);
    const tooTall=ctr.getBoundingClientRect().height>60;
    if(over||tooTall)topEl.classList.add("wrapbooks");}
  else topEl.classList.remove("wrapbooks");
  document.documentElement.style.setProperty('--hdr',Math.round(topEl.getBoundingClientRect().bottom)+'px');}
if (typeof ResizeObserver !== "undefined") {
  const ro = new ResizeObserver(() => {
    chronH();
    hdrH();
    viewOffset(true);
  });
  ro.observe(chron);
  if (topEl) ro.observe(topEl);
  /* compact layouts: the sheet and the filter rows bound the open globe area (S47) */
  ro.observe(dos);
  const flt = $("#filters");
  if (flt) ro.observe(flt);
}
function resize(){
  const m=isMob();
  if(m!==MOB){MOB=m;
    dosCollapsed=MOB;
    if(MOB)chron.classList.add("closed");else chron.classList.remove("closed","open-c");
    idx.classList.remove("open");$("#idxBtn").setAttribute("aria-expanded","false");
    renderDossier();renderChron();}
  chronH();hdrH();const W=innerWidth,H=innerHeight;renderer.setSize(W,H,false);camG.aspect=camW.aspect=W/H;viewOffset();camG.updateProjectionMatrix();camW.updateProjectionMatrix();
  galMat.uniforms.uScale.value=dustMat.uniforms.uScale.value=H*renderer.getPixelRatio()*1.1;markerMat.uniforms.uPx.value=renderer.getPixelRatio();}
addEventListener("resize",resize);resize();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{hdrH();viewOffset();});
let last=performance.now(),T=0;
/* During a programmatic fly or globe turn the view can cover a whole hemisphere between two frames (a slow GPU may
   draw only one or two frames of it). Labels leaving the view would then fade out at their old screen position, over
   the wrong region, so the fade is switched off while the camera or globe is being moved for the user. Hand drags,
   zoom and auto-rotation keep the fade. */
let labelJumping=false;
function labelJump(on){if(on!==labelJumping){labelJumping=on;labelsEl.classList.toggle("jump",on);}}
/* S28-V1: the update that finishes a fly or turn clears its flag before labels are laid out, so the flag is sampled
   on frame entry too. Motion seen at entry or after the update keeps the fade off through that frame's layout and
   paint; ordinary fades come back only after two quiescent frames, once labels sit at their final positions. */
let labelJumpHold=0;
function labelJumpFrame(atEntry,afterUpdate){if(atEntry||afterUpdate)labelJumpHold=2;else if(labelJumpHold>0)labelJumpHold--;labelJump(labelJumpHold>0);}
function viewMoving(){return S.view==="galaxy"?!!orbG.fly:!!(PL&&PL.turn)||!!orbW.fly;}
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
  const movingAtEntry=viewMoving();
  easeViewOffset(dt);
  bakeStep();
  linkMats.forEach(m=>m.uniforms.uTime.value=T);
  const W=innerWidth,H=innerHeight;
  if(S.view==="galaxy"){stepRealmTween();REALM_FX.forEach(f=>{if(f.world&&WORLD_BY[f.world])f.s.position.copy(WORLD_BY[f.world].pos).add(f.off);if(f.pulse)f.s.material.opacity=f.op*(.75+.25*Math.sin(T*1.6+f.ph));});orbG.update(dt);
    if(!S.interacted&&!orbG.fly)orbG.gyaw+=dt*.012;GLOWS.forEach(g=>{if(g.pulse)g.s.material.opacity=g.op*(.7+.3*Math.sin(T*1.3));});
    galMat.uniforms.uNear.value=dustMat.uniforms.uNear.value=clamp(orbG.dist*.25,.4,40);
    const sw=S.sel&&WORLD_BY[S.sel];selRing.material.opacity=sw?.95:0;if(sw)selRing.position.copy(sw.pos);
    const hw=S.hover&&WORLD_BY[S.hover];hoverRing.material.opacity=hw&&hw.id!==S.sel?.7:0;if(hw)hoverRing.position.copy(hw.pos);
    Object.keys(GMARK).forEach(k=>{GMARK[k].rotation.y=T*.02;});
    /* labels are projected before render; refresh the camera matrices first so they never lag the view by a frame */
    syncSky();
    labelJumpFrame(movingAtEntry,!!orbG.fly);orbG.cam.updateMatrixWorld();layoutGalaxyLabels(W,H);
    renderer.render(gal,camG);}
  else if(S.view==="place"&&PLACES&&PLACES.place){SITE_EL.forEach(o=>{if(o.el.style.opacity!=="0"||o.el._tab){o.el.style.opacity=0;o.el.style.pointerEvents="none";o.el._tab=false;o.el.tabIndex=-1;o.el.setAttribute("aria-hidden","true");}});if(routeSvg)routeSvg.style.visibility="hidden";PLACES.render(dt,W,H);}
  else{if(routeSvg&&routeSvg.style.visibility)routeSvg.style.visibility="";syncSky();orbW.update(dt);updatePlanet(dt,T,!S.interacted);labelJumpFrame(movingAtEntry,viewMoving());orbW.cam.updateMatrixWorld();layoutSiteLabels(W,H);layoutRoutes(W,H);renderer.render(wsc,camW);}
  requestAnimationFrame(frame);}

/* ===================== URL STATE (deep links, reload, Back) =====================
   #book=3&world=arrakis&site=tabr&realm=cognitive&view=surface mirrors what is on screen (replaceState), descending
   pushes one entry so Back ascends, and the reading position (book) is remembered per pack so a reload never
   falls back to "All" and its spoilers. */
const BOOK_KEY="atlas-book:"+(K.raw.id||K.meta.title||"pack");
function storeBook(b){try{localStorage.setItem(BOOK_KEY,String(b||0));}catch(e){}}
function storedBook(){try{const r=localStorage.getItem(BOOK_KEY);if(r==null)return null;const v=parseInt(r,10);return BOOKS[v]||(v===0&&K.gate.all)?v:null;}catch(e){return null;}}
function urlFor(o){o=hideUnseen(Object.assign({book:S.book,sel:S.sel,site:S.site,realm:S.realm,view:S.view,lm:S.lm},o||{}));
  const q=new URLSearchParams();if(o.book)q.set("book",o.book);if(o.book&&S.also.size)q.set("also",[...S.also].sort((a,b)=>a-b).join("."));if(o.book&&o.book===S.book&&S.chapter!=null)q.set("ch",S.chapter);if(o.sel)q.set("world",o.sel);if(o.site&&(o.view==="world"||o.view==="place"))q.set("site",o.site);
  if(o.realm&&o.realm!=="physical")q.set("realm",o.realm);if(o.view==="world")q.set("view","surface");if(o.view==="place"){q.set("view","place");if(o.lm)q.set("lm",o.lm);}
  if(LY){const f=LY.encodeState(LAY,TL,S.layers,S.range);Object.keys(f).forEach(k=>q.set(k,f[k]));}
  if(TRV&&TRV.open)q.set("tree",TRV.sel||"1");
  if(TLV&&TLV.open){const lp=TLV.laneParams;q.set("tl",lp.tl);if(lp.tlc)q.set("tlc",lp.tlc);if(TLV.sel)q.set("tlsel",TLV.sel);}
  const h=q.toString();return location.pathname+location.search+(h?"#"+h:"");}
function parseHash(){const q=new URLSearchParams((location.hash||"").replace(/^#/,""));const b=parseInt(q.get("book"),10);
  return {book:BOOKS[b]?b:null,world:WORLD_BY[q.get("world")]?q.get("world"):null,site:q.get("site"),realm:q.get("realm"),surface:q.get("view")==="surface"||(!!PLACES&&q.get("view")==="place"),place:!!PLACES&&q.get("view")==="place",lm:q.get("lm"),filters:LY?LY.decodeState(LAY,TL,q):null,tree:q.get("tree"),ch:q.get("ch"),also:q.has("also")?alsoParse(q.get("also")):null};}
function alsoParse(v){return String(v||"").split(/[.,]/).map(Number).filter(b=>INDEP.has(b));}
const ALSO_KEY="atlas-also:"+(K.raw.id||K.meta.title||"pack");
function storeAlso(){if(!INDEP.size)return;try{localStorage.setItem(ALSO_KEY,[...S.also].join("."));}catch(e){}}
function storedAlso(){try{const r=localStorage.getItem(ALSO_KEY);return r==null?null:alsoParse(r);}catch(e){return null;}}
/* replaceState right away (not debounced): a delayed write could land after descend() pushed its entry and
   overwrite it with the galaxy view */
function syncURL(){if(!urlReady||urlHold)return;const u=urlFor();if(u!==location.pathname+location.search+location.hash){try{history.replaceState(history.state,"",u);}catch(e){}}}
/* nothing is written to the address bar or storage until the start-up state has been restored from them */
let urlReady=false,lastBook=null,lastAnn="";
/* while a Back/Forward entry is being applied, intermediate refreshes must not rewrite the incoming URL (TL25-R1) */
let urlHold=false;
function afterRefresh(){
  if(urlReady&&S.book!==lastBook){lastBook=S.book;storeBook(S.book);}
  if(urlReady)storeAlso();
  /* short announcement for screen readers instead of re-reading the whole panel */
  announce();syncURL();}
function announce(){const ann=asVisible(()=>{const w=S.sel&&WORLD_BY[S.sel];return (w?(S.view==="place"&&S.site?siteName(w,S.site)+", inside, on "+w.name:w.name+(S.view==="world"?", on the surface":", selected")):"No world selected")+(S.book?". Reading "+BOOKS[S.book].title+(S.chapter!=null?", through chapter "+S.chapter:"")+[...S.also].map(b=>", plus "+BOOKS[b].title).join(""):"");});
  if(ann!==lastAnn){lastAnn=ann;const a=$("#announce");if(a)a.textContent=ann;}}
/* one transaction: capture the incoming URL, apply the chapter first (so the timeline selection is gated by the
   incoming chapter), then the timeline state, and write one normalized URL at the end (TL25-R1) */
/* O-1: a Back/Forward (same-document) entry carries its own layer and year-range state. Apply it after the chapter
   and before the timeline, so the timeline's gate and selection restore against the incoming filters. A missing key
   means all layers / the full range, which is exactly what urlFor() leaves out. ascend() is not used here because
   it may call history.back() in the middle of a popstate; a world hidden by the incoming layers is deselected when
   the popstate handler ascends (or at once in the galaxy view). */
const sameLayers=(a,b)=>a===b||!!(a&&b&&a.size===b.size&&[...a].every(x=>b.has(x)));
const sameRange=(a,b)=>a===b||!!(a&&b&&a[0]===b[0]&&a[1]===b[1]);
function filtersFromURL(st){if(!LY)return;const f=st.filters||{};
  const a=f.active!==undefined?f.active:null,r=f.range!==undefined?f.range:null;
  if(sameLayers(a,S.layers)&&sameRange(r,S.range))return;
  S.layers=a;S.range=r;
  if(S.sel&&!seen(WORLD_BY[S.sel])){
    /* in a place (as on a surface) the world stays selected until popNav has left it */
    if(S.view==="galaxy")S.sel=null;
    else if(!st.surface){const prev=afterAscend;afterAscend=()=>{S.sel=null;if(prev)prev();else refreshAll();};}}
  if(S.view==="world"&&S.sel){const w=WORLD_BY[S.sel];if(S.site){const x=(w.sites||[]).find(y=>y.id===S.site);if(x&&!siteSeen(x))S.site=null;}buildSiteLabels(w);}
  if(S.ev&&EV_BY[S.ev]&&!filterOk(EV_BY[S.ev]))S.ev=null;
  refreshAll();}
/* DWO-E2-F2: Back during a downgrade lands on an entry written under the later book; rewrite it at once */
addEventListener("popstate",()=>{const st=parseHash(),incoming=location.hash;backPending=false;
  urlHold=true;try{chapterFromURL(st);filtersFromURL(st);tlFromURL(incoming);}finally{urlHold=false;}syncURL();
  popNav(st);if(selHidden())syncURL();navKick();});
addEventListener("pageshow",e=>{if(e.persisted){backPending=false;navKick();}});
/* the world/place navigation half of a Back/Forward, against the URL captured when the popstate arrived */
function popNav(st){
  if(S.view==="place"&&!st.place){const a=afterLeave;afterLeave=null;doLeavePlace(a);if(!st.surface)setTimeout(()=>{const b=afterAscend;afterAscend=null;doAscend(b);},520);return;}
  if(S.view==="world"&&st.place&&st.site&&st.world===S.sel){enterPlace(st.site,true);return;}
  if(S.view==="world"&&!st.surface){const a=afterAscend;afterAscend=null;doAscend(a);}
  else if(S.view==="galaxy"&&st.surface&&st.world)descend(st.world,true);}
function restoreFromURL(){const st=parseHash();
  const r=window.AtlasGate?window.AtlasGate.resolveBook({N:K.gate,bookIds:BOOK_IDS,url:st.book,stored:storedBook()}):{book:st.book!=null?st.book:storedBook()||0};
  const b=r.book==null?GATE_FIRST:r.book;
  if(INDEP.size){const al=st.also||(st.book==null?storedAlso():null)||[];if(al.length)API.setAlso(al);}
  if(b!==S.book)API.setBook(b);
  /* the chapter only counts for the book the link itself names (never for a remembered book) */
  if(st.book!=null&&st.book===S.book){const c=chapterPosOf(S.book,st.ch);if(c!==S.chapter){S.chapter=c;refreshAll();}}
  if(st.realm&&st.realm!==S.realm)setRealm(st.realm,true);
  if(st.filters){const f=st.filters;if(f.active!==undefined)S.layers=f.active;if(f.range!==undefined)S.range=f.range;if(f.active!==undefined||f.range!==undefined)refreshAll();}
  if(TLV)TLV.restore(location.hash);
  if(TRV&&st.tree){const tn=TRV.T.by[st.tree];TRV.show(tn&&treeNodeSeen(tn)?tn.id:null);}
  /* pack.start (PACK_FORMAT 20.4) opens straight onto a world when the link names none */
  const ps=K.raw.start;const t=st.world?st:(ps&&WORLD_BY[ps.world]?{world:ps.world,surface:ps.view==="surface"||(!!PLACES&&ps.view==="place"),place:!!PLACES&&ps.view==="place",site:ps.site,lm:ps.lm}:null);
  if(t&&seen(WORLD_BY[t.world])){
    if(t.surface&&!noSurface(WORLD_BY[t.world])){descend(t.world);if(t.site)setTimeout(()=>{selectSite(t.site);if(t.place)setTimeout(()=>enterPlace(t.site,false,()=>{if(t.lm)selectLandmark(t.lm);}),300);},1200);}
    else selectWorld(t.world,true);
    return true;}
  return false;}

/* ===================== START ===================== */
refreshAll();
requestAnimationFrame(frame);
let restored=false;
setTimeout(()=>{$("#splash").classList.add("out");if(!restored)hint(MOB?UI.hints.galaxyMob:UI.hints.galaxy);
  setTimeout(()=>{if(!restored)flyHuman();},900);},1400);
$("#splash").addEventListener("click",()=>$("#splash").classList.add("out"));
const API={pack:K.raw,LINKS,WORLD_BY,get PL(){return PL;},get SITE_EL(){return SITE_EL;},descend,ascend,selectWorld,flyHuman,flyGalaxy,selectSite,orbG,orbW,S,openEvent,
  enterPlace,leavePlace,selectLandmark,get PLACES(){return PLACES;},
  setBook(b){const el=document.querySelector('#books [data-b="'+(b|0)+'"]');if(el)el.click();},setRealm,
  setAlso(list){if(!INDEP.size)return;S.also=new Set(ARR(list).map(Number).filter(b=>INDEP.has(b)));alsoChanged();}};
window.__atlas=API;
try{restored=restoreFromURL();}catch(e){console.warn("Atlas: could not restore the link state",e);}
urlReady=true;lastBook=S.book;syncURL();
return API;
}

/* fatal error panel, so a broken pack never leaves a blank page */
function fail(err){console.error(err);const d=document.createElement("div");d.className="atlas-fail";d.setAttribute("role","alert");
  d.innerHTML='<div><p class="k">Atlas could not start</p><p>'+esc(err&&err.message||err)+'</p>'+
    '<p class="acts"><a href="?">Back to the list of atlases</a><a class="gl-home" href="../"><span aria-hidden="true">←</span> Gravity Lab</a></p></div>';
  document.body.appendChild(d);}

window.AtlasEngine={version:1,start(pack){try{return start(pack);}catch(e){fail(e);return null;}},fail};
})();
