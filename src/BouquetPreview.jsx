import React, { useId } from 'react';

// Tüm ölçüler görsellerin kendi ölçüsündedir: hepsi 864 x 1152 piksel.
const W = 864, H = 1152;

// Ambalajlar: rim = ön yaprağın üst kenarı, neck = kurdelenin bağlandığı nokta.
// Yeni ambalaj eklersen buraya bir satır ekle.
const PAPERS = {
  'kagit-bebek-mavisi.png': { rim: [[183,400],[227,449],[307,496],[416,531],[520,496],[613,447],[681,388]], neck: [430,920], tie: [880,325,535] },
  'kagit-beyaz-transparan.png': { rim: [[155,357],[309,404],[469,429],[667,444]], neck: [430,925], tie: [885,326,530] },
  'kagit-gazete.png': { rim: [[205,333],[285,400],[379,433],[465,447],[565,407],[657,331]], neck: [415,930], tie: [890,338,525] },
  'kagit-kirmizi.png': { rim: [[171,437],[240,500],[347,536],[453,541],[573,513],[693,437]], neck: [432,800], tie: [760,337,526] },
  'kagit-lila.png': { rim: [[167,371],[229,427],[309,460],[429,489],[549,460],[643,420],[709,367]], neck: [432,900], tie: [860,317,554] },
  'kagit-murdum.png': { rim: [[201,491],[272,540],[379,567],[472,567],[565,547],[663,511]], neck: [432,920], tie: [880,348,516] },
  'kagit-pembe.png': { rim: [[144,273],[200,349],[300,424],[429,477],[560,413],[667,333],[724,247]], neck: [430,870], tie: [830,341,516] },
  'kagit-siyah.png': { rim: [[192,407],[253,469],[333,493],[400,505],[493,496],[587,460],[663,400]], neck: [430,850], tie: [810,342,515] },
  'kagit-su-yesili.png': { rim: [[192,427],[267,476],[373,504],[459,516],[565,453],[669,376]], neck: [430,920], tie: [880,332,528] },
};

// Çiçekler: head = çiçek başının merkezi, w = başın genişliği, size = görünen boy katsayısı.
const FLOWERS = {
  'gul-beyaz.png': { head: [422,242], w: 440 },
  'gul-kirmizi.png': { head: [430,253], w: 480 },
  'karanfil-tek-beyaz.webp': { head: [430,219], w: 403, size: .9 },
  'karanfil-kirmizi.webp': { head: [430,219], w: 403, size: .9 },
  'karanfil-sari.webp': { head: [430,219], w: 403, size: .9 },
  'karanfil-mor.webp': { head: [430,219], w: 403, size: .9 },
  'kasimpati-tek-beyaz.webp': { head: [430,280], w: 540 },
  'kasimpati-tek-mavi.webp': { head: [430,300], w: 535 },
  'kasimpati-tek-lila.webp': { head: [422,250], w: 520 },
  'kasimpati-tek-mor.webp': { head: [422,250], w: 520 },
  'kasimpati-tek-pembe.webp': { head: [422,250], w: 520 },
  'lilyum-tek-beyaz.webp': { head: [438,420], w: 630, size: 1.2 },
  'lilyum-pembe.webp': { head: [438,420], w: 630, size: 1.2 },
  'lilyum-fusya.webp': { head: [438,420], w: 630, size: 1.2 },
  'papatya-beyaz-dal.webp': { head: [395,290], w: 420 },
  'papatya-pembe-dal.webp': { head: [395,290], w: 420 },
  'papatya-lila-dal.webp': { head: [395,290], w: 420 },
  'lisyantus-beyaz.webp': { head: [410,370], w: 530, size: 1.15 },
  'lisyantus-pembe.webp': { head: [410,370], w: 530, size: 1.15 },
  'lisyantus-mor.webp': { head: [410,370], w: 530, size: 1.15 },
};

