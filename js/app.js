/* CUE! 사용자 테스트용 프로토타입 — 화면 27개, 사진 업로드 → AI 자동 분류 */
(function () {
'use strict';

/* ───────── 아이콘 (Lucide) ───────── */
const P = {
  home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  cal:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  left:'<path d="m15 18-6-6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  more:'<circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/><circle cx="5" cy="12" r="1.3" fill="currentColor"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  share:'<path d="M12 2v13"/><path d="m16 6-4-4-4 4"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>',
  folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  ccheck:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  map:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  arrowL:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'
};
const ic = (n, s = 22, sw = 1.8, extra = '') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}>${P[n]}</svg>`;
const STATUS_ICONS = (c = '#121214') => `<svg width="66" height="12" viewBox="0 0 66 12" fill="${c}"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/><path d="M30.5 2.2c2.3 0 4.4.9 6 2.4l1-1C35.6 1.8 33.1.8 30.5.8s-5.1 1-7 2.8l1 1c1.6-1.5 3.7-2.4 6-2.4Zm0 3c1.5 0 2.8.6 3.8 1.5l1-1c-1.3-1.2-3-2-4.8-2s-3.5.8-4.8 2l1 1c1-.9 2.3-1.5 3.8-1.5Zm0 3c.7 0 1.3.3 1.7.7l-1.7 1.8-1.7-1.8c.4-.4 1-.7 1.7-.7Z"/><rect x="41.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="${c}" stroke-opacity=".4"/><rect x="43.5" y="2.5" width="17" height="7" rx="1.8"/><path d="M63.8 4v4c.7-.3 1.2-1 1.2-2s-.5-1.7-1.2-2Z" fill-opacity=".45"/></svg>`;
const statusbar = (light) => `<div class="statusbar${light ? ' light' : ''}"><span>9:41</span>${STATUS_ICONS(light ? '#fff' : '#121214')}</div>`;

/* ───────── 날짜 ───────── */
const DAY = 86400000;
const WD = ['일', '월', '화', '수', '목', '금', '토'];
const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const TODAY = () => startOfDay(Date.now());
const ymd = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const parseYmd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
const md = (t) => { const d = new Date(t); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
const mdw = (t) => { const d = new Date(t); return `${md(t)} (${WD[d.getDay()]})`; };
const ampm = (hhmm, short) => {
  if (!hhmm) return '';
  let [h, m] = hhmm.split(':').map(Number);
  if (h === 23 && m === 59) return '23:59';
  const ap = h < 12 ? '오전' : '오후'; const hh = h % 12 || 12;
  return `${ap} ${hh}시${m ? ' ' + m + '분' : ''}`;
};
const timeOf = (t) => { const d = new Date(t); return ampm(`${d.getHours()}:${d.getMinutes()}`).replace(/(\d+)시 (\d+)분/, '$1:$2').replace(/시$/, ':00').replace(/(\d+):(\d)$/, '$1:0$2'); };
const dday = (it) => it.deadline ? Math.round((parseYmd(it.deadline.date) - TODAY()) / DAY) : null;
const ddLabel = (n) => n === 0 ? 'D-day' : n > 0 ? `D-${n}` : `D+${-n}`;
const relDay = (n) => n === 0 ? '오늘' : n === 1 ? '내일' : n === 2 ? '모레' : n === -1 ? '어제' : n > 0 ? `${n}일 뒤` : `${-n}일 전`;

/* ───────── 저장소 ───────── */
const IDB = (() => {
  let dbp;
  const db = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('cue', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('img', mode); const s = t.objectStore('img'); const r = fn(s); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); };
  return { put: (k, v) => tx('readwrite', s => s.put(v, k)), get: (k) => tx('readonly', s => s.get(k)), del: (k) => tx('readwrite', s => s.delete(k)), clear: () => tx('readwrite', s => s.clear()) };
})();

const DEFAULT_CATS = ['패션', '뷰티', '음식·카페', '생활·정보', '공간·인테리어', '취미·추천', '장소·여행'];
const CONTACTS = [{ n: '지현', c: '#c9a27a' }, { n: '동기방', c: '#8b93a8' }, { n: '가족방', c: '#6b7d5c' }, { n: '엄마', c: '#b5524c' }];
let S; // 상태
const imgURL = {}; // id → 표시용 URL

function sampleItems() {
  const now = Date.now();
  return window.CUE_SAMPLES.map((s, i) => {
    const cap = TODAY() - s.d * DAY + (s.hm || 600) * 60000;
    return {
      id: s.id, sample: true, cat: s.cat, sub: s.sub, title: s.title, summary: s.summary, ocr: s.ocr, app: s.app, screen: s.screen,
      colors: s.colors, kw: s.kw || [], tags: s.tags || (s.kw || []).slice(0, 2).map(k => '#' + k), conf: s.conf, reviewed: s.conf >= 0.8,
      deadline: s.dl ? { date: s.dl.date || ymd(TODAY() + s.dl.in * DAY), time: s.dl.time, label: s.dl.label, kind: s.dl.kind } : null,
      capturedAt: cap, opens: s.opens, lastOpened: s.opens ? Math.max(cap, now - s.last * DAY) : cap, status: s.st || 'active',
      shared: (s.shared || []).map(x => ({ app: x.app, to: x.to, at: now - x.d * DAY })), memo: s.memo || '', boxes: s.boxes || [],
      size: 2400000 + (i * 7919) % 1800000
    };
  }).map(it => { if (it.shared.length) it.lastOpened = Math.min(it.lastOpened, ...it.shared.map(x => x.at - 60000)); return it; });
}
function freshState(withSamples) {
  return { v: 3, name: '예린', onboarded: false, cats: DEFAULT_CATS.slice(), rules: [], items: withSamples ? sampleItems() : [], recent: ['피자 · 지난주', '베이지 체어', '테니스 라켓'], queue: null, lastBatch: [], session: { cleared: {} } };
}
function save() { try { const { queue, ...rest } = S; localStorage.setItem('cue_state', JSON.stringify(rest)); } catch (e) { console.warn(e); } }
function load() {
  try { S = JSON.parse(localStorage.getItem('cue_state')); } catch (e) { S = null; }
  if (!S || S.v !== 3) S = freshState(true);
  S.queue = null; S.session = S.session || { cleared: {} };
  S.items.forEach(it => { if (it.pending) { it.pending = false; it.error = it.error || '분석 중단'; } });
}
async function hydrateImages() {
  for (const it of S.items) {
    if (it.sample) imgURL[it.id] = `assets/library/${it.id}.jpg`;
    else if (!imgURL[it.id]) { const d = await IDB.get(it.id).catch(() => null); if (d) imgURL[it.id] = d; }
  }
}
const live = () => S.items.filter(i => i.status !== 'deleted' && !i.pending);
const byId = (id) => S.items.find(i => i.id === id);
const src = (it) => imgURL[it.id] || '';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shot = (it, w, h, r = 8, extra = '') => it ? `<div class="shot" style="width:${w}${typeof w === 'number' ? 'px' : ''};height:${h}${typeof h === 'number' ? 'px' : ''};border-radius:${r}px" ${extra}><img src="${src(it)}" alt="" loading="lazy"></div>` : `<div class="shot ph" style="width:${w}px;height:${h}px;border-radius:${r}px"></div>`;
const needReview = () => live().filter(i => !i.reviewed && i.status === 'active').sort((a, b) => b.capturedAt - a.capturedAt);
const catShort = (c) => c.split('·')[0].trim();
const catCount = (c) => live().filter(i => i.cat === c).length;

/* ───────── 라우터 ───────── */
let stack = [];
let ui = { sheet: null, alert: null, toast: null };
const cur = () => stack[stack.length - 1] || { name: 'home', p: {} };
function go(name, p = {}, replace) { ui.sheet = null; ui.sheetBg = null; ui.alert = null; if (replace) stack.pop(); stack.push({ name, p }); render(true); }
function back() { ui.sheet = null; ui.alert = null; if (stack.length > 1) stack.pop(); else stack = [{ name: 'home', p: {} }]; render(true); }
function tabTo(name) { stack = [{ name, p: {} }]; ui.sheet = null; render(true); }
let toastTimer;
function toast(msg, action) { ui.toast = { msg, action }; clearTimeout(toastTimer); render(); toastTimer = setTimeout(() => { ui.toast = null; render(); }, 2600); }

function render(reset) {
  const dev = document.getElementById('device');
  const prev = dev.querySelector('.scroll');
  const top = prev ? prev.scrollTop : 0;
  const c = cur();
  const fn = SCREENS[c.name] || SCREENS.home;
  let html = fn(c.p || {});
  if (ui.sheet) html += `<div class="dim" data-a="closeSheet"></div><div class="sheet" style="${ui.sheetBg ? 'background:' + ui.sheetBg : ''}">${ui.sheet()}</div>`;
  if (ui.alert) html += `<div class="dim" style="background:rgba(0,0,0,.35)"></div>${ui.alert()}`;
  if (ui.toast) html += `<div class="toast row between gap10"><span>${ui.toast.msg}</span>${ui.toast.action ? `<button class="acc" style="font-weight:700;color:#ffb199" data-a="${ui.toast.action.a}" data-id="${ui.toast.action.id || ''}">${ui.toast.action.label}</button>` : ''}</div>`;
  dev.innerHTML = html;
  const sc = dev.querySelector('.scroll');
  if (sc && !reset) sc.scrollTop = top;
  if (AFTER[c.name]) AFTER[c.name](c.p);
}

/* ───────── 공통 조각 ───────── */
const TABS = [['home', '홈', 'home'], ['map', '탐색', 'map'], ['calendar', '캘린더', 'cal'], ['archive', '관리', 'archive']];
const tabbar = (on) => `<nav class="tabbar">${TABS.map(([k, l, i]) => `<button class="tab${k === on ? ' on' : ''}" data-a="tab" data-k="${k}">${ic(i)}<span>${l}</span></button>`).join('')}</nav>`;
const nav = (left, mid = '', right = '') => `<div class="nav"><div class="row gap6 f1">${left}${mid}</div>${right}</div>`;
const backBtn = (a = 'back', i = 'left') => `<button class="ic" data-a="${a}">${ic(i, 22, 2)}</button>`;
const moreBtn = (a = 'more') => `<button class="ic" data-a="${a}">${ic('more', 22, 2)}</button>`;
const screenWrap = (inner, extraCls = '') => `<div class="screen ${extraCls}">${inner}</div>`;

/* ───────── 화면들 ───────── */
const SCREENS = {};
const AFTER = {};

/* 1-1 온보딩 · 사진 접근 */
SCREENS.onb1 = () => screenWrap(`${statusbar()}
<div class="scroll"><div class="body" style="gap:0;padding-top:8px">
  <p class="t-cap" style="font-size:12px">1 / 2</p>
  <div style="position:relative;height:200px;margin-top:20px">
    <div style="position:absolute;left:0;top:44px;transform:rotate(-0deg)">${shot(byId('IMG_6928'), 78, 128, 10, 'style="box-shadow:0 4px 14px rgba(0,0,0,.12)"')}</div>
    <div style="position:absolute;left:76px;top:18px">${shot(byId('IMG_7171'), 102, 150, 10, 'style="box-shadow:0 4px 14px rgba(0,0,0,.12)"')}</div>
    <div style="position:absolute;left:152px;top:42px">${shot(byId('IMG_7177'), 98, 130, 10, 'style="box-shadow:0 4px 16px rgba(0,0,0,.16)"')}</div>
  </div>
  <h1 class="t-h0" style="margin-top:18px;line-height:1.45">스크린샷,<br>알아서 제자리로</h1>
  <p class="t-body" style="font-size:13px;margin-top:14px;line-height:1.6">스크린샷을 읽고 관심사별로 정리해요. 원본은 사진 앱에 그대로 둬요.</p>
  <div class="col gap10" style="margin-top:22px">
    ${['관심사별 자동 정리', '기한은 캘린더에', '다 쓴 캡처는 한 번에 정리'].map(t => `<div class="row gap10" style="font-size:13px;font-weight:500"><i style="width:5px;height:5px;border-radius:50%;background:var(--accent)"></i>${t}</div>`).join('')}
  </div>
</div></div>
<div class="bottom" style="padding-bottom:calc(36px + var(--sab))">
  <button class="btn primary" data-a="go" data-k="onb2">전체 사진 접근 허용</button>
  <p class="t-cap" style="text-align:center;font-size:11.5px;margin-top:8px">'선택한 사진만'은 새 캡처를 못 봐요</p>
</div>`);

/* 1-2 온보딩 · AI 분석 동의 */
SCREENS.onb2 = () => screenWrap(`${statusbar()}
<div class="scroll"><div class="body" style="gap:0">
  <p class="t-cap">2 / 2</p>
  <div style="width:52px;height:52px;border-radius:50%;background:var(--accent-soft);display:grid;place-items:center;color:var(--accent);margin-top:20px">${ic('shield', 22, 2)}</div>
  <h1 class="t-h0" style="margin-top:22px">AI 분석에<br>동의해 주세요</h1>
  <p class="t-body" style="font-size:13px;margin-top:14px;line-height:1.6">관심사·기한을 찾으려면 외부 AI로 보내요.</p>
  <div class="col gap12" style="margin-top:22px">
    ${[['민감 정보는 기기에서 차단', '계좌·주민번호·금융 화면은 보내지 않아요'], ['한 장에 한 번만', '사진은 서버에 남기지 않아요'], ['언제든 끄기', '끄면 기기 안 인식만 써요']].map(([a, b]) => `<div class="card" style="border-radius:12px;padding:14px 16px"><p class="t-b" style="font-size:13.5px">${a}</p><p class="t-cap2" style="font-size:12px;margin-top:4px;line-height:1.5">${b}</p></div>`).join('')}
  </div>
</div></div>
<div class="bottom" style="padding-bottom:calc(36px + var(--sab))">
  <button class="btn primary" data-a="startUpload">동의하고 시작하기</button>
  <button class="btn sub" data-a="skipOnb">나중에</button>
</div>`);

/* MY 탭 · 이번 주 저장 */
function collage(items, h = 300) {
  // 무드보드처럼 겹쳐 놓기
  const slots = [[4, 18, 118, -6], [96, 4, 128, 4], [214, 22, 116, -3], [28, 128, 104, 5], [128, 118, 120, -4], [236, 138, 108, 7], [-6, 216, 96, -9], [292, 2, 96, 9], [180, 214, 100, 3]];
  return `<div style="position:relative;height:${h}px;margin:0 -20px;overflow:hidden;background:linear-gradient(180deg,#f6f3ef,#ece7e1)">
    ${items.slice(0, slots.length).map((it, k) => { const [x, y, w, r] = slots[k]; return `<button data-a="detail" data-id="${it.id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 1.35)}px;transform:rotate(${r}deg);border-radius:10px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.16);border:3px solid #fff;z-index:${k % 3 + 1}"><img src="${src(it)}" style="width:100%;height:100%;object-fit:cover;object-position:top"></button>`; }).join('')}
  </div>`;
}
const hrow = (items, label) => `<div class="row gap8" style="overflow-x:auto;margin:0 -20px;padding:0 20px;scrollbar-width:none;align-items:flex-start">${items.map(i => `<button class="col" style="flex:none;width:96px;text-align:left;gap:6px" data-a="detail" data-id="${i.id}"><div class="shot" style="width:96px;height:128px;border-radius:10px"><img src="${src(i)}"></div><span class="ellipsis" style="font-size:12px;font-weight:500;width:96px">${esc(i.title)}</span></button>`).join('')}</div>`;

/* 홈 · 관심사 버블 */
const SUB_EMOJI = { '패딩·아우터': '🧥', '데일리 룩': '👗', '액세서리': '👜', '폰 액세서리': '📱', '추천템': '✨', '네일': '💅', '헤어': '💇‍♀️', '립·메이크업': '💄', '베이스 메이크업': '🪞', '스킨케어': '🧴', '퍼스널 컬러': '🎨', '피부·시술': '💆‍♀️', '브런치': '🥐', '디저트': '🍰', '호텔 라운지': '🥂', '맛집': '🍲', '주차': '🅿️', '글·생각': '💬', '병원': '🏥', '장바구니': '🛒', '앱': '📲', '가전': '☕', '꽃·선물': '💐', '주방·소품': '🍴', '문장·글귀': '📝', '제주': '🏝️', '공방·가게': '🏺' };
const EMOJI_RULES = [[/옷|룩|코디|니트|패딩|아우터/, '👗'], [/신발|운동화|구두/, '👟'], [/가방|백|파우치/, '👜'], [/네일/, '💅'], [/헤어|머리/, '💇‍♀️'], [/립|메이크업|화장|뷰티/, '💄'], [/스킨|피부|향수/, '🧴'], [/카페|커피/, '☕'], [/디저트|빵|케이크|베이커리/, '🍰'], [/맛집|음식|레시피|요리|배달/, '🍲'], [/술|와인|바/, '🍷'], [/여행|숙소|호텔/, '✈️'], [/테니스/, '🎾'], [/운동|러닝|헬스|요가/, '🏃‍♀️'], [/책|독서/, '📚'], [/꽃|선물/, '💐'], [/쿠폰|할인/, '🎟️'], [/일정|예약|티켓|공연/, '📅'], [/기사|뉴스|정보/, '📰'], [/전시|미술|그림/, '🖼️'], [/음악|노래/, '🎧'], [/가구|인테리어|공간/, '🛋️'], [/반려|강아지|고양이/, '🐶'], [/돈|재테크|적금|투자/, '💰']];
const ZONE_EMOJI = { closet: '👗', vanity: '💄', fridge: '🍰', shelf: '📚', cabinet: '🪴', suitcase: '✈️' };
function subEmoji(sub, cat) { if (SUB_EMOJI[sub]) return SUB_EMOJI[sub]; const r = EMOJI_RULES.find(([re]) => re.test(sub || '')); return r ? r[1] : ZONE_EMOJI[zoneOf(cat).id]; }
const BUBBLE_TINT = { closet: ['#ffe1d6', '#f7b9a3'], vanity: ['#ffe0ea', '#f5a9c0'], fridge: ['#fff1cf', '#f6cf7a'], shelf: ['#e2ecff', '#a9c3f3'], cabinet: ['#dff5e6', '#9fd8b0'], suitcase: ['#dcefff', '#9cccf2'] };

let bubbleState = {}; // sub → {x,y,vx,vy}
let bubbleRAF = null;
function bubbleData(fh = 440) {
  const L = live(); const m = {};
  L.forEach(i => { if (!i.sub) return; const k = i.sub; (m[k] = m[k] || { sub: k, cat: i.cat, n: 0, wk: 0 }); m[k].n++; if (i.capturedAt >= TODAY() - 6 * DAY) m[k].wk++; });
  const arr = Object.values(m).sort((a, b) => b.n - a.n).slice(0, 11);
  const max = arr[0] ? arr[0].n : 1;
  arr.forEach(b => { b.r = 16 + 54 * Math.pow(b.n / max, .8); b.z = zoneOf(b.cat).id; });
  // 화면 넓이의 약 48%만 차지하게 크기 맞추기
  const fw = Math.min(window.innerWidth, 393), area = fw * fh * 0.46, cur = arr.reduce((t, b) => t + Math.PI * b.r * b.r, 0);
  const k = Math.min(1.25, Math.sqrt(area / (cur || 1)));
  arr.forEach(b => b.r = Math.round(b.r * k));
  return arr;
}
function bubbleHTML(b) {
  const [c1, c2] = BUBBLE_TINT[b.z] || BUBBLE_TINT.shelf; const d = b.r * 2; const big = b.r >= 46;
  return `<button class="bub" data-a="zoneSub" data-k="${esc(b.cat)}" data-s="${esc(b.sub)}" data-sub="${esc(b.sub)}" style="width:${d}px;height:${d}px;margin:${-b.r}px 0 0 ${-b.r}px;background:radial-gradient(circle at 32% 26%,#fff 0%,${c1} 38%,${c2} 100%)">
    <span class="bub-shine"></span>
    <span style="font-size:${Math.round(b.r * (big ? .62 : .78))}px;line-height:1">${subEmoji(b.sub, b.cat)}</span>
    ${big ? `<span class="bub-label">${esc(b.sub)}</span><span class="bub-n">${b.n}장</span>` : ''}
    ${b.wk ? `<span class="bub-new">+${b.wk}</span>` : ''}
  </button>`;
}
function startBubbles() {
  cancelAnimationFrame(bubbleRAF);
  const field = document.getElementById('bubbleField'); if (!field) return;
  const W = field.clientWidth, H = field.clientHeight;
  const els = [...field.querySelectorAll('.bub')];
  const bs = els.map((el, k) => {
    const b = { sub: el.dataset.sub, r: el.offsetWidth / 2 }; let st = bubbleState[b.sub];
    if (!st) { const a = k * 2.4, rad = k ? 40 + k * 16 : 0; st = { x: W / 2 + Math.cos(a) * rad, y: H / 2 + Math.sin(a) * rad * .8, vx: (Math.random() - .5) * 10, vy: (Math.random() - .5) * 10 }; bubbleState[b.sub] = st; }
    return { el, r: b.r, st, ph: Math.random() * 6.28 };
  });
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last = performance.now();
  const step = (now) => {
    if (!document.body.contains(field)) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    for (const b of bs) {
      const s = b.st;
      // 아주 느리게 떠다니기
      s.vx += Math.cos(now / 3000 + b.ph) * 1.2 * dt; s.vy += Math.sin(now / 3700 + b.ph) * 1.2 * dt;
      // 가운데로 살짝 모이기
      s.vx += (W / 2 - s.x) * 0.02 * dt; s.vy += (H / 2 - s.y) * 0.03 * dt;
      const sp = Math.hypot(s.vx, s.vy), mx = 9; if (sp > mx) { s.vx *= mx / sp; s.vy *= mx / sp; }
      if (!reduce) { s.x += s.vx * dt; s.y += s.vy * dt; }
      if (s.x < b.r * .55) { s.x = b.r * .55; s.vx = Math.abs(s.vx); } if (s.x > W - b.r * .55) { s.x = W - b.r * .55; s.vx = -Math.abs(s.vx); }
      if (s.y < b.r) { s.y = b.r; s.vy = Math.abs(s.vy); } if (s.y > H - b.r) { s.y = H - b.r; s.vy = -Math.abs(s.vy); }
    }
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
      const a = bs[i].st, c = bs[j].st, dx = c.x - a.x, dy = c.y - a.y, dd = Math.hypot(dx, dy) || 1, min = bs[i].r + bs[j].r + 4;
      if (dd < min) { const push = (min - dd) / 2, nx = dx / dd, ny = dy / dd; a.x -= nx * push * .5; a.y -= ny * push * .5; c.x += nx * push * .5; c.y += ny * push * .5; a.vx -= nx * 2; a.vy -= ny * 2; c.vx += nx * 2; c.vy += ny * 2; }
    }
    for (const b of bs) b.el.style.transform = `translate(${b.st.x}px,${b.st.y}px)`;
    bubbleRAF = requestAnimationFrame(step);
  };
  // 겹친 채로 시작하지 않게 미리 몇 번 밀어내기
  for (let n = 0; n < 120; n++) for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) { const a = bs[i].st, c = bs[j].st, dx = c.x - a.x, dy = c.y - a.y, dd = Math.hypot(dx, dy) || 1, min = bs[i].r + bs[j].r + 4; if (dd < min) { const p = (min - dd) / 2; a.x -= dx / dd * p; a.y -= dy / dd * p; c.x += dx / dd * p; c.y += dy / dd * p; } }
  bubbleRAF = requestAnimationFrame(step);
}

