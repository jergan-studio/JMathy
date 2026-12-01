(() => {
  const script = document.currentScript;
  const indexUrl = new URL("search-index.json", script.src);
  const siteRoot = new URL("../", script.src);
  const header = document.querySelector("header");
  if (!header || header.querySelector(".site-search")) return;
  const wrap = document.createElement("div");
  wrap.className = "site-search";
  wrap.innerHTML = '<label class="sr-only" for="jmathy-search">Search JMathy</label><input id="jmathy-search" type="search" placeholder="Search documentation..." autocomplete="off" aria-label="Search JMathy"><div class="search-results" role="listbox" hidden></div>';
  header.appendChild(wrap);
  const input = wrap.querySelector("input"), results = wrap.querySelector(".search-results");
  let pages = [];
  fetch(indexUrl).then(r => r.json()).then(data => { pages = data; if (input.value.trim()) render(); }).catch(() => {});
  const esc = s => String(s || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function render() {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.hidden = true; results.innerHTML = ""; return; }
    const terms = q.split(/\s+/);
    const found = pages.map(p => {
      const hay = [p.name,p.symbol,p.formula,p.level,p.keywords].join(" ").toLowerCase();
      const score = terms.reduce((n,t) => n + (hay.includes(t) ? 1 : 0), 0);
      return {p,score};
    }).filter(x => x.score === terms.length).sort((a,b) => b.score-a.score || a.p.name.localeCompare(b.p.name)).slice(0,8);
    results.innerHTML = found.length ? found.map(({p}) => '<a role="option" href="'+esc(new URL(p.path, siteRoot).href)+'"><strong>'+esc(p.name)+'</strong><small>'+esc(p.level)+' · '+esc(p.symbol)+' · '+esc(p.formula)+'</small></a>').join("") : '<p class="no-results">No matching pages found.</p>';
    results.hidden = false;
  }
  input.addEventListener("input",render);
  input.addEventListener("focus",render);
  document.addEventListener("click",e=>{if(!wrap.contains(e.target)) results.hidden=true;});
  input.addEventListener("keydown",e=>{if(e.key==="Escape"){results.hidden=true;input.blur();} if(e.key==="Enter"){const first=results.querySelector("a");if(first) location.href=first.href;}});
})();