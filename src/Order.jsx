// Sipariş penceresi: buketin görselini hazırlar, yazıyı ve görseli WhatsApp'a gönderir.
import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Image as ImageIcon, Download, X } from 'lucide-react';
import { layout } from './BouquetPreview.jsx';

const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

async function drawBouquet({ paper, ribbon, flowers, lines }) {
  const L = layout(paper, ribbon, flowers), { W, H, rim } = L;
  const files = [...new Set([paper, ribbon, ...flowers])];
  const imgs = Object.fromEntries(await Promise.all(files.map(async f => [f, await load(`/bouquet/${f}`)])));
  await Promise.all([document.fonts.load("40px 'Young Serif'"), document.fonts.load("500 28px 'Figtree'")]).catch(() => {});

  const top = 90, textH = 56 + lines.length * 42;
  const c = document.createElement('canvas'); c.width = W; c.height = top + H + textH;
  const g = c.getContext('2d');
  g.fillStyle = '#1D3131'; g.fillRect(0, 0, c.width, c.height);
  const glow = g.createRadialGradient(W / 2, top + H * .42, 0, W / 2, top + H * .42, W * .7);
  glow.addColorStop(0, '#4a6b65'); glow.addColorStop(1, '#1D3131');
  g.fillStyle = glow; g.fillRect(0, top, W, H);
  g.fillStyle = '#D8BD80'; g.textAlign = 'center'; g.font = "42px 'Young Serif', serif"; g.fillText('Bloom Flowers', W / 2, 66);

  g.save(); g.translate(0, top);
  const poly = pts => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip(); };
  const shadow = blur => { g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = blur; g.shadowOffsetY = 4; };
  const first = rim[0], last = rim[rim.length - 1];
  g.drawImage(imgs[paper], 0, 0, W, H);
  g.save(); poly([[0, 0], [W, 0], [W, last[1]], ...[...rim].reverse().map(([x, y]) => [x, y + 14]), [0, first[1]]]);
  for (const { file, draw: d } of L.items) {
    g.save(); shadow(6);
    g.translate(d.x + d.s * d.ox, d.y + d.s * d.oy); g.rotate(d.angle * Math.PI / 180);
    g.drawImage(imgs[file], -d.s * d.ox, -d.s * d.oy, d.s * W, d.s * H);
    g.restore();
  }
  g.restore();
  g.save(); poly([[0, first[1]], ...rim, [W, last[1]], [W, H], [0, H]]); g.drawImage(imgs[paper], 0, 0, W, H); g.restore();
  g.save(); shadow(5);
  const band = g.createLinearGradient(L.x0, 0, L.x1, 0);
  band.addColorStop(0, L.colors[0]); band.addColorStop(.45, L.colors[1]); band.addColorStop(1, L.colors[0]);
  g.fillStyle = band; g.fill(new Path2D(L.band));
  const r = L.ribbon, bow = imgs[ribbon];
  g.drawImage(bow, r.x, r.y, r.s * W, r.s * W * bow.naturalHeight / bow.naturalWidth);
  g.restore(); g.restore();

  g.fillStyle = '#F7F3EA'; g.font = "500 28px 'Figtree', sans-serif";
  lines.forEach((t, i) => g.fillText(t, W / 2, top + H + 46 + i * 42, W - 60));
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}

// Uzun çiçek listesini görsele sığacak satırlara böler
export function wrap(parts, max = 52) {
  return parts.reduce((out, p) => {
    const lastLine = out[out.length - 1];
    if (lastLine && (lastLine + ', ' + p).length <= max) out[out.length - 1] = lastLine + ', ' + p; else out.push(p);
    return out;
  }, []);
}

export default function OrderDialog({ order, href, onClose }) {
  const ref = useRef(null);
  const [img, setImg] = useState(null);

  useEffect(() => {
    let url, live = true;
    ref.current.showModal();
    drawBouquet(order).then(blob => {
      if (!live) return;
      url = URL.createObjectURL(blob);
      setImg({ url, file: new File([blob], 'bloom-buketim.png', { type: 'image/png' }) });
    }).catch(() => live && setImg({ error: true }));
    return () => { live = false; if (url) URL.revokeObjectURL(url); };
  }, []);

  const canShare = !!img?.file && !!navigator.canShare?.({ files: [img.file] });
  const share = () => navigator.share({ files: [img.file] }).catch(() => {});

  return <dialog ref={ref} className="sheet order-sheet" onClose={onClose} aria-label="Siparişini gönder">
    <button type="button" className="sheet-close" onClick={() => ref.current.close()} aria-label="Kapat"><X size={20} /></button>
    <h2>Siparişini gönder</h2>
    {img?.url ? <img className="order-image" src={img.url} alt="Hazırladığınız buket" />
      : <p className="order-wait">{img?.error ? 'Görsel hazırlanamadı. Siparişinizi yazıyla gönderebilirsiniz.' : 'Buketinizin görseli hazırlanıyor…'}</p>}
    <a className="order-button" href={href} target="_blank" rel="noreferrer"><MessageCircle size={19} /> 1. Sipariş yazısını gönder</a>
    {img?.url && (canShare
      ? <button type="button" className="order-second" onClick={share}><ImageIcon size={19} /> 2. Buket görselini gönder</button>
      : <a className="order-second" href={img.url} download="bloom-buketim.png"><Download size={19} /> 2. Görseli indir</a>)}
    {img?.url && <p className="order-tip">{canShare ? 'Açılan listede WhatsApp’ı, sonra Bloom Flowers sohbetini seçin.' : 'İndirilen görseli açılan WhatsApp sohbetine ekleyin.'}</p>}
  </dialog>;
}
