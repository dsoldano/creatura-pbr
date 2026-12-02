/* Creatura Renders · selector de entorno HDRI para las apps 3D
   Uso: CreaturaHDRI.install({T:THREE, renderer, scene, stage:elemento, onChange:fn, onTex:fn, def:'cielo'})
   - Entornos propios generados en el navegador (sin archivos): cielo, atardecer, nublado, estudio, blanco, interior.
   - "Mi HDRI": cargá un archivo .hdr tuyo.
   - "Poly Haven": HDRIs reales gratis (CC0) descargados desde polyhaven.com. */
(function(w){
'use strict';
var PRE={
 cielo:{n:'Cielo exterior · día',z:[.2,.4,.85],h:[.8,.9,1.05],g:[.34,.32,.29],sun:{az:140,el:48,i:30,s:2.4,c:[1,.95,.85]}},
 atardecer:{n:'Atardecer',z:[.12,.18,.45],h:[1.15,.55,.28],g:[.2,.15,.12],sun:{az:150,el:7,i:22,s:3,c:[1,.62,.3]}},
 nublado:{n:'Cielo nublado',z:[.62,.66,.74],h:[.92,.94,.97],g:[.38,.38,.38]},
 estudio:{n:'Estudio con softboxes',base:[.035,.036,.04],panels:[{az:35,el:35,w:30,h:20,i:6,c:[1,.97,.92]},{az:-75,el:15,w:15,h:28,i:2.2,c:[.8,.9,1]},{az:180,el:22,w:34,h:9,i:3.4,c:[1,.88,.78]},{az:0,el:82,w:34,h:34,i:1.4,c:[1,1,1]}]},
 blanco:{n:'Estudio blanco (ciclorama)',z:[.92,.92,.93],h:[.98,.98,.98],g:[.55,.55,.55],panels:[{az:30,el:50,w:28,h:20,i:3.5,c:[1,1,1]}]},
 interior:{n:'Interior con ventanales',z:[.5,.46,.42],h:[.55,.5,.45],g:[.3,.22,.15],panels:[{az:60,el:18,w:34,h:24,i:9,c:[.85,.93,1]},{az:-40,el:20,w:16,h:20,i:4,c:[.85,.93,1]},{az:0,el:88,w:20,h:20,i:1.6,c:[1,.9,.75]}]}
};
function sm(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function lerp3(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function dirv(az,el,d){var a=az*Math.PI/180,e=el*Math.PI/180;return[Math.sin(a)*Math.cos(e)*d,Math.sin(e)*d,Math.cos(a)*Math.cos(e)*d]}
function buildScene(T,key,k,rot,hdrTex){
  var s=new T.Scene(),G=new T.Group();G.rotation.y=rot*Math.PI/180;s.add(G);
  if(hdrTex){var m=new T.MeshBasicMaterial({map:hdrTex,side:T.BackSide});m.color.setScalar(k);G.add(new T.Mesh(new T.SphereGeometry(50,64,32),m));return s}
  var p=PRE[key]||PRE.cielo,g=new T.SphereGeometry(50,48,24),pa=g.attributes.position,col=[],i;
  for(i=0;i<pa.count;i++){var t=pa.getY(i)/50,c;
    if(p.base)c=p.base;else if(t>=0)c=lerp3(p.h,p.z,sm(t*1.6));else c=lerp3(p.h,p.g,sm(-t*4));
    col.push(c[0]*k,c[1]*k,c[2]*k)}
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));G.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
  if(p.sun){var sp=dirv(p.sun.az,p.sun.el,45),d=new T.Mesh(new T.CircleGeometry(45*Math.tan(p.sun.s*Math.PI/180),32),new T.MeshBasicMaterial({color:new T.Color(p.sun.c[0],p.sun.c[1],p.sun.c[2]).multiplyScalar(p.sun.i*k),side:T.DoubleSide}));d.position.set(sp[0],sp[1],sp[2]);d.lookAt(0,0,0);G.add(d)}
  (p.panels||[]).forEach(function(q){var pp=dirv(q.az,q.el,40),m=new T.Mesh(new T.PlaneGeometry(q.w,q.h),new T.MeshBasicMaterial({color:new T.Color(q.c[0],q.c[1],q.c[2]).multiplyScalar(q.i*k),side:T.DoubleSide}));m.position.set(pp[0],pp[1],pp[2]);m.lookAt(0,0,0);G.add(m)});
  return s}
var CSS='.hdri-b{position:absolute;right:10px;bottom:8px;z-index:4;font:500 12.5px system-ui,sans-serif;color:#eef2fb;background:rgba(5,11,26,.78);border:1px solid rgba(130,170,255,.3);border-radius:99px;padding:5px 12px;cursor:pointer;backdrop-filter:blur(8px)}.hdri-b:hover{border-color:#ff8a1f}'
+'.hdri-p{position:absolute;right:10px;bottom:44px;z-index:5;width:min(290px,calc(100% - 20px));max-height:calc(100% - 60px);overflow:auto;background:rgba(8,18,42,.94);border:1px solid rgba(130,170,255,.3);border-radius:14px;padding:12px;font:13px/1.4 system-ui,sans-serif;color:#9db0d3;display:none;backdrop-filter:blur(10px)}.hdri-p.on{display:block}'
+'.hdri-p h4{margin:0 0 8px;font-size:13px;color:#eef2fb}.hdri-p label{display:flex;justify-content:space-between;margin-top:8px}.hdri-p label b{color:#eef2fb;font-weight:500}'
+'.hdri-p select,.hdri-p input[type=file]{width:100%;margin-top:3px;font:inherit;font-size:13px;color:#eef2fb;background:#0a1226;border:1px solid rgba(130,170,255,.3);border-radius:8px;padding:6px}.hdri-p input[type=range]{width:100%;accent-color:#ff8a1f}'
+'.hdri-p .ck{display:flex;gap:8px;align-items:center;margin-top:10px}.hdri-p .ck input{accent-color:#ff8a1f}.hdri-p .st{margin-top:8px;font-size:12px;color:#ff8a1f;min-height:16px}.hdri-p small{display:block;margin-top:6px;font-size:11.5px}';
function install(o){
  var T=o.T,R=o.renderer,sc=o.scene,stage=o.stage;if(!T||!R||!sc||!stage||stage.__hdri)return;stage.__hdri=1;
  var origEnv=sc.environment||null,origBg=sc.background||null,cur=null,hdr=null,tmr=0,rgbe=null,phLoaded=false;
  var S={pre:'orig',k:1,rot:0,bg:false};
  if(!document.getElementById('hdri-css')){var st=document.createElement('style');st.id='hdri-css';st.textContent=CSS;document.head.appendChild(st)}
  var b=document.createElement('button');b.className='hdri-b';b.type='button';b.textContent='☀ Entorno HDRI';
  var p=document.createElement('div');p.className='hdri-p';
  p.innerHTML='<h4>Entorno e iluminación (HDRI)</h4>'
   +'<select id="hd-pre"><option value="orig">Original de la app</option>'+Object.keys(PRE).map(function(k){return'<option value="'+k+'">'+PRE[k].n+'</option>'}).join('')+'<option value="custom" disabled>Mi HDRI cargado</option></select>'
   +'<label>Intensidad <b id="hd-kv">1.0</b></label><input type="range" id="hd-k" min="0.2" max="3" step="0.05" value="1">'
   +'<label>Rotación <b id="hd-rv">0°</b></label><input type="range" id="hd-r" min="0" max="360" step="5" value="0">'
   +'<div class="ck"><input type="checkbox" id="hd-bg"><span>Mostrar el entorno de fondo</span></div>'
   +'<label>Cargar mi HDRI (.hdr)</label><input type="file" id="hd-f" accept=".hdr">'
   +'<label>HDRI reales · Poly Haven (CC0)</label><select id="hd-ph"><option value="">Elegí uno…</option></select>'
   +'<div class="st" id="hd-st"></div><small>Genera reflejos y luz ambiente realistas sobre los materiales. La luz del sol de la app no cambia.</small>';
  stage.appendChild(p);stage.appendChild(b);
  var $=function(s){return p.querySelector(s)};
  function msg(t){$('#hd-st').textContent=t||''}
  function redraw(){if(o.onChange)try{o.onChange()}catch(e){}}
  function apply(){
    try{
      if(S.pre==='orig'){sc.environment=origEnv;sc.background=origBg;if(cur){cur.dispose();cur=null}if(o.onTex)o.onTex(null);redraw();return}
      var es=buildScene(T,S.pre,S.k,S.rot,S.pre==='custom'?hdr:null),pm=new T.PMREMGenerator(R),t=pm.fromScene(es,.02).texture;pm.dispose();
      es.traverse(function(x){if(x.geometry)x.geometry.dispose()});
      if(cur)cur.dispose();cur=t;sc.environment=t;sc.background=S.bg?t:origBg;
      if(o.onTex)o.onTex(t);redraw();
    }catch(e){msg('No se pudo aplicar el entorno: '+e.message)}}
  function later(){clearTimeout(tmr);tmr=setTimeout(apply,70)}
  b.onclick=function(){p.classList.toggle('on');if(p.classList.contains('on'))loadPH()};
  $('#hd-pre').onchange=function(){S.pre=this.value;msg('');apply()};
  $('#hd-k').oninput=function(){S.k=+this.value;$('#hd-kv').textContent=S.k.toFixed(1);if(S.pre!=='orig')later()};
  $('#hd-r').oninput=function(){S.rot=+this.value;$('#hd-rv').textContent=S.rot+'°';if(S.pre!=='orig')later()};
  $('#hd-bg').onchange=function(){S.bg=this.checked;if(S.pre!=='orig')apply()};
  function needLoader(cb){
    if(T.RGBELoader)return cb();
    if(rgbe){rgbe.push(cb);return}rgbe=[cb];
    var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/RGBELoader.js';
    s.onload=function(){var q=rgbe;rgbe=null;q.forEach(function(f){f()})};s.onerror=function(){rgbe=null;msg('No se pudo cargar el lector de HDRI. Revisá tu conexión.')};document.head.appendChild(s)}
  function useHDR(url,label,revoke){
    msg('Cargando '+label+'…');
    needLoader(function(){
      new T.RGBELoader().load(url,function(tex){
        if(revoke)URL.revokeObjectURL(url);
        tex.minFilter=tex.magFilter=T.LinearFilter;tex.generateMipmaps=false;if(hdr)hdr.dispose();hdr=tex;
        var op=$('#hd-pre').querySelector('option[value=custom]');op.disabled=false;op.textContent=label;
        S.pre='custom';$('#hd-pre').value='custom';apply();msg('Listo: '+label)
      },undefined,function(){if(revoke)URL.revokeObjectURL(url);msg('No se pudo leer ese archivo HDR.')})})}
  $('#hd-f').onchange=function(){var f=this.files[0];if(!f)return;useHDR(URL.createObjectURL(f),f.name.slice(0,26),true)};
  function loadPH(){
    if(phLoaded)return;phLoaded=true;
    fetch('https://api.polyhaven.com/assets?t=hdris').then(function(r){return r.json()}).then(function(j){
      var ids=Object.keys(j).sort(function(a,b){return(j[b].download_count||0)-(j[a].download_count||0)}).slice(0,50),sel=$('#hd-ph');
      ids.forEach(function(id){var op=document.createElement('option');op.value=id;op.textContent=j[id].name||id;sel.appendChild(op)})
    }).catch(function(){phLoaded=false;$('#hd-ph').firstChild.textContent='No se pudo conectar con Poly Haven'})}
  $('#hd-ph').onchange=function(){var id=this.value,nm=this.options[this.selectedIndex].text;if(!id)return;msg('Buscando '+nm+'…');
    fetch('https://api.polyhaven.com/files/'+id).then(function(r){return r.json()}).then(function(j){
      var u=j.hdri&&(j.hdri['1k']||j.hdri['2k'])&&(j.hdri['1k']||j.hdri['2k']).hdr;if(!u||!u.url)throw 0;useHDR(u.url,'PH · '+nm.slice(0,20),false)
    }).catch(function(){msg('No se pudo descargar ese HDRI.')})};
  if(o.def&&o.def!=='orig'&&PRE[o.def]){S.pre=o.def;$('#hd-pre').value=o.def;apply()}
  stage.__hdriApi={apply:apply,state:S};
}
w.CreaturaHDRI={install:install,presets:PRE};
})(window);
