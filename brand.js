/* Marca Creatura Renders para cualquier app: agregá <script src="../brand.js"></script> antes de </body>
   (desde apps/<carpeta>/index.html) o <script src="brand.js"></script> si el archivo está dentro de /apps/. */
(function(){
  var s=document.currentScript,base=(s&&s.src?s.src.replace(/apps\/brand\.js.*$/,''):'/');
  var css=document.createElement('style');
  css.textContent='.cr-bar{position:sticky;top:0;z-index:2147483000;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 14px;background:rgba(5,11,26,.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid rgba(130,170,255,.18);font:500 13px/1.2 system-ui,sans-serif}.cr-bar img{height:34px;width:auto;display:block}.cr-bar a{color:#cfdaf2;text-decoration:none}.cr-bar a:hover{color:#ff8a1f}.cr-foot{padding:14px;text-align:center;font:12.5px system-ui,sans-serif;color:#9db0d3;background:#050b1a}.cr-foot a{color:#ff8a1f;text-decoration:none}';
  document.head.appendChild(css);
  var bar=document.createElement('div');bar.className='cr-bar';
  bar.innerHTML='<a href="'+base+'index.html" aria-label="Creatura Renders"><img src="'+base+'img/logo.png" alt="Creatura Renders"></a><a href="'+base+'apps.html">← Más apps</a>';
  document.body.insertBefore(bar,document.body.firstChild);
  var ft=document.createElement('div');ft.className='cr-foot';
  ft.innerHTML='<div class="cr-own"><img src="'+base+'img/logo.png" alt="Creatura Renders"><div><b>Esta aplicación es propiedad de <a href="'+base+'index.html">Creatura Renders</a></b><span>© '+new Date().getFullYear()+' Creatura Renders. Todos los derechos reservados. Prohibida la copia, reventa o redistribución de la app sin autorización.</span></div><a class="cr-btn" href="'+base+'apps.html">Más apps gratis →</a></div>';
  document.body.appendChild(ft);
  var bd=document.createElement('a');bd.className='cr-badge';bd.href=base+'index.html';bd.target='_blank';bd.rel='noopener';bd.textContent='© Creatura Renders';
  document.body.appendChild(bd);
  var c2=document.createElement('style');
  c2.textContent='.cr-foot{padding:22px 16px!important;border-top:1px solid rgba(130,170,255,.18)}.cr-own{max-width:1100px;margin:0 auto;display:flex;align-items:center;gap:16px;text-align:left;flex-wrap:wrap}.cr-own img{height:30px;width:auto}.cr-own>div{flex:1;min-width:240px;display:grid;gap:3px}.cr-own b{font:600 14px system-ui,sans-serif;color:#eef2fb}.cr-own span{font:12.5px/1.45 system-ui,sans-serif;color:#9db0d3}.cr-btn{font:600 13px system-ui,sans-serif;color:#150b00!important;background:#ff8a1f;border-radius:10px;padding:9px 14px;text-decoration:none}.cr-badge{position:fixed;right:10px;bottom:10px;z-index:2147482000;font:600 11.5px system-ui,sans-serif;color:#eef2fb;background:rgba(5,11,26,.78);border:1px solid rgba(130,170,255,.25);border-radius:99px;padding:5px 11px;text-decoration:none;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:.85}.cr-badge:hover{opacity:1;border-color:#ff8a1f}';
  document.head.appendChild(c2);
  var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap';document.head.appendChild(fl);
  var ml=document.createElement('link');ml.rel='stylesheet';ml.href=base+'apps/mithos-app.css';document.head.appendChild(ml);
  var pr=document.createElement('script');pr.src=base+'js/promo.js';document.body.appendChild(pr);
})();

/* Apps desactivadas desde el panel: muestra un aviso en lugar de la app */
(function(){
  var s=document.currentScript,base=(s&&s.src?s.src.replace(/apps\/brand\.js.*$/,''):'/'),m=location.pathname.match(/\/apps\/([^\/]+)\/?/);if(!m)return;var slug=decodeURIComponent(m[1]);
  function check(){var C=window.CREATURA_CONFIG;if(!C||!C.SUPABASE_URL)return;
    fetch(C.SUPABASE_URL+'/rest/v1/app_thumbs?select=active&slug=eq.'+encodeURIComponent(slug),{headers:{apikey:C.SUPABASE_ANON_KEY}}).then(function(r){return r.ok?r.json():[]}).then(function(d){
      if(d&&d[0]&&d[0].active===false){var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:2147483600;background:#050b1a;color:#eef2fb;display:grid;place-items:center;text-align:center;padding:24px;font:16px/1.5 system-ui,sans-serif';
        o.innerHTML='<div style="max-width:420px"><h1 style="font:600 24px system-ui;margin:0 0 10px">Esta app no está disponible por ahora</h1><p style="color:#9db0d3;margin:0 0 16px">La desactivamos temporalmente. Mirá las otras herramientas gratuitas de Creatura Renders.</p><a href="'+base+'apps.html" style="background:#ff8a1f;color:#150b00;font-weight:600;text-decoration:none;border-radius:10px;padding:10px 16px;display:inline-block">Ver todas las apps</a></div>';document.body.appendChild(o);document.documentElement.style.overflow='hidden'}}).catch(function(){})}
  if(window.CREATURA_CONFIG)check();else{var c=document.createElement('script');c.src=base+'config.js';c.onload=check;document.head.appendChild(c)}
})();
