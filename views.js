/* دفتر حساب — Screen renderers (HTML strings)
   Classic script sharing one global scope with the other files in js/ (loaded in order by index.html). */
'use strict';

/* ============================== helpers for views ============================== */
function homeActiveAccount() {
  const id = activeAccId();
  return state.accounts.find((a) => a.id === id) || null;
}
function accColorClass(sign) { return sign > 0 ? 'var(--pos)' : sign < 0 ? 'var(--neg)' : 'var(--ink)'; }

function iconSvg(name) {
  const M = {
    deposit: '<path d="M12 19V5"></path><path d="M6 11l6-6 6 6"></path>',
    withdraw: '<path d="M12 5v14"></path><path d="M18 13l-6 6-6-6"></path>',
    transfer: '<path d="M4 8h13l-3.5-3.5"></path><path d="M20 16H7l3.5 3.5"></path>',
    sale: '<path d="M4 7h16l-1.4 12.2a1.6 1.6 0 0 1-1.6 1.4H7a1.6 1.6 0 0 1-1.6-1.4Z"></path><path d="M9 7a3 3 0 0 1 6 0"></path>',
    home: '<path d="M4 10.5 12 4l8 6.5V20H4z"></path><path d="M9.5 20v-5.5h5V20"></path>',
    list: '<path d="M5 6.5h14M5 12h14M5 17.5h9"></path>',
    people: '<circle cx="9" cy="8.5" r="3.2"></circle><path d="M3.5 19c.6-3 2.9-4.6 5.5-4.6S14 16 14.6 19"></path><path d="M16 6.2a3 3 0 0 1 0 5.6"></path>',
    settings: '<circle cx="12" cy="12" r="3"></circle><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.5 1.5M16.5 16.5 18 18M18 6l-1.5 1.5M7.5 16.5 6 18"></path>',
    plus: '<path d="M12 5v14M5 12h14"></path>',
    back: '<path d="M9 6l6 6-6 6"></path>',
    close: '<path d="M6 6l12 12M18 6 6 18"></path>',
    check: '<path d="M5 13l4 4L19 7"></path>',
    search: '<circle cx="11" cy="11" r="6.5"></circle><path d="M16 16l4 4"></path>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"></rect><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A2.5 2.5 0 0 0 4 5.5v6A2.5 2.5 0 0 0 6.5 14"></path>',
    spark: '<path d="M12 3.5l1.7 4.3 4.3 1.7-4.3 1.7L12 15.5l-1.7-4.3L6 9.5l4.3-1.7z"></path><path d="M18 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"></path>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"></path>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2.6"></rect>',
    bell: '<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16S18 14 18 9Z"></path><path d="M10.5 19a2 2 0 0 0 3 0"></path>',
    logout: '<path d="M9 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"></path><path d="M15 12H9M12 9l3 3-3 3"></path>',
    user: '<circle cx="12" cy="8" r="3.5"></circle><path d="M5 20c0-3.3 3.1-5 7-5s7 1.7 7 5"></path>',
    lock: '<rect x="4.5" y="10" width="15" height="10" rx="3"></rect><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"></path>',
    sun: '<circle cx="12" cy="12" r="4.2"></circle><path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.4 5.4l1.4 1.4M17.2 17.2l1.4 1.4M18.6 5.4l-1.4 1.4M6.8 17.2l-1.4 1.4"></path>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="3"></rect><path d="M3 10h18"></path><circle cx="17" cy="14" r="1.3"></circle>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="3"></rect><path d="M3.5 9.5h17M8 3v4M16 3v4"></path>',
    chevronDown: '<path d="M6 9l6 6 6-6"></path>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 6.5 6.5 0 1 0 20 14.5Z"></path>',
    key: '<circle cx="8" cy="15" r="4"></circle><path d="M10.8 12.2 20 3M16 7l3 3M14 9l2 2"></path>',
    shield: '<path d="M12 3.5 5 6.2v5.3c0 4.3 2.9 7.6 7 9 4.1-1.4 7-4.7 7-9V6.2Z"></path><path d="M9 12l2.2 2.2L15.5 10"></path>',
    share: '<path d="M12 15V3.5M8 7.5l4-4 4 4"></path><path d="M6 11H5a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 5 20h14a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 19 11h-1"></path>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.6"></rect><path d="M11 18.5h2"></path>',
    paste: '<rect x="6" y="4.5" width="12" height="16" rx="2.5"></rect><path d="M9.5 4.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v.5"></path><path d="M9.5 11h5M9.5 15h3"></path>',
    send: '<path d="M20 12H6"></path><path d="M11 6l-6 6 6 6"></path>',
    history: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.7"></path><path d="M4 4v4.7h4.7"></path><path d="M12 8v4.3l3 1.8"></path>'
  };
  return M[name] || '';
}
function icon(name, size) {
  size = size || 17;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconSvg(name)}</svg>`;
}
function backBtn() {
  return `<button class="back-btn" data-action="back">${icon('back')}</button>`;
}

/* ============================== render: home ============================== */
// Which card's ledger you are looking at — tap another card to switch everything to it
function cardBarHtml() {
  const live = liveAccounts();
  if (live.length < 2) return '';
  const id = activeAccId();
  return `<div class="card-bar">${live.map((a) => `<button class="${a.id === id ? 'on' : ''}" data-action="pickCard" data-id="${a.id}"><span class="sw" style="background:${a.brand}"></span>${esc(a.bank)}</button>`).join('')}</div>`;
}
function rowMainHtml(v, line2) {
  return `<span class="main"><span class="t1 row-head"><span class="pn">${esc(v.party)}</span><span class="tbadge" style="color:${v.typeColor}">${esc(v.typeLabel)}</span></span><span class="t2">${esc(line2)}</span></span>`;
}
// Recent activity of the active card only (patched in place when the card changes)
function homeRecentHtml() {
  const active = homeActiveAccount();
  let out = '';
  const recentSource = cardTxs();
  const recent = recentSource.slice().sort((a, b) => dateKeyOf(b) - dateKeyOf(a)).slice(0, 6);
  out += `<div class="row-between" style="margin:24px 4px 9px">
    <div class="section-label" style="margin:0">${active ? 'گردش ' + esc(active.bank) : 'تراکنش‌های اخیر'}</div>
    <button data-action="nav" data-route="tx" style="display:flex;align-items:center;gap:4px;font-size:11.5px;color:var(--pri);font-weight:600">همه ${icon('back', 12)}</button>
  </div>`;
  if (recent.length) {
    out += '<div class="plain-card" style="display:flex;flex-direction:column;overflow:hidden">';
    recent.forEach((t, i) => {
      const v = txView(t);
      out += `<button class="list-row${justAdded(t) ? ' just-added' : ''}" style="border-radius:0;border:0;border-top:${i ? '1px' : '0'} solid var(--line)" data-action="openDetail" data-id="${t.id}">
        <span class="glyph" style="color:${v.color}">${esc(v.glyph)}</span>
        ${rowMainHtml(v, v.meta)}
        <span class="amt"><b style="color:${v.color}">${v.amountText}</b>${runBalHtml(t)}</span>
      </button>`;
    });
    out += '</div>';
  } else {
    out += `<div class="empty-box"><div class="t">هنوز تراکنشی ثبت نشده</div><div class="d">با دکمه‌های بالا اولین تراکنش را ثبت کنید</div></div>`;
  }
  return out;
}

function renderHome() {
  const live = liveAccounts();
  const active = homeActiveAccount();
  const total = live.reduce((n, a) => n + a.balance, 0);
  const u = state.user;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'صبح بخیر' : hour < 18 ? 'ظهر بخیر' : 'عصر بخیر';
  let out = '<div class="screen">';
  out += `<div class="row-between" style="margin:4px 2px 18px">
    <button style="display:flex;align-items:center;gap:12px;text-align:right;min-width:0" data-action="goProfile">
      <span style="flex:0 0 auto;width:46px;height:46px;border-radius:16px;background:${u.avatarColor};display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:800;color:#fff;box-shadow:0 6px 16px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.3)">${esc(initials(u.name) || '؟')}</span>
      <span style="min-width:0;display:flex;flex-direction:column;gap:3px">
        <span style="font-size:12.5px;line-height:16px;font-weight:500;color:var(--mut)">${greeting}</span>
        <span style="font-size:18px;line-height:24px;font-weight:800;letter-spacing:-.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(u.name)}</span>
      </span>
    </button>
  </div>`;

  if (!live.length) {
    out += `<div class="empty-box"><div class="t">هنوز حسابی نساخته‌اید</div><div class="d">برای شروع یک حساب بانکی یا کیف نقد اضافه کنید</div>
      <button class="chip on" style="margin-top:12px" data-action="newAccount">${icon('plus', 13)} افزودن حساب</button></div></div>`;
    out += renderNav(); return out;
  }

  // Section header: how many cards + a quiet way into card management
  out += `<div class="row-between cards-head">
    <span class="h">کارت‌های من <span class="n">${faDigits(live.length)}</span></span>
    <button data-action="goAccounts">مدیریت ${icon('back', 12)}</button>
  </div>`;
  out += '<div id="rail">';
  live.forEach((a, i) => {
    out += `<div class="acc-card" data-acc="${a.id}" style="background:${a.brand}">
      <div class="tint" style="background:radial-gradient(125% 95% at 84% -20%,rgba(255,255,255,.34),transparent 58%)"></div>
      <div class="tint" style="background:linear-gradient(196deg,rgba(255,255,255,.10) 0%,transparent 42%,rgba(0,0,0,.34) 100%)"></div>
      <div class="top" data-action="goAccount" data-id="${a.id}">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <span class="chip-num">${esc(a.short)}</span>
            <div style="min-width:0">
              <div style="font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(a.bank)}</div>
              <div style="font-size:11px;color:rgba(255,255,255,.85);margin-top:1px">${esc(a.kind)}</div>
            </div>
          </div>
          <span style="width:26px;height:26px;border-radius:999px;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center">${icon('back', 13)}</span>
        </div>
        <div style="text-align:center;margin:16px 0 4px">
          <div style="font-size:11px;font-weight:500;color:rgba(255,255,255,.78);letter-spacing:.2px">موجودی</div>
          <div style="display:flex;align-items:baseline;justify-content:center;gap:7px;margin-top:2px">
            <span style="font-size:33px;font-weight:900;line-height:42px;letter-spacing:-.8px;font-variant-numeric:tabular-nums;text-shadow:0 2px 12px rgba(0,0,0,.18)">${a.balance < 0 ? '−' : ''}<span data-count="bal-${a.id}" data-val="${Math.abs(a.balance)}" data-intro="1">${fmt(a.balance)}</span></span>
            <span style="font-size:13px;font-weight:600;color:rgba(255,255,255,.88)">${esc(cur())}</span>
          </div>
        </div>
      </div>
      ${a.pan ? `
      <div class="nums">
        <button class="numbtn" data-action="copyPan" data-id="${a.id}">
          <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:10px;color:rgba(255,255,255,.8)">شماره کارت</span>
          <span style="display:block;font-size:13.5px;font-weight:600;direction:ltr;text-align:right;letter-spacing:1.2px;margin-top:2px;font-variant-numeric:tabular-nums">${faDigits(a.pan)}</span></span>
          <span style="font-size:10.5px;font-weight:600;padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.26);background:rgba(255,255,255,.14)">کپی</span>
        </button>
        <div style="height:1px;margin:0 16px;background:rgba(255,255,255,.12)"></div>
        <button class="numbtn" data-action="copyIban" data-id="${a.id}">
          <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:10px;color:rgba(255,255,255,.8)">شماره شبا</span>
          <span style="display:block;font-size:11px;font-weight:600;direction:ltr;text-align:right;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums">${esc(a.iban)}</span></span>
          <span style="font-size:10.5px;font-weight:600;padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.26);background:rgba(255,255,255,.14)">کپی</span>
        </button>
      </div>` : `
      <div style="position:relative;display:flex;align-items:center;gap:9px;background:rgba(0,0,0,.24);padding:11px 16px">
        ${icon('list', 16)}<span style="font-size:11.5px;color:rgba(255,255,255,.9)">صندوق نقدی — بدون شماره کارت</span>
      </div>`}
    </div>`;
  });
  // Wallet-style last slide: add a card or manage them
  out += `<div class="acc-card add-card">
    <button class="add-main" data-action="newAccount"><span class="plus">${icon('plus', 26)}</span><span>کارت جدید</span></button>
    <button class="add-sub" data-action="goAccounts">مدیریت کارت‌ها ${icon('back', 12)}</button>
  </div>`;
  out += '</div>';

  const ai = Math.max(0, live.findIndex((a) => active && a.id === active.id));
  out += '<div class="dots">';
  live.forEach((a, i) => { out += `<button class="${i === ai ? 'on' : ''}" style="width:${i === ai ? 16 : 5}px" data-action="goSlide" data-idx="${i}"></button>`; });
  out += `</div><div class="card-counter"><span id="card-counter">${faDigits(ai + 1)} از ${faDigits(live.length)} · ${esc(active ? active.bank : '')}</span></div>`;

  // Copy the bank SMS in Messages, one tap here: card, amount, type and date fill themselves
  out += `<div class="paste-row">
    <button class="paste-hero" data-action="pullSms"><span class="pi">${icon('paste', 20)}</span><span><b>چسباندن پیامک بانک</b><small>پیامک را کپی کنید، اینجا بزنید</small></span></button>
  </div>`;
  out += `<div class="quick-grid">
    <button data-action="openSheet" data-type="واریز"><span class="ic ic-in">${icon('deposit', 21)}</span><span class="lb">واریز</span></button>
    <button data-action="openSheet" data-type="برداشت"><span class="ic ic-out">${icon('withdraw', 21)}</span><span class="lb">برداشت</span></button>
    <button data-action="openSheet" data-type="فروش"><span class="ic ic-sl">${icon('sale', 21)}</span><span class="lb">فروش</span></button>
    <button data-action="openSheet" data-type="سود"><span class="ic ic-tr">${icon('deposit', 21)}</span><span class="lb">سود</span></button>
  </div>`;
  const now = jToday();
  out += `<button class="plain-card" style="display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:13px 15px;margin-top:14px" data-action="goReport">
    <span style="flex:0 0 auto;width:36px;height:36px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:rgba(255,182,143,.14);color:var(--pri)">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19V9"></path><path d="M12 19V5"></path><path d="M19 19v-6"></path></svg></span>
    <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:13.5px;font-weight:600">گزارش ${JMONTHS[now.jm - 1]}</span><span style="display:block;font-size:10.5px;color:var(--mut);margin-top:2px">سود، دسته هزینه‌ها و مقایسه با ماه قبل</span></span>
    <span style="flex:0 0 auto;transform:scaleX(-1)">${icon('back', 15)}</span>
  </button>`;

  out += `<div id="home-recent">${homeRecentHtml()}</div>`;
  out += '</div>';
  out += renderNav();
  return out;
}

/* ============================== render: tx list ============================== */
const TX_PAGE = 60;
function txResultsHtml() {
  const s = state.tx;
  const list = filteredTxs();
  // page size resets whenever the search or filters change
  const key = [s.filter, s.sort, s.partyFilter, s.q].join('|');
  if (s.limitKey !== key) { s.limitKey = key; s.limit = TX_PAGE; }
  const limit = s.limit;
  const nActive = activeTxFilterCount();
  let out = '';
  const inSum = list.reduce((n, t) => n + Math.max(cashImpact(t), 0), 0);
  const outSum = list.reduce((n, t) => n + Math.max(-cashImpact(t), 0), 0);
  out += `<div class="sum-strip">
    <div><span class="l">ورودی</span><span class="n" style="color:var(--pos)" data-count="sum-in" data-val="${inSum}">${fmt(inSum)}</span></div>
    <div><span class="l">خروجی</span><span class="n" style="color:var(--neg)" data-count="sum-out" data-val="${outSum}">${fmt(outSum)}</span></div>
  </div>`;

  if (!list.length) {
    const hasAny = nActive || (s.q || '').trim();
    out += `<div class="empty-box" style="margin-top:20px"><div class="t">${hasAny ? 'نتیجه‌ای پیدا نشد' : 'هنوز تراکنشی ثبت نشده'}</div>
      <div class="d">${hasAny ? 'عبارت کوتاه‌تری بنویسید یا فیلترها را بردارید' : 'از دکمهٔ ثبت هوشمند یا صفحهٔ خانه اولین تراکنش را ثبت کنید'}</div>
      ${hasAny ? '<button class="chip" style="margin-top:12px" data-action="clearTxFilters">پاک‌کردن جستجو و فیلترها</button>' : ''}</div>`;
  } else if (s.sort === 'amount') {
    const sorted = list.slice().sort((a, b) => b.amount - a.amount);
    out += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:20px">';
    sorted.slice(0, limit).forEach((t) => { out += txRowHtml(t, true); });
    out += '</div>';
  } else {
    const sorted = list.slice().sort((a, b) => dateKeyOf(b) - dateKeyOf(a));
    const groups = [];
    const idx = {};
    sorted.forEach((t) => {
      const k = t.jy + '-' + t.jm + '-' + t.jd;
      if (!(k in idx)) { idx[k] = groups.length; groups.push({ key: k, jy: t.jy, jm: t.jm, jd: t.jd, items: [] }); }
      groups[idx[k]].items.push(t);
    });
    out += '<div style="display:flex;flex-direction:column;gap:18px;margin-top:22px">';
    let shown = 0;
    groups.forEach((g) => {
      if (shown >= limit) return;
      const sum = g.items.reduce((n, t) => n + cashImpact(t), 0);
      out += `<div><div class="row-between" style="margin-bottom:9px">
        <span style="font-size:12px;font-weight:600;color:var(--mut)">${dateLabel(g.jy, g.jm, g.jd)}</span>
        <span style="font-size:11px;color:var(--mut)">${sum >= 0 ? '+' : '−'}${fmt(Math.abs(sum))}</span>
      </div><div style="display:flex;flex-direction:column;gap:8px">`;
      g.items.slice(0, limit - shown).forEach((t) => { out += txRowHtml(t, false); shown++; });
      out += '</div></div>';
    });
    out += '</div>';
  }
  // Long histories render in pages so the list stays fast
  if (list.length > limit) {
    out += `<button class="ghost-btn" style="margin-top:16px" data-action="txMore">نمایش بیشتر · ${faDigits(list.length - limit)} مورد دیگر</button>`;
  }
  return out;
}
function renderTxList() {
  const s = state.tx;
  const list = filteredTxs();
  const nActive = activeTxFilterCount();
  let out = '<div class="screen">';
  out += `<div class="row-between" style="margin:6px 2px 12px;align-items:baseline">
    <h1 class="title" style="margin:0">تراکنش‌ها</h1>
    <span class="subtle" id="tx-count">${faDigits(list.length)} مورد</span>
  </div>`;

  // search + filter button (filters live in a sheet — progressive disclosure)
  out += `<div class="search-bar">
    <label class="search-box">${icon('search', 17)}
      <input data-field="tx.q" value="${esc(s.q)}" placeholder="جستجو در عنوان، طرف حساب، مبلغ…" enterkeyhint="search" autocomplete="off">
      ${s.q ? `<button style="flex:0 0 auto;color:var(--mut);display:flex" data-action="clearTxChip" data-value="q" title="پاک کردن جستجو">${icon('close', 15)}</button>` : ''}
    </label>
    <button class="filter-btn ${nActive ? 'on' : ''}" data-action="openTxFilters" title="فیلترها">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M7 12h10M10 18h4"></path></svg>
      ${nActive ? `<span class="badge pop" data-once="fb-${nActive}">${faDigits(nActive)}</span>` : ''}
    </button>
  </div>`;

  // active filters as removable chips (only when something is applied)
  if (nActive) {
    const per = s.partyFilter !== null ? state.people.find((p) => p.id === s.partyFilter) : null;
    out += '<div class="active-chips">';
    if (s.filter !== 'همه') out += `<button class="pop" data-once="ac-t-${esc(s.filter)}" data-action="clearTxChip" data-value="type">${esc(s.filter)} ${icon('close', 12)}</button>`;
    if (per) out += `<button class="pop" data-once="ac-p-${per.id}" data-action="clearTxChip" data-value="party">${esc(per.name)} ${icon('close', 12)}</button>`;
    if (s.sort !== 'date') out += `<button class="pop" data-once="ac-s" data-action="clearTxChip" data-value="sort">بیشترین مبلغ ${icon('close', 12)}</button>`;
    out += '</div>';
  }

  out += `<div id="tx-results" class="swap" data-once="txr-${esc(s.filter)}-${s.sort}-${s.partyFilter}">${txResultsHtml()}</div>`;
  out += '</div>';
  out += renderNav();
  return out;
}
function txRowHtml(t, withDate) {
  const v = txView(t);
  return `<button class="list-row${justAdded(t) ? ' just-added' : ''}" data-action="openDetail" data-id="${t.id}">
    <span class="glyph" style="color:${v.color}">${esc(v.glyph)}</span>
    ${rowMainHtml(v, withDate ? v.date + ' · ' + v.meta : v.meta)}
    <span class="amt"><b style="color:${v.color}">${v.amountText}</b>${runBalHtml(t)}</span>
  </button>`;
}
// Card balance right after this entry (like a bank statement)
function runBalHtml(t) {
  const b = cardRunning().get(t.id);
  if (b === undefined) return '';
  return `<span class="run-bal${b < 0 ? ' neg' : ''}">مانده ${b < 0 ? '−' : ''}${fmt(b)}</span>`;
}

/* ============================== render: accounts ============================== */
// Tap a card to edit it; the card you are working in is marked «فعال»
function renderAccounts() {
  const live = liveAccounts();
  const activeId = activeAccId();
  let out = '<div class="screen">';
  out += `<div style="display:flex;align-items:center;gap:10px;margin:6px 0 4px">${backBtn()}<div style="font-size:22px;font-weight:700">حساب‌ها و کارت‌ها</div></div>`;
  out += `<div class="subtle" style="margin-right:48px">هر کارت دفتر جداگانهٔ خودش را دارد</div>`;
  out += '<div style="display:flex;flex-direction:column;gap:12px;margin-top:20px">';
  live.forEach((a) => {
    const n = state.txs.filter((t) => t.accountId === a.id).length;
    const on = a.id === activeId;
    out += `<button class="plain-card acc-row${on ? ' on' : ''}" style="text-align:right;padding:16px" data-action="editAccount" data-id="${a.id}">
      <div class="row-between">
        <div style="display:flex;align-items:center;gap:11px;min-width:0">
          <span style="flex:0 0 auto;width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;background:${a.brand}">${esc(a.short)}</span>
          <span style="min-width:0"><span style="display:flex;align-items:center;gap:7px;font-size:14px;font-weight:600">${esc(a.bank)}${on ? '<span class="tbadge" style="color:var(--pos)">فعال</span>' : ''}</span>
          <span style="display:block;font-size:11px;color:var(--mut);margin-top:3px">${esc(a.kind)} · ${faDigits(n)} تراکنش${a.pan ? ' · <span dir="ltr">•••• ' + faDigits(a.pan.slice(-4)) + '</span>' : ''}</span></span>
        </div>
        <span style="flex:0 0 auto;display:flex;align-items:center;gap:6px;color:var(--mut);font-size:11px">ویرایش ${icon('back', 13)}</span>
      </div>
      <div style="display:flex;align-items:baseline;gap:5px;margin-top:12px"><span class="subtle">موجودی</span><span style="font-size:18px;font-weight:700;margin-right:auto;${a.balance < 0 ? 'color:var(--neg)' : ''}">${a.balance < 0 ? '−' : ''}${fmt(a.balance)}</span><span class="subtle">${esc(cur())}</span></div>
    </button>`;
  });
  out += `<button class="plain-card" style="padding:15px;border:1px dashed var(--line);font-size:13px;font-weight:500;color:var(--mut);display:flex;align-items:center;justify-content:center;gap:8px" data-action="newAccount">${icon('plus', 15)} افزودن حساب یا کارت</button>`;
  out += '</div>';
  out += '</div>';
  out += renderNav();
  return out;
}

/* ============================== render: people ============================== */
function peopleResultsHtml() {
  const q = state.peopleQuery.trim();
  const id = activeAccId();
  const real = state.showArchivedPeople ? realPeople().filter((p) => p.archived && p.accountId === id) : cardPeople();
  const list = q ? real.filter((p) => p.name.indexOf(q) > -1) : real;
  const nArchived = realPeople().filter((p) => p.archived).length;
  let out = '';
  out += '<div style="display:flex;flex-direction:column;gap:9px;margin-top:14px">';
  list.forEach((p) => {
    const state_ = p.balance === 0 ? 'تسویه' : (p.balance > 0 ? 'بدهکار' : 'طلبکار');
    const color = p.balance === 0 ? 'var(--mut)' : (p.balance > 0 ? 'var(--pos)' : 'var(--neg)');
    const n = state.txs.filter((t) => t.personId === p.id).length;
    out += `<button class="list-row" style="border-radius:22px" data-action="goPerson" data-id="${p.id}">
      <span class="glyph" style="border-radius:999px;color:var(--pri)">${esc(initials(p.name))}</span>
      <span class="main"><span class="t1">${esc(p.name)}</span><span class="t2">${esc(p.role)} · ${faDigits(n)} تراکنش</span></span>
      <span class="amt"><b style="color:${color}">${fmt(p.balance)}</b><span>${state_}</span></span>
    </button>`;
  });
  out += '</div>';
  if (!list.length) {
    out += `<div class="empty-box" style="margin-top:20px"><div class="t">${q ? 'طرف حسابی با این نام نیست' : 'هنوز طرف حسابی ندارید'}</div><div class="d">با «افزودن» یک طرف حساب تازه بسازید</div></div>`;
  }
  if (nArchived || state.showArchivedPeople) {
    out += `<button class="ghost-btn" style="margin-top:14px;height:44px" data-action="toggleArchivedPeople">${state.showArchivedPeople ? 'بازگشت به طرف حساب‌های فعال' : 'بایگانی‌شده‌ها (' + faDigits(nArchived) + ')'}</button>`;
  }
  return out;
}
function renderPeople() {
  const real = cardPeople();
  const q = state.peopleQuery.trim();
  const list = q ? real.filter((p) => p.name.indexOf(q) > -1) : real;
  const debt = real.filter((p) => p.balance < 0).reduce((n, p) => n + Math.abs(p.balance), 0);
  const credit = real.filter((p) => p.balance > 0).reduce((n, p) => n + p.balance, 0);
  let out = '<div class="screen">';
  out += `<h1 class="title">طرف حساب‌ها</h1><div class="subtle">${faDigits(real.length)} طرف حساب</div>`;
  out += `<div class="stat2" style="margin-top:18px">
    <div><div class="lbl">از من طلب دارند</div><div class="val" style="color:var(--neg)">${fmt(debt)}</div></div>
    <div><div class="lbl">به من بدهکارند</div><div class="val" style="color:var(--pos)">${fmt(credit)}</div></div>
  </div>`;
  const pb = profitBook();
  out += `<button class="plain-card" style="position:relative;overflow:hidden;display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:14px 15px;margin-top:10px" data-action="goProfit">
    <span style="position:absolute;inset:-60% -10% auto auto;width:200px;height:170px;background:radial-gradient(60% 60% at 70% 30%, rgba(74,225,131,.20), transparent 70%);pointer-events:none"></span>
    <span style="position:relative;flex:0 0 auto;width:40px;height:40px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--chip);color:var(--pos);font-size:16px;font-weight:700">٪</span>
    <span style="position:relative;flex:1 1 auto;min-width:0"><span style="display:block;font-size:14px;font-weight:600">صندوق سود</span><span style="display:block;font-size:11px;color:var(--mut);margin-top:2px">سود فروش و سود مالی · ${faDigits(pb.rows.length)} مورد</span></span>
    <span style="position:relative;flex:0 0 auto;text-align:left"><span style="display:block;font-size:14px;font-weight:700;color:var(--pos)">${fmt(pb.remaining)}</span><span style="display:block;font-size:10px;color:var(--mut);margin-top:2px">${esc(cur())}</span></span>
  </button>`;
  out += `<div style="display:flex;align-items:center;gap:10px;border-radius:999px;background:var(--card);border:1px solid var(--line);padding:0 16px;margin-top:16px">
    ${icon('search', 16)}<input data-field="peopleQuery" value="${esc(q)}" placeholder="جستجوی طرف حساب" style="flex:1 1 auto;min-width:0;background:none;border:0;outline:none;color:var(--ink);font-size:13px;padding:13px 0;text-align:right">
    <button class="chip on" style="padding:6px 10px" data-action="newPerson">${icon('plus', 13)}</button>
  </div>`;
  out += `<div id="people-results">${peopleResultsHtml()}</div>`;
  out += '</div>';
  out += renderNav();
  return out;
}

function renderPersonDetail() {
  const p = state.people.find((x) => x.id === state.currentPersonId);
  if (!p) { back(); return ''; }
  let out = '<div class="screen">';
  out += `<div style="display:flex;align-items:center;gap:11px;margin:6px 0 20px">${backBtn()}
    <span style="width:40px;height:40px;border-radius:999px;background:var(--chip);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:var(--pri)">${esc(initials(p.name))}</span>
    <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</span><span style="display:block;font-size:11px;color:var(--mut);margin-top:2px">${esc(p.role)}</span></span>
    <button class="chip" data-action="editPerson" data-id="${p.id}">ویرایش</button>
  </div>`;
  const stateText = p.balance === 0 ? 'تسویه است' : (p.balance > 0 ? 'به من بدهکار' : 'از من طلبکار');
  const color = p.balance === 0 ? 'var(--mut)' : (p.balance > 0 ? 'var(--pos)' : 'var(--neg)');
  out += `<div class="plain-card" style="padding:20px;text-align:center">
    <div class="subtle">${stateText}</div>
    <div class="balance-hero"><b style="color:${color}">${fmt(p.balance)}</b><span class="subtle">${esc(cur())}</span></div>`;
  if (p.balance === 0) out += `<div style="display:flex;justify-content:center;margin-top:10px"><span class="pill" style="background:rgba(74,225,131,.14);color:var(--pos);border:1px solid rgba(74,225,131,.3)">${icon('check', 12)} حساب تسویه است</span></div>`;

  const mine = state.txs.filter((t) => t.personId === p.id);
  const sales = mine.filter((t) => t.type === 'فروش');
  if (sales.length) {
    const salesSum = sales.reduce((n, t) => n + t.amount, 0);
    const costSum = sales.reduce((n, t) => n + (t.costPrice || 0), 0);
    const collected = mine.filter((t) => t.type === 'واریز').reduce((n, t) => n + t.amount, 0);
    out += `<div style="display:flex;gap:10px;margin-top:18px">
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);padding:10px 12px"><div class="subtle">جمع فروش به او</div><div style="font-size:14px;font-weight:600;margin-top:3px">${fmt(salesSum)}</div></div>
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);padding:10px 12px"><div class="subtle">قیمت خرید کالاهایش</div><div style="font-size:14px;font-weight:600;color:var(--neg);margin-top:3px">${fmt(costSum)}</div></div>
    </div>
    <div style="display:flex;align-items:center;gap:8px;margin-top:8px;border-radius:16px;background:var(--chip);border:1px solid var(--line);padding:11px 12px">
      <span class="subtle" style="flex:1 1 auto">وصول‌شده از او</span><span style="font-size:13px;font-weight:700">${fmt(collected)}</span>
    </div>`;
  } else {
    const deltas = mine.map((t) => partyDelta(t, state.people));
    const inSum = deltas.filter((d) => d > 0).reduce((a, b) => a + b, 0);
    const outSum = deltas.filter((d) => d < 0).reduce((a, b) => a - b, 0);
    out += `<div style="display:flex;gap:10px;margin-top:18px">
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);padding:10px 12px"><div class="subtle">به نفع من</div><div style="font-size:14px;font-weight:600;color:var(--pos);margin-top:3px">${fmt(inSum)}</div></div>
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);padding:10px 12px"><div class="subtle">به نفع او</div><div style="font-size:14px;font-weight:600;color:var(--neg);margin-top:3px">${fmt(outSum)}</div></div>
    </div>`;
  }
  out += '</div>';

  // Profit earned from this party and where it went (the profit pot)
  const pRows = profitBook().rows.filter((r) => r.t.personId === p.id);
  const pRealized = pRows.reduce((n, r) => n + r.realized, 0);
  const pPending = pRows.reduce((n, r) => n + r.pending, 0);
  if (pRows.length) {
    out += `<button class="plain-card profit-note" data-action="goProfit">
      <span class="ic">٪</span>
      <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:13px;font-weight:700">سود از ${esc(p.name)}: <span style="color:var(--pos)">${fmt(pRealized)}</span></span>
      <span style="display:block;font-size:11px;color:var(--mut);margin-top:3px;line-height:17px">به صندوق سود رفت${pPending ? ' · ' + fmt(pPending) + ' دیگر پس از وصول نسیه' : ''}</span></span>
      ${icon('back', 14)}
    </button>`;
  }
  const profitById = new Map(pRows.map((r) => [r.t.id, r]));

  if (p.balance !== 0) {
    const owed = p.balance > 0;
    out += `<button class="big-btn" style="display:flex;align-items:center;justify-content:center;gap:9px;margin-top:12px;${owed ? '' : 'background:var(--settle-neg);box-shadow:none'}" data-action="settleParty" data-id="${p.id}">
      ${icon('check', 16)} ${owed ? 'دریافت و تسویه کامل' : 'پرداخت و تسویه کامل'} · ${fmt(Math.abs(p.balance))}
    </button>`;
  }

  out += `<div class="row-between" style="margin:24px 4px 10px"><span style="font-size:13px;font-weight:600;color:var(--mut)">گردش حساب</span>
    <button class="chip" data-action="shareStatement" data-id="${p.id}">${icon('copy', 13)} صورت‌حساب</button></div>`;
  if (p.opening) {
    out += `<div style="display:flex;align-items:center;gap:10px;border-radius:20px;background:var(--chip);border:1px dashed var(--line);padding:12px 14px;margin-bottom:8px">
      <span class="subtle" style="flex:1 1 auto">مانده اولیه پیش از شروع دفتر</span><span style="font-size:13px;font-weight:600;color:var(--mut)">${fmt(Math.abs(p.opening))}</span></div>`;
  }
  // Oldest first for the running balance. Same-day entries keep the order they were recorded in:
  // state.txs is newest-first, so a later array index means recorded earlier.
  const order = new Map(state.txs.map((t, i) => [t.id, i]));
  const sorted = mine.slice().sort((a, b) => (dateKeyOf(a) - dateKeyOf(b)) || ((a.at || 0) - (b.at || 0)) || (order.get(b.id) - order.get(a.id)));
  let run = p.opening || 0;
  const ledger = sorted.map((t) => {
    const d = partyDelta(t, state.people);
    run += d;
    const v = txView(t);
    const pr = profitById.get(t.id);
    v.profitTag = pr ? (pr.realized ? 'سود ' + fmt(pr.realized) + ' → صندوق سود' : '') + (pr.pending ? (pr.realized ? ' · ' : '') + fmt(pr.pending) + ' در انتظار وصول' : '') : '';
    const effect = d === 0 ? 'بدون اثر بر بدهی'
      : t.type === 'واریز' ? 'تسویه −' + fmt(Math.abs(d))
      : t.type === 'برداشت' ? 'پرداخت به او −' + fmt(Math.abs(d))
      : t.type === 'فروش' ? 'بدهکار شد +' + fmt(d)
      : t.type === 'وام' ? 'طلب او −' + fmt(Math.abs(d))
      : fmt(d);
    // Balance in words: who owes whom after this entry
    return { t, v, running: run === 0 ? 'تسویه' : (run > 0 ? 'او بدهکار ' : 'او طلبکار ') + fmt(run), runColor: run === 0 ? 'var(--mut)' : run > 0 ? 'var(--pos)' : 'var(--neg)', effect };
  }).reverse();
  if (ledger.length) {
    out += '<div style="display:flex;flex-direction:column;gap:8px">';
    ledger.forEach((row) => {
      out += `<button class="list-row" data-action="openDetail" data-id="${row.t.id}">
        <span class="glyph" style="color:${row.v.color}">${esc(row.v.glyph)}</span>
        <span class="main"><span class="t1 row-head"><span class="pn">${esc(row.t.title || row.v.typeLabel)}</span><span class="tbadge" style="color:${row.v.typeColor}">${esc(row.v.typeLabel)}</span></span><span class="t2">${row.v.date} · ${esc(row.effect)}</span>${row.v.profitTag ? `<span class="profit-tag">${esc(row.v.profitTag)}</span>` : ''}</span>
        <span class="amt"><b style="color:${row.v.color}">${row.v.amountText}</b><span style="color:${row.runColor}">${row.running}</span></span>
      </button>`;
    });
    out += '</div>';
  } else {
    out += `<div class="empty-box"><div class="t" style="font-weight:500;font-size:12px;color:var(--mut)">هنوز گردشی با این طرف حساب ثبت نشده</div></div>`;
  }
  out += '</div>';
  out += renderNav();
  return out;
}

/* ============================== render: settings ============================== */
function renderSettings() {
  const u = state.user;
  let out = '<div class="screen">';
  out += '<h1 class="title">تنظیمات</h1>';
  out += `<button class="plain-card" style="display:flex;align-items:center;gap:13px;width:100%;text-align:right;padding:16px" data-action="goProfile">
    <span style="width:52px;height:52px;border-radius:999px;background:${u.avatarColor};display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;color:#fff">${esc(initials(u.name) || '؟')}</span>
    <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:15px;font-weight:600">${esc(u.name)}</span><span style="display:block;font-size:12px;color:var(--mut);margin-top:3px;direction:ltr;text-align:right">${esc(u.mobile)}</span></span>
    <span class="chip">ویرایش</span>
  </button>`;
  out += `<div class="section-label">ظاهر</div>
  <div class="plain-card" style="overflow:hidden">
    <button class="list-row" style="border-radius:0" data-action="toggleTheme">
      <span class="glyph">${icon('sun', 16)}</span>
      <span class="main"><span class="t1">تم ${state.theme === 'dark' ? 'تیره' : 'روشن'}</span><span class="t2">برای تغییر لمس کنید</span></span>
    </button>
  </div>`;
  out += `<div class="section-label">واحد پول</div>
  <div style="display:flex;gap:5px;background:var(--chip);border:1px solid var(--line);border-radius:16px;padding:5px">
    <button class="chip ${cur() === 'تومان' ? 'on' : ''}" style="flex:1 1 0;text-align:center" data-action="setCurrency" data-value="تومان">تومان</button>
    <button class="chip ${cur() === 'ریال' ? 'on' : ''}" style="flex:1 1 0;text-align:center" data-action="setCurrency" data-value="ریال">ریال</button>
  </div>`;
  out += `<div class="section-label">حساب‌ها</div>
  <button class="plain-card" style="width:100%;text-align:right;padding:14px 15px;display:flex;align-items:center;gap:10px" data-action="goAccounts">
    <span style="flex:1 1 auto">حساب‌ها و کارت‌ها</span>${icon('back', 14)}
  </button>`;
  if (state.demo) {
    out += `<div class="section-label">حالت نمونه</div>
    <div class="plain-card" style="padding:14px 15px;border-color:rgba(255,182,143,.45);background:rgba(255,182,143,.07)">
      <div style="font-size:13px;font-weight:600">داده‌های این برنامه ساختگی است</div>
      <div class="subtle" style="margin-top:4px;line-height:19px">وقتی آماده بودید، حساب خودتان را بسازید؛ دفتر خالی و تمیز شروع می‌شود.</div>
      <button class="big-btn" style="margin-top:12px;height:48px" data-action="startReal">شروع دفتر واقعی</button>
    </div>`;
  }
  out += `<div class="subtle" style="margin:14px 4px 0">حجم داده‌ها روی این دستگاه: ${faDigits(Math.max(1, Math.round(storageUsage() / 1024)))} کیلوبایت</div>`;
  out += `<div class="section-label">ثبت سریع از پیامک بانک</div>
  <div class="plain-card sms-guide">
    <div class="t">در پیام‌ها روی پیامک بانک انگشت نگه دارید ← <b><bdi>Copy</bdi></b>. بعد در صفحهٔ اصلی «چسباندن پیامک بانک» را بزنید، یا در «دستیار دفتر» (دکمهٔ وسط) دکمهٔ چسباندن را. کارت، مبلغ، نوع و تاریخ خودکار پر می‌شود؛ فقط طرف حساب و یادداشت با شماست.</div>
  </div>`;
  out += assistSettingsHtml();
  out += voiceSettingsHtml();
  out += renderInstallCard();
  const due = backupDue();
  out += `<div class="section-label">داده‌ها</div>
  <div class="plain-card" style="display:flex;align-items:center;gap:12px;padding:13px 15px;margin-bottom:9px;${due ? 'border-color:rgba(255,182,143,.45);background:rgba(255,182,143,.07)' : ''}">
    <span style="flex:0 0 auto;width:38px;height:38px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:var(--chip);color:${due ? 'var(--pri)' : 'var(--pos)'}">${icon(due ? 'history' : 'shield', 18)}</span>
    <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:13px;font-weight:600">${due ? 'وقت گرفتن فایل پشتیبان است' : 'فایل پشتیبان به‌روز است'}</span>
    <span style="display:block;font-size:11px;color:var(--mut);margin-top:2px;line-height:17px">آخرین فایل پشتیبان: ${daysAgoLabel(state.lastExportAt)}${isIOS() ? ' · در آیفون می‌توانید در Files یا تلگرام ذخیره‌اش کنید' : ''}</span></span>
  </div>
  <div style="display:flex;flex-direction:column;gap:9px">
    <button class="${due ? 'big-btn' : 'ghost-btn'}" style="display:flex;align-items:center;justify-content:center;gap:8px;${due ? 'height:50px' : ''}" data-action="exportBackup">${icon('share', 16)} ذخیرهٔ فایل پشتیبان</button>
    <label class="ghost-btn" style="display:flex;align-items:center;justify-content:center;cursor:pointer">
      بازگردانی از فایل پشتیبان
      <input type="file" accept="application/json" data-action-change="restoreBackup" style="display:none">
    </label>
    <button class="ghost-btn" style="color:var(--neg)" data-action="wipeTransactions">${state.settingsUi.wipeArmed ? 'برای تأیید دوباره بزنید' : 'حذف همه تراکنش‌ها'}</button>
  </div>`;
  const snaps = loadSnaps();
  out += `<div class="section-label">نسخه‌های خودکار روی همین دستگاه</div>`;
  if (snaps.length) {
    out += '<div class="plain-card" style="overflow:hidden">';
    snaps.forEach((sn, i) => {
      const armed = state.settingsUi.snapArmed === sn.at;
      out += `<div style="display:flex;align-items:center;gap:11px;padding:11px 14px;${i ? 'border-top:1px solid var(--line)' : ''}">
        <span style="flex:0 0 auto;color:var(--mut)">${icon('history', 17)}</span>
        <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:12.5px;font-weight:600">${snapWhen(sn.at)}</span>
        <span style="display:block;font-size:10.5px;color:var(--mut);margin-top:2px">${esc(SNAP_REASON[sn.reason] || '')} · ${faDigits(sn.n)} تراکنش</span></span>
        <button class="chip sm${armed ? ' on' : ''}" style="${armed ? 'background:var(--neg);border-color:var(--neg);color:#fff' : ''}" data-action="restoreSnapshot" data-at="${sn.at}">${armed ? 'مطمئنید؟' : 'بازگردانی'}</button>
      </div>`;
    });
    out += '</div>';
  } else {
    out += `<div class="subtle" style="margin:0 4px;line-height:19px">از فردا هر روز یک نسخه به‌طور خودکار نگه داشته می‌شود (حداکثر ۵ نسخه).</div>`;
  }
  out += `<div class="section-label">حساب کاربری</div>
  <button class="ghost-btn" style="display:flex;align-items:center;justify-content:center;gap:8px;color:var(--neg)" data-action="logout">${icon('logout', 15)} خروج از حساب</button>`;
  out += `<div class="section-label">درباره</div><div class="subtle" style="margin:0 4px;line-height:19px">دفتر حساب — نسخهٔ محلی. داده‌ها فقط روی همین دستگاه ذخیره می‌شود و به هیچ سروری ارسال نمی‌شود.</div>`;
  out += '</div>';
  out += renderNav();
  return out;
}

function renderInstallCard() {
  const installed = isStandalone();
  let body;
  if (installed) {
    body = `<span style="display:block;font-size:13px;font-weight:600">روی این دستگاه نصب شده</span>
      <span style="display:block;font-size:11px;color:var(--mut);margin-top:2px;line-height:17px">بدون اینترنت کار می‌کند${_persisted ? ' · حافظهٔ ماندگار فعال است' : ''}</span>`;
  } else if (_installEvt) {
    body = `<span style="display:block;font-size:13px;font-weight:600">نصب روی گوشی</span>
      <span style="display:block;font-size:11px;color:var(--mut);margin-top:2px;line-height:17px">مثل یک اپ باز می‌شود و بدون اینترنت کار می‌کند</span>`;
  } else if (isIOS()) {
    body = `<span style="display:block;font-size:13px;font-weight:600">روی آیفون نصب کنید</span>
      <span style="display:block;font-size:11px;color:var(--mut);margin-top:3px;line-height:19px">در Safari دکمهٔ اشتراک‌گذاری ${icon('share', 12).replace('<svg', '<svg style="display:inline;vertical-align:-2px"')} را بزنید و <bdi dir="ltr" style="font-weight:600;color:var(--ink)">Add to Home Screen</bdi> را انتخاب کنید. اپ نصب‌شده بدون اینترنت کار می‌کند و آیفون داده‌هایش را پاک نمی‌کند.</span>`;
  } else {
    body = `<span style="display:block;font-size:13px;font-weight:600">نصب به‌عنوان برنامه</span>
      <span style="display:block;font-size:11px;color:var(--mut);margin-top:2px;line-height:17px">از منوی مرورگر گزینهٔ «نصب برنامه» یا <bdi dir="ltr">Add to Home screen</bdi> را بزنید</span>`;
  }
  return `<div class="section-label">نصب و آفلاین</div>
  <div class="plain-card" style="display:flex;align-items:center;gap:12px;padding:13px 15px">
    <span style="flex:0 0 auto;width:38px;height:38px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:var(--chip);color:${installed ? 'var(--pos)' : 'var(--pri)'}">${icon(installed ? 'check' : 'phone', 18)}</span>
    <span style="flex:1 1 auto;min-width:0">${body}</span>
    ${_installEvt && !installed ? '<button class="chip sm on" data-action="installApp">نصب</button>' : ''}
  </div>`;
}

/* ============================== render: monthly report ============================== */
function renderReport() {
  const m = state.reportMonth;
  const r = monthReport(m.jy, m.jm);
  const pm = prevMonth(m.jy, m.jm);
  const pr = monthReport(pm.jy, pm.jm);
  let out = '<div class="screen">';
  out += `<div style="display:flex;align-items:center;gap:11px;margin:6px 0 16px">${backBtn()}
    <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:16px;font-weight:600">گزارش ماهانه</span><span style="display:block;font-size:11px;color:var(--mut);margin-top:2px">${JMONTHS[m.jm - 1]} ${faDigits(m.jy)}</span></span></div>`;

  out += '<div class="chip-row">';
  availableMonths().forEach((am) => {
    const on = am.jy === m.jy && am.jm === m.jm;
    out += `<button class="chip ${on ? 'on' : ''}" data-action="pickReportMonth" data-jy="${am.jy}" data-jm="${am.jm}">${JMONTHS[am.jm - 1]} ${faDigits(am.jy)}</button>`;
  });
  out += '</div>';

  // 2 + 1 layout: long numbers never push the last tile off-screen
  out += `<div class="stat2" style="margin-top:14px">
    <div><div class="lbl">ورودی نقدی</div><div class="val" style="color:var(--pos)" data-count="rep-in" data-val="${r.cashIn}" data-intro="1">${fmt(r.cashIn)}</div></div>
    <div><div class="lbl">خروجی نقدی</div><div class="val" style="color:var(--neg)" data-count="rep-out" data-val="${r.cashOut}" data-intro="1">${fmt(r.cashOut)}</div></div>
  </div>
  <div class="plain-card row-between" style="padding:12px 15px;margin-top:10px"><span class="subtle" style="font-size:12px">مانده این ماه</span>
    <span style="font-size:15px;font-weight:700;color:${r.saved >= 0 ? 'var(--pos)' : 'var(--neg)'}">${r.saved < 0 ? '−' : ''}<span data-count="rep-saved" data-val="${Math.abs(r.saved)}" data-intro="1">${fmt(r.saved)}</span></span></div>`;

  const netDelta = r.net - pr.net;
  out += `<div class="section-label">سود و زیان کسب‌وکار</div>
  <div class="plain-card" style="overflow:hidden">
    <div style="display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid var(--line)"><span style="flex:1 1 auto;font-size:13px">سود ناخالص فروش و سپرده<span style="display:block;font-size:10.5px;color:var(--mut);margin-top:2px;line-height:16px">فقط بخشِ وصول‌شده؛ با وصول نسیه‌ها ممکن است بیشتر شود</span></span><span style="font-size:13px;font-weight:700;color:var(--pos)">${fmt(r.gross)}</span></div>
    <div style="display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid var(--line)"><span style="flex:1 1 auto;font-size:13px;color:var(--mut)">بهای کالای فروخته‌شده <span style="font-size:10.5px">(در سود ناخالص لحاظ شده)</span></span><span style="font-size:13px;font-weight:600;color:var(--mut)">${fmt(r.goods)}</span></div>
    <div style="display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid var(--line)"><span style="flex:1 1 auto;font-size:13px">هزینه‌های کاری</span><span style="font-size:13px;font-weight:700;color:var(--neg)">${fmt(r.biz)}</span></div>
    ${r.bizLoan ? `<div style="display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid var(--line)"><span style="flex:1 1 auto;font-size:13px">هزینهٔ مالی وام</span><span style="font-size:13px;font-weight:700;color:var(--neg)">${fmt(r.bizLoan)}</span></div>` : ''}
    <div style="display:flex;align-items:center;gap:10px;padding:15px 16px;background:var(--chip)"><span style="flex:1 1 auto;min-width:0;font-size:13px;font-weight:700">سود خالص کاری
      ${netDelta === 0 ? '' : `<span style="display:block;font-size:10.5px;font-weight:500;margin-top:3px;color:${netDelta >= 0 ? 'var(--pos)' : 'var(--neg)'}">${netDelta > 0 ? '▲ ' : '▼ '}${fmt(Math.abs(netDelta))} نسبت به ${JMONTHS[pm.jm - 1]}</span>`}</span>
      <span style="font-size:15px;font-weight:700;color:${r.net >= 0 ? 'var(--pos)' : 'var(--neg)'}">${r.net < 0 ? '−' : ''}<span data-count="rep-net" data-val="${Math.abs(r.net)}" data-intro="1">${fmt(r.net)}</span></span></div>
  </div>`;

  const persDelta = (r.personal + r.personalLoan) - (pr.personal + pr.personalLoan);
  out += `<div class="plain-card" style="display:flex;align-items:center;gap:11px;padding:14px 15px;margin-top:10px">
    <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:13px;font-weight:600">هزینه‌های شخصی من</span><span style="display:block;font-size:11px;color:var(--mut);margin-top:2px">جدا از حساب کسب‌وکار شمرده می‌شود${r.personalLoan ? ' · شامل ' + fmt(r.personalLoan) + ' سود وام' : ''}</span></span>
    <span style="flex:0 0 auto;text-align:left"><span style="display:block;font-size:14px;font-weight:700;color:var(--neg)">${fmt(r.personal + r.personalLoan)}</span>
    <span style="display:block;font-size:10px;margin-top:2px;color:var(--mut)">${persDelta === 0 ? 'مثل ماه قبل' : (persDelta > 0 ? '▲ ' : '▼ ') + fmt(Math.abs(persDelta)) + ' نسبت به ' + JMONTHS[pm.jm - 1]}</span></span>
  </div>`;

  const cats = Object.keys(r.byCat).map((k) => ({ label: k, amount: r.byCat[k] })).sort((a, b) => b.amount - a.amount);
  const maxCat = cats.length ? cats[0].amount : 1;
  out += `<div class="section-label">هزینه‌ها به تفکیک دسته</div>`;
  if (cats.length) {
    out += '<div style="display:flex;flex-direction:column;gap:10px">';
    cats.forEach((c) => {
      const share = r.cashOut ? Math.round((c.amount / r.cashOut) * 100) : 0;
      const prev = pr.byCat[c.label] || 0;
      const delta = c.amount - prev;
      const tag = CATS[c.label] || '';
      out += `<div class="plain-card" style="padding:13px 15px">
        <div style="display:flex;align-items:center;gap:8px"><span style="flex:1 1 auto;min-width:0;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.label)}</span>
          <span style="flex:0 0 auto;font-size:10px;color:var(--mut)">${esc(tag)}</span><span style="flex:0 0 auto;font-size:13px;font-weight:700">${fmt(c.amount)}</span></div>
        <div style="height:6px;border-radius:999px;background:var(--chip);margin-top:9px;overflow:hidden"><div class="bar-x" data-once="bar-${m.jy}-${m.jm}-${esc(c.label)}" style="height:100%;border-radius:999px;background:var(--pri);width:${Math.round((c.amount / maxCat) * 100)}%"></div></div>
        <div class="row-between" style="margin-top:7px"><span style="font-size:10px;color:var(--mut)">${faDigits(share)}٪ از کل خروجی</span>
        <span style="font-size:10px;color:var(--mut)">${delta === 0 ? '' : (delta > 0 ? '▲ ' : '▼ ') + fmt(Math.abs(delta)) + ' نسبت به ' + JMONTHS[pm.jm - 1]}</span></div>
      </div>`;
    });
    out += '</div>';
  } else {
    out += `<div class="empty-box"><div class="t">در این ماه هزینه‌ای ثبت نشده</div><div class="d">هنگام ثبت «برداشت» یک دسته انتخاب کنید تا اینجا دیده شود</div></div>`;
  }

  out += `<div style="display:flex;gap:10px;margin-top:20px">
    <button class="ghost-btn" data-action="exportReportCsv">${icon('copy', 15)} خروجی اکسل</button>
    <button class="ghost-btn" data-action="copyReportSummary">${icon('copy', 15)} کپی خلاصه</button>
  </div>`;
  out += '</div>';
  out += renderNav();
  return out;
}