// Yeşillikler: base = sapın alt ucu, top = en üst noktanın yüksekliği. Çiçeklerin arkasında yelpaze gibi açılır.
const GREENS = {
  'gipsofil.png': { base: [418,1085], top: 75 },
  'ruskus.png': { base: [434,1075], top: 77 },
  'okaliptus.png': { base: [417,1090], top: 73 },
};
// Dallar ambalajın ağzından çıkar ve kısa tutulur; böylece kenardan taşıp düz bir çizgiyle kesilmez.
const FAN = [-40, 40, -24, 24, -48, 48, -10, 10, -32, 32, 0];

function arrangeGreens(files, paper) {
  const { rim } = PAPERS[paper];
  const rimY = rim.reduce((s, p) => s + p[1], 0) / rim.length;
  const seen = {};
  return mix(files).map((file, i) => {
    const id = `${file}-${(seen[file] = (seen[file] || 0) + 1)}`;
    const g = GREENS[file], angle = FAN[i % FAN.length];
    const baseY = rimY + 70;
    const length = clamp(rimY + 45, 390, 500) - (i % 3) * 22;
    const s = length / (g.base[1] - g.top);
    return {
      id, file, draw: { x: 432 - s * g.base[0], y: baseY - s * g.base[1], s, ox: g.base[0], oy: g.base[1], angle },
      style: {
        left: pctX(432 - s * g.base[0]), top: pctY(baseY - s * g.base[1]), width: `${s * 100}%`,
        transformOrigin: `${pctX(g.base[0])} ${pctY(g.base[1])}`, transform: `rotate(${angle}deg)`, zIndex: 0,
      },
    };
  });
}

