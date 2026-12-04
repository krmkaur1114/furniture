var PHONE="919999999999";
function $(i){return document.getElementById(i)}

var mb=$("mb"),lk=$("lk");
if(mb&&lk){
  mb.addEventListener("click",function(){var o=lk.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu"});
}

var wa=$("wa");
if(wa){wa.href="https://wa.me/"+PHONE+"?text="+encodeURIComponent("Hi, I want to know about your wooden furniture.")}

var P=[
["Sheesham King Bed","Beds","Sheesham","From ₹32,000","beds"],
["Teak Storage Bed","Beds","Teak","From ₹45,000","storage_bed"],
["3-Seater Wooden Sofa","Sofas","Sheesham","From ₹38,000","3seater_sofa"],
["L-Shape Sofa Set","Sofas","Mango wood","From ₹52,000","lsofa"],
["6-Seater Dining Table","Tables","Sheesham","From ₹28,000","dining_table"],
["Coffee Table","Tables","Mango wood","From ₹9,500","cofee_table"],
["Study Table","Tables","Oak","From ₹12,000","study_table"],
["Office Table","Tables","Sheesham","From ₹18,000","office_table"],
["3-Door Wardrobe","Storage","Teak","From ₹36,000","3door_wardrobe"],
["Dining Chair (set of 4)","Chairs","Sheesham","From ₹14,000","4dining_chair"],
["Dressing Table","Tables","Sheesham","From ₹16,000","dressing_table"],
["Shoe Rack","Storage","Mango wood","From ₹6,500","shoe_rack"]
];
var grid=$("grid"),tabs=$("tabs");
if(grid&&tabs){
  var T=["All","Beds","Sofas","Tables","Storage","Chairs"];
  function show(cat){
    Array.prototype.forEach.call(tabs.children,function(b){b.setAttribute("aria-pressed",b.getAttribute("data-c")===cat)});
    grid.innerHTML=P.filter(function(p){return cat==="All"||p[1]===cat}).map(function(p){
      var msg=encodeURIComponent("Hi, I am interested in: "+p[0]);
      return '<div class="item"><div class="slot pic">Photo of '+p[0]+'<img src="images/'+p[4]+'.jpg" alt="'+p[0]+'" onerror="this.remove()"></div><div class="in"><h3>'+p[0]+'</h3><div class="wd">'+p[2]+'</div><div class="pr">'+p[3]+'</div><a href="https://wa.me/'+PHONE+'?text='+msg+'">Ask on WhatsApp</a></div></div>';
    }).join("");
  }
  T.forEach(function(t){var b=document.createElement("button");b.className="tab";b.type="button";b.textContent=t==="Storage"?"Storage":t;b.setAttribute("data-c",t);b.onclick=function(){show(t)};tabs.appendChild(b)});
  var q=new URLSearchParams(location.search).get("cat");
  show(T.indexOf(q)>-1?q:"All");
}


var f=$("f");
if(f){
  f.addEventListener("submit",function(ev){
    ev.preventDefault();
    var n=$("n").value.trim(),p=$("p").value.replace(/\D/g,""),e=$("e");
    if(!n){e.textContent="Enter your name.";return}
    if(p.length<10){e.textContent="Enter a valid 10-digit phone number.";return}
    e.textContent="";
    var msg="Furniture enquiry\nName: "+n+"\nPhone: "+p+"\nNeed: "+$("c").value+"\nDetails: "+($("m").value||"-");
    window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(msg),"_blank");
  });
}