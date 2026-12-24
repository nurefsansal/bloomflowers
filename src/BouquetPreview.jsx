import React from 'react';

// Tüm ölçüler görsellerin kendi ölçüsündedir: hepsi 864 x 1152 piksel.
const W = 864, H = 1152;

// Ambalajlar: rim = ön yaprağın üst kenarı, neck = kurdelenin bağlandığı nokta.
// Yeni ambalaj eklersen buraya bir satır ekle.
const PAPERS = {
  'kagit-bebek-mavisi.png': { rim: [[183,400],[227,449],[307,496],[416,531],[520,496],[613,447],[681,388]], neck: [430,920] },
  'kagit-beyaz-transparan.png': { rim: [[155,357],[309,404],[469,429],[667,444]], neck: [430,925] },
  'kagit-gazete.png': { rim: [[205,333],[285,400],[379,433],[465,447],[565,407],[657,331]], neck: [415,930] },
  'kagit-kirmizi.png': { rim: [[171,437],[240,500],[347,536],[453,541],[573,513],[693,437]], neck: [432,800] },
  'kagit-lila.png': { rim: [[167,371],[229,427],[309,460],[429,489],[549,460],[643,420],[709,367]], neck: [432,900] },
  'kagit-murdum.png': { rim: [[201,491],[272,540],[379,567],[472,567],[565,547],[663,511]], neck: [432,920] },
  'kagit-pembe.png': { rim: [[144,273],[200,349],[300,424],[429,477],[560,413],[667,333],[724,247]], neck: [430,870] },
  'kagit-siyah.png': { rim: [[192,407],[253,469],[333,493],[400,505],[493,496],[587,460],[663,400]], neck: [430,850] },
  'kagit-su-yesili.png': { rim: [[192,427],[267,476],[373,504],[459,516],[565,453],[669,376]], neck: [430,920] },
};

// Çiçekler: head = çiçek başının merkezi, w = başın genişliği, size = görünen boy katsayısı.
const FLOWERS = {
  'gul-beyaz.png': { head: [422,242], w: 440 },
  'gul-kirmizi.png': { head: [430,253], w: 480 },
  'karanfil-beyaz.png': { head: [430,219], w: 403, size: .9 },
  'kasimpati-beyaz.png': { head: [407,307], w: 440 },
  'kasimpati-lila.png': { head: [422,250], w: 520 },
  'kasimpati-mavi.png': { head: [430,300], w: 535 },
  'krizantem.png': { head: [430,280], w: 540 },
  'lilyum-beyaz.png': { head: [438,420], w: 630, size: 1.2 },
  'papatya-beyaz.png': { head: [430,319], w: 430, size: .9 },
  'papatya-pembe.png': { head: [434,307], w: 500, size: .9 },
  'papatya-sari.png': { head: [430,270], w: 450, size: .9 },
};

const RIBBON = { knot: [432,360], scale: .34, lift: 30 };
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
        id: p.id, file: p.file, z,
        style: {
          left: pctX(p.x - s * hx), top: pctY(p.y - s * hy), width: `${s * 100}%`,
          transformOrigin: `${pctX(hx)} ${pctY(hy)}`, transform: `rotate(${angle}deg)`, zIndex: z,
        },
      };
    });
}

export default function BouquetPreview({ paper, ribbon, flowers }) {
  const { rim, neck } = PAPERS[paper];
  const first = rim[0], last = rim[rim.length - 1];
  const edge = (pts, dy = 0) => pts.map(([x, y]) => `${pctX(x)} ${pctY(y + dy)}`).join(',');
  // Ön katman: kenarın altı. Çiçek katmanı: kenarın üstü (saplar dışarı taşamaz).
  const frontClip = `polygon(0 ${pctY(first[1])},${edge(rim)},100% ${pctY(last[1])},100% 100%,0 100%)`;
  const flowerClip = `polygon(0 0,100% 0,100% ${pctY(last[1])},${edge([...rim].reverse(), 14)},0 ${pctY(first[1])})`;
  const k = RIBBON.scale;

  return (
    <div className="bouquet">
      <img className="bouquet-paper" src={`/bouquet/${paper}`} alt="" />
      <div className="bouquet-flowers" style={{ clipPath: flowerClip }}>
        {arrange(flowers, paper).map(p => (
          <img key={p.id} className="bouquet-flower" src={`/bouquet/${p.file}`} style={p.style} alt="" />
        ))}
      </div>
      <img className="bouquet-front" src={`/bouquet/${paper}`} style={{ clipPath: frontClip }} alt="" />
      <img
        className="bouquet-ribbon"
        src={`/bouquet/${ribbon}`}
        style={{ width: `${k * 100}%`, left: pctX(neck[0] - k * RIBBON.knot[0]), top: pctY(neck[1] - RIBBON.lift - k * RIBBON.knot[1]) }}
        alt=""
      />
    </div>
  );
}