/* ============================== render: profit pot ============================== */
function renderProfit() {
  const pb = profitBook();
  let out = '<div class="screen">';
  out += `<div style="display:flex;align-items:center;gap:11px;margin:6px 0 16px">${backBtn()}
    <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:16px;font-weight:600">صندوق سود</span><span style="display:block;font-size:11px;color:var(--mut);margin-top:2px">جدا از مانده حساب‌ها محاسبه می‌شود</span></span></div>`;

  out += `<div class="plain-card" style="position:relative;overflow:hidden;padding:22px 20px;text-align:center">
    <span style="position:absolute;inset:-50% -20% auto -20%;height:200px;background:radial-gradient(60% 70% at 50% 0%, rgba(74,225,131,.20), transparent 70%);pointer-events:none"></span>
    <div style="position:relative;font-size:12px;color:var(--mut)">مانده سود — قابل برداشت</div>
    <div style="position:relative;display:flex;align-items:baseline;justify-content:center;gap:6px;margin-top:8px"><span style="font-size:32px;font-weight:700;color:${pb.remaining >= 0 ? 'var(--pos)' : 'var(--neg)'}">${pb.remaining < 0 ? '−' : ''}<span data-count="pot" data-val="${Math.abs(pb.remaining)}" data-intro="1">${fmt(pb.remaining)}</span></span><span class="subtle">${esc(cur())}</span></div>
    ${pb.realized > 0 ? `<div style="position:relative;margin:14px auto 0;max-width:260px">
      <div style="height:6px;border-radius:999px;background:var(--chip);overflow:hidden"><div class="bar-x" data-once="pot-bar" style="height:100%;border-radius:999px;background:var(--pos);width:${clamp(Math.round((Math.max(pb.remaining, 0) / pb.realized) * 100), 0, 100)}%"></div></div>
      <div style="font-size:10.5px;color:var(--mut);margin-top:6px">${faDigits(clamp(Math.round((Math.max(pb.remaining, 0) / pb.realized) * 100), 0, 100))}٪ از سود محقق‌شده هنوز در صندوق است</div></div>` : ''}
    <div style="position:relative;display:flex;gap:10px;margin-top:18px">
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);padding:10px 12px;text-align:right"><div class="subtle">محقق‌شده</div><div style="font-size:14px;font-weight:600;color:var(--pos);margin-top:3px">${fmt(pb.realized)}</div></div>
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);padding:10px 12px;text-align:right"><div class="subtle">برداشت‌شده</div><div style="font-size:14px;font-weight:600;color:var(--neg);margin-top:3px">${fmt(pb.withdrawn)}</div></div>
    </div>
    <div style="position:relative;display:flex;gap:10px;margin-top:10px">
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);padding:10px 12px;text-align:right"><div class="subtle">سود فروش کالا</div><div style="font-size:14px;font-weight:600;color:var(--pos);margin-top:3px">${fmt(pb.sale)}</div></div>
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);padding:10px 12px;text-align:right"><div class="subtle">سود مالی و سپرده</div><div style="font-size:14px;font-weight:600;color:var(--pos);margin-top:3px">${fmt(pb.fin)}</div></div>
    </div>
    <button class="big-btn" style="position:relative;margin-top:14px;background:var(--pos);color:#00280f;box-shadow:none" data-action="drawFromProfit">برداشت از سود</button>
  </div>`;

  if (pb.pending > 0) {
    out += `<div class="plain-card" style="display:flex;align-items:center;gap:11px;padding:14px 15px;margin-top:12px">
      <span style="flex:0 0 auto;width:34px;height:34px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--chip);color:var(--pri)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5v5l3 1.8"></path></svg></span>
      <span style="flex:1 1 auto;min-width:0"><span style="display:block;font-size:13px;font-weight:600">سود معلق فروش نسیه</span><span style="display:block;font-size:11px;color:var(--mut);margin-top:2px;line-height:17px">به نسبت وصول بدهی مشتری محقق می‌شود</span></span>
      <span style="flex:0 0 auto;font-size:14px;font-weight:700;color:var(--pri)">${fmt(pb.pending)}</span>
    </div>`;
  }
  if (pb.remaining < 0) {
    out += `<div style="display:flex;align-items:center;gap:9px;border-radius:18px;background:rgba(255,180,171,.12);border:1px solid var(--neg);padding:12px 14px;margin-top:12px">
      <span style="flex:0 0 auto;width:6px;height:6px;border-radius:999px;background:var(--neg)"></span><span style="flex:1 1 auto;font-size:11px;line-height:19px;color:var(--neg)">بیش از سود محقق‌شده برداشت کرده‌اید — این مقدار از سرمایه رفته است</span></div>`;
  }

  if (pb.withdrawals.length) {
    out += `<div class="section-label">برداشت‌های من از سود</div><div style="display:flex;flex-direction:column;gap:8px">`;
    const wd = pb.withdrawals.slice().sort((a, b) => dateKeyOf(b) - dateKeyOf(a));
    wd.slice(0, state.profitLimit || 30).forEach((t) => {
      out += `<button class="list-row" data-action="openDetail" data-id="${t.id}">
        <span class="glyph" style="color:var(--neg)">↑</span>
        <span class="main"><span class="t1">${esc(t.title)}</span><span class="t2">${dateLabel(t.jy, t.jm, t.jd)}</span></span>
        <span style="font-size:13px;font-weight:700;color:var(--neg)">−${fmt(t.amount)}</span></button>`;
    });
    out += '</div>';
  }

  out += `<div class="section-label">منابع سود</div>`;
  if (pb.rows.length) {
    out += '<div style="display:flex;flex-direction:column;gap:8px">';
    const rows = pb.rows.slice().sort((a, b) => dateKeyOf(b.t) - dateKeyOf(a.t));
    const lim = state.profitLimit || 30;
    rows.slice(0, lim).forEach((r) => {
      const per = state.people.find((p) => p.id === r.t.personId);
      const isSale = r.t.type === 'فروش';
      const sub = isSale ? ('فروش ' + fmt(r.t.amount) + ' − خرید ' + fmt(r.t.costPrice) + (per && !per.internal ? ' · ' + per.name : '')) : 'سود مالی';
      const margin = isSale && r.t.amount ? faDigits(Math.round((r.full / r.t.amount) * 100)) + '٪ حاشیه' : '';
      out += `<button class="list-row" data-action="openDetail" data-id="${r.t.id}">
        <span class="glyph" style="color:var(--pos)">${esc((TYPES[r.t.type] || {}).glyph || '٪')}</span>
        <span class="main"><span class="t1">${esc(r.t.title)}</span><span class="t2">${esc(sub)}${r.credit ? ' · نسیه' : ''}</span></span>
        <span class="amt"><b style="color:${r.credit ? 'var(--pri)' : 'var(--pos)'}">${fmt(r.credit ? r.realized : r.full)}</b><span>${esc(margin)}</span></span></button>`;
    });
    out += '</div>';
    if (rows.length > lim) out += `<button class="ghost-btn" style="margin-top:12px" data-action="profitMore">نمایش بیشتر · ${faDigits(rows.length - lim)} مورد دیگر</button>`;
  } else {
    out += `<div class="empty-box"><div class="t">هنوز سودی ثبت نشده</div><div class="d">در ثبت «فروش»، قیمت خرید را هم وارد کنید تا سود اینجا جمع شود</div></div>`;
  }
  out += '</div>';
  out += renderNav();
  return out;
}