SCREENS.home = () => {
  const q = S.queue;
  const hdr = `<div class="between"><span class="t-logo" data-a="logoTap">CUE!</span><button data-a="go" data-k="lock" aria-label="알림">${ic('bell', 22, 1.8)}</button></div>`;
  if (q && q.done < q.total) {
    const batch = q.ids.map(byId).filter(Boolean);
    const doneItems = batch.filter(i => !i.pending);
    const pend = batch.length - doneItems.length;
    const remain = Math.max(1, Math.round((q.total - q.done) * 3));
    const cells = doneItems.slice(0, 9).map(i => `<div class="cell" data-a="detail" data-id="${i.id}"><div class="shot"><img src="${src(i)}"></div><p class="t-cap2" style="font-size:12px">${esc(zoneOf(i.cat).name)} · ${esc(i.sub)}</p></div>`).join('')
      + Array.from({ length: Math.min(pend, Math.max(0, 9 - doneItems.length)) }).map(() => `<div class="cell"><div class="shot ph"></div></div>`).join('');
    return screenWrap(`${statusbar()}<div class="scroll"><div class="body">${hdr}
      <div class="card soft" style="padding:16px 16px 14px"><p class="t-sec" style="font-size:14.5px">새 캡처 ${q.total}장 정리 중</p>
        <div class="prog" style="margin-top:12px"><i style="width:${Math.round(q.done / q.total * 100)}%"></i></div>
        <p class="t-cap2" style="margin-top:10px;font-size:12px">${q.done} / ${q.total} · <span class="acc" style="font-weight:700">약 ${remain}초</span></p></div>
      <p class="t-sec">방금 정리됨</p>
      <div class="grid3">${cells}</div>
    </div></div>${tabbar('home')}`);
  }
  const L = live();
  const mon = TODAY() - ((new Date().getDay() + 6) % 7) * DAY;
  const week = L.filter(i => i.capturedAt >= mon).sort((a, b) => b.capturedAt - a.capturedAt);
  const recent = L.slice().sort((a, b) => b.capturedAt - a.capturedAt);
  const heroItems = (week.length >= 6 ? week : recent).slice(0, 9);
  const up = L.filter(i => i.deadline && dday(i) >= 0 && dday(i) <= 7 && i.status !== 'done' && !S.session.cleared['n' + i.id]).sort((a, b) => dday(a) - dday(b))[0];
  // 많이 저장한 것 = 최근 2주 가장 많이 모인 컬렉션
  const two = L.filter(i => i.capturedAt >= TODAY() - 14 * DAY);
  const subCount = {}; two.forEach(i => subCount[i.sub] = (subCount[i.sub] || 0) + 1);
  const topSub = Object.entries(subCount).sort((a, b) => b[1] - a[1])[0];
  const topItems = topSub ? L.filter(i => i.sub === topSub[0]).sort((a, b) => b.capturedAt - a.capturedAt) : [];
  const pal = palette(L.filter(i => i.capturedAt >= TODAY() - 30 * DAY));
  const grad = (arr) => `linear-gradient(90deg,${arr.map(b => b.c).join(',')})`;
  const food = recent.filter(i => i.cat === '음식·카페');
  const space = recent.filter(i => i.cat === '공간·인테리어' || i.cat === '취미·추천');
  const sec = (t, more, inner) => `<div class="col gap12"><div class="between"><p class="t-sec" style="font-size:16px">${t}</p>${more}</div>${inner}</div>`;
  return screenWrap(`${statusbar()}<div class="scroll"><div class="body" style="gap:22px">${hdr}
    ${up ? `<div class="row gap12" style="background:var(--surface);border-radius:18px;padding:10px 12px;margin-top:-6px">
      <button data-a="coupon" data-id="${up.id}">${shot(up, 40, 52, 8)}</button>
      <button class="col f1" style="text-align:left;gap:2px" data-a="coupon" data-id="${up.id}"><span class="pill ${dday(up) <= 1 ? 'solid' : 'soft'}" style="align-self:flex-start;font-size:10.5px;padding:1px 7px">${ddLabel(dday(up))}</span><span class="t-b">${esc(up.deadline.label || up.title)}</span><span class="t-cap" style="font-size:11.5px">${mdw(parseYmd(up.deadline.date))}${up.deadline.time ? ' ' + ampm(up.deadline.time) : ''}</span></button>
      <button class="ink2" data-a="hideNoti" data-id="${up.id}">${ic('x', 18, 2.2)}</button></div>` : ''}
    <div style="position:relative">${collage(heroItems, 330)}<span style="position:absolute;left:0;bottom:12px;z-index:9;background:rgba(18,18,20,.78);color:#fff;font-size:12px;font-weight:700;padding:5px 11px;border-radius:99px">이번 주 저장 ${week.length}장</span></div>
    ${topItems.length ? sec('최근 많이 저장된 항목', `<button class="t-more" data-a="zoneSub" data-k="${esc(topItems[0].cat)}" data-s="${esc(topSub[0])}">더보기 ›</button>`, hrow(topItems.slice(0, 8))) : ''}
    ${sec('나의 컬러 팔레트', `<button class="t-more" data-a="go" data-k="report">더보기 ›</button>`, pal.length ? `<div class="col gap8"><div style="height:44px;border-radius:12px;background:${grad(pal.slice(0, 4))}"></div><div style="height:44px;border-radius:12px;background:${grad(pal.slice(3, 7).length > 1 ? pal.slice(3, 7) : pal)}"></div></div>` : '<p class="t-cap">캡처가 쌓이면 보여드려요</p>')}
    ${food.length ? sec('최근 먹고 싶은 것', `<button class="t-more" data-a="zone" data-k="fridge">더보기 ›</button>`, hrow(food.slice(0, 8))) : ''}
    ${space.length ? sec('추구하는 공간', `<button class="t-more" data-a="zone" data-k="cabinet">더보기 ›</button>`, hrow(space.slice(0, 8))) : ''}
  </div></div>${tabbar('home')}`);
};



/* CUE Map · 지도 */
const ZONES = [
  { id: 'closet', name: '옷장', cats: ['패션'], x: 160, y: 250, desc: '옷·가방·액세서리' },
  { id: 'vanity', name: '화장대', cats: ['뷰티'], x: 480, y: 215, desc: '메이크업·네일·헤어' },
  { id: 'fridge', name: '냉장고', cats: ['음식·카페'], x: 520, y: 540, desc: '맛집·디저트·레시피' },
  { id: 'shelf', name: '책장', cats: ['생활·정보'], x: 170, y: 610, desc: '정보·기사·글' },
  { id: 'cabinet', name: '진열장', cats: ['공간·인테리어', '취미·추천'], x: 380, y: 880, desc: '공간·취미·선물' },
  { id: 'suitcase', name: '캐리어', cats: ['장소·여행'], x: 620, y: 900, desc: '여행·가볼 곳' }
];
function zoneOf(cat) { return ZONES.find(z => z.cats.includes(cat)) || ZONES[3]; }
const zoneItems = (z) => live().filter(i => z.cats.includes(i.cat) || (z.id === 'shelf' && !ZONES.some(o => o.cats.includes(i.cat)))).sort((a, b) => b.capturedAt - a.capturedAt);

/* 가구 그림 (SVG) */
function furn(id, w) {
  const S0 = (vb, body) => `<svg width="${w}" viewBox="0 0 ${vb}" style="display:block">${body}</svg>`;
  switch (id) {
    case 'closet': return S0('120 110', `<rect x="6" y="4" width="108" height="100" rx="4" fill="#d8d2c8"/><rect x="12" y="10" width="46" height="70" rx="2" fill="#c3bcb0"/><rect x="62" y="10" width="46" height="88" rx="2" fill="#c3bcb0"/><rect x="12" y="84" width="46" height="14" rx="2" fill="#e6e1d8"/><line x1="14" y1="20" x2="56" y2="20" stroke="#8d867b" stroke-width="2"/><line x1="64" y1="20" x2="106" y2="20" stroke="#8d867b" stroke-width="2"/><path d="M22 20 l-6 22 h16z M36 20 l-6 26 h16z M74 20 l-7 30 h16z M90 20 l-5 22 h12z" fill="#f2b8c6"/><path d="M36 20 l-6 26 h16z" fill="#5a3d2a"/><path d="M90 20 l-5 22 h12z" fill="#2a2a2e"/><rect x="6" y="104" width="10" height="4" fill="#a39b8f"/><rect x="104" y="104" width="10" height="4" fill="#a39b8f"/>`);
    case 'vanity': return S0('120 110', `<ellipse cx="60" cy="34" rx="30" ry="30" fill="#efe9e1" stroke="#c9a27a" stroke-width="4"/><ellipse cx="54" cy="28" rx="10" ry="16" fill="#fff" opacity=".6"/><rect x="10" y="64" width="100" height="12" rx="3" fill="#c9a27a"/><rect x="16" y="76" width="6" height="30" fill="#a88560"/><rect x="98" y="76" width="6" height="30" fill="#a88560"/><rect x="30" y="54" width="6" height="12" rx="1" fill="#e98f86"/><rect x="40" y="50" width="8" height="16" rx="2" fill="#f2d4c8"/><circle cx="84" cy="60" r="5" fill="#d95c4a"/><rect x="72" y="52" width="5" height="14" rx="1" fill="#3a2a24"/>`);
    case 'fridge': return S0('120 120', `<rect x="22" y="4" width="76" height="112" rx="8" fill="#e8ecef" stroke="#c7ced4" stroke-width="2"/><line x1="22" y1="42" x2="98" y2="42" stroke="#c7ced4" stroke-width="2"/><rect x="86" y="14" width="4" height="20" rx="2" fill="#9aa4ad"/><rect x="86" y="52" width="4" height="30" rx="2" fill="#9aa4ad"/><rect x="34" y="58" width="16" height="12" rx="2" fill="#f2c43a" opacity=".8"/><rect x="54" y="54" width="12" height="16" rx="3" fill="#c8342a" opacity=".7"/><rect x="34" y="80" width="40" height="3" fill="#d5dce2"/>`);
    case 'shelf': return S0('120 120', `<rect x="10" y="4" width="100" height="112" rx="3" fill="#c9a27a"/><rect x="16" y="10" width="40" height="30" fill="#5a4030"/><rect x="64" y="10" width="40" height="30" fill="#5a4030"/><rect x="16" y="46" width="40" height="30" fill="#5a4030"/><rect x="64" y="46" width="40" height="30" fill="#5a4030"/><rect x="16" y="82" width="88" height="28" fill="#5a4030"/><rect x="20" y="16" width="6" height="24" fill="#e8d23a"/><rect x="28" y="20" width="6" height="20" fill="#3d7bf0"/><rect x="36" y="14" width="5" height="26" fill="#efe6d8"/><rect x="70" y="52" width="6" height="24" fill="#e04a3a"/><rect x="78" y="56" width="6" height="20" fill="#efe6d8"/><rect x="24" y="88" width="6" height="22" fill="#6b8a3a"/><rect x="32" y="92" width="6" height="18" fill="#efe6d8"/><rect x="74" y="20" width="18" height="20" rx="2" fill="#efe6d8" transform="rotate(-8 83 30)"/>`);
    case 'cabinet': return S0('120 120', `<rect x="14" y="4" width="92" height="112" rx="4" fill="#3a3a3e"/><rect x="20" y="10" width="80" height="96" rx="2" fill="#d6e4ec" opacity=".55"/><line x1="20" y1="42" x2="100" y2="42" stroke="#fff" stroke-width="2"/><line x1="20" y1="74" x2="100" y2="74" stroke="#fff" stroke-width="2"/><circle cx="40" cy="32" r="8" fill="#f2a7b8"/><rect x="62" y="22" width="20" height="18" rx="3" fill="#e2b13c"/><path d="M34 72 q8 -18 16 0z" fill="#e8c4be"/><rect x="66" y="56" width="12" height="16" rx="6" fill="#81d8d0"/><rect x="34" y="88" width="24" height="16" rx="2" fill="#c9a27a"/><circle cx="78" cy="96" r="7" fill="#c8342a"/>`);
    case 'suitcase': return S0('120 110', `<rect x="48" y="4" width="24" height="12" rx="4" fill="none" stroke="#5a5a5e" stroke-width="4"/><rect x="24" y="14" width="72" height="84" rx="10" fill="#5d7ea8"/><line x1="44" y1="20" x2="44" y2="92" stroke="#4a6a92" stroke-width="4"/><line x1="76" y1="20" x2="76" y2="92" stroke="#4a6a92" stroke-width="4"/><rect x="50" y="40" width="20" height="14" rx="3" fill="#f2d0d8"/><circle cx="36" cy="102" r="5" fill="#2a2a2e"/><circle cx="84" cy="102" r="5" fill="#2a2a2e"/>`);
  }
  return '';
}

