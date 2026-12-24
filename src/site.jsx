// Ana sayfa, koleksiyon, hakkımızda, abonelik, menü ve footer.
// Buket tasarlama sayfası bu dosyada değildir (main.jsx).
import React, {useEffect, useState} from 'react';
import {ArrowUpRight, MessageCircle, Menu, X} from 'lucide-react';
import BouquetPreview from './BouquetPreview.jsx';
import './site.css';

const stems = mix => Object.entries(mix).flatMap(([f, q]) => Array(q).fill(`${f}.png`));
const paperFile = p => `kagit-${p}.png`;

export const SIGNATURES = [
  {name: 'Sade Mevsim', price: '₺1.850', text: 'Beyaz güller ve papatyalarla sakin, temiz bir buket.', paper: 'gazete', ribbon: 'beyaz', tone: 'sand',
    mix: {'gul-beyaz': 5, 'papatya-beyaz': 6, 'karanfil-beyaz': 2}},
  {name: 'Bahçe Rüyası', price: '₺2.400', text: 'Pembe papatya, lila kasımpatı ve kırmızı gül bir arada.', paper: 'pembe', ribbon: 'mor', tone: 'honey',
    mix: {'gul-kirmizi': 4, 'kasimpati-lila': 4, 'papatya-pembe': 4, 'papatya-sari': 2}},
  {name: 'Beyaz Denge', price: '₺2.100', text: 'Lilyum, beyaz gül ve karanfilin zarif uyumu.', paper: 'siyah', ribbon: 'altin', tone: 'sage',
    mix: {'lilyum-beyaz': 3, 'gul-beyaz': 4, 'karanfil-beyaz': 4}},
];

function Art({paper, ribbon, mix, className = ''}) {
  return <div className={'x-art ' + className} aria-hidden="true">
    <BouquetPreview paper={paper === 'beyaz' ? 'kagit-beyaz-transparan.png' : paperFile(paper)} ribbon={`kurdele-${ribbon}.png`} flowers={stems(mix)}/>
  </div>;
}

function Logo() {
  return <a className="logo" href="#/"><img src="/logo.png" alt="" onError={e => {e.currentTarget.onerror = null; e.currentTarget.src = '/logo.svg';}}/><span>BLOOM<br/><small>FLOWERS</small></span></a>;
}

const LINKS = [['', 'Ana Sayfa'], ['koleksiyon', 'Koleksiyon'], ['tasarla', 'Buketini Tasarla'], ['abonelik', 'Özel Gün Aboneliği'], ['hakkimizda', 'Hakkımızda']];
export const TABS = [['', 'Buketler'], ['cicekler', 'Çiçekler'], ['dugun', 'Düğün ve araç süsleme'], ['saksi', 'Saksı bitkileri'], ['ozel', 'Özel tasarımlar']];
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
        <div className="x-drop">{link(LINKS[1])}<div className="x-drop-panel">{TABS.map(([id, l]) => <a key={id} href={tabHref(id)} onClick={e => e.currentTarget.blur()}>{l}</a>)}</div></div>
        {LINKS.slice(2).map(link)}
      </nav>
      <Logo/>
      <a className="x-btn green x-nav-wa" href={wa}><MessageCircle size={16}/> WhatsApp Sipariş</a>
      <button className="x-toggle" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="x-mobile" aria-label="Mobil menü" onClick={e => e.target.closest('a') && setOpen(false)}>
      {LINKS.map(link)}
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
      <div><h3>Atölye</h3><p>Teşvikiye, İstanbul<br/>Her gün 09.00 – 20.00</p></div>
      <div><h3>İletişim</h3><a href={wa}>WhatsApp</a><a href="https://instagram.com">Instagram</a></div>
    </div>
    <div className="x-bahce"><span aria-hidden="true">BLOOM</span><img className="x-garden" src="/img/footer-bahce.webp" alt="" loading="lazy"/></div>
  </div>;
}

