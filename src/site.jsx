// Ana sayfa, koleksiyon, hakkımızda, abonelik, menü ve footer.
// Buket tasarlama sayfası bu dosyada değildir (main.jsx).
import React, {useEffect, useState} from 'react';
import {ArrowUpRight, MessageCircle, Menu, X, ChevronLeft, ChevronRight, Truck} from 'lucide-react';
import HeroBloom from './HeroBloom.jsx';
import StoreEntry from './StoreEntry.jsx';
import MakeBouquet from './MakeBouquet.jsx';
import ClubCalendar from './ClubCalendar.jsx';
import './site.css';

// Atölyede çekilen gerçek buket fotoğrafları (Koleksiyon > Buketler)
const PHOTOS = [
  {name: 'Bembeyaz Bir Söz', text: 'Söylenecek en temiz şey: beyaz güller, cipso bulutu, altın sargı ve dantel kurdele.', photo: 'beyaz-gul', alt: 'Altın sargılı, dantel kurdeleli beyaz gül buketi'},
  {name: 'Kalbin Kırmızısı', text: 'Lafı uzatmadan “seni seviyorum”: kadife kırmızı güller, cipso ve buğulu beyaz sargı.', photo: 'kirmizi-gul', alt: 'Beyaz sargılı kırmızı gül buketi'},
  {name: 'Lila Rüya', text: 'Pembe ve lila güller, kasımpatılar ve buz mavisi sargı: uyanmak istemeyeceğiniz bir rüya.', photo: 'pastel-buket', alt: 'Mavi sargılı pembe ve lila çiçek buketi'},
  {name: 'Ateşle Kar', text: 'Kırmızı karanfiller, bembeyaz kasımpatılar ve cipso; cesur sevenlerin buketi.', photo: 'kirmizi-beyaz-buket', alt: 'Kırmızı sargılı kırmızı karanfil ve beyaz kasımpatı buketi'},
  {name: 'Pembe Fısıltı', text: 'Pembe minik güller, beyaz kasımpatılar ve okaliptüs: usulca söylenen en tatlı söz.', photo: 'pembe-beyaz-buket', alt: 'Bej sargılı, pembe kurdeleli pembe gül ve beyaz kasımpatı buketi'},
  {name: 'Kış Masalı', text: 'Kırmızı kokinalar, portakal dilimleri ve tarçın: yeni yılın kokusu tek bukette.', photo: 'kis-buketi', alt: 'Siyah sargılı, kokina, kuru portakal ve tarçınlı kış buketi'},
  {name: 'Şeftali Güneşi', text: 'Beyaz lilyumlar, şeftali karanfiller ve okaliptüs; gittiği odayı aydınlatır.', photo: 'seftali-buket', alt: 'Şeftali sargılı lilyum ve karanfil buketi'},
  {name: 'Pudra Zarafeti', text: 'Pembe tonlarda kasımpatılar ve güller, pudra sargı ve saten kurdele.', photo: 'pudra-buket', alt: 'Pudra sargılı pembe ve beyaz çiçek buketi'},
  {name: 'İlk Heyecan', text: 'Pembe güller ve lisyantuslar bembeyaz sargıda: ilk günkü gibi.', photo: 'pembe-gul', alt: 'Beyaz sargılı, pembe kurdeleli gül ve lisyantus buketi'},
  {name: 'Renklerin Şöleni', text: 'Güller, kasımpatılar ve her tondan mevsim çiçeği; büyük kutlamalara büyük bir buket.', photo: 'karisik-buket', alt: 'Pembe sargılı büyük rengârenk çiçek buketi'},
  {name: 'Asil Tutku', text: 'Kadife kırmızı ve krem güller, siyah-altın sargıda: büyük bir aşk için büyük bir buket.', photo: 'siyah-gul', alt: 'Altın kenarlı siyah sargılı kırmızı ve beyaz gül buketi'},
  {name: 'Kelebek Etkisi', text: 'Pembe kasımpatılar, minik güller, altın kelebekler ve kuru portakal dilimi.', photo: 'kelebek-buket', alt: 'Gül kurusu sargılı, kelebek süslü pembe çiçek buketi'},
  {name: 'Fuşya Neşesi', text: 'Fuşya ve bordo kasımpatılar, pembe güller ve okaliptüs bembeyaz sargıda.', photo: 'fusya-buket', alt: 'Beyaz sargılı, bordo kurdeleli fuşya ve beyaz çiçek buketi'},
];