const MAP_SC = 0.62;
function renderMap(p) {
  const W = 760, H = 1060, SC = MAP_SC;
  const pin = (z) => { const n = zoneItems(z).length; const its = zoneItems(z); const wk = its.filter(i => i.capturedAt >= TODAY() - 6 * DAY).length;
    return `<button class="mappin" data-a="zone" data-k="${z.id}" style="position:absolute;left:${z.x * SC}px;top:${z.y * SC}px;transform:translate(-50%,-50%)">
      <div style="position:relative;width:100px;padding:8px 7px 7px;background:#fff;border-radius:18px;box-shadow:0 8px 24px rgba(0,0,0,.28)">
        ${furn(z.id, 86)}
        <div class="between" style="margin-top:6px;padding:0 2px"><span style="font-size:13px;font-weight:700">${z.name}</span><span class="t-cap" style="font-size:11px">${n}장</span></div>
        ${wk ? `<span style="position:absolute;top:-8px;right:-8px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;border-radius:99px;padding:2px 8px;box-shadow:0 2px 6px rgba(255,77,18,.4)">+${wk}</span>` : ''}
      </div><i style="display:block;width:14px;height:14px;background:#fff;transform:rotate(45deg);margin:-8px auto 0;border-radius:2px"></i></button>`; };
  const streets = `<svg width="${W * SC}" height="${H * SC}" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0">
    <rect width="${W}" height="${H}" fill="#e4ebf1"/>
    <g fill="#3a3a3e">
      <rect x="40" y="60" width="250" height="330" rx="14"/><rect x="350" y="40" width="250" height="300" rx="14"/><rect x="650" y="60" width="150" height="300" rx="14"/>
      <rect x="20" y="460" width="290" height="290" rx="14"/><rect x="370" y="400" width="300" height="270" rx="14"/>
      <rect x="40" y="820" width="220" height="230" rx="14"/><rect x="250" y="730" width="230" height="300" rx="14"/><rect x="520" y="740" width="230" height="280" rx="14"/>
    </g>
    <g fill="#4a4a4f"><rect x="60" y="80" width="90" height="120" rx="8"/><rect x="380" y="250" width="100" height="70" rx="8"/><rect x="40" y="480" width="70" height="110" rx="8"/><rect x="560" y="600" width="90" height="50" rx="8"/><rect x="60" y="960" width="120" height="70" rx="8"/></g>
    <rect x="690" y="420" width="90" height="250" rx="40" fill="#b9d8a6"/><circle cx="720" cy="470" r="14" fill="#9cc684"/><circle cx="745" cy="540" r="18" fill="#9cc684"/>
    <g stroke="#cfe3fa" stroke-width="44" fill="none" stroke-linecap="round"><path d="M-20 420 L780 380"/><path d="M320 -20 L330 1080"/><path d="M-20 790 L780 715"/><path d="M630 -20 L700 1080"/></g>
    <g stroke="#fff" stroke-width="2" stroke-dasharray="10 12" fill="none" opacity=".9"><path d="M-20 420 L780 380"/><path d="M320 -20 L330 1080"/><path d="M-20 790 L780 715"/><path d="M630 -20 L700 1080"/></g>
    <g font-family="Noto Sans KR" font-size="18" font-weight="700" fill="#6f8eb0"><text x="80" y="402" transform="rotate(-2.9 80 402)">취향로 1길</text><text x="60" y="774" transform="rotate(-5.4 60 774)">CUE로</text><text x="340" y="160" transform="rotate(89 340 160)">저장길</text><text x="672" y="220" transform="rotate(85 672 220)">잊지마길</text></g>
  </svg>`;
  return screenWrap(`<div id="mapView" style="position:absolute;inset:0;overflow:hidden;background:#e4ebf1;touch-action:none">
    <div id="mapCanvas" style="position:absolute;left:0;top:0;width:${W * SC}px;height:${H * SC}px;will-change:transform">${streets}${ZONES.map(pin).join('')}</div>
  </div>
  <div style="position:absolute;left:0;right:0;top:0;height:200px;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,.97) 55%,rgba(255,255,255,0))"></div>
  <div style="position:relative;z-index:2;pointer-events:none">${statusbar()}</div>
  <div style="position:relative;z-index:2;padding:6px 16px 0">
    <button class="row gap8" data-a="go" data-k="search" style="width:100%;height:48px;border-radius:14px;background:rgba(255,255,255,.92);backdrop-filter:blur(12px);box-shadow:0 4px 16px rgba(0,0,0,.12);padding:0 16px;text-align:left"><span class="f1 ink3" style="font-size:14px">어디에 뒀더라?</span>${ic('search', 20, 2)}</button>
    <div style="margin-top:10px">${exploreSeg('map')}</div>
    <div class="chips scrollx" style="margin:10px -16px 0;padding:0 16px">${ZONES.map(z => `<button class="chip" style="background:rgba(255,255,255,.92);box-shadow:0 2px 8px rgba(0,0,0,.1);font-weight:700;color:var(--ink)" data-a="mapFocus" data-k="${z.id}">${z.name} <span class="ink3" style="font-weight:500">${zoneItems(z).length}</span></button>`).join('')}</div>
  </div>
  <div style="flex:1"></div>
  <p style="position:relative;z-index:2;align-self:center;margin-bottom:10px;background:rgba(18,18,20,.75);color:#fff;font-size:11.5px;padding:5px 12px;border-radius:99px;pointer-events:none">끌어서 둘러보기</p>
  <div style="position:relative;z-index:2">${tabbar('map')}</div>`);
};

SCREENS.map = (p) => {
  if (p.view === 'map') return renderMap(p);
  const dev = document.getElementById('device');
  const fh = Math.max(360, (dev ? dev.clientHeight : 852) - 50 - 120 - 84 - 10);
  const bubbles = bubbleData(fh);
  return screenWrap(`${statusbar()}
  <div style="padding:6px 16px 0" class="col gap10">
    <button class="row gap8" data-a="go" data-k="search" style="width:100%;height:48px;border-radius:14px;background:var(--surface);padding:0 16px;text-align:left"><span class="f1 ink3" style="font-size:14px">어디에 뒀더라?</span>${ic('search', 20, 2)}</button>
    ${exploreSeg('bubble')}
  </div>
  <div id="bubbleField" style="position:relative;flex:1;overflow:hidden;background:radial-gradient(110% 70% at 50% 45%,#fff3ee 0%,#ffffff 72%)">
    ${bubbles.map(bubbleHTML).join('')}
    ${!bubbles.length ? '<p class="t-cap" style="position:absolute;inset:0;display:grid;place-items:center">캡처를 올리면 관심사가 생겨요</p>' : ''}
  </div>
  ${tabbar('map')}`);
};
const exploreSeg = (on) => `<div class="seg" style="padding:3px"><button class="${on === 'bubble' ? 'on' : ''}" style="height:32px" data-a="exView" data-k="bubble">관심사</button><button class="${on === 'map' ? 'on' : ''}" style="height:32px" data-a="exView" data-k="map">지도</button></div>`;
AFTER.map = (p) => { if (p.view === 'map') afterMap(p); else startBubbles(); };

let mapPos = null;
function afterMap(p) {
  const view = document.getElementById('mapView'), cv = document.getElementById('mapCanvas'); if (!view) return;
  const vw = view.clientWidth, vh = view.clientHeight, W = 760 * MAP_SC, H = 1060 * MAP_SC;
  const clamp = (x, y) => [Math.min(40, Math.max(vw - W - 40, x)), Math.min(180, Math.max(vh - H - 100, y))];
  if (!mapPos) mapPos = clamp((vw - W) / 2, 150);
  if (p.focus) { const z = ZONES.find(o => o.id === p.focus); if (z) mapPos = clamp(vw / 2 - z.x * MAP_SC, vh / 2 - z.y * MAP_SC); p.focus = null; cv.style.transition = 'transform .35s'; }
  const apply = () => { cv.style.transform = `translate(${mapPos[0]}px,${mapPos[1]}px)`; };
  apply();
  let st = null, moved = 0;
  view.addEventListener('pointerdown', e => { st = [e.clientX, e.clientY, ...mapPos]; moved = 0; cv.style.transition = 'none'; });
  view.addEventListener('pointermove', e => { if (!st) return; const dx = e.clientX - st[0], dy = e.clientY - st[1]; moved = Math.max(moved, Math.abs(dx) + Math.abs(dy)); mapPos = clamp(st[2] + dx, st[3] + dy); apply(); });
  const end = () => { st = null; };
  view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end); view.addEventListener('pointerleave', end);
  view.addEventListener('click', e => { if (moved > 8) { e.stopPropagation(); e.preventDefault(); } }, true);
};

/* 가구 안 · 무드보드 + 목록 */
const HERO_SLOTS = {
  closet: { bg: 'linear-gradient(180deg,#e7e2da,#d8d2c8)', draw: `<div style="position:absolute;left:24px;right:24px;top:14px;bottom:0;background:#cfc8bd;border-radius:6px 6px 0 0;box-shadow:inset 0 0 0 8px #e3ddd4"></div><div style="position:absolute;left:50%;top:14px;bottom:0;width:8px;margin-left:-4px;background:#e3ddd4"></div><div style="position:absolute;left:36px;right:36px;top:44px;height:4px;background:#8d867b;border-radius:2px"></div><div style="position:absolute;left:36px;right:36px;top:168px;height:4px;background:#8d867b;border-radius:2px"></div>`, slots: [[44, 48, 66, -3, 1], [100, 50, 62, 4, 1], [196, 48, 66, -2, 1], [252, 50, 62, 5, 1], [60, 172, 60, 3, 1], [120, 174, 64, -4, 1], [210, 172, 60, 2, 1], [262, 174, 58, -3, 1]] },
  vanity: { bg: 'linear-gradient(180deg,#f4ece4,#eadfd3)', draw: `<div style="position:absolute;left:50%;top:14px;width:220px;height:200px;margin-left:-110px;border-radius:50%;background:#f8f4ef;box-shadow:inset 0 0 0 10px #c9a27a"></div><div style="position:absolute;left:12px;right:12px;bottom:28px;height:22px;background:#c9a27a;border-radius:6px"></div>`, slots: [[96, 44, 62, -5], [150, 30, 62, 3], [200, 50, 60, 7], [118, 116, 58, 4], [176, 110, 60, -4], [30, 168, 56, -8], [268, 166, 56, 8], [86, 176, 50, 5], [214, 178, 50, -6]] },
  fridge: { bg: 'linear-gradient(180deg,#f1f5f7,#dfe6eb)', draw: `<div style="position:absolute;inset:10px 18px 0;background:radial-gradient(circle at 50% 30%,#ffffff,#dce4ea);border-radius:10px 10px 0 0;box-shadow:inset 0 0 0 6px #c7ced4"></div>${[96, 186].map(y => `<div style="position:absolute;left:24px;right:24px;top:${y}px;height:6px;background:rgba(150,165,178,.6);border-radius:3px"></div>`).join('')}`, slots: [[40, 22, 54, -2], [98, 20, 56, 3], [160, 24, 52, -4], [214, 20, 56, 2], [266, 26, 50, 5], [48, 112, 54, 4], [108, 110, 56, -3], [170, 114, 52, 2], [228, 110, 56, -5]] },
  shelf: { bg: 'linear-gradient(180deg,#d8b48c,#c9a27a)', draw: `${[[18, 12], [132, 12], [246, 12], [18, 136], [132, 136], [246, 136]].map(([x, y]) => `<div style="position:absolute;left:${x}px;top:${y}px;width:106px;height:116px;background:linear-gradient(180deg,#4a3426,#6a4a36);border-radius:4px;box-shadow:inset 0 6px 10px rgba(0,0,0,.35)"></div>`).join('')}`, slots: [[30, 30, 58, -4], [66, 36, 50, 6], [150, 28, 62, 2], [262, 32, 56, -3], [36, 152, 54, 5], [150, 150, 58, -5], [186, 160, 46, 4], [264, 154, 56, 2]] },
  cabinet: { bg: 'linear-gradient(180deg,#4a4a4f,#3a3a3e)', draw: `<div style="position:absolute;inset:10px 16px 0;background:rgba(214,228,236,.18);border-radius:8px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)"></div>${[124, 238].map(y => `<div style="position:absolute;left:16px;right:16px;top:${y}px;height:4px;background:rgba(255,255,255,.55)"></div>`).join('')}`, slots: [[36, 30, 64, -4], [110, 24, 66, 3], [190, 30, 62, -2], [260, 26, 60, 5], [52, 140, 62, 4], [134, 144, 60, -5], [212, 140, 64, 2]] },
  suitcase: { bg: 'linear-gradient(180deg,#dce6f2,#c7d6e8)', draw: `<div style="position:absolute;left:30px;right:30px;top:18px;bottom:-10px;background:#5d7ea8;border-radius:22px"></div><div style="position:absolute;left:44px;right:44px;top:32px;bottom:0;background:#e9eef4;border-radius:14px"></div>`, slots: [[60, 50, 70, -6], [140, 42, 72, 4], [220, 54, 66, 7], [96, 150, 64, 3], [180, 148, 66, -4]] }
};
SCREENS.zone = (p) => {
  const z = ZONES.find(o => o.id === p.z) || ZONES[0];
  const its = zoneItems(z);
  const subs = [...new Set(its.map(i => i.sub).filter(Boolean))].sort((a, b) => its.filter(i => i.sub === b).length - its.filter(i => i.sub === a).length);
  const f = p.sub || '전체';
  const shown = f === '전체' ? its : its.filter(i => i.sub === f);
  const hero = HERO_SLOTS[z.id];
  const heroItems = shown.slice().sort((a, b) => (b.opens || 0) - (a.opens || 0)).slice(0, hero.slots.length);
  const dark = z.id === 'cabinet';
  return screenWrap(`${statusbar()}
  <div class="nav" style="padding-left:12px">${backBtn()}<div class="col f1" style="margin-left:4px"><span class="t-h1" style="font-size:20px">${z.name}</span></div><span class="t-cap" style="font-size:12.5px">${its.length}장</span></div>
  <div class="scroll">
    <div style="position:relative;height:296px;background:${hero.bg};overflow:hidden">${hero.draw}
      ${heroItems.map((it, k) => { const [x, y, w, r, hang] = hero.slots[k]; return `<button data-a="detail" data-id="${it.id}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg);transform-origin:top center;z-index:2">${hang ? `<span style="display:block;width:2px;height:8px;background:#6b645a;margin:0 auto"></span>` : ''}<span style="display:block;width:${w}px;height:${Math.round(w * 1.4)}px;border-radius:6px;overflow:hidden;border:2px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,${dark ? .5 : .2})"><img src="${src(it)}" style="width:100%;height:100%;object-fit:cover;object-position:top"></span></button>`; }).join('')}
      ${!its.length ? `<p style="position:absolute;left:0;right:0;top:130px;text-align:center;font-size:13px;color:${dark ? '#fff' : 'var(--ink-2)'}">아직 비어 있어요</p>` : ''}
    </div>
    <div style="position:relative;margin-top:-22px;background:#fff;border-radius:22px 22px 0 0;padding:10px 20px 24px;min-height:420px;box-shadow:0 -4px 16px rgba(0,0,0,.06)">
      <div class="grab" style="margin-bottom:14px"></div>
      <div class="chips scrollx">${['전체', ...subs].map(s => `<button class="chip lg${s === f ? ' on' : ''}" data-a="zoneSubSel" data-k="${esc(s)}">${esc(s)}${s !== '전체' ? ' ' + its.filter(i => i.sub === s).length : ''}</button>`).join('')}</div>
      <div class="grid3" style="margin-top:16px;gap:12px 8px">${shown.map(i => { const n = dday(i); return `<div class="cell" data-a="detail" data-id="${i.id}"><div class="shot" style="aspect-ratio:100/128;border-radius:10px"><img src="${src(i)}"></div><p class="ellipsis" style="font-size:12.5px;font-weight:700;margin-top:7px">${esc(i.title)}</p><p class="t-cap" style="font-size:11px;margin-top:1px">${n != null && n >= 0 ? ddLabel(n) : md(i.capturedAt)}</p></div>`; }).join('')}</div>
    </div>
  </div>`);
};

