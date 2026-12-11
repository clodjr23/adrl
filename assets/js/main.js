const $ = (id) => {
    const el = document.getElementById(id);
    if (!el)
        throw new Error(`#${id} not found`);
    return el;
};
const btnOf = (e) => e.target.closest('button');
const PHOTO = { 'Leif Coronado': 'assets/images/people/leif-coronado.jpg', 'Ben DeBoer': 'assets/images/people/ben-deboer.jpg', 'Mohammed Sadab': 'assets/images/people/mohammed-sadab.jpg', 'Bremer Aguirre': 'assets/images/people/bremer-aguirre.jpg', 'Sai Kumar Balla': 'assets/images/people/sai-kumar-balla.jpg', 'Aldrin Tan': 'assets/images/people/aldrin-tan.jpg', 'Caleob Maher-Watson': 'assets/images/people/caleob-maher-watson.jpg', 'Praise Robert': 'assets/images/people/praise-robert.jpg', 'Terence Matupire': 'assets/images/people/terence-matupire.jpg', 'Joanna Reyes': 'assets/images/people/joanna-reyes.jpg', 'Alexa Rojas-Mena': 'assets/images/people/alexa-mena.jpg', 'John Marrselle Almerina': 'assets/images/people/john-marrselle-almerina.jpg', 'Busiso Sibanda': 'assets/images/people/busiso-sibanda.jpg', 'Marvin Tolentino': 'assets/images/people/marvin-tolentino.jpg', 'Jan Lowell Buquiz': 'assets/images/people/jan-lowell-buquiz.jpg', 'Hanna Regidor': 'assets/images/people/hanna-regidor.jpg', 'Kudakwashe Nyamuchiwa': 'assets/images/people/kudakwashe-nyamuchiwa.jpg', 'Isaac Barkhouse': 'assets/images/people/isaac-barkhouse.jpg', 'Shivank Tyagi': 'assets/images/people/shivank-tyagi-2.jpg', 'Jubert Pasco': 'assets/images/people/jubert-pasco-2.jpg' };
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ini = (n) => { const p = n.split(' '); return (p[0][0] + p[p.length - 1][0]).toUpperCase(); };
const av = (n) => PHOTO[n] ? `<img class="mono pic" src="${PHOTO[n]}" width="40" height="40" alt="" loading="lazy">` : `<span class="mono">${ini(n)}</span>`;
const G = [
    { id: 'am', name: 'Advanced Manufacturing', short: 'Adv. Manufacturing',
        blurb: 'We turn powders and wire into reliable metal parts, including hard-to-print copper alloys. The group studies how 3D printing process settings shape microstructure and properties, qualifies alloys for industrial use, and explores how additive manufacturing can open new designs for the electric motor industry.',
        focus: ['Laser powder bed fusion, binder jetting and directed energy deposition', 'Process parameter optimization and printability of new alloys', 'Post-processing and heat treatment of printed parts', 'Additive manufacturing for electric motors, including printed copper alloy and magnetic components', 'Process, structure and property links, from melt pool to fatigue life', 'Design for additive manufacturing: topology optimization, FEA and lattice structures for lightweight, high-performance parts'],
        m: [['Shivank Tyagi', 'Postdoctoral Fellow', 'Group Leader'], ['Hanna Regidor', 'PhD student'], ['Jan Lowell Buquiz', 'PhD student'], ['Marvin Tolentino', 'PhD student'], ['Leif Coronado', 'PhD student'], ['Mohammed Sadab', 'MScE student'], ['Bremer Aguirre', 'MScE student']] },
    { id: 'md', name: 'Materials Development', short: 'Materials Dev.',
        blurb: 'We design the alloys. Working from thermodynamics and phase transformation through to thermomechanical processing, the group develops metals that are stronger, lighter and more efficient, with a current focus on magnetic materials for electrification.',
        focus: ['High-silicon electrical steels and rare-earth-free permanent magnets', 'Recycling of soft magnetic composites and permanent magnets', 'Titanium, nickel and cobalt alloys for aerospace and defence', 'Aluminum alloys and medium-Mn advanced high-strength steels', 'High-entropy alloys for extreme environments', 'Hot deformation, dynamic transformation and constitutive modelling'],
        m: [['Jubert Pasco', 'Postdoctoral Fellow', 'Group Leader'], ['Joanna Reyes', 'PhD student'], ['Busiso Sibanda', 'PhD student'], ['Terence Matupire', 'PhD student'], ['Aldrin Tan', 'PhD student'], ['Praise Robert', 'PhD student'], ['John Marrselle Almerina', 'PhD student']] },
    { id: 'em', name: 'Electric Motor Design and Manufacturing', short: 'Electric Motors',
        blurb: 'We take new magnetic materials all the way to a working motor. The group designs electric motors around our new steels and magnets, then joins our manufacturing and materials expertise to build and test prototypes for industry partners.',
        focus: ['High-silicon electrical steel laminations', 'Rare-earth-free permanent magnets', 'Motor design, prototyping and performance testing', 'Mechanical design and electromagnetic simulations', 'Technology scale-up through government and industry partners'],
        m: [['Isaac Barkhouse', 'Research Engineer / Contractor', 'Group Leader'], ['Ben DeBoer', 'PhD student'], ['Shivank Tyagi', 'Manufacturing representative'], ['Jubert Pasco', 'Materials representative'], ['Kudakwashe Nyamuchiwa', 'External opportunities'], ['Alexa Rojas-Mena', 'MScE student'], ['Caleob Maher-Watson', 'MScE student']] },
    { id: 'ti', name: 'Technology Innovation and Industry Services', short: 'Industry Services',
        blurb: 'We connect the lab to industry. The group runs testing and consulting for companies, helps partners develop and qualify new materials for their products, manages the lab and its equipment, and brings in new partnerships.',
        focus: ['Fast-turnaround testing and characterization for industry', 'New materials development with industry partners, from alloy design to prototype', 'Material and process qualification, including test plans, property data and reports for certification', 'Simu-Mat constitutive modelling service', 'Lab operations, safety and equipment access', 'New partnerships and technology transfer'],
        m: [['Kudakwashe Nyamuchiwa', 'Postdoctoral Fellow', 'Group Leader'], ['Sai Kumar Balla', 'Postdoctoral Fellow', 'Lab Manager']] }
];
const uniq = {};
G.forEach(g => g.m.forEach(([n, r, x]) => { (uniq[n] = uniq[n] || []).push({ g, r, x }); }));
const names = Object.keys(uniq);
const DR = new Set(names.filter(n => uniq[n].some(e => /Postdoctoral/.test(e.r))));
const dr = (n) => DR.has(n) ? 'Dr. ' + n : n;
$('factTeam').textContent = `${names.length + 1} people in 4 research groups`;
/* mobile menu */
const navBtn = $('navToggle'), navLinks = $('navLinks');
const setNav = (open) => { navBtn.setAttribute('aria-expanded', String(open)); navLinks.classList.toggle('open', open); };
navBtn.addEventListener('click', () => setNav(navBtn.getAttribute('aria-expanded') !== 'true'));
navLinks.addEventListener('click', e => { if (e.target.closest('a[href^="#"]'))
    setNav(false); });
