import * as THREE from './vendor/three.module.js';

export class DNAScene {
  constructor(container){
    this.container=container;this.reduced=matchMedia('(prefers-reduced-motion: reduce)');this.mode='challenge';this.progress=0;this.target=0;this.pointer={x:0,y:0};this.elapsed=0;this.last=0;
    this.scene=new THREE.Scene();this.scene.fog=new THREE.FogExp2('#081314',.022);
    this.camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,100);this.camera.position.set(0,0,18);
    this.renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});this.renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.3:1.7));this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.setClearColor(0x000000,0);container.append(this.renderer.domElement);
    this.materials=[];this.root=new THREE.Group();this.scene.add(this.root);
    this.scene.add(new THREE.AmbientLight('#bbdcc9',1.4));const key=new THREE.DirectionalLight('#ddffe8',3.3);key.position.set(-4,5,8);this.scene.add(key);const rim=new THREE.PointLight('#8ac5bd',90,35);rim.position.set(6,-2,4);this.scene.add(rim);
    this.makeDNA();this.makeDust();this.resize();
    addEventListener('resize',()=>this.resize());addEventListener('pointermove',e=>{this.pointer.x=e.clientX/innerWidth-.5;this.pointer.y=e.clientY/innerHeight-.5;},{passive:true});
    document.addEventListener('visibilitychange',()=>this.restart());this.reduced.addEventListener('change',()=>this.restart());
    this.renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(this.frame);container.classList.add('fallback');});
    this.restart();
  }
  material(color,options={}){const m=new THREE.MeshStandardMaterial({color,metalness:.35,roughness:.35,emissive:color,emissiveIntensity:.12,transparent:true,...options});m.userData.baseOpacity=m.opacity;this.materials.push(m);return m;}
  point(t,flip=1){const a=t*Math.PI*7.5;return new THREE.Vector3(Math.cos(a)*1.65*flip,(t-.5)*18,Math.sin(a)*1.65*flip);}
  makeDNA(){
    const mint=this.material('#9fc6a6');const pearl=this.material('#b1bfac');const bondA=this.material('#688f84',{opacity:.6});const bondB=this.material('#b8ad7c',{opacity:.58});
    const sphere=new THREE.SphereGeometry(.105,12,10);
    for(const [flip,mat] of [[1,mint],[-1,pearl]]){
      const points=[];for(let i=0;i<=250;i++)points.push(this.point(i/250,flip));
      const curve=new THREE.CatmullRomCurve3(points);this.root.add(new THREE.Mesh(new THREE.TubeGeometry(curve,320,.035,7,false),mat));
      for(let i=0;i<=92;i++){const mesh=new THREE.Mesh(sphere,mat);mesh.position.copy(this.point(i/92,flip));this.root.add(mesh);}
    }
    const lineGeometry=new THREE.CylinderGeometry(.025,.025,1,5);const axis=new THREE.Vector3(0,1,0);
    for(let i=0;i<=64;i++){
      const a=this.point(i/64),b=this.point(i/64,-1),middle=a.clone().add(b).multiplyScalar(.5);
      for(const [start,end,mat] of [[a,middle,bondA],[middle,b,bondB]]){const cylinder=new THREE.Mesh(lineGeometry,mat);const direction=end.clone().sub(start);cylinder.position.copy(start.clone().add(end).multiplyScalar(.5));cylinder.scale.y=direction.length();cylinder.quaternion.setFromUnitVectors(axis,direction.normalize());this.root.add(cylinder);}
    }
  }
  makeDust(){
    const count=innerWidth<700?380:750;this.count=count;this.starts=new Float32Array(count*3);this.ends=new Float32Array(count*3);this.positions=new Float32Array(count*3);
    let seed=42;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<count;i++){
      const t=random(),p=this.point(t,i%2?1:-1);this.starts.set([p.x+4+(random()-.5)*5,p.y+(random()-.5)*4,p.z-1+(random()-.5)*12],i*3);
      this.ends.set([(random()-.5)*38,(random()-.5)*23,(random()-.5)*20-7],i*3);
    }
    const shape=document.createElement('canvas');shape.width=shape.height=32;const ctx=shape.getContext('2d');const g=ctx.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#eaffdf');g.addColorStop(.18,'#adc7af');g.addColorStop(1,'#adc7af00');ctx.fillStyle=g;ctx.fillRect(0,0,32,32);
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(this.positions,3));this.dust=new THREE.Points(geometry,new THREE.PointsMaterial({map:new THREE.CanvasTexture(shape),color:'#adc7a8',size:.07,transparent:true,opacity:.64,depthWrite:false,blending:THREE.AdditiveBlending}));this.scene.add(this.dust);
  }
  resize(){this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight);this.render();}
  setMode(mode){this.mode=mode;this.target=mode==='challenge'?0:1;if(this.reduced.matches||mode==='gallery')this.progress=this.target;this.restart();}
  restart(){cancelAnimationFrame(this.frame);this.last=0;if(document.hidden)return;this.render();if(!this.reduced.matches&&this.mode!=='gallery')this.frame=requestAnimationFrame(t=>this.tick(t));}
  tick(t){const dt=this.last?Math.min((t-this.last)/1000,.05):0;this.last=t;this.elapsed+=dt;this.progress+=(this.target-this.progress)*Math.min(1,dt*2.2);this.render();this.frame=requestAnimationFrame(next=>this.tick(next));}
  render(){
    const p=this.progress,time=this.reduced.matches?0:this.elapsed;const mobile=innerWidth<700;
    this.root.position.set(mobile?2.5:5.5,-.1,-5-p*2);this.root.rotation.set(.16,Math.sin(time*.16)*.22+time*.085,-.38);this.root.scale.setScalar(.9+p*1.9);
    this.root.visible=p<.985;for(const mat of this.materials)mat.opacity=mat.userData.baseOpacity*(1-p);
    this.camera.position.z=18-Math.sin(p*Math.PI)*5;this.camera.position.x=this.reduced.matches?0:this.pointer.x*.55;this.camera.position.y=this.reduced.matches?0:-this.pointer.y*.4;
    for(let i=0;i<this.count;i++){const n=i*3;this.positions[n]=this.starts[n]*(1-p)+this.ends[n]*p+Math.sin(time*.4+i)*.18;this.positions[n+1]=this.starts[n+1]*(1-p)+this.ends[n+1]*p+Math.cos(time*.32+i)*.14;this.positions[n+2]=this.starts[n+2]*(1-p)+this.ends[n+2]*p;}
    this.dust.geometry.attributes.position.needsUpdate=true;this.renderer.render(this.scene,this.camera);
  }
}
