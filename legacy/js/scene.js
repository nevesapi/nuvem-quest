/* Cena isométrica neon do topo da home (SVG original, sem imagens externas) */
(() => {
  const iso = (bx, by, s, hgt, c) => {
    const dx = s * .866, dy = s * .5, P = (x, y) => x + ',' + y;
    const top = [P(bx, by - dy - hgt), P(bx + dx, by - hgt), P(bx, by + dy - hgt), P(bx - dx, by - hgt)].join(' ');
    const l = [P(bx - dx, by), P(bx, by + dy), P(bx, by + dy - hgt), P(bx - dx, by - hgt)].join(' ');
    const r = [P(bx, by + dy), P(bx + dx, by), P(bx + dx, by - hgt), P(bx, by + dy - hgt)].join(' ');
    return `<g stroke="${c}" stroke-width="1.2" stroke-linejoin="round"><polygon points="${l}" fill="${c}" fill-opacity=".16"/><polygon points="${r}" fill="${c}" fill-opacity=".30"/><polygon points="${top}" fill="${c}" fill-opacity=".48"/></g>`;
  };
  const stack = (bx, by, c, n) => { let o = ''; for (let i = 0; i < n; i++) { const y = by - i * 19; o += iso(bx, y, 25, 15, c) + `<circle class="led" cx="${bx - 15}" cy="${y - 5}" r="1.6" fill="${c}"/><circle class="led l2" cx="${bx - 9}" cy="${y - 2}" r="1.6" fill="#fff"/>`; } return o; };
  const db = (cx, cy, c) => `<g stroke="${c}" stroke-width="1.3"><path d="M${cx - 22} ${cy - 34}v34c0 8 10 14 22 14s22-6 22-14v-34z" fill="${c}" fill-opacity=".22"/><path d="M${cx - 22} ${cy - 22}c0 8 10 14 22 14s22-6 22-14M${cx - 22} ${cy - 11}c0 8 10 14 22 14s22-6 22-14" fill="none"/><ellipse cx="${cx}" cy="${cy - 34}" rx="22" ry="9" fill="${c}" fill-opacity=".5"/></g>`;
  const grid = () => { let g = ''; for (let i = 1; i < 6; i++) { const t = i / 6; g += `<line x1="${190 - 150 * t}" y1="${100 + 75 * t}" x2="${190 + 150 * (1 - t)}" y2="${250 - 75 * t}"/><line x1="${190 + 150 * t}" y1="${100 + 75 * t}" x2="${190 - 150 * (1 - t)}" y2="${250 - 75 * t}"/>`; } return g; };
  const dots = () => { let d = ''; const pts = [[150, 130], [162, 126], [174, 133], [186, 128], [214, 140], [226, 146], [238, 140], [170, 150], [196, 152], [250, 160], [120, 175], [132, 182], [146, 188], [230, 200], [244, 194], [258, 188], [100, 168], [200, 214], [188, 222], [212, 222]]; pts.forEach((p, i) => { d += `<circle class="nd" style="animation-delay:${(i % 7) * .35}s" cx="${p[0]}" cy="${p[1]}" r="1.7"/>`; }); return d; };
  NQ.scene = () => `<svg class="art" viewBox="0 0 380 270" aria-hidden="true">
<defs><linearGradient id="scg" x1="0" x2="1"><stop offset="0" stop-color="#4cc9ff"/><stop offset=".5" stop-color="#a07bff"/><stop offset="1" stop-color="#ff4fa3"/></linearGradient>
<path id="p1" d="M190 62 C150 100 120 120 112 150"/><path id="p2" d="M190 62 C200 110 205 150 198 180"/><path id="p3" d="M190 62 C240 90 262 120 268 148"/><path id="p4" d="M62 92 C100 70 150 62 178 56"/><path id="p5" d="M322 94 C290 72 240 62 204 56"/></defs>
<polygon points="190,100 340,175 190,250 40,175" fill="#7b5cff" fill-opacity=".08" stroke="url(#scg)" stroke-width="1.6" class="plane"/>
<g stroke="#7b5cff" stroke-opacity=".35" stroke-width=".8">${grid()}</g>
<g fill="#4cc9ff" fill-opacity=".9">${dots()}</g>
<g fill="none" stroke-width="1.6" stroke-linecap="round"><use href="#p1" class="sl a"/><use href="#p2" class="sl b"/><use href="#p3" class="sl c"/><use href="#p4" class="sl b"/><use href="#p5" class="sl a"/></g>
${stack(112, 178, '#ff4fa3', 3)}${stack(196, 214, '#4cc9ff', 3)}${db(272, 192, '#a07bff')}
<g class="cl"><path d="M158 64a14 14 0 010-28 20 20 0 0138-4 17 17 0 0114 32z" fill="#4cc9ff" fill-opacity=".18" stroke="#4cc9ff" stroke-width="1.6"/><text x="188" y="56" text-anchor="middle" class="sc-t">CLOUD</text></g>
<g class="mon"><rect x="34" y="70" width="52" height="34" rx="8" fill="#ff4fa3" fill-opacity=".15" stroke="#ff4fa3" stroke-width="1.5"/><path d="M52 112h16M60 104v8" stroke="#ff4fa3" stroke-width="1.5" stroke-linecap="round"/><text x="60" y="92" text-anchor="middle" class="sc-t p">&lt;/&gt;</text></g>
<g class="mon m2"><rect x="306" y="72" width="30" height="46" rx="8" fill="#a07bff" fill-opacity=".15" stroke="#a07bff" stroke-width="1.5"/><text x="321" y="99" text-anchor="middle" class="sc-t v">API</text></g>
<text x="276" y="232" class="sc-t j">{ JSON }</text>
<circle r="3.4" fill="#fff" class="pkt"><animateMotion dur="3.2s" repeatCount="indefinite"><mpath href="#p1"/></animateMotion></circle>
<circle r="3.4" fill="#fff" class="pkt"><animateMotion dur="2.6s" begin=".6s" repeatCount="indefinite"><mpath href="#p2"/></animateMotion></circle>
<circle r="3.4" fill="#fff" class="pkt"><animateMotion dur="3.6s" begin="1.1s" repeatCount="indefinite"><mpath href="#p3"/></animateMotion></circle>
<circle r="3" fill="#ff4fa3" class="pkt"><animateMotion dur="2.8s" repeatCount="indefinite"><mpath href="#p4"/></animateMotion></circle>
<circle r="3" fill="#a07bff" class="pkt"><animateMotion dur="3s" begin=".4s" repeatCount="indefinite"><mpath href="#p5"/></animateMotion></circle>
</svg>`;
})();