/* ============================== render: auth ============================== */
function authLogo() {
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:14px">
    <span class="auth-logo" style="width:72px;height:72px;border-radius:22px;background:var(--grad);display:flex;align-items:center;justify-content:center;box-shadow:0 16px 34px rgba(200,40,25,.36)">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"><rect x="5" y="3.5" width="14" height="17" rx="3.4"></rect><path d="M9 9h6M9 12.5h6M9 16h3.5"></path></svg></span>
    <div style="text-align:center"><div style="font-size:24px;font-weight:700">دفتر حساب</div><div style="font-size:13px;color:var(--mut);margin-top:6px">حسابداری شخصی و کسب‌وکار کوچک</div></div>
  </div>`;
}
function renderLogin() {
  const f = state.loginForm;
  let out = '<div class="screen" style="min-height:100%;display:flex;flex-direction:column;justify-content:center;padding-bottom:40px">';
  out += authLogo();
  out += '<div class="auth-form" style="display:flex;flex-direction:column;gap:10px;margin-top:30px">';
  out += `<div class="field"><div class="lbl">نام کاربری</div><input data-field="loginForm.username" value="${esc(f.username)}" placeholder="nima" style="direction:ltr"></div>`;
  out += `<div class="field"><div class="row-between" style="padding-top:7px"><span class="lbl" style="padding:0">رمز عبور</span><button style="font-size:11px;color:var(--pri);font-weight:500" data-action="toggleLoginPw">${f.showPw ? 'پنهان' : 'نمایش'}</button></div>
    <input data-field="loginForm.password" type="${f.showPw ? 'text' : 'password'}" value="${esc(f.password)}" placeholder="••••••••" style="direction:ltr;letter-spacing:2px"></div>`;
  out += '</div>';
  out += `<div class="row-between" style="margin-top:16px">
    <button style="display:flex;align-items:center;gap:8px" data-action="toggleRemember">
      <span style="width:20px;height:20px;border-radius:7px;border:1px solid ${f.remember ? 'var(--pri)' : 'var(--line)'};background:${f.remember ? 'var(--pri)' : 'transparent'};display:flex;align-items:center;justify-content:center;color:var(--bg)">${f.remember ? icon('check', 12) : ''}</span>
      <span style="font-size:12px;color:var(--mut)">مرا به خاطر بسپار</span></button>
    <button style="font-size:12px;color:var(--pri);font-weight:500" data-action="goRecover">رمز را فراموش کرده‌اید؟</button>
  </div>`;
  out += `<button class="big-btn" style="height:56px;margin-top:22px" data-action="doLogin">ورود به حساب</button>`;
  out += `<div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:18px"><span style="font-size:12px;color:var(--mut)">حساب کاربری ندارید؟</span><button style="font-size:12px;color:var(--pri);font-weight:600" data-action="goSignup">ایجاد حساب</button></div>`;
  if (state.demo) out += `<div style="text-align:center;font-size:11px;color:var(--mut);margin-top:24px;line-height:18px">حساب نمونه: نام کاربری <b style="color:var(--ink)">nima</b> · رمز <b style="color:var(--ink)">۱۲۳۴</b></div>`;
  out += '</div>';
  return out;
}
function renderWelcome() {
  let out = '<div class="screen" style="min-height:100%;display:flex;flex-direction:column;justify-content:center;padding-bottom:40px">';
  out += authLogo();
  out += `<div style="text-align:center;font-size:13px;color:var(--mut);line-height:23px;margin:22px 8px 0">دفتر حساب شخصی و کسب‌وکار شما — همه‌چیز فقط روی همین دستگاه ذخیره می‌شود.</div>`;
  out += `<button class="big-btn" style="height:56px;margin-top:28px" data-action="goSignup">شروع با دفتر خالی</button>`;
  out += `<button class="ghost-btn" style="margin-top:10px" data-action="startDemo">اول نمونه را ببینم</button>`;
  out += `<div class="subtle" style="text-align:center;margin-top:12px;line-height:19px">در حالت نمونه، حساب‌ها و تراکنش‌های ساختگی نمایش داده می‌شود و هر وقت بخواهید با یک لمس دفتر واقعی را شروع می‌کنید.</div>`;
  out += '</div>';
  return out;
}
function renderSignup() {
  const f = state.signupForm;
  let out = '<div class="screen">';
  out += `<div style="display:flex;align-items:center;gap:10px;margin:2px 0 18px">${authBackBtn()}<div style="font-size:22px;font-weight:700">ایجاد حساب</div></div>`;
  out += `<div style="font-size:13px;color:var(--mut);margin-bottom:18px">در یک دقیقه دفتر حساب خودتان را بسازید</div>`;
  if (state.user && !state.demo && state.txs.length) {
    out += `<div class="plain-card" style="padding:12px 14px;margin-bottom:14px;border-color:rgba(255,120,100,.45);font-size:12px;line-height:20px;color:var(--neg)">ساخت حساب تازه، دفتر فعلی (${faDigits(state.txs.length)} تراکنش) را کنار می‌گذارد. یک نسخهٔ خودکار از آن نگه داشته می‌شود؛ بهتر است قبلش فایل پشتیبان هم بگیرید.</div>`;
  }
  out += '<div class="auth-form" style="display:flex;flex-direction:column;gap:10px">';
  out += `<div class="field"><div class="lbl">نام و نام خانوادگی</div><input data-field="signupForm.name" value="${esc(f.name)}" placeholder="مثلاً نیما مرادی"></div>`;
  out += `<div class="field"><div class="lbl">شمارهٔ موبایل</div><input data-field="signupForm.mobile" value="${esc(f.mobile)}" inputmode="tel" placeholder="09xxxxxxxxx" style="direction:ltr"></div>`;
  out += `<div class="field"><div class="lbl">نام کسب‌وکار <span style="opacity:.6">(اختیاری)</span></div><input data-field="signupForm.business" value="${esc(f.business)}" placeholder="مثلاً دفتر پخش آریا"></div>`;
  out += `<div class="field"><div class="lbl">نام کاربری</div><input data-field="signupForm.username" value="${esc(f.username)}" placeholder="nima" style="direction:ltr"></div>`;
  out += `<div class="field"><div class="row-between" style="padding-top:7px"><span class="lbl" style="padding:0">رمز عبور</span><button style="font-size:11px;color:var(--pri);font-weight:500" data-action="toggleSignupPw">${f.showPw ? 'پنهان' : 'نمایش'}</button></div>
    <input data-field="signupForm.password" type="${f.showPw ? 'text' : 'password'}" value="${esc(f.password)}" placeholder="حداقل ۴ کاراکتر" style="direction:ltr"></div>`;
  out += `<div class="field"><div class="lbl">تکرار رمز عبور</div><input data-field="signupForm.password2" type="${f.showPw ? 'text' : 'password'}" value="${esc(f.password2)}" placeholder="••••••••" style="direction:ltr"></div>`;
  out += '</div>';
  out += `<button class="big-btn" style="margin-top:20px" data-action="doSignup">ساخت حساب و ورود</button>`;
  out += `<div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:16px"><span style="font-size:12px;color:var(--mut)">حساب دارید؟</span><button style="font-size:12px;color:var(--pri);font-weight:600" data-action="backToLogin">ورود</button></div>`;
  out += '</div>';
  return out;
}
function renderRecover() {
  const f = state.recoverForm;
  const hasCode = !!state.user.rcHash;
  let out = '<div class="screen">';
  out += `<div style="display:flex;align-items:center;gap:10px;margin:2px 0 18px">${f.step === 2 ? `<button class="back-btn" data-action="recoverBack" aria-label="بازگشت">${icon('back')}</button>` : authBackBtn()}
    <div><div style="font-size:22px;font-weight:700">بازیابی رمز</div><div style="font-size:11px;color:var(--pri);font-weight:600;margin-top:2px">مرحله ${faDigits(f.step)} از ۲</div></div></div>`;
  if (f.step === 1) {
    out += `<div style="font-size:13px;color:var(--mut);line-height:22px;margin-bottom:16px">کد بازیابی ۱۲ حرفی‌ای را که هنگام ثبت‌نام (یا از صفحهٔ پروفایل) گرفتید وارد کنید.</div>
    <div class="auth-form" style="display:flex;flex-direction:column;gap:10px">
      <div class="field"><div class="lbl">نام کاربری</div><input data-field="recoverForm.username" value="${esc(f.username)}" autocomplete="username" style="direction:ltr"></div>
      <div class="field"><div class="lbl">کد بازیابی</div><input data-field="recoverForm.code" value="${esc(f.code)}" placeholder="XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" style="direction:ltr;text-align:center;letter-spacing:3px;font-size:18px;font-weight:700"></div>
    </div>
    <button class="big-btn" style="margin-top:20px" data-action="recoverVerify">تأیید کد</button>`;
    out += `<div class="plain-card" style="margin-top:22px;padding:14px 15px">
      <div style="font-size:12.5px;font-weight:600">${hasCode ? 'کد بازیابی را ندارید؟' : 'برای این حساب کد بازیابی ساخته نشده'}</div>
      <div style="font-size:11.5px;color:var(--mut);line-height:20px;margin-top:5px">داده‌ها فقط روی همین دستگاه است و بدون رمز یا کد بازیابی راهی برای ورود نیست. می‌توانید همه‌چیز را پاک کنید و از نو شروع کنید؛ اگر فایل پشتیبان دارید بعداً از تنظیمات بازگردانی‌اش کنید.</div>
      <button class="ghost-btn" style="margin-top:12px;color:var(--neg)" data-action="recoverWipe">${f.wipeArmed ? 'برای پاک‌کردن همه‌چیز دوباره بزنید' : 'پاک‌کردن همه‌چیز و شروع دوباره'}</button>
    </div>`;
  } else {
    out += `<div style="font-size:13px;color:var(--mut);margin-bottom:16px">کد درست بود. رمز عبور تازه‌ای انتخاب کنید.</div>
    <div class="auth-form" style="display:flex;flex-direction:column;gap:10px">
      <div class="field"><div class="lbl">رمز جدید</div><input data-field="recoverForm.password" type="password" value="${esc(f.password)}" placeholder="حداقل ۴ کاراکتر" autocomplete="new-password" style="direction:ltr"></div>
      <div class="field"><div class="lbl">تکرار رمز جدید</div><input data-field="recoverForm.password2" type="password" value="${esc(f.password2)}" placeholder="••••••••" autocomplete="new-password" style="direction:ltr"></div>
    </div>
    <button class="big-btn" style="margin-top:20px" data-action="recoverReset">بازنشانی رمز و ورود</button>`;
  }
  out += '</div>';
  return out;
}
function authBackBtn() { return `<button class="back-btn" data-action="backToLogin">${icon('back')}</button>`; }

