/* Field Guide — concepts.html */
document.addEventListener('DOMContentLoaded',function(){

  const groups=FG.glossary;
  const host=document.getElementById("groups"),panel=document.getElementById("cpanel");
  let flat=[];
  groups.forEach(g=>{
    const sec=document.createElement("section");sec.className="group";sec.style.cssText=`--gc:var(--${g.c});--gt:var(--${g.c}-t)`;
    sec.innerHTML=`<h2>${g.name}</h2><div class="chips"></div>`;
    const chips=sec.querySelector(".chips");
    g.terms.forEach(t=>{const i=flat.length;flat.push({...t,c:g.c});
      const b=document.createElement("button");b.className="chip";b.id="term-"+t.id;b.style.cssText=`--gc:var(--${g.c});--gt:var(--${g.c}-t)`;
      b.innerHTML=`<span class="dot">${t.n.slice(0,2)}</span><span><b>${t.n}</b><span>${t.t}</span></span>`;
      b.onclick=()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));show(i);};chips.appendChild(b);});
    host.appendChild(sec);
  });
  function show(i){const c=flat[i];panel.style.cssText=`--gc:var(--${c.c});--gt:var(--${c.c}-t)`;
    panel.innerHTML=`<h2>${c.n}</h2><div class="tag">${c.t}</div><div class="facets" style="grid-template-columns:1fr">
      <div class="facet"><h3>In plain terms</h3><p>${c.plain}</p></div>
      <div class="facet"><h3>An analogy that holds up</h3><p>${c.analogy}</p></div>
      <div class="facet worry"><h3>What the customer is usually thinking</h3><p>${c.worry}</p></div></div><div class="link">Goes deeper in ${deeper(c.mod)}.</div>`;}
  function deeper(mod){const m=/Module (\d+)/.exec(mod);if(!m)return mod;const n=+m[1],tr=n<=2?1:n<=6?2:n<=9?3:n<=13?4:5;return `<a href="track-${tr}/module-${n}.html">${mod}</a>`;}
  const want=location.hash&&document.getElementById(location.hash.slice(1));
  if(want){want.click();want.scrollIntoView({block:"center"});}else{document.querySelector(".chip").classList.add("active");show(0);}

});
