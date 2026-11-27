// To use your own photos, set `src` on any item (e.g. "photos/lake.jpg") and the generated art is skipped.
var ITEMS = [
  {c:"Landscapes",t:"Dawn over the ridge",r:4/3,p:["#ffb98a","#ff6f61","#5b3a6b","#3b2a56","#1f1a38"],s:3},
  {c:"Architecture",t:"Tower block, blue hour",r:3/4,p:["#9db4ff","#2f4bff","#0e1a4d","#17267a","#fff3b0"],s:8},
  {c:"Abstract",t:"Three suns",r:1,p:["#14213d","#fca311","#e5e5e5","#ff6b35","#2ec4b6"],s:5},
  {c:"Landscapes",t:"Pine valley",r:3/4,p:["#cfeedd","#7fc8a9","#2d6a4f","#1b4332","#081c15"],s:12},
  {c:"Abstract",t:"Tidal drift",r:3/2,p:["#003049","#669bbc","#fdf0d5","#c1121f","#780000"],s:21},
  {c:"Architecture",t:"Rooftops at dusk",r:4/3,p:["#ffd6a5","#ff9770","#3d405b","#2b2d42","#ffd166"],s:2},
  {c:"Landscapes",t:"Salt flats",r:3/2,p:["#e0f2fe","#bae6fd","#94a3b8","#64748b","#334155"],s:17},
  {c:"Abstract",t:"Orbit study",r:3/4,p:["#2b2d42","#ef476f","#ffd166","#06d6a0","#118ab2"],s:9},
  {c:"Architecture",t:"Harbor towers",r:3/2,p:["#d8e2dc","#9d8189","#355070","#6d597a","#ffe5d9"],s:30},
  {c:"Landscapes",t:"Desert road",r:1,p:["#fde68a","#fb923c","#b45309","#78350f","#451a03"],s:6},
  {c:"Abstract",t:"Paper moons",r:4/3,p:["#f1faee","#e63946","#a8dadc","#457b9d","#1d3557"],s:14},
  {c:"Architecture",t:"Night skyline",r:3/4,p:["#0b132b","#1c2541","#3a506b","#5bc0be","#fefae0"],s:41}
];

function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function art(it,W){
  var H=Math.round(W/it.r),R=rng(it.s),p=it.p,o="",i,x,y,w,h;
  o+='<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[1]+'"/></linearGradient></defs>';
  if(it.c==="Landscapes"){
    o+='<rect width="'+W+'" height="'+H+'" fill="url(#g)"/><circle cx="'+(W*(.25+R()*.5))+'" cy="'+(H*.35)+'" r="'+(W*.09)+'" fill="'+p[4]+'" opacity=".9"/>';
    for(i=0;i<3;i++){
      var base=H*(.5+i*.14),amp=H*.12,d="M0 "+H+" L0 "+base;
      for(x=0;x<=W;x+=W/8)d+=" L"+x+" "+(base-R()*amp);
      o+='<path d="'+d+' L'+W+' '+H+'Z" fill="'+p[2+i%3]+'" opacity="'+(.7+i*.15)+'"/>';
    }
  }else if(it.c==="Architecture"){
    o+='<rect width="'+W+'" height="'+H+'" fill="url(#g)"/><circle cx="'+(W*.75)+'" cy="'+(H*.22)+'" r="'+(W*.06)+'" fill="'+p[4]+'"/>';
    for(x=-10;x<W;x+=w){
      w=W*(.1+R()*.12);h=H*(.3+R()*.45);y=H-h;
      o+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+p[R()<.5?2:3]+'"/>';
      for(var wy=y+14;wy<H-14;wy+=22)for(var wx=x+10;wx<x+w-14;wx+=18)if(R()<.4)o+='<rect x="'+wx+'" y="'+wy+'" width="7" height="10" fill="'+p[4]+'" opacity=".85"/>';
    }
  }else{
    o+='<rect width="'+W+'" height="'+H+'" fill="'+p[0]+'"/>';
    for(i=0;i<7;i++)o+='<circle cx="'+(R()*W)+'" cy="'+(R()*H)+'" r="'+(W*(.08+R()*.22))+'" fill="'+p[1+i%4]+'" opacity="'+(.55+R()*.4)+'"/>';
    for(i=0;i<3;i++)o+='<circle cx="'+(W/2)+'" cy="'+(H/2)+'" r="'+(W*(.15+i*.1))+'" fill="none" stroke="'+p[0]+'" stroke-width="3" opacity=".5"/>';
  }
  return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'">'+o+'</svg>');
}

ITEMS.forEach(function(it,i){it.thumb=it.src||art(it,640);it.full=it.src||art(it,1600);it.i=i+1});

var cats=["All"].concat(ITEMS.map(function(i){return i.c}).filter(function(c,i,a){return a.indexOf(c)===i}));
var current="All",view=[],idx=0,lastFocus=null;
var $=function(id){return document.getElementById(id)};
var grid=$("grid"),lb=$("lb"),big=$("big");

function renderFilters(){
  $("filters").innerHTML=cats.map(function(c){
    var n=c==="All"?ITEMS.length:ITEMS.filter(function(i){return i.c===c}).length;
    return '<button class="chip" aria-pressed="'+(c===current)+'" data-c="'+c+'">'+c+'<span>'+n+'</span></button>';
  }).join("");
}
function renderGrid(){
  view=ITEMS.filter(function(i){return current==="All"||i.c===current});
  grid.classList.remove("swap");void grid.offsetWidth;grid.classList.add("swap");
  grid.innerHTML=view.map(function(it,k){
    return '<button class="card" data-k="'+k+'" style="animation-delay:'+(k*40)+'ms" aria-label="Open '+it.t+'"><img src="'+it.thumb+'" alt="'+it.t+'" loading="lazy"><span class="cap"><b>'+it.t+'</b><small>'+it.c+'</small></span></button>';
  }).join("");
}
$("filters").addEventListener("click",function(e){
  var b=e.target.closest(".chip");if(!b)return;
  current=b.dataset.c;renderFilters();renderGrid();
});
grid.addEventListener("click",function(e){
  var c=e.target.closest(".card");if(!c)return;
  lastFocus=c;open(+c.dataset.k);
});

function show(k,instant){
  idx=(k+view.length)%view.length;
  var it=view[idx];
  function swap(){
    big.src=it.full;big.alt=it.t;
    $("t").textContent=it.t;
    $("m").textContent=it.c+" \u2022 "+(idx+1)+" of "+view.length;
    big.classList.remove("out");
  }
  if(instant){swap();return}
  big.classList.add("out");setTimeout(swap,200);
}
function open(k){
  show(k,true);lb.classList.add("open");lb.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";$("close").focus();
}
function close(){
  lb.classList.remove("open");lb.setAttribute("aria-hidden","true");
  document.body.style.overflow="";if(lastFocus)lastFocus.focus();
}
$("close").onclick=close;
$("prev").onclick=function(){show(idx-1)};
$("next").onclick=function(){show(idx+1)};
$("stage").addEventListener("click",function(e){if(e.target===this)close()});
document.addEventListener("keydown",function(e){
  if(!lb.classList.contains("open"))return;
  if(e.key==="Escape")close();
  else if(e.key==="ArrowLeft")show(idx-1);
  else if(e.key==="ArrowRight")show(idx+1);
  else if(e.key==="Tab"){
    var f=[].slice.call(lb.querySelectorAll("button")),a=document.activeElement;
    if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}
    else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}
  }
});
var sx=null;
lb.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){
  if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;
  if(Math.abs(dx)>50)show(idx+(dx<0?1:-1));
});

renderFilters();renderGrid();