function Cards({wa}) {
  return <div className="x-cards">{SIGNATURES.map(s => <article className="x-card" key={s.name}>
    <div className={'x-stage ' + s.tone}><Art {...s}/></div>
    <div className="x-card-meta"><h3>{s.name}</h3><strong>{s.price}</strong></div>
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
        <h1><span>Çiçek girmeyen eve</span><strong>avukat girer.</strong></h1>
        <p>Tedbiri elden bırakmayın, eve çiçekle dönün. Mevsimin en güzel buketleri Teşvikiye'de hazırlanıyor.</p>
        <div className="x-actions"><a className="x-btn gold" href="#/tasarla">Buketini tasarla</a><a className="x-btn line" href="#/koleksiyon">Koleksiyonu incele</a></div>
      </div>
      <div className="x-hero-art"><img src="/img/hero-buket.webp" alt="Yeşil kağıda sarılı, altın kurdeleli karışık buket"/></div>
    </div></section>

    <section className="x-sheet x-favs"><div className="x-wrap x-section">
      <div className="x-head" data-reveal><h2>Favorilerimiz</h2><a className="x-link" href="#/koleksiyon">Tüm koleksiyon <ArrowUpRight size={16}/></a></div>
      <div data-reveal><Cards wa={wa}/><p className="x-fine">Görseller temsilidir; çiçekler mevsime göre değişebilir.</p></div>
    </div></section>

    <section className="x-sheet x-how"><div className="x-wrap x-section">
      <h2 data-reveal>Bu kez çiçekçi sizsiniz.</h2>
      <ol data-reveal>{[
        ['bouquet/kagit-su-yesili.png', 'Kağıdını seç', 'Dokuz farklı sargı kağıdı.'],
        ['bouquet/gul-kirmizi.png', 'Çiçeklerini ekle', 'Siz ekledikçe buket kendiliğinden düzenlenir.'],
        ['bouquet/kurdele-altin.png', 'Kurdeleni bağla', 'Notunuzu da ekleyebilirsiniz.'],
        ['img/hero-buket.webp', 'Buketin hazır', "WhatsApp'tan gönderin; ödeme kapıda ya da IBAN ile."],
      ].map(([img, t, d]) => <li key={t}><div><img src={`/${img}`} alt="" loading="lazy"/></div><h3>{t}</h3><p>{d}</p></li>)}</ol>
      <a className="x-btn green" href="#/tasarla">Tasarlamaya başla</a>
    </div></section>

    <section className="x-sheet x-club"><div className="x-wrap x-split" data-reveal>
      <div><h2>Güzel günleri bir daha unutmayın.</h2><p>Önemli tarihlerinizi bize bırakın; çiçekleriniz tam zamanında ve hep taze hazırlansın.</p><a className="x-btn green" href="#/abonelik">Ücretsiz abonelik oluştur</a></div>
      <img className="x-calendar" src="/img/takvim.webp" alt="14'ü kalple işaretlenmiş takvim" loading="lazy"/>
    </div></section>
  </main>;
}

const SERVICES = {
  dugun: ['Düğün ve araç süsleme', 'Gelin buketi ve gelin arabası için tarihinizi ve aklınızdaki renkleri yazın.', 'gul-beyaz'],
  saksi: ['Saksı bitkileri', 'Ev ya da iş yeri için saksı bitkisi arıyorsanız güncel seçenekleri sorun.', 'krizantem'],
  ozel: ['Özel tasarımlar', 'Listede olmayan bir fikriniz varsa anlatın, birlikte tasarlayalım.', 'lilyum-beyaz'],
};

export function Collection({wa, flowers, tab}) {
  const groups = ['Tümü', ...new Set(flowers.map(f => f[3]))];
  const [group, setGroup] = useState('Tümü');
  const service = SERVICES[tab];
  return <main className="x-page x-wrap x-inner">
    <div className="x-title"><h1>Koleksiyon</h1><p>Buketler, çiçekler ve atölyemizin diğer işleri.</p></div>
    <nav className="x-tabs" aria-label="Koleksiyon bölümleri">{TABS.map(([id, l]) => <a key={id} href={tabHref(id)} aria-current={tab === id ? 'page' : undefined}>{l}</a>)}</nav>
    <div className="x-tab" key={tab}>
      {service ? <div className="x-service"><div><h2>{service[0]}</h2><p>{service[1]}</p><a className="x-btn green" href={wa}><MessageCircle size={17}/> WhatsApp'tan sor</a></div><img src={`/bouquet/${service[2]}.png`} alt=""/></div>
      : tab === 'cicekler' ? <>
        <div className="x-chips" role="group" aria-label="Çiçek türü">{groups.map(g => <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}</div>
        <div className="x-stem-grid">{flowers.filter(f => group === 'Tümü' || f[3] === group).map(([name, file, price]) => <a href="#/tasarla" key={file}>
          <img src={`/bouquet/${file}`} alt="" loading="lazy"/><strong>{name}</strong><span>Dalı ₺{price}</span>
        </a>)}</div></>
      : <><Cards wa={wa}/><p className="x-fine">Görseller temsilidir; çiçekler mevsime göre değişebilir.</p></>}
    </div>
  </main>;
}

export function About({wa}) {
  return <main className="x-page x-wrap x-inner">
    <div className="x-split">
      <div className="x-title"><h1>Doğadan gelen, kalbe dokunan.</h1>
        <p>Bloom Flowers, çiçekleri yalnızca bir aranjman değil, hislerin en güzel ifadesi olarak görür. Her buketi mevsimin ritmine, sizin hikâyenize ve o anın duygusuna göre tasarlarız.</p></div>
      <div className="x-stage sage tall"><Art paper="su-yesili" ribbon="altin" mix={{'gul-beyaz': 5, 'papatya-beyaz': 5, 'lilyum-beyaz': 2}}/></div>
    </div>
    <div className="x-visit">
      <div><h2>Nerede?</h2><p>Teşvikiye, İstanbul</p></div>
      <div><h2>Ne zaman?</h2><p>Her gün 09.00 – 20.00</p></div>
      <div><h2>Nasıl ulaşılır?</h2><a className="x-link" href={wa}>WhatsApp'tan yazın <ArrowUpRight size={16}/></a></div>
    </div>
  </main>;
}

export function Subscription({wa}) {
  const send = e => {e.preventDefault(); window.open(wa + '?text=' + encodeURIComponent('Merhaba, özel gün aboneliği oluşturmak istiyorum.'), '_blank');};
  return <main className="x-page x-wrap x-inner"><div className="x-split top">
    <div className="x-title"><h1>Önemli günleriniz bizimle güvende.</h1><p>Kutlamalarınızı hatırlayalım; size özel çiçekleri doğru zamanda hazırlayalım.</p>
      <img className="x-calendar small" src="/img/takvim.webp" alt=""/></div>
    <form className="x-form" onSubmit={send}>
      <label>Adınız<input required autoComplete="name" placeholder="Ad Soyad"/></label>
      <label>Özel gününüz<input placeholder="Örn. 14 Şubat, yıl dönümü"/></label>
      <label>Telefon<input required type="tel" autoComplete="tel" placeholder="05xx xxx xx xx"/></label>
      <button className="x-btn green">WhatsApp ile kaydet</button>
    </form>
  </div></main>;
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