/* ============================== render: profile page ============================== */
function renderProfilePage() {
  const f = state.profileForm;
  if (!f) { back(); return ''; }
  let out = '<div class="screen">';
  out += `<div style="display:flex;align-items:center;gap:10px;margin:6px 0 18px">${backBtn()}<div style="font-size:22px;font-weight:700">ویرایش پروفایل</div></div>`;
  out += `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;margin-bottom:20px">
    <span style="width:76px;height:76px;border-radius:999px;background:${f.avatarColor};display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.28)">${esc(initials(f.name) || '؟')}</span>
    <div style="display:flex;gap:8px">${BRANDS.map((b) => `<button style="width:30px;height:30px;border-radius:999px;background:${b};border:2px solid ${f.avatarColor === b ? 'var(--pri)' : 'transparent'}" data-action="pickAvatarColor" data-value="${encodeURIComponent(b)}"></button>`).join('')}</div>
  </div>`;
  out += '<div class="plain-card" style="overflow:hidden">';
  out += `<div style="padding:11px 16px;border-bottom:1px solid var(--line)"><div style="font-size:10.5px;color:var(--mut)">نام و نام خانوادگی</div><input data-field="profileForm.name" value="${esc(f.name)}" style="width:100%;background:none;border:0;outline:none;color:var(--ink);font-size:15px;font-weight:500;padding:5px 0 2px;text-align:right"></div>`;
  out += `<div style="padding:11px 16px;border-bottom:1px solid var(--line)"><div style="font-size:10.5px;color:var(--mut)">شمارهٔ موبایل</div><input data-field="profileForm.mobile" value="${esc(f.mobile)}" inputmode="tel" style="width:100%;background:none;border:0;outline:none;color:var(--ink);font-size:15px;font-weight:500;padding:5px 0 2px;text-align:right;direction:ltr"></div>`;
  out += `<div style="padding:11px 16px;border-bottom:1px solid var(--line)"><div style="font-size:10.5px;color:var(--mut)">نام کسب‌وکار</div><input data-field="profileForm.business" value="${esc(f.business)}" placeholder="اختیاری" style="width:100%;background:none;border:0;outline:none;color:var(--ink);font-size:15px;font-weight:500;padding:5px 0 2px;text-align:right"></div>`;
  out += `<div style="padding:11px 16px"><div style="font-size:10.5px;color:var(--mut)">ایمیل</div><input data-field="profileForm.email" value="${esc(f.email)}" inputmode="email" placeholder="you@example.com" style="width:100%;background:none;border:0;outline:none;color:var(--ink);font-size:15px;font-weight:500;padding:5px 0 2px;text-align:left;direction:ltr"></div>`;
  out += '</div>';
  out += `<div class="section-label">امنیت</div><div class="plain-card" style="overflow:hidden">
    <button class="list-row" style="border-radius:0" data-action="toggleProfilePw"><span class="glyph">${icon('lock', 16)}</span><span class="main"><span class="t1">تغییر رمز عبور</span></span>${icon('back', 14)}</button>`;
  if (f.pwOpen) {
    out += `<div class="pw-box" style="padding:0 16px 16px;display:flex;flex-direction:column;gap:9px">
      <input data-field="profileForm.pwCur" type="password" value="${esc(f.pwCur)}" placeholder="رمز فعلی" style="width:100%;background:var(--chip);border:1px solid var(--line);border-radius:14px;outline:none;color:var(--ink);font-size:14px;padding:12px 14px;text-align:right">
      <input data-field="profileForm.pwNew" type="password" value="${esc(f.pwNew)}" placeholder="رمز جدید" style="width:100%;background:var(--chip);border:1px solid var(--line);border-radius:14px;outline:none;color:var(--ink);font-size:14px;padding:12px 14px;text-align:right">
      <input data-field="profileForm.pwNew2" type="password" value="${esc(f.pwNew2)}" placeholder="تکرار رمز جدید" style="width:100%;background:var(--chip);border:1px solid var(--line);border-radius:14px;outline:none;color:var(--ink);font-size:14px;padding:12px 14px;text-align:right">
    </div>`;
  }
  out += `<button class="list-row" style="border-radius:0;border-top:1px solid var(--line)" data-action="newRecoveryCode">
      <span class="glyph" style="color:${state.user.rcHash ? 'var(--pos)' : 'var(--neg)'}">${icon('key', 16)}</span>
      <span class="main"><span class="t1">${state.user.rcHash ? 'ساخت کد بازیابی جدید' : 'ساخت کد بازیابی'}</span>
      <span class="t2" style="${state.user.rcHash ? '' : 'color:var(--neg)'}">${state.user.rcHash ? 'کد قبلی باطل می‌شود' : 'هنوز کد بازیابی ندارید — اگر رمز را فراموش کنید راهی برای ورود نیست'}</span></span></button>`;
  out += '</div>';
  out += `<button class="big-btn" style="margin-top:22px" data-action="saveProfile">ذخیرهٔ تغییرات</button>`;
  out += '</div>';
  out += renderNav();
  return out;
}