/* 2-3 확인이 필요해요 */
SCREENS.review = (p) => {
  const list = needReview();
  if (!list.length) return screenWrap(`${statusbar()}${nav(backBtn(), '<span class="t-h2">분류 확인</span>')}<div class="scroll"><div class="body" style="align-items:center;padding-top:120px"><div style="width:64px;height:64px;border-radius:50%;background:var(--accent-soft);display:grid;place-items:center;color:var(--accent)">${ic('check', 28, 2.2)}</div><p class="t-h2">모두 정리했어요</p></div></div><div class="bottom"><button class="btn primary" data-a="tab" data-k="archive">관리로</button></div>`);
  const total = p.total || list.length;
  const idx = total - list.length + 1;
  const it = list[0];
  const sel = p.sel || it.cat;
  const sim = list.slice(1).filter(o => o.cat === it.cat || o.sub === it.sub || (o.kw || []).some(k => (it.kw || []).includes(k))).slice(0, 4);
  const simOn = p.simOn !== false;
  const chips = [sel, ...S.cats.filter(c => c !== sel)].slice(0, 5);
  return screenWrap(`${statusbar()}
  <div class="nav" style="padding-left:12px">${backBtn()}<span class="t-h2 f1" style="margin-left:4px">분류 확인</span><span style="font-size:13px;font-weight:500" class="ink3">${idx} / ${total}</span></div>
  <div class="scroll"><div class="body g16">
    <div class="row gap14" style="align-items:flex-start">
      <div data-a="detail" data-id="${it.id}">${shot(it, 120, 190, 12)}</div>
      <div class="col gap8 f1">
        <span class="t-cap" style="font-weight:500">인식 결과</span>
        <span class="t-b">${esc(it.title)}</span>
        <span class="t-cap2">${esc(it.summary)}</span>
        <div class="dots">${(it.colors || []).slice(0, 4).map(c => `<i class="dot" style="background:${c}"></i>`).join('')}</div>
        <span class="tag" style="align-self:flex-start">확신도 ${(+it.conf || 0).toFixed(2)} · 기준 0.8</span>
        ${it.error ? `<span class="t-cap acc">${esc(it.error)}</span>` : ''}
      </div>
    </div>
    <p class="t-sec">어디에 둘까요?</p>
    <div class="chips">${chips.map(c => `<button class="chip${c === sel ? ' on' : ''}" data-a="revSel" data-k="${esc(c)}">${esc(c.replace('·', ' · ').replace('  ', ' '))}</button>`).join('')}<button class="chip" data-a="newCat">+ 새 관심사</button></div>
    ${sim.length ? `<div class="card col gap10"><button class="row gap10" data-a="revSim"><span class="check${simOn ? '' : ' off'}">${simOn ? ic('check', 14, 3) : ''}</span><span style="font-size:13.5px;font-weight:500;text-align:left" class="f1">비슷한 ${sim.length}장도 함께</span></button>
      <div class="row gap6">${sim.map(o => shot(o, 44, 58, 6)).join('')}</div></div>` : ''}
    <div class="row gap8"><span class="acc">${ic('sun', 16, 2)}</span><span class="t-cap2">다음부터 ${esc(it.sub || it.title)}은 자동 분류</span></div>
  </div></div>
  <div class="bottom" style="padding-bottom:calc(30px + var(--sab))">
    <button class="btn primary" data-a="revSend" data-id="${it.id}">${esc(zoneOf(sel).name)}에 두기</button>
    <button class="btn sub" data-a="revSkip" data-id="${it.id}">나중에</button>
  </div>`);
};

/* 2-4 관심사 상세 */
SCREENS.interest = (p) => {
  const c = p.cat;
  const its = live().filter(i => i.cat === c).sort((a, b) => b.capturedAt - a.capturedAt);
  const subs = [...new Set(its.map(i => i.sub).filter(Boolean))].sort((a, b) => its.filter(i => i.sub === b).length - its.filter(i => i.sub === a).length);
  const wk = its.filter(i => i.capturedAt >= TODAY() - 6 * DAY).length;
  const f = p.sub || '전체';
  const shown = f === '전체' ? its : its.filter(i => i.sub === f);
  const collCard = (s) => {
    const xs = its.filter(i => i.sub === s);
    return `<button class="col" style="flex:none;width:136px;text-align:left;gap:6px" data-a="collection" data-k="${esc(s)}" data-c="${esc(c)}">
      <div class="row" style="height:108px;border-radius:12px;overflow:hidden;gap:2px;background:var(--surface)">
        <div style="flex:1.3;height:100%">${xs[0] ? `<img src="${src(xs[0])}" style="width:100%;height:100%;object-fit:cover;object-position:top">` : ''}</div>
        ${xs[1] ? `<div style="flex:1;height:100%"><img src="${src(xs[1])}" style="width:100%;height:100%;object-fit:cover;object-position:top"></div>` : ''}
      </div><span class="t-b" style="margin-top:2px">${esc(s)}</span><span class="t-cap" style="margin-top:-6px">${xs.length}장</span></button>`;
  };
  return screenWrap(`${statusbar()}${nav(backBtn(), '', moreBtn())}
  <div class="scroll"><div class="body g16">
    <div class="col gap4"><p class="t-h0">${esc(c)}</p><p class="t-cap">${its.length}장 · 이번 주 +${wk} · 컬렉션 ${subs.length}개</p></div>
    <div class="chips scrollx">${['전체', ...subs].map(s => `<button class="chip lg${s === f ? ' on' : ''}" data-a="intSub" data-k="${esc(s)}">${esc(s)}${s !== '전체' ? ' ' + its.filter(i => i.sub === s).length : ''}</button>`).join('')}</div>
    <p class="t-sec">컬렉션</p>
    <div class="row gap12" style="overflow-x:auto;margin:0 -20px;padding:0 20px;scrollbar-width:none;align-items:flex-start">${subs.map(collCard).join('')}</div>
    <div class="between"><p class="t-sec">최근 들어온 캡처</p><span class="t-more">최신순</span></div>
    <div class="grid3">${shown.map(i => { const n = dday(i); return `<div class="cell" data-a="detail" data-id="${i.id}"><div class="shot" style="aspect-ratio:100/128"><img src="${src(i)}"></div><p class="t-b ellipsis" style="font-size:12.5px;font-weight:700;margin-top:8px">${esc(i.title)}</p><p class="t-cap" style="margin-top:2px;font-size:11px">${n != null && n >= 0 ? `${ddLabel(n)} · 곧 쓸 것` : md(i.capturedAt)}</p></div>`; }).join('')}</div>
  </div></div>${tabbar('home')}`);
};

/* 3-1 취향 · 무드보드 */
function monthItems(off = 0) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + off); const s = startOfDay(d); d.setMonth(d.getMonth() + 1); const e = startOfDay(d); return live().filter(i => i.capturedAt >= s && i.capturedAt < e); }
function topKw(items, n = 3) { const m = {}; items.forEach(i => (i.kw || []).forEach(k => m[k] = (m[k] || 0) + 1 + (i.opens || 0) * 0.3)); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n); }
function palette(items, n = 7) {
  const buckets = [];
  items.forEach(i => (i.colors || []).forEach((c, k) => { const w = k === 0 ? 2 : 1; const rgb = hex2rgb(c); if (!rgb) return; const lum = (rgb[0] + rgb[1] + rgb[2]) / 3; if (lum > 245 || (Math.max(...rgb) - Math.min(...rgb) < 12 && lum > 200)) return; let b = buckets.find(b => dist(b.rgb, rgb) < 60); if (b) b.w += w; else buckets.push({ rgb, c, w }); }));
  return buckets.sort((a, b) => b.w - a.w).slice(0, n);
}
const hex2rgb = (h) => { const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(h || ''); return m ? [1, 2, 3].map(k => parseInt(m[k], 16)) : null; };
const dist = (a, b) => Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
const colorbar = (pal, h = 10) => { const tot = pal.reduce((s, b) => s + b.w, 0) || 1; return `<div class="colorbar" style="height:${h}px;border-radius:${h / 2}px">${pal.map(b => `<i style="background:${b.c};width:${b.w / tot * 100}%"></i>`).join('')}</div>`; };

