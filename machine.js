// ZETA · centimetres, +z up. Toroidal angles run counterclockwise from +x seen from above. Poloidal angles start at
// the outboard midplane: 0 outboard, 90 top, 180 inboard, 270 bottom. Source ids refer to data.js.
// Only the torus follows published numbers. Every number without a source id is an illustrative drawing choice.
(function(root) {
  const D={
    R:150, // 3 m mean diameter, S1
    plasma:{R:150,a:30,glow:{edge:'#f6509e',core:'#ffd6ea'}}, // 200 kA pinch held off the wall S1; radius and colour assumed
    torus:{r0:50,r1:52.54,sections:12,flange:58,thick:2}, // bore S1, 1 in. wall S2; sections and flanges assumed
    axial:{n:24,r0:53.5,r1:59,turns:4,w:1.8,gap:.3}, // separate narrow coils S1; the rest assumed
    // Pairs of conductors wound round each iron ring, one pulse and one bias winding: seen in S1 p. 14. The rest assumed.
    // The two missing places, 240° and 300°, are where the ring rests on its cradle.
    lines:{side:3.4,gap:3.2,clear:1.8,at:[0,20,40,60,80,100,120,140,160,180,200,220,260,280,320,340]},
    core:{n:2,r0:78,r1:118,w:44}, // two rings S5, seen in S1; size assumed
    pump:{at:[45,135],r:13}, // two pipes and a cold trap S1; the rest assumed
    legs:{at:[30,90,150,210,270,330],w:14},
    cut:{from:210,end:330},
    scene:{floorZ:-150,floorR:330,dist:1500,zMax:118}
  };

  function build(THREE, paint) {
    const V=(x,y,z)=>new THREE.Vector3(x,y,z),DEG=Math.PI/180,C=D.cut,R=D.R,END=C.end;
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
    const rootGroup=new THREE.Group(),pieces=[];

    function piece(part,label,o={}){
      const parent=new THREE.Group();parent.rotation.z=(o.angle||0)*DEG;rootGroup.add(parent);
      const pc=new THREE.Group();
      Object.assign(pc.userData,{part,label,apart:o.apart||V(0,0,0),detach:V(0,0,o.lift||0),front:!!o.front});
      parent.add(pc);pieces.push(pc);return pc;
    }
    // ex: the way a sub-part comes off when its part is taken apart. exo: the way it moves in the exploded view.
    // mode 'front': cut away with its layer. 'peel': cut away in the exploded view too, so the next layer shows.
    function tag(pc,m,o){
      Object.assign(m.userData,{sub:o.sub,ex:(o.ex||V(0,0,0)).clone(),mode:o.mode});
      if(o.exo){m.userData.exo=o.exo.clone();pc.userData.exo=true}
      pc.add(m);return m;
    }
    const add=(pc,g,tone,o)=>tag(pc,paint(g,tone,{part:pc.userData.part}),o);
    const addInst=(pc,g,tone,list,o)=>tag(pc,paint.instanced(g,tone,list,{part:pc.userData.part}),o);
    const turn=(a)=>new THREE.Matrix4().makeRotationZ(a*DEG);
    const inCut=(a,from)=>a>from&&a<END+.01;

    function merge(list){
      const pos=[],nor=[],idx=[];
      for(const g of list){
        const p=g.attributes.position,n=g.attributes.normal,base=pos.length/3;
        for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}
        for(let i=0;i<g.index.count;i++)idx.push(base+g.index.getX(i));
      }
      return geometry(pos,nor,idx);
    }
    function geometry(pos,nor,idx){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      if(nor)g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
      g.setIndex(idx);if(!nor)g.computeVertexNormals();
      return g;
    }
    // A solid ring segment, capped at both ends. Profile is a counterclockwise R,Z polygon.
    function arc(profile,start=0,length=360,steps=Math.max(2,Math.ceil(length/2.5))){
      const p=profile.map(([x,z])=>new THREE.Vector2(x,z)),n=p.length,pos=[],ix=[];
      const point=(v,a)=>pos.push(v.x*Math.cos(a*DEG),v.x*Math.sin(a*DEG),v.y);
      for(let j=0;j<n;j++){
        const base=pos.length/3;
        for(let k=0;k<=steps;k++){
          const a=start+length*k/steps,b=base+2*k;
          point(p[j],a);point(p[(j+1)%n],a);
          if(k<steps)ix.push(b,b+2,b+1,b+1,b+2,b+3);
        }
      }
      if(length<360)for(const end of [0,1]){
        const base=pos.length/3;p.forEach(v=>point(v,start+length*end));
        for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(p,[]))ix.push(base+a,base+(end?c:b),base+(end?b:c));
      }
      return geometry(pos,null,ix);
    }
    // A solid patch of the torus wall between two minor radii, two poloidal and two toroidal angles. The toroidal
    // limits may depend on the poloidal angle, so a leg can keep its width while the torus narrows.
    function patch(r0,r1,t0,t1,f0,f1,nt=Math.max(1,Math.ceil((t1-t0)/4)),nf=Math.max(1,Math.ceil((typeof f1==='number'?f1-f0:6)/2.5))){
      const lo=typeof f0==='function'?f0:()=>f0,hi=typeof f1==='function'?f1:()=>f1;
      const pos=[],nor=[],ix=[],ring=t1-t0>359.9,wrap=ring&&hi(0)-lo(0)>359.9;
      const at=(r,i,j)=>{
        const t=t0+(t1-t0)*i/nt,f=lo(t)+(hi(t)-lo(t))*j/nf,ct=Math.cos(t*DEG),st=Math.sin(t*DEG),cf=Math.cos(f*DEG),sf=Math.sin(f*DEG);
        return {p:[(R+r*ct)*cf,(R+r*ct)*sf,r*st],out:[ct*cf,ct*sf,st],pol:[-st*cf,-st*sf,ct],tor:[-sf,cf,0]};
      };
      function sheet(nu,nv,fn){
        const base=pos.length/3;
        for(let u=0;u<=nu;u++)for(let v=0;v<=nv;v++){const [p,n]=fn(u,v);pos.push(...p);nor.push(...n)}
        const q=(u,v)=>base+u*(nv+1)+v,vec=(a,i)=>V(a[3*i],a[3*i+1],a[3*i+2]);
        const a=vec(pos,q(0,0)),flip=vec(pos,q(1,0)).sub(a).cross(vec(pos,q(0,1)).sub(a)).dot(vec(nor,q(0,0)))<0;
        for(let u=0;u<nu;u++)for(let v=0;v<nv;v++){
          const [a,b,c,d]=[q(u,v),q(u+1,v),q(u,v+1),q(u+1,v+1)];
          flip?ix.push(a,c,b,b,c,d):ix.push(a,b,c,b,d,c);
        }
      }
      const s=(k,a)=>a.map(x=>x*k);
      for(const [r,k] of [[r1,1],[r0,-1]])sheet(nt,nf,(i,j)=>{const q=at(r,i,j);return [q.p,s(k,q.out)]});
      if(!ring)for(const [i,k] of [[0,-1],[nt,1]])sheet(1,nf,(u,j)=>{const q=at(u?r1:r0,i,j);return [q.p,s(k,q.pol)]});
      if(!wrap)for(const [j,k] of [[0,-1],[nf,1]])sheet(nt,1,(i,u)=>{const q=at(u?r1:r0,i,j);return [q.p,s(k,q.tor)]});
      return geometry(pos,nor,ix);
    }
    const width=(cm,r)=>(t)=>cm/(R+r*Math.cos(t*DEG))/DEG; // an arc length as a toroidal angle

    // Plasma: a circular torus. The page draws its light, so only the outer surface matters.
    const pl=piece('plasma','Gas ring',{lift:8});
    const P=D.plasma,sk=[],sn=[],si=[],N=80,M=144;
    for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
      const t=i/N*2*Math.PI,f=j/M*2*Math.PI,ct=Math.cos(t),cf=Math.cos(f),sf=Math.sin(f);
      sk.push((P.R+P.a*ct)*cf,(P.R+P.a*ct)*sf,P.a*Math.sin(t));sn.push(ct*cf,ct*sf,Math.sin(t));
      if(i<N&&j<M){const a=i*(M+1)+j,b=a+M+1;si.push(a,a+1,b,b,a+1,b+1)}
    }
    add(pl,geometry(sk,sn,si),'plasma',{sub:'Edge of the gas'});

    // Aluminium torus: short sections with a flange at each end.
    const T=D.torus,half=180/T.sections,g=width(.08,T.flange),t2=width(T.thick,T.flange);
    const wall=patch(T.r0,T.r1,0,360,t=>-half+g(t),t=>half-g(t),96,12);
    const flange=s=>patch(T.r1+.02,T.flange,0,360,t=>s>0?half-g(t)-t2(t):-half+g(t),t=>s>0?half-g(t):-half+g(t)+t2(t),96,1);
    const ends=[1,-1].map(flange);
    for(let j=0;j<T.sections;j++){
      const q=(j+.5)*2*half,pc=piece('torus','Section '+(q-half)+'° to '+(q+half)+'°',{angle:q,front:inCut(q,C.from),lift:6});
      add(pc,wall,'steel',{sub:'Tube wall'});
      ends.forEach((e,i)=>add(pc,e,'steel2',{sub:i?'Second flange':'First flange',ex:V(0,i?-34:34,0)}));
    }

    // Axial field coils: separate narrow windings around the tube.
    const A=D.axial,all=A.turns*A.w+(A.turns-1)*A.gap;
    const winding=merge(seq(A.turns,k=>{
      const y=-all/2+k*(A.w+A.gap),lo=width(1,A.r1);
      return patch(A.r0,A.r1,0,360,t=>lo(t)*y,t=>lo(t)*(y+A.w),72,1);
    }));
    for(let j=0;j<A.n;j++){
      const q=(j+.5)*360/A.n;
      add(piece('axial','Coil at '+q+'°',{angle:q,front:inCut(q,C.from),lift:6}),winding,'bronze',{sub:'Coil turns'});
    }

    // Iron cores: two upright rings, each linked with the torus like two links of a chain.
    const K=D.core,b=2.5,h=K.w/2;
    const ring=arc([[K.r0+b,-h],[K.r1-b,-h],[K.r1,-h+b],[K.r1,h-b],[K.r1-b,h],[K.r0+b,h],[K.r0,h-b],[K.r0,-h+b]],0,360,120).rotateX(Math.PI/2).translate(R,0,0);
    const slab=(x0,x1,y0,y1,z0,a,c)=>prism([[x0,z0],[x1,z0],[x1,c],[x0,a]],y0,y1);
    // An x,z outline pulled along y.
    function prism(o,y0,y1){
      const pos=[],ix=[],n=o.length;
      const quad=(...q)=>{const i=pos.length/3;for(const p of q)pos.push(...p);ix.push(i,i+1,i+2,i,i+2,i+3)};
      o.forEach(([x,z],i)=>{const [u,w]=o[(i+1)%n];quad([x,y0,z],[u,y0,w],[u,y1,w],[x,y1,z])});
      const s=pos.length/3;for(const [x,z] of o)pos.push(x,y0,z);for(const [x,z] of o)pos.push(x,y1,z);
      for(let i=1;i<n-1;i++){ix.push(s,s+i+1,s+i);ix.push(s+n,s+n+i,s+n+i+1)}
      return outward(geometry(pos,null,ix));
    }
    // Turn a closed solid the right way out.
    function outward(q){
      const p=q.attributes.position,i=q.index.array,u=V(0,0,0),v=V(0,0,0),w=V(0,0,0);let vol=0;
      for(let k=0;k<i.length;k+=3){u.fromBufferAttribute(p,i[k]);v.fromBufferAttribute(p,i[k+1]);w.fromBufferAttribute(p,i[k+2]);vol+=u.dot(v.cross(w))}
      if(vol>0)return q;
      for(let k=0;k<i.length;k+=3)[i[k+1],i[k+2]]=[i[k+2],i[k+1]];
      q.computeVertexNormals();return q;
    }
    const below=x=>-Math.sqrt(K.r1**2-x**2)-.2,z0=D.scene.floorZ;
    const cradle=merge([-1,1].map(s=>s>0?slab(R+50,R+74,-h+3,h-3,z0,below(50),below(74)):slab(R-74,R-50,-h+3,h-3,z0,below(74),below(50))));
    for(const [q,side] of [[0,'Right'],[180,'Left']]){
      const pc=piece('core',side+' core',{angle:q,apart:V(235,0,0),lift:10});
      add(pc,ring,'iron',{sub:'Iron ring'});
      add(pc,cradle,'blue',{sub:'Cradle'});
    }

    // Pulse and bias windings: closed loops round the section of each iron ring, side by side in pairs. Every loop runs
    // between tube and iron, over the face of the ring, along its outside and back.
    const L=D.lines,seg=6;
    // A rounded rectangle in the plane of radius and y. `out` pushes it outwards.
    const track=out=>{
      const c=2.5+out,a0=K.r0-L.clear-out,a1=K.r1+L.clear+out,w=h+L.clear+out,o=[];
      for(const [u,v,from] of [[a1-c,w-c,0],[a0+c,w-c,90],[a0+c,-w+c,180],[a1-c,-w+c,270]])
        for(let i=0;i<=seg;i++){const t=(from+90*i/seg)*DEG;o.push([u+c*Math.cos(t),v+c*Math.sin(t)])}
      return o;
    };
    const inner=track(0),outer=track(L.side);
    function loop(deg,side){
      const ca=Math.cos(deg*DEG),sa=Math.sin(deg*DEG),s0=side*L.gap-L.side/2,s1=s0+L.side,pos=[],ix=[],n=inner.length;
      const at=([u,v],s)=>[R+u*ca-s*sa,v,u*sa+s*ca];
      const quad=(...q)=>{const i=pos.length/3;for(const p of q)pos.push(...p);ix.push(i,i+1,i+2,i,i+2,i+3)};
      for(let i=0;i<n;i++){
        const m=(i+1)%n,a=inner[i],b=inner[m],c=outer[i],d=outer[m];
        quad(at(c,s0),at(d,s0),at(d,s1),at(c,s1));quad(at(a,s1),at(b,s1),at(b,s0),at(a,s0));
        quad(at(a,s0),at(b,s0),at(d,s0),at(c,s0));quad(at(c,s1),at(d,s1),at(b,s1),at(a,s1));
      }
      return outward(geometry(pos,null,ix));
    }
    for(const deg of L.at){
      const pulse=loop(deg,-1),bias=loop(deg,1);
      for(const [q,side] of [[0,'Right'],[180,'Left']]){
        const pc=piece('windings',side+' core, pair at '+deg+'°',{angle:q,apart:V(235,0,0),lift:10});
        add(pc,pulse,'copper',{sub:'Pulse conductor'});
        add(pc,bias,'teal',{sub:'Bias conductor'});
      }
    }

    // Pumping lines: a wide pipe down from the tube, a pump below it and a cold trap beside it.
    const can=(r,za,zb,x=R)=>arc([[.01,za],[r,za],[r,zb],[.01,zb]],0,360,40).translate(x,0,0),U=D.pump;
    for(const q of U.at){
      const pc=piece('pumps','Pumping line at '+q+'°',{angle:q,apart:V(0,0,-60),lift:-8});
      add(pc,merge([can(U.r,-104,-50.9),can(U.r+3,-107,-104)]),'inconel',{sub:'Pumping pipe'});
      add(pc,merge([can(12,-128,-80,R+33),arc([[.01,0],[5,0],[5,9],[.01,9]],0,360,24).rotateY(Math.PI/2).translate(R+U.r-.5,0,-94)]),'glass',{sub:'Cold trap'});
      add(pc,merge([can(U.r+3,-110,-107.1),can(U.r,-140,-110),can(U.r+4,z0,-140)]),'steel2',{sub:'Vacuum pump'});
    }

    // Supports under the flanges.
    const G=D.legs,w=G.w/2,post=merge([
      slab(R-w,R+w,-w+2,w-2,z0+4,-D.torus.flange-1.4,-D.torus.flange-1.4),slab(R-w-6,R+w+6,-w-4,w+4,z0,z0+3.9,z0+3.9)
    ]);
    for(const q of G.at)add(piece('frame','Support at '+q+'°',{angle:q,front:inCut(q,C.from+1)&&q<END-1,apart:V(0,0,-60),lift:-8}),post,'blue',{sub:'Post and foot'});

    rootGroup.traverse(m=>{if(m.isMesh&&!m.geometry.boundingBox){m.geometry.computeBoundingBox();m.geometry.computeBoundingSphere()}});
    return {root:rootGroup,pieces};
  }

  // The line drawing behind the overview: the torus and its two iron rings seen from the home view.
  function art(D){
    const az=-68*Math.PI/180,el=26*Math.PI/180,n=(x)=>x.toFixed(1);
    const put=(x,y,z)=>n(-x*Math.sin(az)+y*Math.cos(az))+' '+n(-(z*Math.cos(el)-(x*Math.cos(az)+y*Math.sin(az))*Math.sin(el)));
    const curve=(k,fn)=>'M'+Array.from({length:k},(_,i)=>put(...fn(i/k*2*Math.PI))).join('L')+'Z';
    const tube=q=>curve(28,a=>[(D.R+53*Math.cos(a))*Math.cos(q),(D.R+53*Math.cos(a))*Math.sin(q),53*Math.sin(a)]);
    const line=(r,z)=>curve(60,a=>[r*Math.cos(a),r*Math.sin(a),z]);
    const core=(s,r,y)=>curve(48,a=>[s*D.R+r*Math.cos(a),y,r*Math.sin(a)]);
    return {viewBox:'-290 -190 580 380',svg:
      '<path d="'+Array.from({length:16},(_,j)=>tube((j+.5)*Math.PI/8)).join('')+'"/>'
      +'<path class="stack" d="'+[[203,0],[97,0]].map(([r,z])=>line(r,z)).join('')+'"/>'
      +'<path class="bands" d="'+[1,-1].flatMap(s=>[core(s,78,-22),core(s,118,-22),core(s,118,22)]).join('')+'"/>'};
  }
  root.MachineGeometry={build,D,art};
})(globalThis);