/* ============================== render: notifications ============================== */
function renderNotifications() {
  const groups = notifGroups();
  const unread = unreadCount();
  let out = '<div class="screen">';
  out += `<div style="display:flex;align-items:center;gap:10px;margin:6px 0 4px">${backBtn()}
    <div style="flex:1 1 auto;font-size:22px;font-weight:700">اعلان‌ها</div>
    ${unread ? `<button class="chip" data-action="markAllRead">خواندن همه</button>` : ''}</div>`;
  out += `<div class="subtle" style="margin-right:48px">${unread ? faDigits(unread) + ' اعلان خوانده‌نشده' : 'همه خوانده شد'}</div>`;
  if (!groups.length) {
    out += `<div class="empty-box" style="margin-top:24px"><div class="t">اعلانی نیست</div><div class="d">اعلان‌های تراکنش، سررسید و پشتیبان‌گیری اینجا می‌آیند</div></div>`;
  }
  groups.forEach((g) => {
    out += `<div class="section-label">${g.label}</div><div style="display:flex;flex-direction:column;gap:9px">`;
    g.items.forEach((n) => {
      const m = NOTIF_META[n.type] || NOTIF_META.weekly;
      out += `<div class="plain-card notif-card" data-nid="${esc(n.id)}" style="display:flex;gap:12px;padding:14px 15px;background:${n.read ? 'var(--card)' : 'var(--card2)'}">
        <span style="flex:0 0 auto;width:38px;height:38px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:${m.tint};color:${m.tone}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${m.glyph}</svg></span>
        <span style="flex:1 1 auto;min-width:0">
          <span style="display:flex;align-items:center;gap:6px"><span style="font-size:13px;font-weight:600">${esc(n.title)}</span>${n.read ? '' : `<span class="notif-dot" style="width:7px;height:7px;border-radius:999px;background:${m.tone}"></span>`}<span style="flex:1 1 auto"></span><span style="font-size:10px;color:var(--mut)">${esc(n.time)}</span></span>
          <span style="display:block;font-size:12px;color:var(--mut);line-height:19px;margin-top:4px">${esc(n.body)}</span>
          <span style="display:flex;align-items:center;gap:14px;margin-top:9px">
            <button style="font-size:11px;font-weight:600;color:${m.tone}" data-action="notifAct" data-id="${n.id}">${esc(m.cta)}</button>
            <button style="font-size:11px;font-weight:500;color:var(--mut)" data-action="removeNotif" data-id="${n.id}">حذف</button>
          </span>
        </span>
      </div>`;
    });
    out += '</div>';
  });
  out += '</div>';
  out += renderNav();
  return out;
}