SCREENS.taste = (p) => {
  const off = p.off || 0;
  const mi = monthItems(off);
  const base = mi.length ? mi : live();
  const kws = topKw(base).map(x => x[0]);
  const pal = palette(base);
  const f = p.cat || '전체';
  const list = (f === '전체' ? live() : live().filter(i => i.cat === f)).sort((a, b) => (b.opens || 0) - (a.opens || 0) || b.capturedAt - a.capturedAt);
  const cats = S.cats.filter(c => catCount(c));
  const mname = (() => { const d = new Date(); d.setMonth(d.getMonth() + off); return `${d.getMonth() + 1}월`; })();
  return screenWrap(`${statusbar()}<div class="scroll"><div class="body g16">
    <div class="between"><p class="t-h1">취향</p><button class="row gap4" style="font-size:13px;font-weight:500;color:var(--ink-2)" data-a="month">${mname} ${ic('down', 14, 2)}</button></div>
    <button class="card col gap10" style="text-align:left;padding:16px" data-a="go" data-k="report"><p class="t-b">이번 달 닮은 ${kws.length ? kws.map(esc).join(' · ') : '것'}</p>${colorbar(pal)}<p class="t-cap" style="font-size:11.5px">캡처 ${mi.length || base.length}장에서 뽑은 색 · ${pal[0] ? '자주 보인 색을 앞에 놓았어요' : '아직 모은 색이 없어요'}</p></button>
    <div class="chips scrollx">${['전체', ...cats].map(c => `<button class="chip lg${c === f ? ' on' : ''}" data-a="tasteCat" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div class="masonry">${list.map((i, k) => `<div class="m" data-a="detail" data-id="${i.id}" style="${k % 5 === 0 ? '' : ''}"><img src="${src(i)}" loading="lazy" style="${i.opens >= 3 ? '' : 'max-height:260px;object-fit:cover;object-position:top'}"></div>`).join('')}</div>
  </div></div>${tabbar('taste')}`);
};

/* 3-2 컬렉션 상세 */
SCREENS.collection = (p) => {
  const its = live().filter(i => i.cat === p.cat && i.sub === p.sub);
  const sel = p.sel || its.slice(0, 3).map(i => i.id);
  const kws = topKw(its, 4).map(x => x[0]);
  const others = live().filter(i => i.cat !== p.cat && (i.kw || []).some(k => kws.includes(k))).slice(0, 3);
  const fill = others.length < 3 ? live().filter(i => i.cat !== p.cat && !others.includes(i)).slice(0, 3 - others.length) : [];
  return screenWrap(`${statusbar()}${nav(backBtn(), '', moreBtn())}
  <div class="scroll"><div class="body g14">
    <div class="col gap4"><p class="t-cap" style="font-weight:500">${esc(p.cat)}</p><p class="t-h0">${esc(p.sub)}</p><p class="t-cap2" style="font-size:12.5px">${kws.length ? kws.map(esc).join('·') + ' 자주 보여요 · ' : ''}${its.length}장</p></div>
    <div class="between"><span class="acc" style="font-size:13px;font-weight:700">${sel.length}장 선택됨</span><button class="t-more" style="font-size:12.5px" data-a="collAll">전체 선택</button></div>
    <div class="grid3" style="gap:8px">${its.map(i => { const on = sel.includes(i.id); return `<button class="shot${on ? ' sel' : ''}" style="width:100%;aspect-ratio:100/128;border-radius:10px" data-a="collSel" data-id="${i.id}"><img src="${src(i)}"><span class="selmark${on ? '' : ' off'}">${on ? ic('check', 12, 3.2) : ''}</span></button>`; }).join('')}</div>
    <div class="between" style="margin-top:6px"><p class="t-sec">비슷한 분위기 이어보기</p><span class="t-more">다른 관심사에서 ›</span></div>
    <div class="grid3" style="gap:8px">${[...others, ...fill].map(i => `<div class="cell" data-a="detail" data-id="${i.id}"><div class="shot" style="width:100%;aspect-ratio:100/72;border-radius:8px"><img src="${src(i)}"></div><p class="t-cap2" style="margin-top:6px">${esc(i.cat)}</p></div>`).join('')}</div>
  </div></div>
  <div class="bottom rowb" style="border-top:1px solid var(--line);padding-top:12px"><button class="btn sub" style="width:98px;flex:none" data-a="shareSel">공유</button><button class="btn primary" data-a="newColl">새 컬렉션으로 빼기</button></div>`);
};

/* 3-3 오늘의 한 장 */
function todayPicks() {
  const k = 'cue_today_' + ymd(Date.now());
  let ids; try { ids = JSON.parse(sessionStorage.getItem(k) || localStorage.getItem(k)); } catch (e) { }
  if (!ids) {
    ids = live().filter(i => i.status === 'active').sort((a, b) => (a.lastOpened || a.capturedAt) - (b.lastOpened || b.capturedAt)).slice(0, 3).map(i => i.id);
    localStorage.setItem(k, JSON.stringify(ids));
  }
  return ids.map(byId).filter(Boolean);
}
SCREENS.today = (p) => {
  const picks = todayPicks();
  const i = p.i || 0;
  const it = picks[i];
  if (!it) return screenWrap(`${statusbar()}${nav(backBtn('back', 'x'))}<div class="scroll"><div class="body" style="align-items:center;padding-top:140px;text-align:center"><p class="t-h1">오늘의 한 장 끝!</p><p class="t-cap">내일 또 꺼내 드릴게요</p></div></div><div class="bottom"><button class="btn primary" data-a="back">닫기</button></div>`);
  const ago = Math.round((TODAY() - startOfDay(it.capturedAt)) / DAY);
  const agoTxt = ago >= 360 ? `${Math.round(ago / 365)}년 전 오늘` : ago >= 28 ? `${Math.round(ago / 30)}달 전` : `${ago}일 전`;
  const d = new Date(it.capturedAt);
  return screenWrap(`${statusbar()}<div class="nav" style="padding-left:12px">${backBtn('back', 'x')}<span class="t-cap" style="font-size:13px;font-weight:500">${i + 1} / ${picks.length}</span></div>
  <div class="scroll"><div class="body g16">
    <div class="col gap4"><p class="t-h1">오늘의 한 장</p><p class="t-cap2">${agoTxt} · ${esc(zoneOf(it.cat).name)}</p></div>
    <div class="swipe card line" id="swipeCard" style="padding:12px;border-radius:18px;box-shadow:0 4px 18px rgba(0,0,0,.06)">
      <div class="shot" style="width:100%;height:358px;border-radius:12px"><img src="${src(it)}"></div>
      <p class="t-sec" style="margin-top:14px">${esc(it.title)}</p>
      <div class="row gap6" style="margin-top:10px;flex-wrap:wrap">${(it.tags && it.tags.length ? it.tags : (it.kw || []).map(k => '#' + k)).slice(0, 3).map(t => `<span class="tag" style="font-weight:700">${esc(t.startsWith('#') ? t : '#' + t)}</span>`).join('')}</div>
      <p class="t-cap" style="margin-top:12px;font-size:11.5px">${d.getFullYear()}년 ${md(it.capturedAt)} 캡처 · ${it.opens || 0}번 봄</p>
    </div>
  </div></div>
  <div class="bottom" style="padding-bottom:calc(24px + var(--sab))"><div class="row gap10"><button class="btn sub" data-a="todayToss" data-id="${it.id}">버리기</button><button class="btn accent" data-a="todayKeep" data-id="${it.id}">킵하기</button></div><p class="t-cap" style="text-align:center;font-size:11.5px;margin-top:6px">넘기면 다음 장</p></div>`);
};
AFTER.today = () => swipeable('#swipeCard', (dir) => { const c = cur(); c.p.i = (c.p.i || 0) + 1; render(true); });

/* 3-4 월간 취향 리포트 */
SCREENS.report = () => {
  const mi = monthItems(0); const base = mi.length ? mi : live();
  const kws = topKw(base, 3); const tot = kws.reduce((s, k) => s + k[1], 0) || 1;
  const pal = palette(base);
  const subs = {}; base.forEach(i => subs[i.sub] = (subs[i.sub] || 0) + 1);
  const topSub = Object.entries(subs).sort((a, b) => b[1] - a[1])[0];
  const firstSeen = {}; live().forEach(i => { if (!firstSeen[i.sub] || i.capturedAt < firstSeen[i.sub].t) firstSeen[i.sub] = { t: i.capturedAt, i }; });
  const monStart = (() => { const d = new Date(); d.setDate(1); return startOfDay(d); })();
  const newSub = Object.entries(firstSeen).filter(([, v]) => v.t >= monStart).sort((a, b) => (subs[b[0]] || 0) - (subs[a[0]] || 0))[0];
  const most = live().slice().sort((a, b) => (b.opens || 0) - (a.opens || 0)).slice(0, 4);
  const now = new Date();
  const catOf = (s) => (live().find(i => i.sub === s) || {}).cat || '';
  return screenWrap(`${statusbar()}${nav(backBtn(), '', `<button class="ic" data-a="shareReport">${ic('share', 20, 2)}</button>`)}
  <div class="scroll"><div class="body g14">
    <div class="col gap4"><p class="acc" style="font-size:12px;font-weight:500">${now.getFullYear()}년 ${now.getMonth() + 1}월 리포트</p><p class="t-h0">${esc(S.name)}님의 ${now.getMonth() + 1}월은<br>${kws.map(k => esc(k[0])).join(' · ') || '아직 모으는 중'}</p></div>
    <div class="card col gap12" style="padding:16px"><p class="t-b" style="font-size:13px">이달의 색</p>${colorbar(pal, 18)}</div>
    <div class="card col gap10" style="padding:16px"><p class="t-b" style="font-size:13px">스타일 키워드</p>${kws.map(([k, v]) => { const pc = Math.round(v / tot * 100 * 0.91); return `<div class="row gap10"><span style="width:38px;font-size:12px" class="ink2">${esc(k)}</span><div class="f1" style="height:6px;border-radius:3px;background:#fff"><div style="width:${pc * 2}%;max-width:100%;height:100%;border-radius:3px;background:var(--accent)"></div></div><span class="t-cap" style="width:28px;text-align:right">${pc}%</span></div>`; }).join('')}</div>
    <div class="grid2">
      <div class="card col gap4" style="padding:16px"><span class="t-cap" style="font-size:11.5px">새로 생긴 관심사</span><span class="t-sec" style="font-size:16px">${esc(newSub ? newSub[0] : '-')}</span><span class="t-cap2" style="font-size:11.5px">${newSub ? `${subs[newSub[0]] || 0}장 · ${esc(catOf(newSub[0]))}` : ''}</span></div>
      <div class="card col gap4" style="padding:16px"><span class="t-cap" style="font-size:11.5px">가장 많이 모인 곳</span><span class="t-sec" style="font-size:16px">${esc(topSub ? topSub[0] : '-')}</span><span class="t-cap2" style="font-size:11.5px">${topSub ? `${topSub[1]}장 · ${esc(catOf(topSub[0]))}` : ''}</span></div>
    </div>
    <p class="t-b" style="font-size:13px;margin-top:4px">많이 다시 본 캡처</p>
    <div class="grid4">${most.map(i => `<div class="shot" style="width:100%;aspect-ratio:72/98;border-radius:8px" data-a="detail" data-id="${i.id}"><img src="${src(i)}"><span style="position:absolute;left:6px;bottom:6px;background:rgba(18,18,20,.85);color:#fff;font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:99px">${i.opens}회</span></div>`).join('')}</div>
    <button class="btn primary" style="margin-top:4px" data-a="shareReport">이미지로 저장 · 공유</button>
  </div></div>`);
};

/* 4-1 / 4-2 찾기 */
const CLUE_COLORS = ['#c9a27a', '#efe6d8', '#6e8a5c', '#2a2a2e', '#e5533a', '#b8c9e0', '#efc3be'];
function whenRanges() {
  const t = TODAY(); const d = new Date(); const monthStart = (() => { const x = new Date(); x.setDate(1); return startOfDay(x); })();
  return { '어제': [t - DAY, t], '지난주': [t - 13 * DAY, t - 6 * DAY], [`${d.getMonth() + 1}월 초`]: [monthStart, monthStart + 10 * DAY], '1년 전': [t - 380 * DAY, t - 330 * DAY] };
}
function doSearch(q, f) {
  let L = live();
  const terms = (q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length) L = L.filter(i => { const hay = [i.title, i.summary, i.ocr, i.memo, i.cat, i.sub, i.app, ...(i.kw || []), ...(i.tags || [])].join(' ').toLowerCase(); return terms.every(t => hay.includes(t)); });
  if (f.when) { const r = whenRanges()[f.when]; if (r) L = L.filter(i => i.capturedAt >= r[0] && i.capturedAt < r[1]); }
  if (f.app) L = L.filter(i => (i.app || '').includes(f.app) || (f.app === '인스타그램' && /인스타/.test(i.app)));
  if (f.screen) L = L.filter(i => i.screen === f.screen);
  if (f.color) { const c = hex2rgb(f.color); L = L.filter(i => (i.colors || []).some(x => { const r = hex2rgb(x); return r && dist(r, c) < 70; })); }
  if (f.to) L = L.filter(i => (i.shared || []).some(s => s.to === f.to));
  return L.sort((a, b) => b.capturedAt - a.capturedAt);
}
SCREENS.search = (p) => {
  const f = p.f || {}; const q = p.q || '';
  const active = q || Object.values(f).some(Boolean);
  const apps = (() => { const m = {}; live().forEach(i => { if (i.app && i.app !== '기타') m[i.app] = (m[i.app] || 0) + 1; }); const base = ['인스타그램', '네이버', '카카오톡', '쿠팡', '배달앱']; return base.concat(Object.keys(m).filter(a => !base.includes(a)).sort((a, b) => m[b] - m[a])).slice(0, 5); })();
  const searchBar = `<div class="row gap8" style="height:44px;border-radius:12px;background:var(--surface);padding:0 14px"><span class="ink3">${ic('search', 18, 2)}</span><input id="q" class="f1" style="border:0;background:none;outline:none;font-size:14px;height:100%;font-weight:${q ? 500 : 400}" placeholder="화면 속 글자, 가게 이름, 메모로 찾기" value="${esc(q)}" enterkeyhint="search">${active ? `<button class="ink3" data-a="clearSearch">${ic('x', 18, 2)}</button>` : ''}</div>`;
  if (active) {
    const res = doSearch(q, f);
    const clues = Object.entries(f).filter(([, v]) => v);
    return screenWrap(`${statusbar()}<div class="scroll"><div class="body g14" style="padding-top:8px"><div class="row gap6" style="margin-left:-8px">${backBtn()}<div class="f1">${searchBar}</div></div>
      ${clues.length ? `<div class="chips scrollx">${clues.map(([k, v]) => `<button class="chip on" data-a="clue" data-k="${k}" data-v="${esc(v)}">${k === 'color' ? `<i class="dot" style="width:12px;height:12px;background:${v}"></i> 색` : esc(v)} ${ic('x', 12, 2.4)}</button>`).join('')}</div>` : ''}
      <p class="t-cap">${res.length}장</p>
      <div class="masonry">${res.map(i => `<div class="m" data-a="found" data-id="${i.id}" style="border-radius:10px"><img src="${src(i)}" style="max-height:300px;object-fit:cover;object-position:top"></div>`).join('')}</div>
      ${!res.length ? '<p class="t-body" style="text-align:center;padding:40px 0">단서를 하나 빼 볼까요?</p>' : ''}
    </div></div>`);
  }
  const sec = (t, inner) => `<div class="col gap10"><p class="t-b" style="font-size:13.5px">${t}</p>${inner}</div>`;
  const chipRow = (k, arr) => `<div class="chips">${arr.map(v => `<button class="chip" style="padding:6px 12px;font-size:12.5px" data-a="clue" data-k="${k}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`;
  const people = [...new Set([...CONTACTS.map(c => c.n).slice(0, 3), ...live().flatMap(i => (i.shared || []).map(s => s.to))])].slice(0, 4);
  return screenWrap(`${statusbar()}<div class="scroll"><div class="body" style="gap:20px">
    <div class="row gap6" style="margin-left:-8px">${backBtn()}<p class="t-h1">찾기</p></div>${searchBar}
    ${sec('언제', chipRow('when', Object.keys(whenRanges())))}
    ${sec('어디서 캡처했나요', chipRow('app', apps))}
    ${sec('어떤 화면이었나요', chipRow('screen', ['상품', '메뉴·가격', '지도·장소', '대화', '쿠폰']))}
    ${sec('무슨 색이었나요', `<div class="row gap8">${CLUE_COLORS.map(c => `<button class="dot lg" style="background:${c}" data-a="clue" data-k="color" data-v="${c}"></button>`).join('')}</div>`)}
    ${sec('누구에게 보냈나요', `<div class="chips">${people.map(v => `<button class="chip" style="padding:6px 12px;font-size:12.5px" data-a="clue" data-k="to" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`)}
    ${sec('최근 찾은 것', `<div class="col">${S.recent.map((r, k) => `<div class="row gap10" style="height:32px"><span class="ink3">${ic('clock', 16, 2)}</span><button class="f1" style="text-align:left;font-size:13px;color:var(--ink-2)" data-a="recent" data-k="${esc(r)}">${esc(r)}</button><button class="ink3" data-a="delRecent" data-i="${k}">${ic('x', 16, 2)}</button></div>`).join('')}</div>`)}
  </div></div>`);
};
AFTER.search = () => {
  const inp = document.getElementById('q'); if (!inp) return;
  if (cur().p.focus) { inp.focus(); const v = inp.value; inp.value = ''; inp.value = v; cur().p.focus = false; }
  let tm;
  inp.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { const c = cur(); c.p.q = inp.value; c.p.focus = true; render(); }, 350); });
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const v = inp.value.trim(); if (v) { S.recent = [v, ...S.recent.filter(x => x !== v)].slice(0, 5); save(); } inp.blur(); } });
};

/* 4-4 보낸 사람으로 찾기 */
SCREENS.person = (p) => {
  const to = p.to;
  const its = live().filter(i => (i.shared || []).some(s => s.to === to));
  const groups = {};
  its.forEach(i => (i.shared || []).filter(s => s.to === to).forEach(s => { const k = ymd(s.at) + '|' + s.app; (groups[k] = groups[k] || { at: s.at, app: s.app, items: [] }).items.push(i); }));
  const gs = Object.values(groups).sort((a, b) => b.at - a.at);
  const people = [...new Set([...CONTACTS.map(c => c.n).slice(0, 3), ...live().flatMap(i => (i.shared || []).map(s => s.to))])];
  return screenWrap(`${statusbar()}<div class="nav" style="padding-left:12px">${backBtn()}<span class="t-h2 f1" style="margin-left:4px;font-size:17px">보낸 캡처</span></div>
  <div class="scroll"><div class="body g16">
    <div class="row gap14"><div style="width:56px;height:56px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center">${ic('user', 24, 2)}</div><div class="col gap2"><span style="font-size:17px;font-weight:700">${esc(to)}에게 보낸 캡처</span><span class="t-cap2">${its.length}장${gs[0] ? ' · 마지막 ' + md(gs[0].at) : ''}</span></div></div>
    <div class="chips">${people.map(v => `<button class="chip lg${v === to ? ' on' : ''}" data-a="person" data-k="${esc(v)}" data-r="1">${esc(v)}</button>`).join('')}</div>
    ${gs.map(g => `<div class="col gap10"><div class="between"><span class="t-sec">${md(g.at)} · ${esc(g.app)}</span><span class="t-cap" style="font-size:12.5px">${g.items.length}장</span></div><div class="grid4" style="gap:8px">${g.items.map(i => `<div class="shot" style="width:100%;aspect-ratio:80/100;border-radius:6px" data-a="detail" data-id="${i.id}"><img src="${src(i)}"></div>`).join('')}</div></div>`).join('') || '<p class="t-body" style="padding:24px 0">아직 보낸 캡처가 없어요</p>'}
    <div class="row gap8" style="align-items:flex-start;margin-top:4px"><span class="ink3" style="margin-top:1px">${ic('alert', 16, 2)}</span><span class="t-cap" style="font-size:12px;line-height:1.55">CUE!에서 공유한 캡처만 사람으로 찾을 수 있어요. 다른 앱에서 보낸 건 보관함에서 '보냈어요'로 표시해 주세요.</span></div>
  </div></div>`);
};

/* 4-3 / 7-1 스크린샷 상세 */
SCREENS.detail = (p) => {
  const it = byId(p.id); if (!it) return SCREENS.home({});
  const q = (p.q || '').trim();
  const found = q || p.fromSearch;
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const box = terms.length ? (it.boxes || []).find(b => terms.some(t => (b.t || '').toLowerCase().includes(t))) : null;
  const mark = (s) => { let o = esc(s); terms.forEach(t => { o = o.replace(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`); }); return o; };
  const sameDay = live().filter(i => i.id !== it.id && startOfDay(i.capturedAt) === startOfDay(it.capturedAt)).slice(0, 4);
  const sameDayFill = sameDay.length ? sameDay : live().filter(i => i.id !== it.id && Math.abs(i.capturedAt - it.capturedAt) < 3 * DAY).slice(0, 4);
  const d = new Date(it.capturedAt);
  const last = (it.shared || []).slice(-1)[0];
  const h = found ? 268 : 330;
  return screenWrap(`${statusbar()}${nav(backBtn(), '', moreBtn('detailMore'))}
  <div class="scroll"><div class="body g14" style="gap:16px">
    <div style="height:${h}px;border-radius:16px;background:var(--surface);display:flex;justify-content:center;overflow:hidden" data-a="viewer" data-id="${it.id}">
      <div style="position:relative;height:100%;display:inline-block"><img src="${src(it)}" style="height:${found ? '100%' : 'auto'};${found ? '' : `width:${Math.round(h * 0.47)}px;`}max-width:none;display:block">
      ${box ? `<div class="hl" style="top:${box.b[0] / 10}%;left:${box.b[1] / 10}%;height:${(box.b[2] - box.b[0]) / 10}%;width:${(box.b[3] - box.b[1]) / 10}%"></div><span class="hl-badge" style="top:${(box.b[0] + box.b[2]) / 20}%;left:${box.b[1] / 10}%">찾은 위치</span>` : ''}</div>
    </div>
    <div class="col gap6">
      <p style="font-size:17px;font-weight:700;line-height:1.45">${esc(it.title)}</p>
      ${found ? `<p class="t-cap2" style="font-size:12.5px">${esc(it.cat)} › ${esc(it.sub)} · ${md(it.capturedAt)} ${timeOf(it.capturedAt)} · ${esc(it.app)}</p>` : `<div class="row gap6" style="flex-wrap:wrap"><span class="tag acc">${esc(it.cat)} › ${esc(it.sub)}</span>${(it.kw || []).slice(0, 1).map(k => `<span class="tag" style="font-weight:700">${esc(it.sub === k ? k : (it.kw[0]))}</span>`).join('')}</div><p class="t-cap" style="font-size:12.5px">${md(it.capturedAt)} ${timeOf(it.capturedAt)} · ${esc(it.app)}</p>`}
    </div>
    <div class="actions">
      <button class="act${found ? '' : ' on'}" data-a="share" data-id="${it.id}">${ic('share', 22, 1.8)}공유</button>
      <button class="act" data-a="calbak" data-id="${it.id}">${ic('cal', 22, 1.8)}캘박</button>
      <button class="act" data-a="move" data-id="${it.id}">${ic('folder', 22, 1.8)}옮기기</button>
      <button class="act${it.status === 'done' ? ' on' : ''}" data-a="markDone" data-id="${it.id}">${ic('ccheck', 22, 1.8)}다 썼어요</button>
    </div>
    ${found ? `<div class="card" style="padding:14px 16px"><p class="t-cap" style="font-size:12px">화면 속 글자</p><p style="font-size:13px;line-height:1.6;margin-top:6px;color:var(--ink-2)">${mark((it.ocr || '').slice(0, 160)) || '<span class="ink3">읽은 글자가 없어요</span>'}</p></div>
      <p class="t-sec">같은 날 캡처</p><div class="grid4">${sameDayFill.map(i => `<div class="shot" style="width:100%;aspect-ratio:74/90;border-radius:6px" data-a="detail" data-id="${i.id}"><img src="${src(i)}"></div>`).join('')}</div>`
      : `<button class="row gap10" style="height:44px;border-radius:12px;background:var(--surface);padding:0 16px;text-align:left" data-a="memo" data-id="${it.id}"><span class="ink2">${ic('pencil', 16, 2)}</span><span style="font-size:13px;${it.memo ? 'font-weight:500' : 'color:var(--ink-3)'}">${esc(it.memo || '메모 남기기')}</span></button>
      <div class="row gap8 ink3" style="font-size:12.5px">${ic('send', 16, 2)}<span>공유 기록 · ${last ? `${md(last.at)} ${esc(last.to ? last.to + ' · ' : '')}${esc(last.app)}` : '없음어요'}</span></div>`}
  </div></div>`);
};
AFTER.detail = (p) => { const it = byId(p.id); if (it && !p._counted) { p._counted = true; it.opens = (it.opens || 0) + 1; it.lastOpened = Date.now(); save(); } };

/* 5-1 캘박 제안 */
SCREENS.calSuggest = (p) => {
  const it = byId(p.id); if (!it || !it.deadline) return SCREENS.home({});
  const n = dday(it);
  const rem = p.rem || ['당일 아침 9시', '하루 전'];
  const t1 = p.autoDone !== false, t2 = !!p.device;
  return screenWrap(`<div style="position:absolute;inset:0;background:#1c1c1e"><img src="${src(it)}" style="width:100%;height:70%;object-fit:cover;object-position:top;opacity:.9"></div>
  <div style="position:relative;z-index:1">${statusbar(true)}</div>
  <div class="sheet" style="animation:none;padding-top:10px"><div class="grab"></div>
    <div class="row gap12">${shot(it, 40, 52, 6)}<div class="col gap2 f1"><span class="acc" style="font-size:12px;font-weight:500">기한 발견</span><span class="t-h2" style="font-size:17px">${esc(it.deadline.label || it.title)}</span><span class="t-cap2" style="font-size:12px">${mdw(parseYmd(it.deadline.date))} ${it.deadline.time ? (it.deadline.time === '23:59' ? '23:59까지' : ampm(it.deadline.time)) : ''} · ${ddLabel(n)}</span></div></div>
    <p class="t-b" style="margin-top:20px">알림</p>
    <div class="chips" style="margin-top:10px">${['당일 아침 9시', '하루 전', '1시간 전'].map(r => `<button class="chip lg${rem.includes(r) ? ' on' : ''}" data-a="remSel" data-k="${r}">${r}</button>`).join('')}</div>
    <div class="card col" style="margin-top:16px;gap:14px">
      <button class="between" style="text-align:left" data-a="calTog" data-k="autoDone"><div class="col gap2"><span style="font-size:13px;font-weight:500">기한 지나면 '다 쓴 것'으로</span></div><span class="toggle${t1 ? ' on' : ''}"></span></button>
      <button class="between" style="text-align:left" data-a="calTog" data-k="device"><div class="col gap2"><span style="font-size:13px;font-weight:500">기기 캘린더에도 추가</span></div><span class="toggle${t2 ? ' on' : ''}"></span></button>
    </div>
    <div class="row gap8" style="margin-top:16px"><button class="btn sub" style="flex:0 0 107px" data-a="back">나중에</button><button class="btn accent" data-a="calSave" data-id="${it.id}">캘박하기</button></div>
  </div>`, '');
};