const SPECIALS = [
  {name: 'Takvimde Bir Kalp', lead: 'O günü unutmadığınızı, elinde taşısın.', text: 'Özel tarihiniz kalple işaretli, çiçekleriniz şeffaf çantanın içinde. Hediye de hatıra da tek parçada.', photo: 'takvim-canta', alt: 'Üzerinde takvim ve kalple işaretli tarih olan şeffaf çiçek çantası'},
  {name: 'Sarıl Bana', lead: 'Çiçekler solsa da sarılan kalır.', text: 'Kocaman pembe peluş, güller ve buketin sapına sarılan minik maymun: gülümsetmesi garanti bir sürpriz.', photo: 'pelus-buket', alt: 'Pembe peluş oyuncak, güller ve sapına sarılan mor peluş maymunlu buket'},
  {name: 'Altı Kere Sevgi', lead: 'Bir kalp balon, altı yumuşacık sarılma.', text: 'Kutunun üstünde altı pembe ayıcık, arkalarında büyük kalp balon. Doğum günü ve sevgililer günü için.', photo: 'ayicikli-balon', alt: 'Beyaz kutuda altı pembe peluş ayıcık ve pembe kalp balon'},
];

function Logo() {
  return <a className="logo" href="#/"><img src="/logo.png" alt="" onError={e => {e.currentTarget.onerror = null; e.currentTarget.src = '/logo.svg';}}/><span>BLOOM<br/><small>FLOWERS</small></span></a>;
}

const INSTAGRAM = 'https://www.instagram.com/bloomflowers.ankara/';
const PHONE = '0539 435 69 37';
const ADDRESS = 'Yeşilova, Prof. Dr. Necmettin Erbakan Cd., Eryaman Port AVM, 06796 Etimesgut/Ankara';
const MAPS = 'https://www.google.com/maps/place//data=!4m2!3m1!1s0x14d3310004912929:0x5a7eeb4ccfe8df52';
const InstagramIcon = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>;

export function ToTop({path}) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on(); window.addEventListener('scroll', on, {passive: true});
    return () => window.removeEventListener('scroll', on);
  }, [path]);
  return <button type="button" className={'x-top' + (show ? ' show' : '') + (path === 'tasarla' ? ' raised' : '')} aria-label="Yukarı çık" title="Yukarı çık"
    onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}><img src="/logo.png" alt=""/></button>;
}

const LINKS = [['', 'Ana Sayfa'], ['koleksiyon', 'Koleksiyon'], ['tasarla', 'Buketini Tasarla'], ['abonelik', 'Özel Gün Aboneliği'], ['hakkimizda', 'Hakkımızda']];
export const TABS = [['', 'Buketler'], ['dugun', 'Düğün ve araç süsleme'], ['ozel', 'Özel tasarımlar']];
const tabHref = id => '#/koleksiyon' + (id ? '/' + id : '');

export function Nav({path, wa}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, {passive: true});
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  const link = ([to, label]) => <a key={to} href={'#/' + to} aria-current={path === to ? 'page' : undefined}>{label}</a>;
  const cls = ['x-header', path === 'tasarla' ? 'still' : scrolled && !open ? 'solid' : '', open ? 'open' : ''].join(' ');
  return <div className={cls} role="banner">
    <div className="x-bar">
      <nav className="x-links" aria-label="Ana menü">
        <div className="x-drop">{link(LINKS[1])}<div className="x-drop-panel">{TABS.map(([id, l]) =>
          <a key={id} href={tabHref(id)} onClick={e => e.currentTarget.blur()}>{l}<ChevronRight size={20} strokeWidth={2.75} aria-hidden="true"/></a>
        )}</div></div>
        {LINKS.slice(2).map(link)}
      </nav>
      <Logo/>
      <a className="x-btn green x-nav-wa" href={wa}><MessageCircle size={16}/> WhatsApp Sipariş</a>
      <button className="x-toggle" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="x-mobile" aria-label="Mobil menü" onClick={e => e.target.closest('a') && setOpen(false)}>
      {LINKS.map(([to, l]) => <a key={to} href={'#/' + to} aria-current={path === to ? 'page' : undefined}>{l}<ChevronRight size={22} strokeWidth={2.75} aria-hidden="true"/></a>)}
      <a className="x-btn gold" href={wa}><MessageCircle size={17}/> WhatsApp Sipariş</a>
    </nav>}
  </div>;
}

