// Ana sayfa: "Bu kez çiçekçi sizsiniz" — atölye fotoğrafı ve dört adım.
import React from 'react';

const STEPS = ['Kağıdını seç', 'Çiçeklerini ekle', 'Kurdeleni bağla', 'Buketin hazır'];

export default function MakeBouquet() {
  return <section className="x-sheet x-make">
    <img className="x-make-photo" src="/img/atolye-acik.webp" alt="Atölyede kağıda sarılmış bir buketi iple bağlayan çiçekçi" loading="lazy"/>
    <div className="x-wrap x-make-inner">
      <div className="x-make-copy" data-reveal>
        <h2>Bu kez çiçekçi sizsiniz.</h2>
        <p>Hayalindeki buketi dört adımda, dilediğin çiçeklerle kendin tasarla.</p>
        <ol>{STEPS.map((s, i) => <li key={s}><i>{i + 1}</i>{s}</li>)}</ol>
        <a className="x-btn green" href="#/tasarla">Tasarlamaya başla</a>
      </div>
    </div>
  </section>;
}
