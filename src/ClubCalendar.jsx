// Ana sayfa: özel gün aboneliği. Takvim Şubat 2027'dir (1 Şubat pazartesi, 28 gün).
import React from 'react';

const Branch = ({className}) => <svg className={'x-branch ' + className} viewBox="0 0 220 200" aria-hidden="true">
  <path d="M0 195C55 130 120 55 218 4"/>
  <ellipse cx="55" cy="138" rx="34" ry="17" transform="rotate(-52 55 138)"/><ellipse cx="112" cy="118" rx="32" ry="16" transform="rotate(28 112 118)"/>
  <ellipse cx="128" cy="58" rx="30" ry="15" transform="rotate(-48 128 58)"/><ellipse cx="180" cy="45" rx="28" ry="14" transform="rotate(30 180 45)"/>
</svg>;

export default function ClubCalendar() {
  return <section className="x-sheet x-club">
    <Branch className="top"/><Branch className="bottom"/>
    <div className="x-wrap x-split" data-reveal>
      <div>
        <h2>Güzel günleri bir daha unutmayın.</h2>
        <p>Önemli tarihlerinizi bize bırakın; çiçekleriniz tam zamanında ve hep taze hazırlansın.</p>
        <a className="x-btn green" href="#/abonelik">Ücretsiz abonelik oluştur</a>
        <div className="x-picked"><span aria-hidden="true">🌸</span>1 hafta önceden hatırlatma</div>
      </div>
      <div className="x-planner" role="img" aria-label="14 Şubat kalple işaretlenmiş takvim">
        <span className="x-sheet-back one"/><span className="x-sheet-back two"/>
        <div className="x-month">
          <svg className="x-rings" viewBox="0 0 120 26"><path d="M4 17L116 8M30 15c-9 0-8-11 2-10M30 15c6 6 14 2 12-4M58 13c-9 0-8-11 2-10M58 13c6 6 14 2 12-4M86 11c-9 0-8-9 2-9s8 6 6 9"/></svg>
          <div className="x-days">
            {['P', 'S', 'Ç', 'P', 'C', 'C', 'P'].map((d, i) => <em key={i}>{d}</em>)}
            {Array.from({length: 28}, (_, i) => <span key={i} className={i === 13 ? 'love' : undefined}>
              {i === 13 && <svg viewBox="0 0 32 30"><path d="M16 27C9 22 2 16 2 9.500C2 5.300 5.200 2.500 9 2.500c3 0 5.500 1.700 7 4.200 1.500-2.500 4-4.200 7-4.200 3.800 0 7 2.800 7 7C30 16 23 22 16 27Z"/></svg>}
              {i + 1}
            </span>)}
          </div>
        </div>
        <svg className="x-clip" viewBox="0 0 30 80"><path d="M8 22v40a8 8 0 0 0 16 0V12a10 10 0 0 0-20 0v52a12 12 0 0 0 1 4M14 18v42a3 3 0 0 0 5 0V22"/></svg>
        <span className="x-tag a">💍 Yıldönümü</span>
        <span className="x-tag d">💞 İlk Tanışma</span>
        <span className="x-tag b">🎂 Doğum Günü</span>
        <span className="x-tag e">🎓 Mezuniyet</span>
      </div>
    </div>
  </section>;
}