export function Footer({wa}) {
  return <div className="x-footer" role="contentinfo">
    <div className="x-wrap x-foot-cta" data-reveal>
      <h2>Bir çiçek,<br/>bir günü güzelleştirir.</h2>
      <p>Aklınızdakini yazın, gerisini atölyemiz halletsin.</p>
      <div className="x-actions"><a className="x-btn gold" href={wa}><MessageCircle size={17}/> WhatsApp'tan yaz</a><a className="x-btn line" href="#/tasarla">Buketini tasarla</a></div>
    </div>
    <div className="x-wrap x-foot-grid">
      <div><Logo/><p>Çiçeklerin en zarif hali,<br/>özenle sizin için.</p></div>
      <div><h3>Keşfet</h3>{LINKS.slice(1).map(([to, l]) => <a key={to} href={'#/' + to}>{l}</a>)}</div>
      <div><h3>Atölye</h3><a className="x-address" href={MAPS} target="_blank" rel="noreferrer">{ADDRESS}</a></div>
      <div><h3>İletişim</h3><a href={'tel:+90' + PHONE.replace(/\D/g, '').slice(1)}>{PHONE}</a>
        <div className="x-social">
          <a className="x-btn line" href={INSTAGRAM} target="_blank" rel="noreferrer"><InstagramIcon/> Instagram</a>
          <a className="x-btn gold" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a>
        </div></div>
    </div>
    <div className="x-bahce"><span aria-hidden="true">BLOOM</span><img className="x-garden" src="/img/footer-bahce.webp" alt="" loading="lazy"/></div>
  </div>;
}

const FAVORITES = ['Kelebek Etkisi', 'Renklerin Şöleni', 'Ateşle Kar'].map(n => PHOTOS.find(p => p.name === n));

function Cards({wa, items}) {
  return <div className="x-cards">{items.map(s => <article className="x-card" key={s.name}>
    <div className="x-stage x-photo"><img src={`/img/${s.photo}.webp`} alt={s.alt} loading="lazy"/></div>
    <div className="x-card-meta"><h3>{s.name}</h3></div>
    <p>{s.text}</p>
    <a className="x-link" href={wa}>WhatsApp ile sor <ArrowUpRight size={16}/></a>
  </article>)}</div>;
}

export function Home({wa}) {
  const tilt = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    e.currentTarget.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
  };
  return <main className="x-page">
    <section className="x-hero" onPointerMove={tilt}><div className="x-wrap x-hero-grid">
      <div className="x-hero-copy">
        <h1><span>Gönül almanın</span><strong>en garanti yolu.</strong></h1>
        <p>Bizden söylemesi; çiçek girmeyen eve avukat girer. Eryaman’da senin için hazırlıyoruz.</p>
        <p className="x-deliver"><Truck size={19}/> Ankara’nın her yerine teslimat</p>
        <div className="x-actions"><a className="x-btn gold" href="#/tasarla">Buketini tasarla</a><a className="x-btn line" href="#/koleksiyon">Koleksiyonu incele</a></div>
      </div>
      <HeroBloom src="/img/hero-buket.webp" alt="Yeşil kağıda sarılı, altın kurdeleli karışık buket"/>
    </div></section>

    <section className="x-sheet x-favs"><div className="x-wrap x-section">
      <div className="x-head" data-reveal><h2>Favorilerimiz</h2><a className="x-link" href="#/koleksiyon">Tüm koleksiyon <ArrowUpRight size={16}/></a></div>
      <div data-reveal><Cards wa={wa} items={FAVORITES}/><p className="x-fine">Çiçekler mevsime göre değişebilir.</p></div>
    </div></section>

    <MakeBouquet/>

    <ClubCalendar/>
  </main>;
}

