/* STRUKT — site chrome + content rendering. Dependency-free. v1.0
   Header & footer are injected here so the design lives in ONE place.
   Lists render from /content/*.js data files. */
(function(){
  var NAV = [
    {label:"Frameworks",   href:"frameworks.html",    match:["frameworks","framework"]},
    {label:"Publications", href:"publications.html",  match:["publications","publication"]},
    {label:"Academy",      href:"academy.html",       match:["academy"]},
    {label:"Certification",href:"certification.html", match:["certification"]},
    {label:"Community",    href:"community.html",      match:["community"]},
    {label:"About",        href:"about.html",          match:["about"]}
  ];
  var WM = 'STRU<span class="k">K</span>T';

  function pageKey(){
    var p = location.pathname.split("/").pop().replace(".html","");
    return p === "" || p === "index" ? "index" : p;
  }
  function currentNav(){
    var key = (document.body.getAttribute("data-page")) || pageKey();
    for (var i=0;i<NAV.length;i++){ if (NAV[i].match.indexOf(key)>=0) return NAV[i].href; }
    return null;
  }
  function header(){
    var cur = currentNav();
    var links = NAV.map(function(n){
      var a = n.href===cur ? ' aria-current="page"' : '';
      return '<a href="'+n.href+'"'+a+'>'+n.label+'</a>';
    }).join("");
    return '<header class="sk-masthead"><div class="sk-masthead__inner">'
      + '<a class="sk-wordmark" href="index.html" aria-label="STRUKT home">'+WM+'</a>'
      + '<button class="sk-menu-btn" aria-label="Menu" aria-expanded="false">&#8801;</button>'
      + '<nav class="sk-nav" id="sk-nav">'+links+'<span class="sk-nav__search" aria-hidden="true">&#8981;</span></nav>'
      + '</div></header>';
  }
  function footer(){
    return '<footer class="sk-footer"><div class="sk-footer__inner"><div class="sk-footer__cols">'
      + '<div class="sk-footer__col"><div class="sk-wordmark" style="color:#F3F1EA">'+WM+'</div><div class="sk-footer__tag">Clarity for the built environment</div></div>'
      + '<div class="sk-footer__col"><h4>Explore</h4><a href="frameworks.html">Frameworks</a><a href="publications.html">Publications</a><a href="academy.html">Academy</a></div>'
      + '<div class="sk-footer__col"><h4>Engage</h4><a href="certification.html">Certification</a><a href="community.html">Community</a><a href="about.html">About</a></div>'
      + '<div class="sk-footer__col"><h4>Contact</h4><p><a href="mailto:info@thestrukt.com">info@thestrukt.com</a></p><p>Dubai · UAE</p></div>'
      + '</div><div class="sk-footer__base"><span>© '+(new Date().getFullYear())+' STRUKT</span><span>The institutional platform for Digital Delivery</span></div>'
      + '</div></footer>';
  }
  function mountChrome(){
    var h = document.querySelector('[data-chrome="header"]'); if (h) h.outerHTML = header();
    var f = document.querySelector('[data-chrome="footer"]'); if (f) f.outerHTML = footer();
    var btn = document.querySelector('.sk-menu-btn'), nav = document.getElementById('sk-nav');
    if (btn && nav){ btn.addEventListener('click', function(){
      var open = nav.getAttribute('data-open')==='true';
      nav.setAttribute('data-open', String(!open)); btn.setAttribute('aria-expanded', String(!open));
    }); }
  }

  // ---- renderers (lists) ----
  function row(it){
    return '<a class="sk-row" href="'+it.href+'">'
      + '<span class="sk-row__code">'+it.code+'</span>'
      + '<span><span class="sk-row__title">'+it.title+'</span>'+(it.sub?'<span class="sk-row__sub">'+it.sub+'</span>':'')+'</span>'
      + '<span class="sk-row__meta">'+it.typeLabel+' · '+it.date+'</span></a>';
  }
  function renderPublications(){
    var host = document.getElementById('sk-pub-list'); if(!host || !window.STRUKT_PUBLICATIONS) return;
    var data = window.STRUKT_PUBLICATIONS;
    var chipHost = document.getElementById('sk-pub-filters');
    var active = "All";
    function draw(){
      host.innerHTML = data.filter(function(d){return active==="All"||d.type===active;})
        .map(function(d){ return row({code:d.code,title:d.title,sub:d.sub,href:d.href,typeLabel:d.type.replace(/s$/, '').toUpperCase()}); }).join("");
    }
    if (chipHost){
      var types = ["All"].concat(window.STRUKT_PUBLICATIONS_TYPES);
      chipHost.innerHTML = types.map(function(t,i){ return '<button class="sk-chip" aria-pressed="'+(i===0)+'">'+t+'</button>'; }).join("");
      chipHost.addEventListener('click', function(e){
        var b = e.target.closest('.sk-chip'); if(!b) return;
        active = b.textContent;
        [].forEach.call(chipHost.children, function(c){ c.setAttribute('aria-pressed', String(c===b)); });
        draw();
      });
    }
    draw();
  }
  function renderFrameworks(){
    var host = document.getElementById('sk-fw-grid'); if(!host || !window.STRUKT_FRAMEWORKS) return;
    var onlyFeatured = host.getAttribute('data-featured')==='true';
    var data = window.STRUKT_FRAMEWORKS.filter(function(d){ return onlyFeatured ? d.featured : true; });
    host.innerHTML = data.map(function(d){
      return '<a class="sk-card" href="'+d.href+'"><span class="sk-card__top"><span>'+d.code+'</span><span>'+d.edition+'</span></span>'
        + '<span class="sk-card__title">'+d.title+'</span>'
        + (host.getAttribute('data-desc')!=='false' ? '<span class="sk-card__desc">'+d.desc+'</span>' : '')
        + '<span class="sk-card__cta">Open &rarr;</span></a>';
    }).join("");
  }
  function renderEvents(){
    var host = document.getElementById('sk-events'); if(!host || !window.STRUKT_EVENTS) return;
    host.innerHTML = window.STRUKT_EVENTS.map(function(e){
      return '<div class="sk-row" style="grid-template-columns:120px 1fr 170px;cursor:default"><span class="sk-row__code">'+e.date+'</span>'
        + '<span><span class="sk-row__title" style="font-size:22px">'+e.title+'</span><span class="sk-row__sub">'+e.sub+'</span></span>'
        + '<span class="sk-row__meta">'+e.kind+'</span></div>';
    }).join("");
  }
  function renderNews(){
    var host = document.getElementById('sk-news'); if(!host || !window.STRUKT_NEWS) return;
    host.innerHTML = window.STRUKT_NEWS.map(function(n){
      return '<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--sk-rule);padding:16px 0"><span class="sk-serif" style="font-size:20px">'+n.title+'</span><span class="sk-row__code">'+n.kind+' · '+n.date+'</span></div>';
    }).join("");
  }

  function init(){ mountChrome(); renderPublications(); renderFrameworks(); renderEvents(); renderNews(); }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded", init); else init();
})();