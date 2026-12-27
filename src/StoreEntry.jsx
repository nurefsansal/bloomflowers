// Hakkımızda: aşağı kaydırdıkça dükkâna yaklaşılır, kapıdan içeri girilir ve yazı belirir.
import React, {useEffect, useRef} from 'react';
import {MessageCircle, Truck} from 'lucide-react';

const W = 2576, H = 1449;                 // fotoğrafın boyutu
const DOOR = {x: 1290, y: 1000, w: 460};  // açık kapının merkezi ve genişliği (fotoğraf pikseli)

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const mix = (a, b, t) => a + (b - a) * t;

export default function StoreEntry({wa}) {
  const root = useRef(null), stage = useRef(null), photo = useRef(null);

  useEffect(() => {
    const el = root.current, box = stage.current, img = photo.current;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, p = 0, target = 0;

    const draw = () => {
      const vw = box.clientWidth, vh = box.clientHeight;
      const e = still ? 0 : ease(clamp((p - .04) / .56));
      const s0 = vw / vh > 1.2 ? Math.max(vw / W, vh / H) : vw / 1640;
      const s1 = Math.max(vw / DOOR.w, vh / 760);
      const s = s0 * Math.pow(s1 / s0, e);
      // bakılan nokta fotoğrafın ortasından kapıya kayar
      const place = (view, size, focus) => size <= view ? (view - size) / 2 : clamp(view / 2 - focus * s, view - size, 0);
      const x = place(vw, W * s, mix(W / 2, DOOR.x, e));
      const y = place(vh, H * s, mix(H / 2, DOOR.y, e));
      img.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
      el.style.setProperty('--intro', 1 - clamp(p / .12));
      el.style.setProperty('--shade', still ? 0 : clamp((p - .46) / .18) * .78);
      el.style.setProperty('--a', clamp((p - .56) / .09));
      el.style.setProperty('--b', clamp((p - .68) / .09));
      el.style.setProperty('--c', clamp((p - .79) / .09));
      el.classList.toggle('inside', p > .8);
    };
    const tick = () => {
      p += (target - p) * .14;
      if (Math.abs(target - p) < .0005) p = target;
      draw();
      frame = p === target ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const run = el.offsetHeight - box.clientHeight;
      target = still || run <= 0 ? 0 : clamp(-el.getBoundingClientRect().top / run);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onResize = () => {onScroll(); draw();};
    draw(); onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onResize);
    return () => {cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize);};
  }, []);

  return <section className="x-enter" ref={root}>
    <div className="x-enter-stage" ref={stage}>
      <img ref={photo} className="x-enter-photo" src="/img/dukkan.webp" width={W} height={H} alt="Bloom çiçekçi dükkânının yeşil tabelalı, kapısı açık vitrini"/>
      <div className="x-enter-intro">
        <h1>Kapımız açık.</h1>
        <p>Kaydırın, içeri buyurun.</p>
        <span aria-hidden="true"/>
      </div>
      <div className="x-enter-shade" aria-hidden="true"/>
      <div className="x-enter-story">
        <h2>Burada her çiçek<br/>bir şey söyler.</h2>
        <p className="x-enter-lead">Siz ne hissettiğinizi anlatın, biz onu bukete çevirelim.</p>
        <p className="x-deliver"><Truck size={19}/> Ankara’nın her yerine teslimat</p>
        <div className="x-enter-more">
          <p>Bloom Flowers için çiçek yalnızca bir aranjman değil, hislerin en güzel ifadesidir. Her buketi mevsimin ritmine, sizin hikâyenize ve o anın duygusuna göre hazırlarız.</p>
          <a className="x-btn ivory" href={wa}><MessageCircle size={17}/> Hikâyenizi anlatın</a>
        </div>
      </div>
    </div>
  </section>;
}