// Ürün fotoğrafları arasında ok, küçük resim ya da parmakla kaydırarak geçilir.
function Gallery({photos}) {
  const [i, setI] = useState(0);
  const start = React.useRef(null);
  const go = d => setI(v => (v + d + photos.length) % photos.length);
  return <div className="x-gallery" role="group" aria-label="Ürün fotoğrafları"
    onKeyDown={e => {if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1);}}>
    <div className="x-gallery-view" onTouchStart={e => {start.current = e.touches[0].clientX;}}
      onTouchEnd={e => {const d = e.changedTouches[0].clientX - start.current; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1);}}>
      <div className="x-gallery-track" style={{transform: `translateX(-${i * 100}%)`}}>
        {photos.map((p, n) => <img key={p.src} src={p.src} alt={p.alt} aria-hidden={n !== i} draggable="false"/>)}
      </div>
      <button type="button" className="x-gallery-arrow prev" aria-label="Önceki fotoğraf" onClick={() => go(-1)}><ChevronLeft size={22}/></button>
      <button type="button" className="x-gallery-arrow next" aria-label="Sonraki fotoğraf" onClick={() => go(1)}><ChevronRight size={22}/></button>
    </div>
    <div className="x-gallery-thumbs">{photos.map((p, n) => <button type="button" key={p.src} aria-pressed={n === i} aria-label={p.label} onClick={() => setI(n)}>
      <img src={p.src} alt=""/></button>)}</div>
  </div>;
}

const CAR_PHOTOS = [
  {src: '/img/arac-on.webp', label: 'Önden', alt: 'Kaputunda beyaz güller ve tül, kapılarında kurdeleli güller olan süslenmiş gelin arabası'},
  {src: '/img/arac-arka.webp', label: 'Arkadan', alt: 'Arka camında baş harfler, bagajında beyaz gül ve tül süsü olan gelin arabası'},
];

const CAR2_PHOTOS = [
  {src: '/img/arac2-on.webp', label: 'Önden', alt: 'Kaputunda beyaz güller, palmiye yaprakları ve tül şeritleri olan gelin arabası'},
  {src: '/img/arac2-arka.webp', label: 'Arkadan', alt: 'Bagajında büyük beyaz saten fiyonk ve Just Married yazılı kuyruklar olan gelin arabası'},
  {src: '/img/arac2-ic.webp', label: 'İçeriden', alt: 'Direksiyonunda beyaz çiçek, kurdele ve inci süsü olan gelin arabasının içi'},
];

const CAR3_PHOTOS = [
  {src: '/img/arac3-on.webp', label: 'Önden', alt: 'Kaputunda beyaz ve pudra güller, kapılarında kurdeleler olan beyaz gelin arabası'},
  {src: '/img/arac3-arka.webp', label: 'Arkadan', alt: 'Bagajında saten fiyonk, kapı kollarında güller olan beyaz gelin arabası'},
  {src: '/img/arac3-ic.webp', label: 'İçeriden', alt: 'Direksiyonunda beyaz gül, pembe çiçek ve kurdele süsü olan gelin arabasının içi'},
];


const CARS = [
  {name: 'Beyaz Yolculuk', photos: CAR_PHOTOS, lead: '“Evet”ten sonraki ilk yol.', text: 'Kaputta güller ve tül, kapılarda kurdeleli çiçekler, arka camda baş harfleriniz. Renkleri ve harfleri size göre hazırlıyoruz.'},
  {name: 'Sonsuza Fiyonk', photos: CAR2_PHOTOS, lead: 'Herkes görsün: artık evlisiniz.', text: 'Bagajda dev saten fiyonk ve “Just Married” yazısı, kaputta beyaz güller, direksiyonda incili küçük bir sürpriz.'},
  {name: 'İnci Zarafeti', photos: CAR3_PHOTOS, lead: 'Sade, beyaz ve unutulmaz.', text: 'Kaputta beyaz ve pudra güller, kapılarda saten kurdeleler, bagajda fiyonk, direksiyonda minik bir buket.'},
];

