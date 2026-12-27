// Özel gün aboneliği sayfası.
import React, { useState } from 'react';
import { Check } from 'lucide-react';

// KAYIT ADRESİ: SMS/kayıt sistemi kurulunca buraya yazılacak. Boşken hiçbir bilgi hiçbir yere gönderilmez.
const KAYIT_URL = '';

const DAYS = ['Yıldönümü', 'İlk tanışma', 'Doğum günü'];
const OTHER = 'Diğer';
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const monthDays = m => new Date(2024, m + 1, 0).getDate();

// 05xx xxx xx xx biçiminde yazar
const phone = v => {
  let d = v.replace(/\D/g, '').replace(/^90/, '');
  if (d && d[0] !== '0') d = '0' + d;
  d = d.slice(0, 11);
  return [d.slice(0, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9)].filter(Boolean).join(' ');
};

export default function Subscription() {
  const [f, setF] = useState({ kind: DAYS[0], custom: '', day: '', month: '', name: '', tel: '', ok: false });
  const [state, setState] = useState('');
  const set = (k, v) => { setF(x => ({ ...x, [k]: v })); setState(''); };

  const ready = f.day !== '' && f.month !== '';
  const special = ready ? `${f.day} ${MONTHS[f.month]}` : '';
  const before = new Date(2027, +f.month || 0, (+f.day || 1) - 7);
  const smsDay = `${before.getDate()} ${MONTHS[before.getMonth()]}`;
  const first = f.name.trim().split(' ')[0];
  const other = f.kind === OTHER;
  const kind = other ? f.custom.trim() : f.kind;

  const send = async e => {
    e.preventDefault();
    if (!/^05\d{9}$/.test(f.tel.replace(/\s/g, ''))) return setState('tel');
    if (!KAYIT_URL) return setState(import.meta.env.DEV ? 'demo' : 'closed');
    setState('busy');
    try {
      const r = await fetch(KAYIT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ad: f.name.trim(), telefon: f.tel.replace(/\s/g, ''), gunTuru: kind, gun: +f.day, ay: +f.month + 1, smsOnayi: true, onayZamani: new Date().toISOString() }) });
      setState(r.ok ? 'done' : 'error');
    } catch { setState('error'); }
  };

  return <main className="x-page x-sub">
    <div className="x-wrap x-sub-grid">
      <div className="x-sub-side">
        <h1>Siz unutun, biz hatırlatalım.</h1>
        <p>Özel gününüzden bir hafta önce tek bir SMS gönderiyoruz. Ücretsiz.</p>
        <figure className="x-sms" aria-label="Örnek SMS">
          <figcaption><b>Bloom Flowers</b>{ready && <span>{smsDay}</span>}</figcaption>
          <blockquote>Merhaba{first && ` ${first}`}! {kind || 'Özel gününüz'} için 1 hafta kaldı{ready && `: ${special}`}. Çiçeğinizi şimdiden ayırtalım mı?</blockquote>
        </figure>
      </div>

      {state === 'done' || state === 'demo' ? <div className="x-sub-card x-sub-done" role="status">
        <i><Check size={34}/></i>
        <h2>Tarih aklımızda.</h2>
        <p>{special} için hatırlatma SMS’i {smsDay} günü gelecek.</p>
        {state === 'demo' && <p className="x-sub-warn">Deneme ekranı: kayıt sistemi henüz bağlı olmadığı için bilgiler kaydedilmedi.</p>}
        <button type="button" className="x-btn green" onClick={() => { setF({ ...f, day: '', month: '' }); setState(''); }}>Bir gün daha ekle</button>
      </div> : <form className="x-sub-card" onSubmit={send}>
        <fieldset>
          <legend>Hangi gün?</legend>
          <div className="x-pills">{[...DAYS, OTHER].map(d => <label key={d}><input type="radio" name="kind" checked={f.kind === d} onChange={() => set('kind', d)}/><span>{d === OTHER ? '+ Diğer' : d}</span></label>)}</div>
          {other && <input className="x-other" autoFocus required pattern=".*\S.*" maxLength={30} aria-label="Özel gününüzün adı" placeholder="Özel gününüzü yazın (ör. Evlilik teklifi)" value={f.custom} onChange={e => set('custom', e.target.value)}/>}
        </fieldset>
        <fieldset className="x-row">
          <legend>Tarihi</legend>
          <select required aria-label="Gün" value={f.day} onChange={e => set('day', e.target.value)}>
            <option value="" disabled>Gün</option>
            {Array.from({ length: f.month === '' ? 31 : monthDays(+f.month) }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
          </select>
          <select required aria-label="Ay" value={f.month} onChange={e => setF(x => ({ ...x, month: e.target.value, day: x.day > monthDays(+e.target.value) ? '' : x.day }))}>
            <option value="" disabled>Ay</option>
            {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
          </select>
        </fieldset>
        <div className="x-row">
          <label>Adınız<input required autoComplete="given-name" placeholder="Adınız" value={f.name} onChange={e => set('name', e.target.value)}/></label>
          <label>Cep telefonunuz<input required type="tel" inputMode="numeric" autoComplete="tel" placeholder="05__ ___ __ __" value={f.tel} onChange={e => set('tel', phone(e.target.value))}/></label>
        </div>
        <label className="x-consent"><input type="checkbox" required checked={f.ok} onChange={e => set('ok', e.target.checked)}/>
          <span>Bloom Flowers’ın özel gün hatırlatması ve çiçek önerisi içeren SMS göndermesine onay veriyorum. Dilediğim zaman ücretsiz iptal edebilirim.</span></label>
        <button className="x-btn green" disabled={state === 'busy'}>{state === 'busy' ? 'Kaydediliyor…' : 'Hatırlatmamı kaydet'}</button>
        <p className="x-sub-msg" role="alert">{state === 'tel' && 'Telefonu 05 ile başlayan 11 hane olarak yazın.'}{state === 'closed' && 'Kayıt sistemimiz henüz açılmadı. Lütfen kısa süre sonra tekrar deneyin.'}{state === 'error' && 'Kaydedilemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.'}</p>
        <button type="button" className="x-sub-legal" onClick={() => document.getElementById('aydinlatma').showModal()}>Kişisel verileriniz hakkında aydınlatma metni</button>
      </form>}
    </div>

    <dialog id="aydinlatma" className="x-legal" aria-labelledby="aydinlatma-baslik">
      <h2 id="aydinlatma-baslik">Aydınlatma Metni</h2>
      <p><b>Veri sorumlusu:</b> [İŞLETME UNVANI], Yeşilova, Prof. Dr. Necmettin Erbakan Cd., Eryaman Port AVM, 06796 Etimesgut/Ankara. Telefon: 0539 435 69 37.</p>
      <p><b>İşlenen bilgiler:</b> Adınız, cep telefonu numaranız, özel gününüzün türü ile gün ve ayı, onay tarih ve saatiniz.</p>
      <p><b>Amaç:</b> Seçtiğiniz günden bir hafta önce SMS ile hatırlatma ve çiçek önerisi göndermek, onay ve iptal kayıtlarını tutmak.</p>
      <p><b>Toplama yöntemi ve hukuki sebep:</b> Bilgiler bu sayfadaki form aracılığıyla elektronik ortamda toplanır. Abonelik hizmetinin kurulması ve yerine getirilmesi (6698 sayılı Kanun m. 5/2-c) ile yasal yükümlülüklerimiz (m. 5/2-ç) kapsamında işlenir. SMS gönderimi ayrıca 6563 sayılı Kanun uyarınca verdiğiniz onaya dayanır.</p>
      <p><b>Aktarım:</b> Bilgileriniz yalnızca gönderim ve kayıt için hizmet aldığımız SMS ve barındırma firmalarıyla, İleti Yönetim Sistemi (İYS) ile ve istenmesi hâlinde yetkili kamu kurumlarıyla paylaşılır.</p>
      <p><b>Saklama:</b> Aboneliğiniz sürdüğü sürece; iptalden sonra yalnızca mevzuatın zorunlu tuttuğu süre kadar saklanır.</p>
      <p><b>Haklarınız:</b> Kanun’un 11. maddesi uyarınca bilgilerinize erişme, düzeltilmesini veya silinmesini isteme gibi haklara sahipsiniz. Başvurunuzu yukarıdaki adrese yazılı olarak iletebilirsiniz.</p>
      <form method="dialog"><button className="x-btn green">Kapat</button></form>
    </dialog>
  </main>;
}