/* 5-2 캘린더 */
SCREENS.calendar = (p) => {
  const mode = p.mode || 'dl';
  const base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + (p.off || 0));
  const y = base.getFullYear(), m = base.getMonth();
  const first = new Date(y, m, 1).getDay(); const days = new Date(y, m + 1, 0).getDate();
  const L = live();
  const dlItems = L.filter(i => i.deadline);
  const upcoming = dlItems.filter(i => dday(i) >= 0 && i.status !== 'done').sort((a, b) => dday(a) - dday(b));
  const selT = p.sel || (upcoming[0] ? parseYmd(upcoming[0].deadline.date) : TODAY());
  const dayItems = (t) => mode === 'dl' ? dlItems.filter(i => parseYmd(i.deadline.date) === t) : L.filter(i => startOfDay(i.capturedAt) === t);
  let cells = ''; for (let k = 0; k < first; k++) cells += '<div></div>';
  for (let d = 1; d <= days; d++) {
    const t = new Date(y, m, d).getTime(); const its = dayItems(t); const isSel = t === selT, isToday = t === TODAY();
    const dot = its.length ? (mode === 'dl' ? (t >= TODAY() ? 'var(--accent)' : 'var(--ink-3)') : 'var(--ink-3)') : '';
    const sun = new Date(t).getDay() === 0;
    cells += `<button data-a="calDay" data-t="${t}" style="height:46px;display:flex;flex-direction:column;align-items:center;gap:4px;padding-top:2px"><span style="width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;${isSel ? 'background:var(--ink);color:#fff;font-weight:700' : isToday ? 'box-shadow:inset 0 0 0 1.5px var(--accent);font-weight:700' : ''};${!isSel && sun ? 'color:var(--accent)' : (!isSel && !isToday ? 'color:var(--ink-2)' : '')}">${d}</span>${dot ? `<i style="width:4px;height:4px;border-radius:50%;background:${dot}"></i>` : ''}</button>`;
  }
  const sel = dayItems(selT);
  const rel = Math.round((selT - TODAY()) / DAY);
  return screenWrap(`${statusbar()}<div class="scroll"><div class="body g16">
    <p class="t-h1">캘린더</p>
    <div class="seg"><button class="${mode === 'dl' ? 'on' : ''}" data-a="calMode" data-k="dl">기한</button><button class="${mode === 'cap' ? 'on' : ''}" data-a="calMode" data-k="cap">캡처한 날</button></div>
    ${mode === 'dl' && upcoming.length ? `<p class="t-sec" style="margin-bottom:-6px">다가오는 일정</p><div class="row gap8" style="overflow-x:auto;margin:0 -20px;padding:0 20px;scrollbar-width:none">${upcoming.map((i, k) => `<button class="row gap8" style="flex:none;padding:8px 10px;border-radius:12px;background:${k === 0 ? 'var(--accent-soft)' : 'var(--surface)'}" data-a="coupon" data-id="${i.id}">${shot(i, 26, 34, 4)}<div class="col" style="text-align:left"><span style="font-size:10.5px;font-weight:700" class="${k === 0 ? 'acc' : ''}">${ddLabel(dday(i))}</span><span style="font-size:12px;font-weight:500">${esc((i.deadline.label || i.title).slice(0, 6))}</span></div></button>`).join('')}</div>` : ''}
    <div class="between"><p class="t-sec" style="font-size:16px">${y}년 ${m + 1}월</p><div class="row gap12"><button data-a="calOff" data-k="-1" class="ink2">${ic('left', 20, 2)}</button><button data-a="calOff" data-k="1">${ic('right', 20, 2)}</button></div></div>
    <div><div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11.5px;color:var(--ink-3);margin-bottom:6px">${WD.map((w, k) => `<span style="${k === 0 ? 'color:var(--accent)' : ''}">${w}</span>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr)">${cells}</div></div>
    <p class="t-b">${mdw(selT)}${Math.abs(rel) <= 2 ? ' · ' + relDay(rel) : ''}</p>
    <div class="col gap12">${sel.length ? (mode === 'dl' ? sel.map(i => { const n = dday(i); return `<button class="row gap12" style="text-align:left" data-a="coupon" data-id="${i.id}">${shot(i, 40, 52, 8)}<div class="col f1"><span class="t-b">${esc(i.deadline.label || i.title)}</span><span class="t-cap2">${i.deadline.time ? (i.deadline.time === '23:59' ? '23:59까지' : ampm(i.deadline.time)) : '종일'} · ${esc(i.cat)} · ${(i.calbak && i.calbak.rem || ['당일 아침'])[0].replace(' 9시', '')} 알림</span></div><span class="pill ${n <= 1 ? 'solid' : 'soft'}">${ddLabel(n)}</span></button>`; }).join('') : `<div class="grid4">${sel.map(i => `<div class="shot" style="width:100%;aspect-ratio:3/4;border-radius:6px" data-a="detail" data-id="${i.id}"><img src="${src(i)}"></div>`).join('')}</div>`) : '<p class="t-cap">이날은 비어 있어요</p>'}</div>
  </div></div>${tabbar('calendar')}`);
};

/* 5-3 잠금화면 알림 */
SCREENS.lock = () => {
  const up = live().filter(i => i.deadline && dday(i) >= 0 && i.status !== 'done').sort((a, b) => dday(a) - dday(b)).slice(0, 3);
  const d = new Date();
  return screenWrap(`${statusbar(true)}<div class="scroll" style="display:flex;flex-direction:column">
    <div style="text-align:center;margin-top:44px"><p style="font-size:17px;font-weight:500">${md(d)} ${WD[d.getDay()]}요일</p><p style="font-size:86px;font-weight:600;line-height:1.1;letter-spacing:-2px">9:00</p></div>
    <div class="col gap8" style="margin-top:auto;padding:0 10px 16px">${up.map((i, k) => { const n = dday(i); const head = n === 0 ? `오늘 ${i.deadline.time === '23:59' ? '자정' : ampm(i.deadline.time)}까지` : n === 1 ? `내일 ${ampm(i.deadline.time) || ''}` : `${ddLabel(n)}`; return `<button class="notif" data-a="coupon" data-id="${i.id}"><span class="appic">C!</span><div class="col f1 gap2"><div class="between"><span style="font-size:12px">CUE!</span><span class="t-cap" style="font-size:11.5px">${k === 0 ? '지금' : '어제'}</span></div><span style="font-size:13.5px;font-weight:700">${esc(head)} · ${esc(i.deadline.label || i.title)}</span><span style="font-size:12.5px;line-height:1.45;color:var(--ink-2)">${i.deadline.kind === '쿠폰' ? '캡처해 둔 쿠폰, 기한 안에 쓰면 돼요. 눌러서 바로 보여주기' : esc(i.summary)}</span></div>${shot(i, 36, 48, 4)}</button>`; }).join('') || '<p style="text-align:center;opacity:.7;font-size:13px">다가오는 기한이 없어요</p>'}</div>
    <div style="height:5px;width:134px;border-radius:3px;background:#fff;margin:6px auto calc(10px + var(--sab))" data-a="back"></div>
  </div>`, 'lock');
};

/* 5-4 알림에서 연 쿠폰 */
SCREENS.coupon = (p) => {
  const it = byId(p.id); if (!it) return SCREENS.home({});
  const n = dday(it);
  return screenWrap(`${statusbar()}<div class="nav" style="padding-left:12px">${backBtn('back', 'x')}${moreBtn('detailOpen')}</div>
  <div class="scroll"><div class="body g16">
    ${it.deadline ? `<div class="row gap8" style="background:var(--accent-soft);border-radius:12px;padding:10px 12px"><span class="pill solid">${ddLabel(n)}</span><span class="t-b" style="font-size:13px">${n === 0 ? '오늘' : mdw(parseYmd(it.deadline.date))} ${it.deadline.time || ''}${it.deadline.time === '23:59' || !it.deadline.time ? '까지' : ''} · ${esc(it.deadline.label || it.title)}</span></div>` : ''}
    <div style="height:376px;border-radius:16px;background:var(--surface);display:flex;justify-content:center;overflow:hidden;filter:brightness(1.04)"><img src="${src(it)}" style="height:100%;width:auto"></div>
    <div class="row gap6 ink3" style="font-size:12px">${ic('sun', 16, 2)}<span>화면 밝기 최대</span></div>
  </div></div>
  <div class="bottom" style="padding-bottom:calc(30px + var(--sab))"><button class="btn primary" data-a="couponDone" data-id="${it.id}">다 썼어요</button><button class="btn sub" data-a="postpone" data-id="${it.id}">하루 미루기</button></div>`);
};

/* 관리 탭 */
function cleanGroups() {
  const L = live().filter(i => i.status !== 'kept' && i.status !== 'done');
  const shared = L.filter(i => (i.shared || []).length && (i.lastOpened || 0) <= Math.max(...i.shared.map(s => s.at)) + 60000);
  const expired = L.filter(i => i.deadline && dday(i) < 0 && !shared.includes(i));
  const old = L.filter(i => (Date.now() - (i.lastOpened || i.capturedAt)) > 30 * DAY && !shared.includes(i) && !expired.includes(i));
  return { shared, expired, old };
}
SCREENS.archive = () => {
  const L = live();
  const soonL = L.filter(i => i.deadline && dday(i) >= 0 && i.status !== 'done');
  const keptL = L.filter(i => i.status === 'kept');
  const doneL = L.filter(i => i.status === 'done');
  const rv = needReview();
  const g = cleanGroups(); const tot = g.shared.length + g.expired.length + g.old.length;
  const thumbs = [...g.shared, ...g.expired, ...g.old].slice(0, 5);
  const ask = L.filter(i => !(i.shared || []).length && (i.screen === '대화' || i.screen === '기사') && !i.askDismissed && i.status === 'active').sort((a, b) => b.capturedAt - a.capturedAt)[0];
  const stat = (list, l, k, accent) => `<button class="col" style="flex:none;width:136px;height:158px;border-radius:18px;padding:14px;text-align:left;background:${accent ? 'var(--accent-soft)' : 'var(--surface)'};gap:10px" data-a="statList" data-k="${k}">
    <div class="between" style="width:100%"><span style="font-size:13px;font-weight:700" class="${accent ? 'acc' : 'ink2'}">${l}</span><span style="font-size:13px;font-weight:700">${list.length}</span></div>
    <div class="row" style="gap:0;margin-top:auto">${list.slice(0, 3).map((i, n) => `<div style="margin-left:${n ? -14 : 0}px;transform:rotate(${[-4, 2, 6][n]}deg)">${shot(i, 44, 60, 6, 'style="border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.1)"')}</div>`).join('') || '<span class="t-cap" style="font-size:11.5px">비어 있어요</span>'}</div></button>`;
  const row = (l, s, n, k) => `<button class="row gap8" style="padding:8px 0;text-align:left" data-a="pickDel" data-k="${k}"><div class="col f1"><span class="t-b" style="font-size:14px">${l}</span><span class="t-cap" style="font-size:11.5px">${s}</span></div><span style="font-size:14px;font-weight:700">${n}장</span><span class="ink3">${ic('right', 16, 2)}</span></button>`;
  return screenWrap(`${statusbar()}<div class="scroll"><div class="body g16">
    <div class="between"><p class="t-h1" style="font-size:22px">관리</p><button class="ink2" data-a="go" data-k="settings" aria-label="설정">${ic('gear', 22, 1.8)}</button></div>
    <div class="row gap8" style="overflow-x:auto;margin:0 -20px;padding:0 20px;scrollbar-width:none">${stat(soonL, '곧 쓸 것', 'soon', true)}${stat(keptL, '간직', 'kept')}${stat(doneL, '다 쓴 것', 'done')}</div>
    ${rv.length ? `<div class="card row gap12" style="padding:12px 14px">${shot(rv[0], 36, 48, 6)}<div class="col f1 gap2"><span class="t-b">분류 확인 ${rv.length}장</span><span class="t-cap" style="font-size:11.5px">AI가 헷갈린 캡처</span></div><button class="chip on" data-a="go" data-k="review">확인</button></div>` : ''}
  </div>
  <div style="height:8px;background:var(--surface)"></div>
  <div class="body g14" style="padding-top:20px">
    <div class="between"><p class="t-h2" style="font-size:17px">정리 제안</p><span class="acc" style="font-size:14px;font-weight:700">${tot}장</span></div>
    ${thumbs.length ? `<div class="row" style="gap:0">${thumbs.map((i, k) => `<div style="margin-left:${k ? -10 : 0}px;z-index:${10 - k}">${shot(i, 56, 76, 8, 'style="border:2px solid #fff"')}</div>`).join('')}</div>` : ''}
    <div class="col">${row('공유 완료', '보낸 뒤 안 봄', g.shared.length, 'shared')}${row('기한 지남', '쿠폰·예약 날짜 지남', g.expired.length, 'expired')}${row('오래 안 봄', '한 달 넘게 안 봄', g.old.length, 'old')}</div>
    <div class="row gap8"><button class="btn sub" data-a="oneByOne">한 장씩 보기</button><button class="btn primary" data-a="pickDel" data-k="all">골라서 정리</button></div>
    ${ask ? `<div class="card col gap12" style="padding:14px 16px;margin-top:6px">
      <div class="row gap12">${shot(ask, 36, 48, 4)}<div class="col f1 gap2"><span class="t-b">이거 보냈어요?</span><span class="t-cap2" style="font-size:11.5px">캡처 직후 카카오톡 열림</span></div></div>
      <div class="row gap8"><button class="chip lg on" data-a="askYes" data-id="${ask.id}">${CONTACTS[0].n}에게 보냄</button><button class="chip lg" style="background:none" data-a="askOther" data-id="${ask.id}">다른 사람</button><button class="chip lg" style="background:none" data-a="askNo" data-id="${ask.id}">아니요</button></div>
    </div>` : ''}
  </div></div>${tabbar('archive')}`);
};

/* 상태별 목록 (곧 쓸 것/간직/다 쓴 것) */
SCREENS.list = (p) => {
  const L = live();
  const its = p.k === 'soon' ? L.filter(i => i.deadline && dday(i) >= 0 && i.status !== 'done') : L.filter(i => i.status === p.k);
  const title = { soon: '곧 쓸 것', kept: '간직', done: '다 쓴 것' }[p.k];
  return screenWrap(`${statusbar()}<div class="nav" style="padding-left:12px">${backBtn()}<span class="t-h2 f1" style="margin-left:4px">${title} · ${its.length}장</span></div>
  <div class="scroll"><div class="body"><div class="grid3">${its.map(i => `<div class="cell" data-a="detail" data-id="${i.id}"><div class="shot"><img src="${src(i)}"></div><p class="t-cap2 ellipsis">${esc(i.title)}</p></div>`).join('') || '<p class="t-cap">아직 없어요</p>'}</div></div></div>`);
};

/* 6-2 한 장씩 보기 */
SCREENS.oneByOne = (p) => {
  const ids = p.ids; const i = p.i || 0; const it = byId(ids[i]);
  if (!it) { return SCREENS.archive({}); }
  const label = p.labels[ids[i]];
  const never = (it.opens || 0) === 0;
  return screenWrap(`${statusbar()}<div class="nav" style="padding-left:12px">${backBtn('back', 'x')}<span class="t-cap" style="font-size:12.5px;font-weight:500">${i + 1} / ${ids.length} · ${label}</span></div>
  <div class="scroll"><div class="body" style="gap:22px;padding-top:12px">
    <div class="swipe card line" id="swipeCard" style="padding:0;border-radius:18px;overflow:hidden;box-shadow:0 6px 22px rgba(0,0,0,.08);border:0">
      <div style="height:410px;overflow:hidden;background:var(--surface)"><img src="${src(it)}" style="width:100%"></div>
      <div style="padding:14px 14px 16px"><p class="t-sec">${esc(it.title)}</p><p class="t-cap" style="font-size:11.5px;margin-top:6px">${md(it.capturedAt)} 캡처 · ${esc(zoneOf(it.cat).name)} · ${never ? '안 열어봄' : `마지막 ${md(it.lastOpened)}`}</p></div>
    </div>
    <div class="row" style="justify-content:center;gap:44px">
      <button class="col" style="align-items:center;gap:8px;font-size:12px;font-weight:500" data-a="obDel"><span class="round-btn" style="background:#fff">${ic('trash', 22, 1.8)}</span>정리</button>
      <button class="col" style="align-items:center;gap:8px;font-size:12px;font-weight:500" data-a="obKeep"><span class="round-btn" style="background:var(--accent);color:#fff">${ic('heart', 22, 2)}</span>간직</button>
    </div>
    <p class="t-cap" style="text-align:center;font-size:11px;margin-top:-8px">← 정리 · 간직 →</p>
  </div></div>`);
};
AFTER.oneByOne = () => swipeable('#swipeCard', (dir) => act(dir < 0 ? 'obDel' : 'obKeep', {}));

/* 6-3 골라서 비우기 */
SCREENS.pickDel = (p) => {
  const g = cleanGroups();
  const map = { shared: ['공유 완료', g.shared], expired: ['기한 지남', g.expired], old: ['오래 안 봄', g.old], all: ['비울 후보', [...g.shared, ...g.expired, ...g.old]] };
  const [label, its] = map[p.k] || map.all;
  const sel = p.sel || its.slice(0, Math.min(6, its.length)).map(i => i.id);
  return screenWrap(`${statusbar()}<div class="nav" style="padding-left:12px">${backBtn()}<span class="t-h2 f1" style="margin-left:4px">${label} · ${its.length}장</span><button class="t-more" style="font-size:13px" data-a="pdAll">전체 선택</button></div>
  <div class="scroll"><div class="body g14">
    <span class="acc" style="font-size:13px;font-weight:700">${sel.length}장 선택됨</span>
    <div class="grid3" style="gap:8px">${its.map(i => { const on = sel.includes(i.id); return `<button class="shot${on ? ' sel' : ''}" style="width:100%;aspect-ratio:100/134;border-radius:10px" data-a="pdSel" data-id="${i.id}"><img src="${src(i)}"><span class="selmark${on ? '' : ' off'}">${on ? ic('check', 12, 3.2) : ''}</span></button>`; }).join('')}</div>
  </div></div>
  <div class="bottom" style="border-top:1px solid var(--line);padding-top:12px"><button class="btn primary" data-a="pdGo" ${sel.length ? '' : 'disabled style="opacity:.4"'}>${sel.length}장 정리</button></div>`);
};

/* 6-4 정리 완료 */
SCREENS.cleared = (p) => {
  const n = p.ids.length; const bytes = p.ids.map(byId).reduce((s, i) => s + (i && i.size || 2500000), 0);
  const gb = bytes / 1e9; const sizeTxt = gb >= 1 ? gb.toFixed(1) + 'GB' : Math.round(bytes / 1e6) + 'MB';
  const t = p.tally || {};
  return screenWrap(`${statusbar()}<div class="scroll"><div class="body" style="align-items:center;text-align:center;padding-top:96px;gap:0">
    <div style="width:64px;height:64px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center">${ic('check', 28, 2.2)}</div>
    <p class="t-h0" style="margin-top:28px">${n}장 정리 완료</p>
    <p class="t-body" style="font-size:12.5px;margin-top:14px;line-height:1.6">${sizeTxt} 확보<br>'최근 삭제된 항목'에 30일 보관</p>
    <div class="card col" style="width:100%;margin-top:28px;gap:12px;padding:16px">${[['공유 완료', t.shared], ['기한 지남', t.expired], ['오래 안 봄', t.old], ['간직으로 옮김', t.kept]].filter(x => x[1]).map(([a, b]) => `<div class="between" style="font-size:12.5px"><span class="ink2">${a}</span><span style="font-weight:700">${b}장</span></div>`).join('') || `<div class="between" style="font-size:12.5px"><span class="ink2">비운 캡처</span><span style="font-weight:700">${n}장</span></div>`}</div>
  </div></div>
  <div class="bottom" style="padding-bottom:calc(30px + var(--sab))"><button class="btn primary" data-a="tab" data-k="archive">관리로</button><button class="btn sub" data-a="undoClear">되돌리기</button></div>`);
};

/* 1-3 Android · 캡처 직후 알림 / 1-4 iOS · 공유 시트 (시연용) */
SCREENS.android = (p) => {
  const it = byId(p.id);
  return screenWrap(`<div style="position:absolute;inset:0;background:#fff">${it ? `<img src="${src(it)}" style="width:100%;height:100%;object-fit:cover;object-position:top">` : ''}</div>
  <span style="position:absolute;left:20px;top:56px;background:var(--ink);color:#fff;font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px;z-index:2">Android</span>
  <button style="position:absolute;right:16px;top:52px;z-index:2;width:32px;height:32px;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;display:grid;place-items:center" data-a="back">${ic('x', 18, 2)}</button>
  <div style="position:absolute;left:14px;right:14px;bottom:calc(64px + var(--sab));z-index:2;background:rgba(18,18,20,.95);color:#fff;border-radius:14px;padding:10px 14px;display:flex;align-items:center;gap:12px">
    ${it && !it.pending ? `${shot(it, 36, 46, 6)}<div class="col f1 gap2"><span style="font-size:13px;font-weight:700">${esc(zoneOf(it.cat).name)} › ${esc(it.sub)}</span><span style="font-size:11.5px;opacity:.7">비슷한 캡처 ${Math.max(0, live().filter(i => i.sub === it.sub).length - 1)}장과 같은 묶음</span></div><button style="color:#ff6b3d;font-size:13px;font-weight:700" data-a="move" data-id="${it.id}">바꾸기</button>` : `<span class="spin"></span><span style="font-size:13px">읽는 중…</span>`}
  </div>`);
};
SCREENS.iosShare = (p) => {
  const it = byId(p.id);
  const ready = it && !it.pending;
  return screenWrap(`<div style="position:absolute;inset:0;background:#2a2a2c">${it ? `<img src="${src(it)}" style="width:100%;height:62%;object-fit:cover;object-position:top;opacity:.85">` : ''}</div>
  <div style="position:relative;z-index:1">${statusbar(true)}</div>
  <span style="position:absolute;left:20px;top:56px;background:var(--ink);color:#fff;font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px;z-index:2">iOS</span>
  <div class="sheet" style="animation:up .3s;padding:10px 16px calc(20px + var(--sab))"><div class="grab"></div>
    <div class="between" style="padding:4px 4px 12px"><span class="t-logo" style="font-size:17px">CUE!</span><button style="font-size:14px;font-weight:700" data-a="tab" data-k="home">완료</button></div>
    ${ready ? `<div class="card row gap12" style="padding:10px 14px">${shot(it, 40, 52, 6)}<div class="col f1 gap2"><span style="font-size:13px;font-weight:700">${esc(zoneOf(it.cat).name)} › ${esc(it.sub)}</span><span class="t-cap2" style="font-size:11.5px">정리 완료 · 비슷한 ${Math.max(0, live().filter(i => i.sub === it.sub).length - 1)}장</span></div><button class="acc" style="font-size:13px;font-weight:700" data-a="move" data-id="${it.id}">바꾸기</button></div>
    ${it.deadline ? `<div class="card soft col gap10" style="margin-top:10px;padding:14px"><span class="acc" style="font-size:11.5px;font-weight:500">날짜 발견</span><span class="t-b">${mdw(parseYmd(it.deadline.date))}${it.deadline.time ? ' ' + it.deadline.time : ''} · ${esc(it.deadline.label || it.title)}</span><div class="row gap8"><button class="btn" style="background:#fff;height:44px" data-a="tab" data-k="home">나중에</button><button class="btn accent" style="height:44px" data-a="calSuggest" data-id="${it.id}">캘박하기</button></div></div>` : ''}`
      : `<div class="card row gap12" style="padding:16px 14px"><span class="spin"></span><span style="font-size:13px" class="ink2">읽는 중…</span></div>`}
    <p class="t-cap" style="font-size:11px;margin:14px 4px 0">나머지 캡처는 앱을 열 때 정리돼요</p>
  </div>`);
};

/* 설정 · 시연 */
SCREENS.settings = () => {
  const s = CueAI.settings(); const prov = s.provider || 'gemini';
  const key = prov === 'openai' ? (s.openaiKey || '') : (s.geminiKey || '');
  const scen = [['1-1 온보딩부터 다시', 'restartOnb'], ['1-3 Android 캡처 직후 알림 (사진 1장 고르기)', 'demoAndroid'], ['1-4 iOS 공유 시트 (사진 1장 고르기)', 'demoIos'], ['분류 확인', 'go:review'], ['3-3 오늘의 한 장', 'go:today'], ['3-4 월간 취향 리포트', 'go:report'], ['5-3 잠금화면 알림', 'go:lock'], ['정리 · 한 장씩 보기', 'oneByOne']];
  return screenWrap(`${statusbar()}<div class="nav" style="padding-left:12px">${backBtn()}<span class="t-h2 f1" style="margin-left:4px">설정</span></div>
  <div class="scroll"><div class="body" style="gap:22px">
    <div class="col gap10"><p class="t-sec">새 캡처 가져오기</p><button class="btn primary" data-a="upload">사진 고르기 (여러 장)</button></div>
    <div class="field"><label>이름 (홈 인사말)</label><input class="input" id="setName" value="${esc(S.name)}"></div>
    <div class="col gap10"><p class="t-sec">AI 분류</p>
      <div class="seg"><button class="${prov === 'gemini' ? 'on' : ''}" data-a="prov" data-k="gemini">Google Gemini</button><button class="${prov === 'openai' ? 'on' : ''}" data-a="prov" data-k="openai">OpenAI</button></div>
      <div class="field"><label>API 키 (이 기기 브라우저에만 저장돼요)</label><input class="input" id="setKey" type="password" autocomplete="off" placeholder="${prov === 'openai' ? 'sk-...' : 'AIza...'}" value="${esc(key)}"></div>
      <div class="field"><label>모델 (비우면 자동)</label><input class="input" id="setModel" placeholder="${prov === 'openai' ? 'gpt-4.1-mini' : 'gemini-flash-latest'}" value="${esc(prov === 'openai' ? (s.openaiModel || '') : (s.geminiModel || ''))}"></div>
      <div class="row gap8"><button class="btn primary" data-a="saveKey">저장</button><button class="btn sub" data-a="testKey">연결 확인</button></div>
      <p class="t-cap" id="keyMsg" style="font-size:12px"></p>
    </div>
    <div class="col gap4"><p class="t-sec" style="margin-bottom:6px">시연 바로가기</p>${scen.map(([l, a]) => `<button class="between" style="padding:11px 0;border-bottom:1px solid var(--line);font-size:13.5px;text-align:left" data-a="scen" data-k="${a}"><span>${l}</span><span class="ink3">${ic('right', 16, 2)}</span></button>`).join('')}</div>
    <div class="col gap8"><p class="t-sec">데이터</p><p class="t-cap" style="font-size:12px">캡처 ${live().length}장 (기본 ${live().filter(i => i.sample).length} · 내가 올린 것 ${live().filter(i => !i.sample).length})</p>
      <button class="btn sub" data-a="resetSamples">기본 캡처 50장으로 초기화</button><button class="btn sub" data-a="resetEmpty">빈 상태로 초기화 (참여자 사진만)</button></div>
    <p class="t-cap" style="font-size:11px;line-height:1.6">테스트가 끝나면 이 기기에서 '빈 상태로 초기화'를 눌러 참여자 사진과 키를 지워 주세요.</p>
    <button class="btn sub" data-a="wipeAll" style="color:var(--accent)">키까지 모두 지우기</button>
  </div></div>`);
};

/* ───────── 시트 ───────── */
function shareSheet(it) {
  ui.sheet = () => `<div class="row gap12" style="padding-bottom:14px">${shot(it, 36, 46, 4)}<div class="col f1"><span class="t-b">사진 1장</span><span class="t-cap" style="font-size:11.5px">옵션 ›</span></div><button data-a="closeSheet" style="width:28px;height:28px;border-radius:50%;background:var(--surface);display:grid;place-items:center">${ic('x', 14, 2.4)}</button></div>
  <div class="row" style="justify-content:space-around;padding:8px 0 16px;border-bottom:1px solid var(--line)">${CONTACTS.map(c => `<button class="col gap6" style="align-items:center;font-size:11.5px" data-a="shareTo" data-k="${c.n}" data-app="카카오톡" data-id="${it.id}"><span style="width:58px;height:58px;border-radius:50%;background:${c.c};color:#fff;font-size:20px;font-weight:700;display:grid;place-items:center">${c.n[0]}</span>${c.n}</button>`).join('')}</div>
  <div class="row" style="justify-content:space-around;padding:16px 0">${[['카카오톡', '#fee500', '#3a1d1d', '카'], ['인스타그램', '#d9336e', '#fff', '인'], ['메시지', '#34c759', '#fff', '메'], ['메일', '#2f7cf6', '#fff', '메']].map(([n, bg, fg, ch]) => `<button class="col gap6" style="align-items:center;font-size:11.5px" data-a="shareTo" data-app="${n}" data-id="${it.id}"><span style="width:58px;height:58px;border-radius:14px;background:${bg};color:${fg};font-size:20px;font-weight:700;display:grid;place-items:center">${ch}</span>${n}</button>`).join('')}</div>
  <div style="background:#fff;border-radius:14px;padding:4px 16px"><button class="between" style="width:100%;height:44px;font-size:14px" data-a="saveImg" data-id="${it.id}">사진 저장 ${ic('download', 18, 2)}</button><button class="between" style="width:100%;height:44px;font-size:14px;border-top:1px solid var(--line)" data-a="copyImg" data-id="${it.id}">복사 ${ic('copy', 18, 2)}</button></div>`;
  ui.sheetBg = '#f4f4f5'; render();
}
function afterShareSheet(it, app, to) {
  const st = { to, auto: true };
  const now = Date.now();
  ui.sheet = () => `<div class="grab"></div>
    <div class="row gap12"><span style="width:40px;height:40px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center">${ic('send', 18, 2)}</span><div class="col"><span class="t-h2">${esc(app)}${/[가-힣]$/.test(app) && /[톡지일]$/.test(app) ? '으로' : '로'} 보냈어요</span><span class="t-cap2" style="font-size:11.5px">${md(now)} ${timeOf(now)} · 공유 기록에 남겼어요</span></div></div>
    <p class="t-b" style="margin-top:20px">받는 사람 <span class="ink3" style="font-weight:500">(선택)</span></p>
    <div class="chips" style="margin-top:10px">${CONTACTS.map(c => `<button class="chip lg${st.to === c.n ? ' on' : ''}" data-a="asTo" data-k="${c.n}">${c.n}</button>`).join('')}<button class="chip lg" data-a="asTo" data-k="__new">+ 직접 입력</button></div>
    <button class="card between" style="margin-top:16px;width:100%;text-align:left" data-a="asAuto"><div class="col gap2"><span style="font-size:13px;font-weight:500">안 열어보면 정리 제안에</span></div><span class="toggle${st.auto ? ' on' : ''}"></span></button>
    <div class="row gap8" style="margin-top:16px"><button class="btn sub" style="flex:0 0 120px" data-a="asSave" data-skip="1">건너뛰기</button><button class="btn primary" data-a="asSave">저장</button></div>`;
  ui.shareCtx = { it, app, st }; ui.sheetBg = null;
  render();
}
function moveSheet(it) {
  ui.sheet = () => `<div class="grab"></div><p class="t-h2">어디로 옮길까요?</p>
    <div class="chips" style="margin-top:14px">${S.cats.map(c => `<button class="chip lg${c === it.cat ? ' on' : ''}" data-a="moveTo" data-k="${esc(c)}" data-id="${it.id}">${esc(c)}</button>`).join('')}<button class="chip lg" data-a="newCat" data-id="${it.id}">+ 새 관심사</button></div>
    <div class="field" style="margin-top:18px"><label>컬렉션 이름</label><input class="input" id="subIn" value="${esc(it.sub || '')}"></div>
    <button class="btn primary" style="margin-top:16px" data-a="moveSave" data-id="${it.id}">저장</button>`;
  ui.moveSel = it.cat; render();
}

/* ───────── 스와이프 ───────── */
function swipeable(sel, onDone) {
  const el = document.querySelector(sel); if (!el) return;
  let x0 = null, dx = 0;
  el.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; el.style.transition = 'none'; });
  el.addEventListener('pointermove', e => { if (x0 == null) return; dx = e.clientX - x0; el.style.transform = `translateX(${dx}px) rotate(${dx / 30}deg)`; });
  const end = () => { if (x0 == null) return; x0 = null; el.style.transition = ''; if (Math.abs(dx) > 90) { el.style.transform = `translateX(${dx > 0 ? 500 : -500}px) rotate(${dx / 12}deg)`; el.style.opacity = '0'; setTimeout(() => onDone(dx > 0 ? 1 : -1), 220); } else el.style.transform = ''; };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('pointerleave', end);
}

/* ───────── 업로드 · 분류 ───────── */
function pickFiles(multiple, cb) {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = multiple;
  inp.style.display = 'none'; document.body.appendChild(inp);
  inp.onchange = () => { const fs = [...inp.files]; inp.remove(); if (fs.length) cb(fs); };
  inp.click();
}
function readImage(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => {
      const max = 1280; const sc = Math.min(1, max / Math.max(img.width, img.height));
      const w = Math.round(img.width * sc), h = Math.round(img.height * sc);
      const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url); res({ dataUrl: c.toDataURL('image/jpeg', 0.85), w, h });
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('이미지를 열 수 없어요')); };
    img.src = url;
  });
}
async function ingest(files, opts = {}) {
  const ids = [];
  const minT = Math.min(...files.map(f => f.lastModified || Date.now()));
  for (const f of files) {
    try {
      const { dataUrl, w, h } = await readImage(f);
      const id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await IDB.put(id, dataUrl); imgURL[id] = dataUrl;
      S.items.push({ id, pending: true, cat: '', sub: '', title: f.name, summary: '', ocr: '', app: '', screen: '', colors: [], kw: [], tags: [], conf: 0, reviewed: false, deadline: null, capturedAt: Math.min(f.lastModified || Date.now(), Date.now()), opens: 0, lastOpened: 0, status: 'active', shared: [], memo: '', boxes: [], size: f.size, w, h });
      ids.push(id);
    } catch (e) { console.warn(e); }
  }
  if (!ids.length) return [];
  if (!opts.single) {
    S.queue = { ids, total: ids.length, done: 0, since: `${md(minT)} 이후 찍은 캡처` };
    S.lastBatch = ids;
  }
  save(); render();
  await runQueue(ids, opts);
  return ids;
}
async function runQueue(ids, opts) {
  let noKey = false;
  const ctx = () => ({ today: ymd(Date.now()), categories: S.cats, subs: [...new Set(live().map(i => i.sub).filter(Boolean))].slice(0, 40), rules: S.rules });
  let idx = 0;
  const worker = async () => {
    while (idx < ids.length) {
      const id = ids[idx++]; const it = byId(id); if (!it) continue;
      try {
        if (noKey) throw Object.assign(new Error('API 키가 없어요'), { code: 'NO_KEY' });
        const r = await CueAI.classify(imgURL[id], ctx());
        applyResult(it, r);
      } catch (e) {
        if (e.code === 'NO_KEY') noKey = true;
        it.pending = false; it.error = e.code === 'NO_KEY' ? 'API 키 없음' : ('분류 실패: ' + (e.message || '').slice(0, 60));
        it.cat = it.cat || S.cats[2]; it.sub = it.sub || '미분류'; it.title = '분류하지 못한 캡처'; it.summary = '직접 골라 주세요'; it.conf = 0;
      }
      if (S.queue && S.queue.ids.includes(id)) S.queue.done++;
      save();
      const c = cur().name; if (c === 'home' || c === 'android' || c === 'iosShare') render();
    }
  };
  await Promise.all([worker(), worker()]);
  const batch = ids.map(byId).filter(Boolean);
  if (!opts.single) {
    setTimeout(() => {
      S.queue = null;
      if (noKey) { toast('API 키를 넣어 주세요', { a: 'go', label: '설정', id: '' }); }
      const dl = batch.find(i => i.deadline && dday(i) >= 0);
      if (cur().name === 'home') { if (dl) go('calSuggest', { id: dl.id }); else render(true); }
    }, 700);
  } else render();
}
function applyResult(it, r) {
  let cat = (r.category || '').trim();
  const rule = S.rules.find(x => (r.subcategory || '').includes(x.hint) || (r.title || '').includes(x.hint));
  if (rule) cat = rule.cat;
  if (cat && !S.cats.includes(cat)) S.cats.push(cat);
  Object.assign(it, {
    pending: false, error: '', cat: cat || '생활·정보', sub: (r.subcategory || '기타').trim(), title: (r.title || '캡처').trim(), summary: r.summary || '',
    ocr: r.ocrText || '', app: r.sourceApp || '기타', screen: r.screenType || '기타', colors: (r.colors || []).filter(c => /^#?[0-9a-f]{6}$/i.test(c)).map(c => c[0] === '#' ? c : '#' + c),
    kw: r.styleKeywords || [], tags: r.tags || [], conf: Math.max(0, Math.min(1, +r.confidence || 0)),
    boxes: (r.textBlocks || []).filter(b => Array.isArray(b.box) && b.box.length === 4).map(b => ({ t: b.text, b: b.box })),
    deadline: r.deadline && r.deadline.date && /^\d{4}-\d{2}-\d{2}$/.test(r.deadline.date) ? { date: r.deadline.date, time: r.deadline.time || null, label: r.deadline.label || r.title, kind: r.deadline.kind || '일정' } : null,
    sensitive: !!r.sensitive
  });
  if (rule) it.conf = Math.max(it.conf, 0.9);
  if (it.sensitive) { it.ocr = ''; it.conf = Math.min(it.conf, 0.5); it.summary = '민감한 정보가 보여 직접 확인이 필요해요'; }
  it.reviewed = it.conf >= 0.8;
}

/* ───────── 기타 동작 ───────── */
function downloadICS(it) {
  const dl = it.deadline; const [y, m, d] = dl.date.split('-');
  const t = (dl.time || '09:00').replace(':', '') + '00';
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CUE//KO', 'BEGIN:VEVENT', `UID:${it.id}@cue`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`, `DTSTART:${y}${m}${d}T${t}`, `SUMMARY:${dl.label || it.title}`, `DESCRIPTION:CUE! 캡처 · ${it.summary || ''}`, 'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:CUE!', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `${dl.label || 'cue'}.ics`; a.click();
}
function downloadImg(it) { const a = document.createElement('a'); a.href = src(it); a.download = (it.title || 'cue') + '.jpg'; a.click(); }