/* legend */
const leg = $('legend');
leg.innerHTML = G.map(g => `<button type="button" data-g="${g.id}" style="--c:var(--${g.id})"><b>${esc(g.name)}</b><span>Led by ${esc(dr(g.m[0][0]))}</span></button>`).join('');
/* group bands */
$('groupBands').innerHTML = G.map(g => `
<section class="band grp" id="g-${g.id}" style="--c:var(--${g.id})">
 <div class="wrap">
  <div class="ghead"><div><h2>${esc(g.name)}</h2></div><div class="tag">Group leader: <b style="color:var(--ink)">${esc(dr(g.m[0][0]))}</b></div></div>
  <div class="gbody">
   <div><p style="font-size:17px">${esc(g.blurb)}</p><h3 style="font-size:17px;margin-top:18px">Focus areas</h3><ul class="focus">${g.focus.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
   ${g.id === 'em' ? '<p class="partners">This group draws on the whole lab: our manufacturing and materials group leaders sit on it as representatives, and industry services leads external opportunities.</p>' : ''}</div>
   <ul class="roster" aria-label="${esc(g.name)} members">${g.m.map(([n, r, x]) => `<li>${av(n)}<span class="who"><b>${esc(dr(n))}</b><span>${esc(r)}</span></span>${x ? `<span class="lead-badge">${esc(x)}</span>` : ''}</li>`).join('')}</ul>
  </div>
 </div>
</section>`).join('');
/* people directory */
let filt = 'all', q = '';
const chips = $('chips'), plist = $('plist'), pcount = $('pcount');
chips.innerHTML = [{ id: 'all', short: 'Everyone' }, ...G].map(g => `<button class="chip" type="button" data-f="${g.id}" aria-pressed="${g.id === 'all'}">${esc(g.short)}</button>`).join('');
const renderP = () => {
    const list = names.filter(n => {
        const r = uniq[n];
        if (filt !== 'all' && !r.some(e => e.g.id === filt))
            return false;
        const t = (dr(n) + ' ' + r.map(e => e.r + ' ' + (e.x || '') + ' ' + e.g.name).join(' ')).toLowerCase();
        return !q || t.includes(q);
    });
    plist.innerHTML = list.map(n => {
        const r = uniq[n], p = r[0];
        const title = r.find(e => /Fellow|student|Consultant/.test(e.r)) || p;
        return `<div class="card" style="--c:var(--${title.g.id})">${av(n)}<div><b>${esc(dr(n))}</b><div class="r">${esc(title.x ? title.r + ', ' + title.x : title.r)}</div><div class="dots">${r.map(e => `<span style="--c:var(--${e.g.id})">${esc(e.g.short)}${e !== title ? ' · ' + esc(e.x || e.r) : ''}</span>`).join('')}</div></div></div>`;
    }).join('') || '<p class="empty">No one matches that search.</p>';
    pcount.textContent = `Showing ${list.length} of ${names.length} team members`;
};
chips.addEventListener('click', e => {
    const b = btnOf(e);
    if (!b)
        return;
    filt = b.dataset.f ?? 'all';
    chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    renderP();
});
$('q').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); renderP(); });
renderP();
/* micrograph */
const cv = $('cv'), box = $('micro');
let active = null, seeds = [], S = 48, cols = 0, rows = 0, W = 0, H = 0;
const PH = { am: [201, 64, 42], md: [36, 89, 166], em: [168, 100, 28], ti: [17, 120, 106] };
const centres = [['am', .14, .35], ['md', .42, .72], ['em', .66, .3], ['ti', .9, .72]];
const build = () => {
    let s = 20251206;
    const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    S = W < 560 ? 34 : 48;
    cols = Math.ceil(W / S) + 1;
    rows = Math.ceil(H / S) + 1;
    seeds = [];
    for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
            const x = (i + .1 + rnd() * .8) * S, y = (j + .1 + rnd() * .8) * S;
            let best = 'am', bd = 1e9;
            centres.forEach(([g, cx, cy]) => { const d = Math.hypot(x / W - cx, (y / H - cy) * .6) + rnd() * .16; if (d < bd) {
                bd = d;
                best = g;
            } });
            const a = rnd() * Math.PI * 2;
            seeds.push({ x, y, g: best, t: .72 + rnd() * .42, dx: Math.cos(a), dy: Math.sin(a) });
        }
};
const draw = () => {
    const w = Math.round(box.clientWidth), h = Math.round(box.clientHeight);
    if (!w || !h)
        return;
    if (w !== W || h !== H) {
        W = w;
        H = h;
        cv.width = W;
        cv.height = H;
        build();
    }
    const ctx = cv.getContext('2d');
    if (!ctx)
        return;
    const img = ctx.createImageData(W, H), d = img.data;
    for (let y = 0; y < H; y++) {
        const cy = Math.floor(y / S);
        for (let x = 0; x < W; x++) {
            const cx = Math.floor(x / S);
            let d1 = 1e12, d2 = 1e12, k = -1;
            for (let j = cy - 1; j <= cy + 1; j++) {
                if (j < 0 || j >= rows)
                    continue;
                for (let i = cx - 1; i <= cx + 1; i++) {
                    if (i < 0 || i >= cols)
                        continue;
                    const sd = seeds[j * cols + i], ex = x - sd.x, ey = y - sd.y, dd = ex * ex + ey * ey;
                    if (dd < d1) {
                        d2 = d1;
                        d1 = dd;
                        k = j * cols + i;
                    }
                    else if (dd < d2)
                        d2 = dd;
                }
            }
            const p = (y * W + x) * 4, sd = seeds[k], gap = Math.sqrt(d2) - Math.sqrt(d1);
            if (gap < 1.7) {
                d[p] = 14;
                d[p + 1] = 17;
                d[p + 2] = 20;
                d[p + 3] = 255;
                continue;
            }
            const c = PH[sd.g];
            let sh = sd.t + ((x - sd.x) * sd.dx + (y - sd.y) * sd.dy) / (S * 5);
            if (gap < 4)
                sh *= .82;
            let r = c[0], gg = c[1], b = c[2];
            if (active && sd.g !== active) {
                const l = r * .3 + gg * .59 + b * .11;
                r = gg = b = l * .55 + 40;
            }
            else {
                r = r + (255 - r) * .18;
                gg = gg + (255 - gg) * .18;
                b = b + (255 - b) * .18;
            }
            d[p] = Math.min(255, r * sh);
            d[p + 1] = Math.min(255, gg * sh);
            d[p + 2] = Math.min(255, b * sh);
            d[p + 3] = 255;
        }
    }
    ctx.putImageData(img, 0, 0);
};
let raf = 0;
const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); });
ro.observe(box);
const setActive = (g) => { active = g; leg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.g === g)); draw(); };
const goto = (g) => { $('g-' + g).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
const at = (e) => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let bd = 1e12, g = null; seeds.forEach(s => { const dd = (s.x - x) ** 2 + (s.y - y) ** 2; if (dd < bd) {
    bd = dd;
    g = s.g;
} }); return g; };
let last = null;
box.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse')
    return; const g = at(e); if (g !== last) {
    last = g;
    setActive(g);
} });
box.addEventListener('pointerleave', () => { last = null; setActive(null); });
box.addEventListener('click', e => { const g = at(e); if (g)
    goto(g); });
