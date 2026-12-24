import React, { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

export const MAX_STEMS = 25;

// Hazır karışımlar: görsel dosya adı -> adet. İstediğin gibi değiştir.
const PRESETS = [
  ['Romantik', '9 gül, 3 karanfil', { 'gul-kirmizi.png': 9, 'karanfil-beyaz.png': 3 }],
  ['Bahar', 'Renkli papatyalar', { 'papatya-beyaz.png': 4, 'papatya-sari.png': 3, 'papatya-pembe.png': 3, 'kasimpati-lila.png': 2 }],
  ['Zarif Beyaz', 'Gül ve lilyum', { 'gul-beyaz.png': 5, 'lilyum-beyaz.png': 2, 'kasimpati-beyaz.png': 3 }],
];

export function Stepper({ name, count, full, onChange }) {
  return (
    <div className="stepper">
      <button type="button" onClick={() => onChange(-1)} aria-label={`${name} azalt`}><Minus size={16} /></button>
      <strong>{count}</strong>
      <button type="button" onClick={() => onChange(1)} disabled={full} aria-label={`${name} artır`}><Plus size={16} /></button>
    </div>
  );
}

export function FlowerPicker({ items, counts, onChange, onPreset }) {
  const [cat, setCat] = useState('Tümü');
  const cats = ['Tümü', ...new Set(items.map(f => f[3]))];
  const stems = Object.values(counts).reduce((a, b) => a + b, 0);
  const full = stems >= MAX_STEMS;
  return (
    <div className="picker">
      <p className="picker-label">HAZIR BUKETLER — DOKUN, SONRA DEĞİŞTİR</p>
      <div className="presets">
        {PRESETS.map(([name, desc, mix]) => (
          <button type="button" key={name} onClick={() => onPreset(mix)}><b>{name}</b><span>{desc}</span></button>
        ))}
      </div>
      <div className="chips">
        {cats.map(c => <button type="button" key={c} className={c === cat ? 'active' : ''} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <p className="stem-count">{stems} / {MAX_STEMS} dal{full && ' · Buket doldu'}</p>
      <div className="flower-grid">
        {items.map((f, i) => (cat === 'Tümü' || f[3] === cat) && (
          <div key={f[1]} className={'flower-card' + (counts[i] > 0 ? ' selected' : '')}>
            <button type="button" className="flower-photo" disabled={full} onClick={() => onChange(i, 1)} aria-label={`${f[0]} ekle`}>
              <img src={`/bouquet/${f[1]}`} alt="" />
            </button>
            <span>{f[0]}</span>
            <small>₺{f[2]} / dal</small>
            {counts[i] > 0
              ? <Stepper name={f[0]} count={counts[i]} full={full} onChange={d => onChange(i, d)} />
              : <button type="button" className="add" disabled={full} onClick={() => onChange(i, 1)}><Plus size={15} /> Ekle</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SelectedList({ items, counts, onChange, onClear }) {
  const picked = Object.entries(counts).filter(([, q]) => q);
  if (!picked.length) return null;
  const full = picked.reduce((s, [, q]) => s + q, 0) >= MAX_STEMS;
  return (
    <div className="selected-list">
      <div className="selected-head"><span>BUKETİNDE</span><button type="button" onClick={onClear}><Trash2 size={13} /> Temizle</button></div>
      {picked.map(([i, q]) => (
        <div className="selected-row" key={i}>
          <img src={`/bouquet/${items[i][1]}`} alt="" />
          <span>{items[i][0]}<small>₺{(items[i][2] * q).toLocaleString('tr-TR')}</small></span>
          <Stepper name={items[i][0]} count={q} full={full} onChange={d => onChange(i, d)} />
        </div>
      ))}
    </div>
  );
}
