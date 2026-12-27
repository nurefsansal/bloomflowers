// Hero açılışı: yapraklar sağdan sola rüzgârla geçer, ardından buket ortaya çıkar,
// sonrasında tek tük yaprak süzülmeye devam eder.
import React, {useEffect, useRef, useState} from 'react';

const rnd = (a, b) => a + Math.random() * (b - a);
const clamp01 = v => Math.max(0, Math.min(1, v));

// Ayarlar: açılıştaki yaprak sayısı ve buketin belirmeye başladığı an (saniye)
const WAVE = {desktop: 240, mobile: 110};
const REVEAL_AT = 1.5;

// Taç yaprak dokusu gerçek gül fotoğrafından alınır, buketin renklerine boyanır.
const PETAL_TONES = [null, '#f3b6c9', '#f3b6c9', '#b7a0e6', '#f6ddc2'];

function petalPath(g) {
  g.beginPath(); g.moveTo(0, 52);
  g.bezierCurveTo(-30, 38, -58, -6, -40, -36);
  g.bezierCurveTo(-24, -58, -6, -44, 2, -48);
  g.bezierCurveTo(22, -60, 50, -40, 42, -10);
  g.bezierCurveTo(36, 18, 18, 40, 0, 52); g.closePath();
}
function leafPath(g) {
  g.beginPath(); g.moveTo(0, -52);
  g.bezierCurveTo(34, -34, 34, 22, 0, 52);
  g.bezierCurveTo(-34, 22, -34, -34, 0, -52); g.closePath();
}

function makeSprite(texture, tone, leaf, blur) {
  const shape = document.createElement('canvas'); shape.width = shape.height = 128;
  const g = shape.getContext('2d');
  g.translate(64, 64);
  g.save(); (leaf ? leafPath : petalPath)(g); g.clip();
  if (leaf) {
    const f = g.createLinearGradient(-30, -40, 30, 40);
    f.addColorStop(0, '#a8c0a6'); f.addColorStop(.55, '#6d8f70'); f.addColorStop(1, '#3f5f46');
    g.fillStyle = f; g.fillRect(-64, -64, 128, 128);
  } else {
    // Beyaz gülün başından bir kesit: damarlar ve ışık gerçek fotoğraftan gelir
    g.drawImage(texture, 422 - 90 + rnd(-55, 55), 242 - 90 + rnd(-45, 45), 180, 180, -64, -64, 128, 128);
    if (tone) { g.globalCompositeOperation = 'multiply'; g.fillStyle = tone; g.fillRect(-64, -64, 128, 128); g.globalCompositeOperation = 'source-over'; }
  }
  // Kıvrım: bir kenarda ışık, diğer kenarda gölge
  const curl = g.createLinearGradient(-44, -10, 44, 20);
  curl.addColorStop(0, 'rgba(255,255,255,.38)'); curl.addColorStop(.45, 'rgba(255,255,255,0)'); curl.addColorStop(1, 'rgba(40,20,25,.34)');
  g.fillStyle = curl; g.fillRect(-64, -64, 128, 128);
  g.strokeStyle = leaf ? 'rgba(225,240,220,.45)' : 'rgba(255,255,255,.22)'; g.lineWidth = 1.6;
  g.beginPath(); g.moveTo(0, 48); g.quadraticCurveTo(leaf ? 4 : 9, 4, 0, -38); g.stroke();
  g.restore();
  if (!blur) return shape;
  const soft = document.createElement('canvas'); soft.width = soft.height = 128;
  const s = soft.getContext('2d'); s.filter = `blur(${blur}px)`; s.drawImage(shape, 0, 0);
  return soft;
}