export function Collection({wa, tab}) {
  const wedding = tab === 'dugun';
  return <main className={'x-page x-wrap x-inner' + (wedding ? ' x-wedding' : '')}>
    <div className="x-title"><h1>{wedding ? 'Düğün ve araç süsleme' : 'Koleksiyon'}</h1><p>{wedding ? 'Modelinizi seçin, tarihinizi yazın; gerisini biz hazırlayalım.' : 'Buketler, düğün süslemeleri ve özel tasarımlar.'}</p></div>
    <nav className="x-tabs" aria-label="Koleksiyon bölümleri">{TABS.map(([id, l]) => <a key={id} href={tabHref(id)} aria-current={tab === id ? 'page' : undefined}>{l}</a>)}</nav>
    <div className="x-tab" key={tab}>
      {tab === 'ozel' ? <div className="x-specials">{SPECIALS.map(p => <article className="x-special" key={p.photo}>
        <img src={`/img/${p.photo}.webp`} alt={p.alt} loading="lazy"/>
        <div><h2>{p.name}</h2>
          <p className="x-lead">{p.lead}</p>
          <p>{p.text}</p>
          <a className="x-btn green" href={wa}><MessageCircle size={17}/> WhatsApp'tan sor</a></div>
      </article>)}</div>
      : wedding ? <>
        <div className="x-cars">{CARS.map(c => <article className="x-car" key={c.name}>
          <Gallery photos={c.photos}/>
          <div className="x-car-body"><h2>{c.name}</h2>
            <p>{c.lead}</p>
            <a className="x-btn" href={wa}><MessageCircle size={17}/> Bu süslemeyi sor</a>
            <details><summary>Neler var?</summary><p>{c.text}</p></details></div>
        </article>)}</div></>
      : <><Cards wa={wa} items={PHOTOS}/><p className="x-fine">Görseller temsilidir; çiçekler mevsime göre değişebilir.</p></>}
    </div>
  </main>;
}

export function About({wa}) {
  return <main className="x-page">
    <StoreEntry wa={wa}/>
  </main>;
}


// Sayfa geçişi: perde kapanır, sayfa değişir, perde açılır. Aynı sayfadaki sekmeler perdesiz değişir.
export function useCurtain() {
  const read = () => {const [, p = '', t = ''] = location.hash.split('/'); return [p, t];};
  const [route, setRoute] = useState(read);
  const [phase, setPhase] = useState('');
  useEffect(() => {
    let timers = [], current = read()[0];
    const on = () => {
      timers.forEach(clearTimeout);
      const next = read();
      const swap = () => {current = next[0]; setRoute(next); window.scrollTo({top: 0, behavior: 'instant'});};
      if (next[0] === current) {setPhase(''); return setRoute(next);}
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return swap();
      setPhase('cover');
      timers = [setTimeout(() => {swap(); setPhase('reveal');}, 520), setTimeout(() => setPhase(''), 1150)];
    };
    window.addEventListener('hashchange', on);
    return () => {window.removeEventListener('hashchange', on); timers.forEach(clearTimeout);};
  }, []);

  // Aşağı indikçe bölümler yumuşakça belirir.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) {e.target.classList.add('in'); seen.unobserve(e.target);}
    }), {rootMargin: '0px 0px -10% 0px'});
    document.querySelectorAll('[data-reveal]').forEach(el => {if (!el.classList.contains('in')) {el.classList.add('rv'); seen.observe(el);}});
    return () => seen.disconnect();
  }, [route[0]]);

  const curtain = <div className={'x-curtain ' + phase} aria-hidden="true"><i/><i/><span>Bloom Flowers</span></div>;
  return [route[0], route[1], curtain];
}