let logoTaps = 0, logoTm;
function act(a, d, el) {
  const c = cur(); const p = c.p;
  const it = d.id ? byId(d.id) : null;
  switch (a) {
    case 'back': return back();
    case 'tab': return tabTo(d.k);
    case 'go': return go(d.k);
    case 'closeSheet': ui.sheet = null; ui.sheetBg = null; return render();
    case 'logoTap': logoTaps++; clearTimeout(logoTm); logoTm = setTimeout(() => logoTaps = 0, 600); if (logoTaps >= 3) { logoTaps = 0; go('settings'); } return;
    case 'startUpload': S.onboarded = true; save(); stack = [{ name: 'home', p: {} }]; render(true); return pickFiles(true, fs => ingest(fs));
    case 'skipOnb': S.onboarded = true; save(); return tabTo('home');
    case 'upload': if (c.name !== 'home') tabTo('home'); return pickFiles(true, fs => ingest(fs));
    case 'toggleCats': p.allCats = !p.allCats; return render();
    case 'interest': return go('zone', { z: zoneOf(d.k).id });
    case 'zone': return go('zone', { z: d.k });
    case 'zoneSub': return go('zone', { z: zoneOf(d.k).id, sub: d.s });
    case 'zoneSubSel': p.sub = d.k; return render();
    case 'mapFocus': p.focus = d.k; return render();
    case 'exView': p.view = d.k; cancelAnimationFrame(bubbleRAF); return render(true);
    case 'hideNoti': S.session.cleared['n' + d.id] = 1; return render();
    case 'intSub': p.sub = d.k; return render();
    case 'collection': return go('collection', { cat: d.c, sub: d.k });
    case 'detail': return go('detail', { id: d.id });
    case 'found': return go('detail', { id: d.id, q: cur().p.q || '', fromSearch: true });
    case 'coupon': return go('coupon', { id: d.id });
    case 'calSuggest': return go('calSuggest', { id: d.id });
    case 'viewer': return;
    /* 확인 필요 */
    case 'revSel': p.sel = d.k; return render();
    case 'revSim': p.simOn = p.simOn === false; return render();
    case 'newCat': { const n = (prompt('새 관심사 이름 (예: 반려·동물)') || '').trim(); if (!n) return; if (!S.cats.includes(n)) S.cats.push(n); save(); if (c.name === 'review') { p.sel = n; return render(); } if (it) { ui.moveSel = n; it.cat = n; save(); return moveSheet(it); } return render(); }
    case 'revSend': case 'revSkip': {
      p.total = p.total || needReview().length;
      if (a === 'revSend') {
        const sel = p.sel || it.cat;
        const list = needReview();
        const sim = p.simOn === false ? [] : list.slice(1).filter(o => o.cat === it.cat || o.sub === it.sub || (o.kw || []).some(k => (it.kw || []).includes(k))).slice(0, 4);
        [it, ...sim].forEach(o => { o.cat = sel; o.reviewed = true; });
        if (it.sub && !S.rules.find(r => r.hint === it.sub)) S.rules.push({ hint: it.sub, cat: sel });
        if (sim.length) p.total = Math.max(1, p.total);
      } else { it.reviewed = true; it.skipped = true; }
      save(); p.sel = null; p.simOn = true;
      if (!needReview().length) { toast('분류 확인 완료'); }
      return render(true);
    }
    /* 취향 */
    case 'month': p.off = (p.off || 0) === 0 ? -1 : 0; return render();
    case 'tasteCat': p.cat = d.k; return render();
    case 'collSel': { const its = live().filter(i => i.cat === p.cat && i.sub === p.sub); p.sel = p.sel || its.slice(0, 3).map(i => i.id); p.sel = p.sel.includes(d.id) ? p.sel.filter(x => x !== d.id) : [...p.sel, d.id]; return render(); }
    case 'collAll': { const its = live().filter(i => i.cat === p.cat && i.sub === p.sub); p.sel = (p.sel || []).length === its.length ? [] : its.map(i => i.id); return render(); }
    case 'newColl': { const sel = p.sel || live().filter(i => i.cat === p.cat && i.sub === p.sub).slice(0, 3).map(i => i.id); if (!sel.length) return toast('캡처를 골라 주세요'); const n = (prompt('새 컬렉션 이름') || '').trim(); if (!n) return; sel.forEach(id => byId(id).sub = n); save(); return go('collection', { cat: p.cat, sub: n }, true); }
    case 'shareSel': { const sel = p.sel || []; const first = byId(sel[0]) || live().find(i => i.cat === p.cat && i.sub === p.sub); return first && shareSheet(first); }
    case 'todayToss': it.status = 'deleted'; it.deletedAt = Date.now(); save(); p.i = (p.i || 0) + 1; toast('정리함', { a: 'undoDel', label: '되돌리기', id: it.id }); return;
    case 'todayKeep': it.status = 'kept'; save(); p.i = (p.i || 0) + 1; toast('간직함'); return;
    case 'undoDel': it.status = 'active'; save(); ui.toast = null; if (c.name === 'today') p.i = Math.max(0, (p.i || 1) - 1); return render(true);
    case 'shareReport': if (navigator.share) { navigator.share({ title: 'CUE! 월간 취향 리포트', text: `${S.name}님의 ${new Date().getMonth() + 1}월은 ${topKw(monthItems(0)).map(k => k[0]).join(' · ')}` }).catch(() => { }); } else toast('이미지 저장 완료'); return;
    /* 찾기 */
    case 'clue': { p.f = p.f || {}; p.f[d.k] = p.f[d.k] === d.v ? null : d.v; return render(true); }
    case 'clearSearch': p.q = ''; p.f = {}; return render(true);
    case 'person': return go('person', { to: d.k }, !!d.r);
    case 'recent': { const [qq, w] = d.k.split(' · '); p.q = qq; p.f = {}; if (w && whenRanges()[w]) p.f.when = w; return render(true); }
    case 'delRecent': S.recent.splice(+d.i, 1); save(); return render();
    /* 상세 */
    case 'share': return shareSheet(it);
    case 'shareTo': return afterShareSheet(it, d.app, d.k || null);
    case 'asTo': { const ctx = ui.shareCtx; if (d.k === '__new') { const n = (prompt('받는 사람') || '').trim(); if (n) { if (!CONTACTS.find(x => x.n === n)) CONTACTS.push({ n, c: '#8a8a90' }); ctx.st.to = n; } } else ctx.st.to = ctx.st.to === d.k ? null : d.k; return render(); }
    case 'asAuto': ui.shareCtx.st.auto = !ui.shareCtx.st.auto; return render();
    case 'asSave': { const { it: x, app, st } = ui.shareCtx; x.shared = x.shared || []; x.shared.push({ app, to: d.skip ? null : st.to, at: Date.now() }); x.lastOpened = Date.now() - 1000; save(); ui.sheet = null; return toast('공유 기록 저장'); }
    case 'saveImg': downloadImg(it); ui.sheet = null; return toast('저장 완료');
    case 'copyImg': ui.sheet = null; try { fetch(src(it)).then(r => r.blob()).then(b => navigator.clipboard.write([new ClipboardItem({ [b.type]: b })])).catch(() => { }); } catch (e) { } return toast('복사 완료');
    case 'calbak': if (!it.deadline) { const v = prompt('언제까지 쓸 캡처인가요? (예: 2026-12-04 10:00)', ymd(Date.now() + DAY)); if (!v) return; const [dd, tt] = v.trim().split(/\s+/); if (!/^\d{4}-\d{2}-\d{2}$/.test(dd)) return toast('날짜 형식을 확인해 주세요'); it.deadline = { date: dd, time: tt || null, label: it.title, kind: '일정' }; save(); } return go('calSuggest', { id: it.id });
    case 'move': return moveSheet(it);
    case 'moveTo': ui.moveSel = d.k; it.cat = d.k; return moveSheet(it);
    case 'moveSave': { const v = (document.getElementById('subIn') || {}).value; it.cat = ui.moveSel || it.cat; if (v) it.sub = v.trim(); it.reviewed = true; S.rules.push({ hint: it.sub, cat: it.cat }); save(); ui.sheet = null; return toast(`${zoneOf(it.cat).name} › ${it.sub}로 이동`); }
    case 'markDone': it.status = it.status === 'done' ? 'active' : 'done'; save(); return toast(it.status === 'done' ? '다 쓴 것으로 이동' : '되돌림');
    case 'memo': { const v = prompt('메모', it.memo || ''); if (v == null) return; it.memo = v.trim(); save(); return render(); }
    case 'more': case 'detailMore': case 'detailOpen': if (c.name === 'coupon') return go('detail', { id: p.id }); return toast('준비 중');
    /* 캘린더 */
    case 'remSel': { p.rem = p.rem || ['당일 아침 9시', '하루 전']; p.rem = p.rem.includes(d.k) ? p.rem.filter(x => x !== d.k) : [...p.rem, d.k]; return render(); }
    case 'calTog': if (d.k === 'autoDone') p.autoDone = p.autoDone === false; else p.device = !p.device; return render();
    case 'calSave': { it.calbak = { rem: p.rem || ['당일 아침 9시', '하루 전'], autoDone: p.autoDone !== false }; save(); if (p.device) downloadICS(it); stack = [{ name: 'calendar', p: { sel: parseYmd(it.deadline.date) } }]; render(true); return toast('캘박 완료'); }
    case 'calMode': p.mode = d.k; return render();
    case 'calOff': p.off = (p.off || 0) + (+d.k); return render();
    case 'calDay': p.sel = +d.t; return render();
    case 'couponDone': it.status = 'done'; save(); back(); return toast('다 쓴 것으로 이동');
    case 'postpone': it.deadline.date = ymd(parseYmd(it.deadline.date) + DAY); save(); render(); return toast('하루 미룸');
    /* 보관함 */
    case 'statList': return go('list', { k: d.k });
    case 'pickDel': return go('pickDel', { k: d.k });
    case 'pdSel': { const g = cleanGroups(); const its = d.k; p.sel = p.sel || (({ shared: g.shared, expired: g.expired, old: g.old })[p.k] || [...g.shared, ...g.expired, ...g.old]).slice(0, 6).map(i => i.id); p.sel = p.sel.includes(d.id) ? p.sel.filter(x => x !== d.id) : [...p.sel, d.id]; return render(); }
    case 'pdAll': { const g = cleanGroups(); const its = (({ shared: g.shared, expired: g.expired, old: g.old })[p.k] || [...g.shared, ...g.expired, ...g.old]); p.sel = (p.sel || []).length === its.length ? [] : its.map(i => i.id); return render(); }
    case 'pdGo': {
      const g = cleanGroups(); const sel = p.sel || (({ shared: g.shared, expired: g.expired, old: g.old })[p.k] || [...g.shared, ...g.expired, ...g.old]).slice(0, 6).map(i => i.id);
      ui.alert = () => `<div class="alert"><div class="a-body"><p style="font-size:15px;font-weight:700;line-height:1.4">'CUE!'이(가) 사진 ${sel.length}장을<br>삭제하도록 허용하겠습니까?</p><p style="font-size:12.5px;margin-top:6px;line-height:1.45">이 사진들은 '최근 삭제된 항목'으로 이동되며, 30일 후 영구적으로 삭제됩니다.</p></div><div class="a-btns"><button data-a="alertNo">허용 안 함</button><button style="color:#ff3b30;font-weight:600" data-a="doDelete">삭제</button></div></div>`;
      ui.delSel = sel; return render();
    }
    case 'alertNo': ui.alert = null; return render();
    case 'doDelete': {
      const sel = ui.delSel || []; const g = cleanGroups(); const tally = { shared: 0, expired: 0, old: 0, kept: (S.session.keptNow || 0) };
      sel.forEach(id => { const x = byId(id); if (!x) return; if (g.shared.includes(x)) tally.shared++; else if (g.expired.includes(x)) tally.expired++; else tally.old++; x.status = 'deleted'; x.deletedAt = Date.now(); });
      S.session.keptNow = 0; save(); ui.alert = null; return go('cleared', { ids: sel, tally }, true);
    }
    case 'undoClear': p.ids.forEach(id => { const x = byId(id); if (x) x.status = 'active'; }); save(); tabTo('archive'); return toast(`${p.ids.length}장 되돌림`);
    case 'oneByOne': { const g = cleanGroups(); const labels = {}; g.shared.forEach(i => labels[i.id] = '공유 완료'); g.expired.forEach(i => labels[i.id] = '기한 지남'); g.old.forEach(i => labels[i.id] = '오래 안 봄'); const ids = Object.keys(labels); if (!ids.length) return toast('정리할 캡처가 없어요'); S.session.keptNow = 0; return go('oneByOne', { ids, labels, i: 0, del: [] }); }
    case 'obDel': case 'obKeep': {
      const id = p.ids[p.i]; if (a === 'obDel') p.del.push(id); else { const x = byId(id); x.status = 'kept'; S.session.keptNow = (S.session.keptNow || 0) + 1; save(); }
      p.i++;
      if (p.i >= p.ids.length) { if (p.del.length) return go('pickDel', { k: 'all', sel: p.del }, true); back(); return toast('다 봤어요'); }
      return render(true);
    }
    case 'askYes': it.shared.push({ app: '카카오톡', to: CONTACTS[0].n, at: Date.now() }); save(); return toast('공유 기록 저장');
    case 'askOther': return afterShareSheet(it, '카카오톡', null);
    case 'askNo': it.askDismissed = true; save(); return render();
    /* 설정 */
    case 'prov': { const s = CueAI.settings(); s.provider = d.k; localStorage.setItem('cue_settings', JSON.stringify(s)); return render(); }
    case 'saveKey': case 'testKey': {
      const s = CueAI.settings(); const prov = s.provider || 'gemini';
      const k = document.getElementById('setKey').value.trim(); const m = document.getElementById('setModel').value.trim();
      if (prov === 'openai') { s.openaiKey = k; s.openaiModel = m; } else { s.geminiKey = k; s.geminiModel = m; }
      localStorage.setItem('cue_settings', JSON.stringify(s));
      S.name = document.getElementById('setName').value.trim() || S.name; save();
      const msg = document.getElementById('keyMsg');
      if (a === 'saveKey') { msg.textContent = '저장했어요'; return; }
      msg.innerHTML = '<span class="row gap6"><span class="spin"></span>연결 확인 중…</span>';
      CueAI.testKey().then(() => { msg.innerHTML = `<span style="color:#1a9a4a;font-weight:700">연결됐어요 ✓</span> 모델: ${esc(CueAI.settings()[prov === 'openai' ? 'openaiModel' : 'geminiModel'] || 'gpt-4.1-mini')}`; }).catch(e => { msg.innerHTML = `<span class="acc">연결 실패: ${esc(e.message)}</span>`; });
      return;
    }
    case 'scen': {
      const k = d.k;
      if (k.startsWith('go:')) return go(k.slice(3));
      if (k === 'restartOnb') { stack = [{ name: 'onb1', p: {} }]; return render(true); }
      if (k === 'oneByOne') { tabTo('archive'); return act('oneByOne', {}); }
      if (k === 'demoAndroid' || k === 'demoIos') return pickFiles(false, async fs => { const name = k === 'demoAndroid' ? 'android' : 'iosShare'; const ids = await (async () => { const pr = ingest(fs, { single: true }); await new Promise(r => setTimeout(r, 300)); const last = S.items[S.items.length - 1]; go(name, { id: last.id }); return pr; })(); });
      return;
    }
    case 'resetSamples': if (!confirm('기본 캡처 50장으로 되돌리고 온보딩부터 시작할까요? 올린 사진은 지워져요.')) return; IDB.clear(); S = freshState(true); save(); hydrateImages().then(() => { stack = [{ name: 'onb1', p: {} }]; render(true); }); return;
    case 'resetEmpty': if (!confirm('모든 캡처를 지우고 빈 상태로 시작할까요?')) return; IDB.clear(); S = freshState(false); save(); stack = [{ name: 'onb1', p: {} }]; return render(true);
    case 'wipeAll': if (!confirm('API 키와 모든 데이터를 지울까요?')) return; IDB.clear(); localStorage.clear(); location.reload(); return;
  }
}

/* ───────── 이벤트 ───────── */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]'); if (!el || !document.getElementById('device').contains(el)) return;
  e.preventDefault();
  act(el.dataset.a, { ...el.dataset }, el);
});
window.addEventListener('popstate', () => back());

/* ───────── 시작 ───────── */
async function init() {
  load();
  await hydrateImages();
  const qs = new URLSearchParams(location.search);
  stack = [{ name: S.onboarded ? 'home' : 'onb1', p: {} }];
  if (qs.get('screen')) stack = [{ name: qs.get('screen'), p: {} }];
  render(true);
}
window.CUE = { get state() { return S; }, go, act };
init();
})();
