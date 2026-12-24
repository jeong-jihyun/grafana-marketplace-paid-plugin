import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { receive } from '@panel/core/receive';
import { SignalView } from '@panel/view/SignalView';
import { toFrames } from './csv.js';
import { SAMPLES } from './samples.js';
import './style.css';

const DARK = { text: '#d5d5e0', strong: '#ffffff', muted: '#a0a1ad', line: '#2f3137', surface: '#181b1f', observed: '#6e9fff', baseline: '#ff9830' };
const LIGHT = { text: '#24292e', strong: '#111217', muted: '#5d626b', line: '#d8d9dd', surface: '#ffffff', observed: '#1f60c4', baseline: '#a85800' };
const two = (n) => String(n).padStart(2, '0');

function Seg({ label, value, items, onChange }) {
  return (
    <div className="field" role="group" aria-label={label}>
      <span>{label}</span>
      <div className="seg">
        {items.map(([v, name]) => (
          <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{name}</button>
        ))}
      </div>
    </div>
  );
}

const SHOTS = [
  ['pc', 'PC 대시보드', '맨 위가 예시 DB에서 받은 주문 처리 시간입니다. 아래 셋은 기준값이 없을 때, 기준을 숫자로 정했을 때, 데이터가 없을 때입니다.'],
  ['edit', '패널 편집 화면', 'Grafana가 원래 제공하는 편집 화면이고, 오른쪽 칸에서 항목과 기준을 정합니다.'],
  ['phone', '폰', '같은 대시보드를 폰 크기로 열었습니다.'],
];

function Shot({ id, title, text }) {
  const [ok, setOk] = useState(true);
  return ok ? (
    <figure className={id}>
      <figcaption><b>{title}</b> {text}</figcaption>
      <a href={`/grafana/${id}.png`}><img src={`/grafana/${id}.png`} alt={`실제 Grafana ${title}`} loading="lazy" onError={() => setOk(false)} /></a>
    </figure>
  ) : null;
}

function App() {
  const [id, setId] = useState('ok');
  const [text, setText] = useState(SAMPLES[0].text);
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('ko');
  const [width, setWidth] = useState(0);
  const box = useRef(null);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  const data = useMemo(() => receive(toFrames(text)), [text]);
  const p = data.points;
  const long = p.length > 1 && p[p.length - 1].t - p[0].t > 864e5;
  const formatTime = (t) => {
    const d = new Date(t);
    return `${long ? `${two(d.getUTCMonth() + 1)}-${two(d.getUTCDate())} ` : ''}${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;
  };
  const unit = /_ms$/.test(data.value ?? '') ? 'ms' : '';
  const formatValue = useMemo(() => (v) => `${v.toLocaleString('en-US', { maximumFractionDigits: 2 })}${unit}`, [unit]);

  return (
    <>
      <header className="top">
        <div className="wrap">
          <h1>SIGNALBOARD 1단계</h1>
          <p>Grafana가 건네준 데이터를 받아 그래프로 그리는 단계입니다. 아래 표를 고치면 패널이 바로 따라 바뀝니다.</p>
        </div>
      </header>
      <main className="wrap">
        <section className={`grafana ${theme}`} aria-label="패널">
          <div className="bar"><b>주문 처리 시간</b><span>예시 데이터</span></div>
          <div className="in"><div ref={box}>
            {width > 0 && <SignalView data={data} width={width} colors={theme === 'dark' ? DARK : LIGHT} lang={lang} formatTime={formatTime} formatValue={formatValue} />}
          </div></div>
        </section>
        <div className="ctl">
          <Seg label="화면 밝기" value={theme} onChange={setTheme} items={[['dark', '어둡게'], ['light', '밝게']]} />
          <Seg label="언어" value={lang} onChange={setLang} items={[['ko', '한국어'], ['en', 'English']]} />
        </div>
        <section className="give">
          <h2>패널에 건네줄 데이터</h2>
          <div className="chips">
            {SAMPLES.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => { setId(s.id); setText(s.text); }}>{s.name}</button>
            ))}
          </div>
          <label htmlFor="csv">직접 고치거나 엑셀 표를 붙여 넣어도 됩니다. 첫 줄은 항목 이름입니다.</label>
          <textarea id="csv" spellCheck="false" rows="10" value={text} onChange={(e) => { setText(e.target.value); setId(''); }} />
          <p className="soft">붙여 넣은 데이터는 이 화면에서만 쓰고 어디로도 보내지 않습니다.</p>
        </section>
        <section className="real">
          <h2>실제 Grafana에 설치한 모습</h2>
          <p className="soft">무료판 Grafana와 예시 DB를 띄워 자동으로 찍은 사진입니다. 누르면 크게 보입니다.</p>
          <div className="shots">{SHOTS.map(([k, a, b]) => <Shot key={k} id={k} title={a} text={b} />)}</div>
        </section>
        <p className="goal"><a href="/prototype.html">완성 목표 화면(승인용 시안) 보기</a></p>
      </main>
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