leg.addEventListener('mouseover', e => { const b = btnOf(e); if (b && b.dataset.g !== active)
    setActive(b.dataset.g); });
leg.addEventListener('mouseleave', () => setActive(null));
leg.addEventListener('focusin', e => { const b = btnOf(e); if (b)
    setActive(b.dataset.g); });
leg.addEventListener('click', e => { const b = btnOf(e); if (b?.dataset.g)
    goto(b.dataset.g); });
/* slideshow; still videos for reduced motion */
const slides = [...document.querySelectorAll('#show .slide')], sdots = [...document.querySelectorAll('#sdots button')], slab = $('showLabel');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let cur = 0, safety = 0;
const showSlide = (i) => {
    clearTimeout(safety);
    cur = i;
    slides.forEach((el, k) => { el.classList.toggle('on', k === i); el.setAttribute('aria-hidden', String(k !== i)); if (k !== i)
        el.querySelectorAll('video').forEach(v => { v.pause(); v.onended = null; }); });
    sdots.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    slab.textContent = slides[i].dataset.label ?? '';
    if (still)
        return;
    const vids = [...slides[i].querySelectorAll('video')];
    const lead = slides[i].querySelector('video[data-lead]') || vids[0];
    vids.forEach(v => { v.loop = v !== lead; try {
        v.currentTime = 0;
    }
    catch { /* not seekable yet */ } v.play().catch(() => { }); });
    const next = () => showSlide((cur + 1) % slides.length);
    if (lead) {
        lead.onended = next;
        const arm = () => { clearTimeout(safety); safety = window.setTimeout(next, ((lead.duration || 20) + 2) * 1000); };
        if (lead.duration)
            arm();
        else
            lead.addEventListener('loadedmetadata', arm, { once: true });
    }
};
sdots.forEach((b, k) => b.addEventListener('click', () => showSlide(k)));
showSlide(0);
/* copy email */
const cb = $('copyEmail');
cb.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText('clod.aranas@unb.ca');
        cb.textContent = 'Copied';
    }
    catch {
        cb.textContent = 'Select the address to copy';
    }
    setTimeout(() => { cb.textContent = 'Copy email'; }, 2200);
});
/* news: show more */
{
    const L = document.getElementById('newsList'), B = document.getElementById('newsMore');
    if (L && B) {
        const n = L.children.length;
        if (n > 9) {
            B.hidden = false;
            B.textContent = `View all news (${n})`;
            B.addEventListener('click', () => { const a = L.classList.toggle('all'); B.textContent = a ? 'Show fewer' : `View all news (${n})`; if (!a)
                L.scrollIntoView({ block: 'start' }); });
        }
    }
}
export {};