/* ============================== render: nav ============================== */
function renderNav() {
  const active = {
    home: state.route === 'home',
    tx: state.route === 'tx',
    people: state.route === 'people',
    settings: state.route === 'settings'
  };
  // FAB halo phase follows wall-clock time, so re-renders never restart its breathing glow
  const phase = -((Date.now() % 4200) / 1000).toFixed(2);
  return `<div id="nav"><span class="nav-ind"></span>
    <button class="nav-btn ${active.home ? 'on' : ''}" data-action="nav" data-route="home">${icon('home')}<span>خانه</span></button>
    <button class="nav-btn ${active.tx ? 'on' : ''}" data-action="nav" data-route="tx">${icon('list')}<span>تراکنش‌ها</span></button>
    <div class="center-wrap"><button class="center-btn ${state.route === 'smart' ? 'on' : ''}" style="--halo-delay:${phase}s" data-action="goSmart" title="ثبت هوشمند">${icon('spark', 24)}</button></div>
    <button class="nav-btn ${active.people ? 'on' : ''}" data-action="nav" data-route="people">${icon('people')}<span>طرف حساب</span></button>
    <button class="nav-btn ${active.settings ? 'on' : ''}" data-action="nav" data-route="settings">${icon('settings')}<span>تنظیمات</span></button>
  </div>`;
}