// Kurdeleler: ky = görseldeki düğümün yüksekliği, colors = kağıdı saran şeridin renkleri.
const RIBBONS = {
  'kurdele-altin.png': { ky: 359, colors: ['#8f6a35', '#d9b577'] },
  'kurdele-beyaz.png': { ky: 348, colors: ['#bdb8ab', '#f4f1ea'] },
  'kurdele-kirmizi.png': { ky: 374, colors: ['#6d0d18', '#b51f2e'] },
  'kurdele-mor.png': { ky: 383, colors: ['#331c3f', '#66427a'] },
  'kurdele-pembe.png': { ky: 318, colors: ['#bb8b87', '#e6bfba'] },
};
const pctX = x => `${(x / W) * 100}%`;
const pctY = y => `${(y / H) * 100}%`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Ön kenarın verilen x konumundaki yüksekliği
function rimAt(rim, x) {
  if (x <= rim[0][0]) return rim[0][1];
  for (let i = 1; i < rim.length; i++) {
    const [x0, y0] = rim[i - 1], [x1, y1] = rim[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return rim[rim.length - 1][1];
}

// Aynı çiçekler yan yana yığılmasın diye türleri sırayla karıştırır
function mix(files) {
  const groups = new Map();
  files.forEach(f => groups.set(f, [...(groups.get(f) || []), f]));
  const out = [], lists = [...groups.values()];
  while (out.length < files.length) lists.forEach(l => l.length && out.push(l.shift()));
  return out;
}

// Kubbe düzeni: çiçek sayısına göre boyut ve konum kendiliğinden hesaplanır
export function arrange(files, paper) {
  const { rim, neck } = PAPERS[paper];
  const n = files.length;
  const size = clamp(300 - 9 * n, 150, 280);
  const radius = n === 1 ? 0 : Math.min(225, 58 * Math.sqrt(n) + 25);
  const centerY = rim.reduce((s, p) => s + p[1], 0) / rim.length - 125;
  const left = rim[0][0], right = rim[rim.length - 1][0];

  const seen = {};
  return mix(files)
    .map((file, i) => {
      const id = `${file}-${(seen[file] = (seen[file] || 0) + 1)}`;
      const f = FLOWERS[file];
      const r = radius * Math.sqrt((i + .5) / n), a = i * 2.39996 + Math.PI;
      const d = size * (f.size || 1);
      const x = clamp(432 + Math.cos(a) * r, left + d * .25, right - d * .25);
      const y = clamp(centerY + Math.sin(a) * r * .65, d * .5, rimAt(rim, x) - d * .3);
      return { id, file, x, y, d };
    })
    .sort((a, b) => a.y - b.y) // yukarıdakiler arkada
    .map((p, z) => {
      const f = FLOWERS[p.file], [hx, hy] = f.head;
      const depth = n > 1 ? .9 + (.1 * z) / (n - 1) : 1;
      const s = (p.d * depth) / f.w;
      const angle = (Math.atan2(p.x - neck[0], neck[1] - p.y) * 180) / Math.PI; // sap boğaza baksın
      return {
        id: p.id, file: p.file, z, draw: { x: p.x - s * hx, y: p.y - s * hy, s, ox: hx, oy: hy, angle },
        style: {
          left: pctX(p.x - s * hx), top: pctY(p.y - s * hy), width: `${s * 100}%`,
          transformOrigin: `${pctX(hx)} ${pctY(hy)}`, transform: `rotate(${angle}deg)`, zIndex: z + 1,
        },
      };
    });
}

export function layout(paper, ribbon, flowers) {
  const { rim, tie: [ty, x0, x1] } = PAPERS[paper];
  const cx = (x0 + x1) / 2, { ky, colors } = RIBBONS[ribbon];
  const k = clamp((x1 - x0) * 1.2, 205, 265) / 640;
  const band = `M${x0 - 1} ${ty - 17}Q${cx} ${ty - 3} ${x1 + 1} ${ty - 17}L${x1 - 1} ${ty + 7}Q${cx} ${ty + 23} ${x0 + 1} ${ty + 7}Z`;
  return {
    W, H, rim, band, x0, x1, colors, ribbon: { x: cx - k * 432, y: ty + 2 - k * ky, s: k },
    items: [...arrangeGreens(flowers.filter(f => GREENS[f]), paper), ...arrange(flowers.filter(f => !GREENS[f]), paper)],
  };
}

export default function BouquetPreview({ paper, ribbon, flowers }) {
  const gid = 'band' + useId().replace(/\W/g, '');
  const { rim } = PAPERS[paper];
  const first = rim[0], last = rim[rim.length - 1];
  const edge = (pts, dy = 0) => pts.map(([x, y]) => `${pctX(x)} ${pctY(y + dy)}`).join(',');
  // Ön katman: kenarın altı. Çiçek katmanı: kenarın üstü (saplar dışarı taşamaz).
  const frontClip = `polygon(0 ${pctY(first[1])},${edge(rim)},100% ${pctY(last[1])},100% 100%,0 100%)`;
  const flowerClip = `polygon(0 0,100% 0,100% ${pctY(last[1])},${edge([...rim].reverse(), 14)},0 ${pctY(first[1])})`;
  // Şerit, kağıdın o yükseklikteki iki kenarı arasında döner; fiyonk tam ortasına oturur.
  const { band, colors, items, ribbon: bow } = layout(paper, ribbon, flowers);

  return (
    <div className="bouquet">
      <img className="bouquet-paper" src={`/bouquet/${paper}`} alt="" />
      <div className="bouquet-flowers" style={{ clipPath: flowerClip }}>
        {items.map(p => (
          <img key={p.id} className="bouquet-flower" src={`/bouquet/${p.file}`} style={p.style} alt="" />
        ))}
      </div>
      <img className="bouquet-front" src={`/bouquet/${paper}`} style={{ clipPath: frontClip }} alt="" />
      <svg className="bouquet-band" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <linearGradient id={gid}>
          <stop offset="0" stopColor={colors[0]} /><stop offset=".45" stopColor={colors[1]} /><stop offset="1" stopColor={colors[0]} />
        </linearGradient>
        <path d={band} fill={`url(#${gid})`} />
      </svg>
      <img
        className="bouquet-ribbon"
        src={`/bouquet/${ribbon}`}
        style={{ width: `${bow.s * 100}%`, left: pctX(bow.x), top: pctY(bow.y) }}
        alt=""
      />
    </div>
  );
}