export default function HeroBloom({src, alt}) {
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [phase, setPhase] = useState(still ? 'done' : 'waiting');
  const canvas = useRef(null);

  useEffect(() => {
    if (still) return;
    const cv = canvas.current, section = cv.closest('.x-hero'), g = cv.getContext('2d');
    let raf = 0, alive = true, visible = true, last = 0, t = 0, w = 0, h = 0, petals = [], sprites = [], stage = 0, spawn = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = section.clientWidth; h = section.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // depth: 0 uzak (küçük, yavaş), 1 orta, 2 kameraya yakın (büyük, bulanık, hızlı)
    const petal = (x, calm) => {
      const roll = Math.random(), depth = roll < .3 ? 0 : roll < .9 ? 1 : 2;
      const kind = sprites[Math.floor(rnd(0, sprites.length))];
      const speed = calm ? rnd(45, 110) : [rnd(520, 760), rnd(760, 1100), rnd(1150, 1550)][depth] * (w > 850 ? 1 : .65);
      return {img: kind[depth], x, y: rnd(-.05, .95) * h, speed, calm,
        size: [rnd(20, 32), rnd(38, 66), rnd(90, 150)][depth] * (w > 850 ? 1 : .75),
        fall: calm ? rnd(22, 46) : rnd(20, 110), sway: rnd(14, 46), phase: rnd(0, 6.28), freq: rnd(1.4, 3),
        r: rnd(0, 6.28), vr: calm ? rnd(-.8, .8) : rnd(-4, 4), flip: rnd(0, 6.28), vflip: calm ? rnd(.8, 1.8) : rnd(2.5, 6),
        alpha: [.75, 1, .85][depth]};
    };

    const frame = now => {
      if (!alive) return;
      raf = visible ? requestAnimationFrame(frame) : 0;
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; t += dt;
      g.clearRect(0, 0, w, h);
      petals = petals.filter(p => {
        p.phase += p.freq * dt; p.x -= p.speed * dt;
        p.y += (p.fall + Math.cos(p.phase) * p.sway) * dt; p.r += p.vr * dt; p.flip += p.vflip * dt;
        if (p.x < -140 || p.y > h + 140) return false;
        if (p.x > w + 140) return true;
        const flip = Math.cos(p.flip);
        g.save(); g.globalAlpha = p.alpha * clamp01((h - p.y) / 130); g.translate(p.x, p.y); g.rotate(p.r);
        g.scale(Math.abs(flip) < .12 ? .12 : flip, 1); g.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size); g.restore();
        return true;
      });
      if (stage === 0 && t > REVEAL_AT) { stage = 1; setPhase('reveal'); }
      if (stage === 1 && t > REVEAL_AT + 1.7) { stage = 2; setPhase('done'); }
      // Dalga bittikten sonra sağdan tek tük yaprak
      if (stage === 2 && (spawn -= dt) < 0) { spawn = w > 850 ? rnd(.5, 1.1) : rnd(1, 2); petals.push({...petal(w + 40, true), y: rnd(0, .6) * h}); }
    };

    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && sprites.length) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    watch.observe(section);
    window.addEventListener('resize', resize);

    const texture = new Image(); texture.src = '/bouquet/gul-beyaz.png';
    Promise.all([texture.decode(), Object.assign(new Image(), {src}).decode()]).then(() => {
      if (!alive) return;
      resize();
      sprites = [...PETAL_TONES.map(tone => ({tone})), {leaf: true}, {leaf: true}].map(({tone, leaf}) =>
        [1.2, 0, 5].map(blur => makeSprite(texture, tone, leaf, blur)));
      // Dalga sağ kenarın dışında dizilir ve sola doğru akar
      petals = Array.from({length: w > 850 ? WAVE.desktop : WAVE.mobile}, () => petal(w + 20 + Math.pow(Math.random(), 1.15) * w * 1.05, false));
      raf = requestAnimationFrame(frame);
    }).catch(() => setPhase('done'));

    return () => { alive = false; cancelAnimationFrame(raf); watch.disconnect(); window.removeEventListener('resize', resize); };
  }, [src, still]);

  return <>
    <div className={'x-hero-art ' + phase}><img src={src} alt={alt}/></div>
    {!still && <canvas ref={canvas} className="x-bloom" aria-hidden="true"/>}
  </>;
}
