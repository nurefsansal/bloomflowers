import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, MessageCircle} from 'lucide-react';
import './styles.css';
import {Nav, Footer, Home, Collection, About, ToTop, useCurtain} from './site.jsx';
import Subscription from './Subscription.jsx';
import BouquetPreview from './BouquetPreview.jsx';
import {FlowerPicker, SelectedList, MAX_STEMS} from './FlowerPicker.jsx';
import {FLOWER_LIST, tl, total} from './flowers.js';

// WhatsApp numarası en son eklenecek (başında 90, boşluksuz). Boşken WhatsApp kişi seçtirir.
const WHATSAPP_NUMBER = '';
const wa = 'https://wa.me/' + WHATSAPP_NUMBER;

const BOUQUET_DATA={
 papers:[['Beyaz','kagit-beyaz-transparan.png',180],['Pembe','kagit-pembe.png',180],['Su Yeşili','kagit-su-yesili.png',180],['Lila','kagit-lila.png',180],['Gazete','kagit-gazete.png',220],['Siyah','kagit-siyah.png',200],['Kırmızı','kagit-kirmizi.png',200],['Mürdüm','kagit-murdum.png',220],['Bebek Mavisi','kagit-bebek-mavisi.png',180]],
 flowers:FLOWER_LIST,
 ribbons:[['Kırmızı','kurdele-kirmizi.png',120],['Altın','kurdele-altin.png',150],['Beyaz','kurdele-beyaz.png',120],['Pembe','kurdele-pembe.png',120],['Mor','kurdele-mor.png',120]]
};
function BouquetBuilder(){const [step,setStep]=useState(1),[paper,setPaper]=useState(BOUQUET_DATA.papers[0]),[ribbon,setRibbon]=useState(BOUQUET_DATA.ribbons[0]),[flowers,setFlowers]=useState({}),[note,setNote]=useState('');

 const message=()=>{const list=Object.entries(flowers).filter(([,q])=>q).map(([i,q])=>`${BOUQUET_DATA.flowers[i][0]} x${q}`).join(', ')||'Çiçek seçilmedi';return `Merhaba Bloom Flowers,\n\nKendi buketimi oluşturmak istiyorum.\n• Sargı kağıdı: ${paper[0]}\n• Çiçekler: ${list}\n• Kurdele: ${ribbon[0]}\n• Not: ${note||'Yok'}\n\n• Çiçek tutarı: ${tl(total(flowers))}`};
 const change=(i,d)=>setFlowers(f=>d>0&&Object.values(f).reduce((a,b)=>a+b,0)>=MAX_STEMS?f:({...f,[i]:Math.max(0,(f[i]||0)+d)}));
 const preset=mix=>setFlowers(Object.fromEntries(Object.entries(mix).map(([file,q])=>[BOUQUET_DATA.flowers.findIndex(f=>f[1]===file),q])));
 const order=()=>window.open(wa+'?text='+encodeURIComponent(message()),'_blank');
 const chosen=Object.entries(flowers).filter(([,q])=>q).flatMap(([i,q])=>Array(q).fill(BOUQUET_DATA.flowers[i][1])); const count=chosen.length;
 return <main className="builder section"><div className="builder-intro"><p className="eyebrow">BLOOM STUDIO</p><h1>Buketini tasarla.</h1><p>Çiçeklerinizi seçin, renklerinizi eşleştirin; size özel buketiniz gözlerinizin önünde şekillensin.</p></div><div className="builder-grid"><div className="preview-wrap"><div className="preview"><div className="preview-label">CANLI ÖNİZLEME</div><BouquetPreview paper={paper[1]} ribbon={ribbon[1]} flowers={chosen}/></div><SelectedList items={BOUQUET_DATA.flowers} counts={flowers} onChange={change} onClear={()=>setFlowers({})}/></div><div className="builder-panel"><div className="builder-steps">{[['01','Sargı Kağıdı'],['02','Çiçekler'],['03','Kurdele & Not']].map((x,i)=><button className={step===i+1?'active':''} onClick={()=>setStep(i+1)} key={x[0]}><i>{x[0]}</i>{x[1]}</button>)}</div>{step===1&&<ChoiceGrid items={BOUQUET_DATA.papers} selected={paper} onSelect={setPaper}/>} {step===2&&<FlowerPicker counts={flowers} onChange={change} onPreset={preset}/>}{step===3&&<><ChoiceGrid items={BOUQUET_DATA.ribbons} selected={ribbon} onSelect={setRibbon}/><label className="note-label">SİPARİŞ NOTU<textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Buketiniz için özel bir not..."/></label></>}{step<3&&<button className="button dark next" onClick={()=>setStep(step+1)}>Devam Et <ArrowUpRight size={16}/></button>}<div className="order-actions"><button className="order-button" disabled={!count} onClick={order}><MessageCircle size={20}/> WhatsApp ile Sipariş Ver</button>{count?<p className="order-total"><span>Toplam</span><strong>{tl(total(flowers))}</strong></p>:<p className="order-hint">Sipariş vermek için en az bir çiçek ekleyin.</p>}</div></div></div><div className="mobile-bar"><div><strong>{tl(total(flowers))}</strong><small>{count} dal</small></div><button className="order-button" disabled={!count} onClick={order}><MessageCircle size={18}/> Sipariş Ver</button></div></main>}
function ChoiceCard({item,selected,onClick,count,onMinus}){return <button className={'choice-card '+(selected?'selected':'')} onClick={onClick}><img src={`/bouquet/${item[1]}`}/><span>{item[0]}</span>{count>0&&<div className="counter" onClick={e=>e.stopPropagation()}><b onClick={onMinus}>−</b><strong>{count}</strong><b onClick={onClick}>+</b></div>}</button>}
function ChoiceGrid({items,selected,onSelect}){return <div className="choice-grid">{items.map(x=><ChoiceCard key={x[0]} item={x} selected={selected[1]===x[1]} onClick={()=>onSelect(x)}/>)}</div>}
function App(){const [path,tab,curtain]=useCurtain(); return <><Nav path={path} wa={wa}/>{path==='tasarla'?<BouquetBuilder/>:path==='koleksiyon'?<Collection wa={wa} tab={tab}/>:path==='abonelik'?<Subscription/>:path==='hakkimizda'?<About wa={wa}/>:<Home wa={wa}/>}<Footer wa={wa}/><ToTop path={path}/>{curtain}</>}; createRoot(document.getElementById('root')).render(<App/>);
