import React, { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { TYPES, FLOWER_LIST, tl, MAX_GREENS, isGreen, greenCount } from './flowers.js';

export const MAX_STEMS = 25;

// Hazır karışımlar: görsel dosya adı -> adet. İstediğin gibi değiştir.
const PRESETS = [
  ['Romantik', 'Gül ve karanfil', { 'gul-kirmizi.png': 7, 'karanfil-tek-beyaz.webp': 3 }],
  ['Bahar', 'Renkli papatyalar', { 'papatya-beyaz-dal.webp': 3, 'papatya-pembe-dal.webp': 2, 'papatya-lila-dal.webp': 2, 'kasimpati-tek-pembe.webp': 2 }],
  ['Zarif Beyaz', 'Gül ve lilyum', { 'gul-beyaz.png': 5, 'lilyum-tek-beyaz.webp': 1, 'lisyantus-beyaz.webp': 3 }],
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

export function FlowerPicker({ counts, onChange, onPreset }) {
  const [shade, setShade] = useState({});
  const stems = Object.values(counts).reduce((a, b) => a + b, 0);
  const full = stems >= MAX_STEMS;
  const greens = greenCount(counts), greenFull = greens >= MAX_GREENS;
  return (
    <div className="picker">
      <p className="picker-label">HAZIR BUKETLER — DOKUN, SONRA DEĞİŞTİR</p>
      <div className="presets">
        {PRESETS.map(([name, desc, mix]) => (
          <button type="button" key={name} onClick={() => onPreset(mix)}><b>{name}</b><span>{desc}</span></button>
        ))}
      </div>
      <p className="stem-count">{stems} / {MAX_STEMS} dal{full && ' · Buket doldu'}</p>
      <p className={'green-count' + (greenFull ? ' full' : '')}>Yeşillik: {greens} / {MAX_GREENS}{greenFull && ' · Daha fazla yeşillik eklenemez'}</p>
      <div className="flower-grid">
        {TYPES.map(t => {
          const ids = t.colors.map(([, file]) => FLOWER_LIST.findIndex(f => f[1] === file));
          const n = shade[t.name] || 0, i = ids[n], name = FLOWER_LIST[i][0];
          const add = () => onChange(i, 1);
          const stop = full || (isGreen(i) && greenFull);
          return (
            <div key={t.name} className={'flower-card' + (ids.some(id => counts[id] > 0) ? ' selected' : '')}>
              <button type="button" className="flower-photo" disabled={stop} onClick={add} aria-label={`${name} ekle`}>
                <img src={`/bouquet/${FLOWER_LIST[i][1]}`} alt="" />
              </button>
              <span>{t.name}</span>
              {t.price > 0 && <small>{tl(t.price)} / dal</small>}
              {t.colors.length > 1 && <div className="swatches" role="group" aria-label={`${t.name} rengi`}>
                {t.colors.map(([color, , hex], k) => (
                  <button type="button" key={color} className={k === n ? 'on' : ''} style={{ background: hex }} title={color} aria-label={color} aria-pressed={k === n}
                    onClick={() => setShade({ ...shade, [t.name]: k })}>{counts[ids[k]] > 0 && <b>{counts[ids[k]]}</b>}</button>
                ))}
              </div>}
              {counts[i] > 0
                ? <Stepper name={name} count={counts[i]} full={stop} onChange={d => onChange(i, d)} />
                : <button type="button" className="add" disabled={stop} onClick={add}><Plus size={15} /> Ekle</button>}
            </div>
          );
        })}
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
      <div className="selected-head"><span>BUKETİNDE</span><button type="button" className="clear" onClick={onClear}><Trash2 size={16} /> Temizle</button></div>
      {picked.map(([i, q]) => (
        <div className="selected-row" key={i}>
          <img src={`/bouquet/${items[i][1]}`} alt="" />
          <span>{items[i][0]}<small>{q} dal{items[i][2] > 0 && ` · ${tl(q * items[i][2])}`}</small></span>
          <Stepper name={items[i][0]} count={q} full={full || (isGreen(i) && greenCount(counts) >= MAX_GREENS)} onChange={d => onChange(i, d)} />
        </div>
      ))}
    </div>
  );
}
