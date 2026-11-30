/* دفتر حساب — Bottom-sheet renderers (transaction, filters, account, person, recovery code, detail)
   Classic script sharing one global scope with the other files in js/ (loaded in order by index.html). */
'use strict';

/* ============================== render: tx sheet ============================== */
// Parties worth offering for a bank SMS (same sender before, same amount before, recent), shown until the user types
function sheetSuggestHtml(s) {
  const items = (s.suggest || []).map((x) => ({ x, p: state.people.find((p) => p.id === x.id) })).filter((r) => r.p);
  if (!items.length) return '';
  let out = '<div class="form-sub sh-suggest"><div class="sh-sg-row">';
  items.forEach((r, i) => { out += `<button class="chip sm${i === 0 && r.x.why ? ' hint' : ''}" data-action="pickSheetPerson" data-id="${r.p.id}">${esc(r.p.name)}</button>`; });
  out += '</div>';
  if (items[0].x.why) out += `<div class="sh-sg-why">${icon('spark', 12)} ${esc(items[0].p.name)}: ${esc(items[0].x.why)}</div>`;
  return out + '</div>';
}
function sheetPartyResults(s) {
  const q = (s.query || '').trim();
  if (!q) return sheetSuggestHtml(s);
  const results = cardPeople().filter((p) => p.name.indexOf(q) > -1).sort((a, b) => a.name.localeCompare(b.name, 'fa')).slice(0, 4);
  let out = '<div class="form-sub">';
  results.forEach((p) => {
    out += `<button class="list-row" style="padding:8px 11px;border-radius:12px;background:var(--chip);border:0" data-action="pickSheetPerson" data-id="${p.id}">
      <span class="main"><span class="t1" style="font-size:13px">${esc(p.name)}</span></span>
      <span style="font-size:11px;font-weight:600;color:${p.balance > 0 ? 'var(--pos)' : p.balance < 0 ? 'var(--neg)' : 'var(--mut)'}">${fmt(p.balance)}</span></button>`;
  });
  if (!results.length) out += `<button class="chip sm" style="width:100%;text-align:right;border:1px dashed var(--pri);color:var(--pri)" data-action="createSheetPerson">${icon('plus', 12)} افزودن «${esc(q)}» به‌عنوان طرف حساب جدید</button>`;
  return out + '</div>';
}

function renderTxSheetOverlay() {
  const s = state.sheet;
  if (!s.open) return '';
  const isSale = s.type === 'فروش';
  const isLoan = s.type === 'وام';
  const isTransfer = s.type === 'انتقال';
  const isWithdraw = s.type === 'برداشت';
  const val = storeAmt(s.amount);
  const acc = state.accounts.find((a) => a.id === s.accountId);
  const per = state.people.find((p) => p.id === s.personId);
  const overdraft = TYPES[s.type].sign < 0 && acc && val > acc.balance;
  const color = tone(s.type);
  const accLabel = (a) => a.bank.replace('بانک ', '');
  const amt = (v) => (v ? fmtIn(parseInt(toEn(v), 10)) : '');
  const today = jToday();
  const yest = addDays(today.jy, today.jm, today.jd, -1);
  const isToday = s.jy === today.jy && s.jm === today.jm && s.jd === today.jd;
  const isYest = s.jy === yest.jy && s.jm === yest.jm && s.jd === yest.jd;

  let out = '<div class="overlay" data-ov="txsheet"><div class="scrim" data-action="closeSheet"></div><div class="sheet compact fixed">';
  out += '<div class="handle"></div>';
  out += `<div class="sheet-title"><div class="t">${s.fromSms ? 'تکمیل پیامک بانک' + (s.smsTotal > 1 ? ' · ' + faDigits(s.smsIndex) + ' از ' + faDigits(s.smsTotal) : '') : s.editingId ? 'ویرایش تراکنش' : 'ثبت تراکنش'}</div>
    <button class="icon-btn sm" data-action="closeSheet" title="بستن">${icon('close', 15)}</button></div>`;
  if (s.fromSms && (s.smsCardGuessed || s.smsTypeGuessed)) {
    out += '<div class="sms-hint">';
    if (s.smsCardGuessed) out += `<div>کارت را از پیامک نفهمیدم؛ ثبت روی کدام کارت باشد؟</div><div class="sh-sg-row" style="margin-top:6px">${liveAccounts().map((a) => `<button class="chip sm ${a.id === s.accountId ? 'on' : ''}" data-action="smsPickCard" data-id="${a.id}">${esc(a.bank.replace('بانک ', ''))}</button>`).join('')}</div>`;
    if (s.smsTypeGuessed) out += '<div>نوع (واریز یا برداشت) از پیامک معلوم نبود؛ بررسی کنید.</div>';
    out += '</div>';
  }

  out += '<div class="seg" data-seg="type" style="margin-bottom:10px">';
  TYPE_ORDER.forEach((t) => { out += `<button class="${s.type === t ? 'on' : ''}" data-action="pickType" data-value="${t}">${t}</button>`; });
  out += '</div>';

  if (isSale) {
    const cost = storeAmt(s.costPrice);
    const profit = val && cost ? val - cost : null;
    out += `<div class="amt-pair swap" data-once="amt-sale">
      <div class="amt-compact"><div class="cap">قیمت خرید</div>
        <input data-field="sheet.costPrice" data-format="amount" value="${amt(s.costPrice)}" inputmode="numeric" placeholder="۰" style="color:var(--neg)"></div>
      <div class="amt-compact"><div class="cap">قیمت فروش</div>
        <input data-field="sheet.amount" data-format="amount" value="${amt(s.amount)}" inputmode="numeric" placeholder="۰" style="color:var(--pos)"></div>
    </div>
    <div id="sh-profit" style="text-align:center;font-size:12px;font-weight:600;margin-top:6px;color:${profit == null ? 'var(--mut)' : profit > 0 ? 'var(--pos)' : 'var(--neg)'}">${profit == null ? 'سود پس از وارد کردن هر دو قیمت محاسبه می‌شود' : 'سود ' + fmt(profit) + ' ' + esc(cur())}</div>`;
  } else {
    out += `<div class="amt-compact swap" data-once="amt-one">
      <div class="cap">مبلغ (${esc(cur())})</div>
      <input data-field="sheet.amount" data-format="amount" value="${amt(s.amount)}" inputmode="numeric" placeholder="۰" style="color:${color}">
      <div id="sh-over" style="font-size:11px;font-weight:600;color:var(--neg);${overdraft ? '' : 'display:none'}">بیشتر از موجودی حساب است</div>
    </div>`;
  }

  out += '<div class="form-group" style="margin-top:10px">';

  // The account is always the active card — every card is its own ledger
  out += `<div class="form-row"><span class="k">کارت</span><div class="v"><span class="card-lock">${acc ? `<span class="sw" style="background:${acc.brand}"></span>${esc(acc.bank)}` : '—'}</span></div></div>`;

  if (isLoan) {
    out += `<div class="form-row"><span class="k">بازگشت</span><div class="v" style="flex-wrap:nowrap">
      <input class="inl" data-field="sheet.expectedReturn" data-format="amount" value="${amt(s.expectedReturn)}" inputmode="numeric" placeholder="${s.amount ? amt(s.amount) + ' (اختیاری)' : 'اختیاری'}" style="font-weight:700;color:var(--pri)">
      <span style="font-size:11px;color:var(--mut)">${esc(cur())}</span></div></div>`;
  }

  out += `<div class="form-row" id="sh-party-row"><span class="k">طرف حساب</span><div class="v" style="flex-wrap:nowrap">`;
  if (per) {
    out += `<span style="flex:1 1 auto;min-width:0;display:flex;align-items:baseline;gap:7px;overflow:hidden">
        <b style="font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(per.name)}</b>
        ${per.internal ? '' : `<span style="font-size:11px;white-space:nowrap;color:${per.balance > 0 ? 'var(--pos)' : per.balance < 0 ? 'var(--neg)' : 'var(--mut)'}">${fmt(per.balance)}</span>`}
      </span>
      <button class="chip sm" data-action="clearSheetPerson">تغییر</button>`;
  } else {
    out += `<input class="inl" data-field="sheet.query" value="${esc(s.query)}" placeholder="نام را بنویسید؛ اگر نبود، همین‌جا بسازید" autocomplete="off">`;
  }
  out += '</div></div>';
  out += `<div id="sh-party">${per ? '' : sheetPartyResults(s)}</div>`;
  // Everyday expenses, bank interest and profit-pot withdrawals have nobody to name
  if (!per && !isSale) out += `<div class="form-sub" style="padding-top:4px"><button class="chip sm" style="width:100%;text-align:right" data-action="pickSheetPerson" data-id="0">بدون طرف حساب</button></div>`;

  const other = !isToday && !isYest;
  out += `<div class="form-row"><span class="k">تاریخ</span><div class="v">
    <button class="chip sm ${isToday && !s.calOpen ? 'on' : ''}" data-action="pickDateToday">امروز</button>
    <button class="chip sm ${isYest && !s.calOpen ? 'on' : ''}" data-action="pickDateYesterday">دیروز</button>
    <button class="chip sm ${s.calOpen || other ? 'on' : ''}" data-action="toggleCal" style="display:inline-flex;align-items:center;gap:5px">${icon('calendar', 13)}${other ? (s.jy === today.jy ? shortDate(s.jy, s.jm, s.jd) : dateLabel(s.jy, s.jm, s.jd)) : 'تقویم'}</button>
  </div></div>`;
  if (s.calOpen) {
    out += `<div class="form-sub cal-box" data-once="cal" style="padding-top:6px">
      <div class="row-between" style="margin-bottom:8px">
        <button class="icon-btn sm" data-action="calNext" title="ماه بعد">${icon('back', 13)}</button>
        <span style="font-size:13px;font-weight:700">${JMONTHS[s.calM - 1]} ${faDigits(s.calY)}</span>
        <button class="icon-btn sm" style="transform:scaleX(-1)" data-action="calPrev" title="ماه قبل">${icon('back', 13)}</button>
      </div>
      <div class="cal-grid${_calDir ? ' cal-' + _calDir : ''}" style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px">`;
    _calDir = null;
    WEEK.forEach((w) => { out += `<span style="text-align:center;font-size:10.5px;color:var(--mut);padding-bottom:2px">${w}</span>`; });
    const lead = jWeekday(s.calY, s.calM, 1);
    const days = jDaysInMonth(s.calY, s.calM);
    for (let i = 0; i < lead; i++) out += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const isSel = s.calY === s.jy && s.calM === s.jm && d === s.jd;
      out += `<button style="height:32px;border-radius:10px;font-size:12.5px;font-weight:600;background:${isSel ? 'var(--pri)' : 'var(--chip)'};color:${isSel ? 'var(--bg)' : 'var(--ink)'}" data-action="pickCalDay" data-day="${d}">${faDigits(d)}</button>`;
    }
    out += '</div></div>';
  }

  const scope = s.scope || guessScope(s.type, s.category);
  out += `<div class="form-row"><span class="k">دفتر</span><div class="v"><div class="seg" data-seg="scope" style="flex:1 1 auto">
    <button class="${scope === 'شخصی' ? 'on' : ''}" data-action="pickScope" data-value="شخصی">شخصی</button>
    <button class="${scope === 'کاری' ? 'on' : ''}" data-action="pickScope" data-value="کاری">کاری</button>
  </div></div></div>`;

  let pb = null;
  if (isWithdraw) {
    out += `<div class="form-row"><span class="k">دسته</span><div class="v" style="flex-wrap:nowrap">
      <select class="inl" data-field="sheet.category" aria-label="دسته هزینه">
        <option value="">بدون دسته</option>
        ${CAT_LIST.map((c) => `<option value="${esc(c)}" ${s.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
      </select>
      <span style="flex:0 0 auto;display:flex;color:var(--mut);pointer-events:none">${icon('chevronDown', 15)}</span>
    </div></div>`;
    pb = profitBook();
    out += `<div class="form-row"><span class="k" style="flex-basis:auto">از صندوق سود</span><div class="v" style="justify-content:flex-end;flex-wrap:nowrap">
      <span style="font-size:11px;color:var(--mut);white-space:nowrap">مانده ${fmt(pb.remaining)}</span>
      <button class="switch ${s.fromProfit ? 'on' : ''}" data-action="toggleSheetFromProfit" title="برداشت از صندوق سود"><span class="knob"></span></button>
    </div></div>`;
  }

  if (isSale) {
    out += `<div class="form-row"><span class="k">وضعیت</span><div class="v"><div class="seg" data-seg="paid" style="flex:1 1 auto">
      <button class="${s.paid ? 'on' : ''}" data-action="setPaid" data-value="1">پرداخت‌شده</button>
      <button class="${!s.paid ? 'on neg' : ''}" data-action="setPaid" data-value="0">نسیه</button>
    </div></div></div>`;
  }

  out += `<div class="form-row"><span class="k">یادداشت</span><div class="v" style="flex-wrap:nowrap">
    <textarea class="inl autogrow" data-field="sheet.note" rows="1" maxlength="200" placeholder="اختیاری">${esc(s.note)}</textarea>
  </div></div>`;
  out += '</div>';

  out += '<div class="submit-slot">';
  if (isSale && !s.paid) out += `<div style="font-size:11px;color:var(--neg);margin-top:7px;line-height:17px;text-align:center">قیمت خرید همین حالا از حساب کم می‌شود؛ مبلغ فروش تا وصول، بدهی مشتری است</div>`;
  else if (isSale) out += `<div style="font-size:11px;color:var(--mut);margin-top:7px;line-height:17px;text-align:center">خرید و فروش با هم ثبت می‌شود: قیمت خرید از حساب کم و مبلغ فروش به آن واریز می‌شود</div>`;
  if (isWithdraw && s.fromProfit && pb && val > pb.remaining) out += `<div style="font-size:11px;color:var(--neg);margin-top:7px;text-align:center">بیشتر از مانده صندوق سود — مابقی از سرمایه کم می‌شود</div>`;

  const disabled = !val || (s.personId === null) ? 'disabled' : '';
  if (s.fromSms) {
    if (s.smsSeenBefore) out += '<div style="font-size:11px;color:var(--mut);margin-top:7px;text-align:center">این پیامک قبلاً هم ثبت شده بود؛ ثبت دوباره مانعی ندارد.</div>';
    out += `<div style="font-size:11px;color:var(--mut);margin-top:7px;text-align:center">مبلغ و تاریخ از پیامک بانک خوانده شد · <button style="color:var(--neg);font-size:11px;font-weight:600" data-action="dropSms">کنار گذاشتن این پیامک</button></div>`;
  }
  out += `<button class="big-btn" style="margin-top:12px;height:50px" ${disabled} data-action="submitTx">${s.editingId ? 'ذخیره تغییرات' : 'ثبت ' + s.type}</button>`;
  out += '</div>';
  out += '</div></div>';
  return out;
}

/* ============================== render: tx filter sheet ============================== */
function renderTxFilterSheet() {
  const s = state.tx;
  if (!s.filterSheet || state.route !== 'tx') return '';
  const count = filteredTxs().length;
  let out = '<div class="overlay" data-ov="txfilter"><div class="scrim" data-action="closeTxFilters"></div><div class="sheet compact">';
  out += '<div class="handle"></div>';
  out += `<div class="sheet-title"><div class="t">فیلتر تراکنش‌ها</div>
    <button class="icon-btn sm" data-action="closeTxFilters" title="بستن">${icon('close', 15)}</button></div>`;

  out += `<div class="filter-section" style="margin-top:4px"><div class="h">نوع تراکنش</div><div class="chips-wrap">`;
  out += `<button class="chip sm ${s.filter === 'همه' ? 'on' : ''}" data-action="txFilter" data-value="همه">همه</button>`;
  TYPE_ORDER.forEach((t) => { out += `<button class="chip sm ${s.filter === t ? 'on' : ''}" data-action="txFilter" data-value="${t}">${t}</button>`; });
  out += '</div></div>';

  out += `<div class="filter-section"><div class="h">مرتب‌سازی</div>
    <div class="seg" data-seg="sort">
      <button class="${s.sort === 'date' ? 'on' : ''}" data-action="txSortSet" data-value="date">جدیدترین</button>
      <button class="${s.sort === 'amount' ? 'on' : ''}" data-action="txSortSet" data-value="amount">بیشترین مبلغ</button>
    </div></div>`;

  out += `<div class="filter-section"><div class="h">طرف حساب</div><div class="chips-wrap">`;
  out += `<button class="chip sm ${s.partyFilter === null ? 'on' : ''}" data-action="pickPartyFilter" data-id="">همه</button>`;
  cardPeople().forEach((p) => { out += `<button class="chip sm ${s.partyFilter === p.id ? 'on' : ''}" data-action="pickPartyFilter" data-id="${p.id}">${esc(p.name)}</button>`; });
  out += '</div></div>';

  out += `<div style="display:flex;gap:8px;margin-top:20px">
    <button class="ghost-btn" style="flex:0 0 112px;height:50px" data-action="resetTxFilterOnly">پاک‌کردن</button>
    <button class="big-btn" style="flex:1 1 auto;height:50px" data-action="closeTxFilters">نمایش ${faDigits(count)} نتیجه</button>
  </div>`;
  out += '</div></div>';
  return out;
}

/* ============================== render: account sheet ============================== */
// Same compact form system as the transaction sheet: label beside value, one grouped card
function renderAccSheetOverlay() {
  const s = state.accSheet;
  if (!s.open) return '';
  let out = '<div class="overlay" data-ov="acc"><div class="scrim" data-action="closeAccSheet"></div><div class="sheet compact">';
  out += '<div class="handle"></div>';
  out += `<div class="sheet-title"><div class="t">${s.editingId ? 'ویرایش حساب' : 'حساب یا کارت جدید'}</div>
    <button class="icon-btn sm" data-action="closeAccSheet" title="بستن">${icon('close', 15)}</button></div>`;
  // live card preview
  out += `<div class="acc-preview" style="background:${s.brand}">
    <span class="chip-num">${esc(shortName((s.bank || '').trim() || 'حساب'))}</span>
    <span style="flex:1 1 auto;min-width:0"><span id="acc-pv-name" style="display:block;font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc((s.bank || '').trim() || 'نام حساب')}</span>
    <span id="acc-pv-pan" dir="ltr" style="display:block;font-size:11.5px;opacity:.85;margin-top:2px;text-align:right;letter-spacing:1px">${s.pan ? faDigits(s.pan) : esc(s.kind)}</span></span>
  </div>`;
  out += '<div class="form-group acc-form" style="margin-top:10px">';
  out += `<div class="form-row"><span class="k">نام حساب</span><div class="v"><input class="inl" data-field="accSheet.bank" value="${esc(s.bank)}" placeholder="مثلاً بانک ملت" autocomplete="off"></div></div>`;
  out += `<div class="form-row"><span class="k">نوع</span><div class="v"><div class="seg" data-seg="acckind" style="flex:1 1 auto">`;
  ACC_KINDS.forEach((k) => { out += `<button class="${s.kind === k ? 'on' : ''}" data-action="pickAccKind" data-value="${k}">${k}</button>`; });
  out += '</div></div></div>';
  out += `<div class="form-row"><span class="k">شماره کارت</span><div class="v"><input class="inl" data-field="accSheet.pan" data-format="pan" value="${esc(s.pan)}" inputmode="numeric" placeholder="۶۱۰۴ ۳۳۷۸ ۹۰۲۱ ۴۸۲۱" autocomplete="off" dir="ltr" style="text-align:right;letter-spacing:.5px"></div></div>`;
  out += `<div class="form-row"><span class="k">شماره شبا</span><div class="v"><input class="inl" data-field="accSheet.iban" data-format="iban" value="${esc(s.iban)}" placeholder="IR…" autocomplete="off" autocapitalize="characters" dir="ltr" style="text-align:right;font-size:13px"></div></div>`;
  // Used to route bank SMS to this card (Mellat SMS show the account number; Blu is matched by name)
  out += `<div class="form-row"><span class="k">شماره حساب</span><div class="v"><input class="inl" data-field="accSheet.accNo" value="${esc(s.accNo || '')}" inputmode="numeric" placeholder="برای تشخیص پیامک بانک (اختیاری)" autocomplete="off" dir="ltr" style="text-align:right"></div></div>`;
  out += `<div class="form-row"><span class="k">واحد پیامک</span><div class="v"><div class="seg" data-seg="smsunit" style="flex:1 1 auto">
    <button class="${(s.smsUnit || 'ریال') === 'ریال' ? 'on' : ''}" data-action="pickSmsUnit" data-value="ریال">ریال</button>
    <button class="${s.smsUnit === 'تومان' ? 'on' : ''}" data-action="pickSmsUnit" data-value="تومان">تومان</button>
  </div></div></div>`;
  out += `<div class="form-row"><span class="k">موجودی اولیه</span><div class="v" style="flex-wrap:nowrap"><input class="inl" data-field="accSheet.opening" data-format="amount" value="${s.opening ? fmtIn(parseInt(toEn(s.opening), 10)) : ''}" inputmode="numeric" placeholder="۰" style="font-weight:700"><span style="font-size:11px;color:var(--mut)">${esc(cur())}</span></div></div>`;
  out += `<div class="form-row"><span class="k">رنگ کارت</span><div class="v swatches">`;
  BRANDS.forEach((b) => { out += `<button class="swatch${s.brand === b ? ' on' : ''}" style="background:${b}" data-action="pickAccBrand" data-value="${encodeURIComponent(b)}" aria-label="رنگ کارت"></button>`; });
  out += '</div></div>';
  out += '</div>';
  out += `<div class="submit-slot"><button class="big-btn" style="margin-top:14px;height:50px" data-action="saveAccount">${s.editingId ? 'ذخیره تغییرات' : 'افزودن حساب'}</button>`;
  if (s.editingId) {
    const n = state.txs.filter((t) => t.accountId === s.editingId).length;
    out += `<button class="ghost-btn" style="margin-top:10px;height:44px;color:var(--neg)" data-action="deleteAccount" data-id="${s.editingId}">${s.delArmed ? 'برای حذف کارت و ' + faDigits(n) + ' تراکنشش دوباره بزنید' : 'حذف کارت'}</button>`;
  }
  out += '</div>';
  out += '</div></div>';
  return out;
}

/* ============================== render: person sheet ============================== */
function renderPersonSheetOverlay() {
  const s = state.personSheet;
  if (!s.open) return '';
  const val = parseInt(toEn(s.opening) || '0', 10);
  let out = '<div class="overlay" data-ov="person"><div class="scrim" data-action="closePersonSheet"></div><div class="sheet compact">';
  out += '<div class="handle"></div>';
  out += `<div class="sheet-title"><div class="t">${s.editingId ? 'ویرایش طرف حساب' : 'طرف حساب جدید'}</div>
    <button class="icon-btn sm" data-action="closePersonSheet" title="بستن">${icon('close', 15)}</button></div>`;
  out += '<div class="form-group person-form">';
  out += `<div class="form-row"><span class="k">نام</span><div class="v"><input class="inl" data-field="personSheet.name" value="${esc(s.name)}" placeholder="مثلاً علی رضایی" autocomplete="off"></div></div>`;
  out += `<div class="form-row"><span class="k">نقش</span><div class="v">`;
  PARTY_ROLES.forEach((r) => { out += `<button class="chip sm ${s.role === r ? 'on' : ''}" data-action="pickPersonRole" data-value="${r}">${r}</button>`; });
  out += '</div></div>';
  out += `<div class="form-row"><span class="k">مانده اولیه</span><div class="v" style="flex-wrap:nowrap"><input class="inl" data-field="personSheet.opening" data-format="amount" value="${val ? fmtIn(val) : ''}" inputmode="numeric" placeholder="۰ (بی‌حساب)" style="font-weight:700"><span style="font-size:11px;color:var(--mut)">${esc(cur())}</span></div></div>`;
  out += `<div class="form-row"><span class="k">جهت</span><div class="v"><div class="seg" data-seg="pdir" style="flex:1 1 auto">
    <button class="${s.dir !== 'me' ? 'on' : ''}" data-action="pickPersonDir" data-value="they">او بدهکار است</button>
    <button class="${s.dir === 'me' ? 'on neg' : ''}" data-action="pickPersonDir" data-value="me">من بدهکارم</button>
  </div></div></div>`;
  out += '</div>';
  if (s.editingId) {
    const p = state.people.find((x) => x.id === s.editingId);
    const used = state.txs.some((t) => t.personId === s.editingId);
    if (p && !used) {
      out += `<button class="ghost-btn" style="margin-top:10px;height:44px;color:var(--neg)" data-action="deletePerson" data-id="${p.id}">${s.delArmed ? 'برای حذف دوباره بزنید' : 'حذف این طرف حساب'}</button>`;
    } else if (p) {
      out += `<button class="ghost-btn" style="margin-top:10px;height:44px" data-action="archivePerson" data-id="${p.id}">${p.archived ? 'بازگردانی از بایگانی' : 'بایگانی (پنهان از فهرست‌ها، تاریخچه می‌ماند)'}</button>`;
    }
  }
  out += `<div class="subtle" style="margin:8px 4px 0;line-height:18px">اگر از قبل با این شخص حساب باز دارید، مبلغ و جهتش را وارد کنید؛ وگرنه خالی بگذارید.</div>`;
  out += `<div class="submit-slot"><button class="big-btn" style="margin-top:14px;height:50px" data-action="savePerson">${s.editingId ? 'ذخیره تغییرات' : 'افزودن طرف حساب'}</button></div>`;
  out += '</div></div>';
  return out;
}

/* ============================== render: SMS paste fallback ============================== */
function renderSmsPasteOverlay() {
  const s = state.smsPaste;
  if (!s || !s.open || state.authScreen !== 'app') return '';
  return `<div class="overlay" data-ov="smspaste"><div class="scrim" data-action="closeSmsPaste"></div><div class="sheet compact">
    <div class="handle"></div>
    <div class="sheet-title"><div class="t">چسباندن پیامک بانک</div><button class="icon-btn sm" data-action="closeSmsPaste" title="بستن">${icon('close', 15)}</button></div>
    <div class="subtle" style="line-height:20px;margin-bottom:10px">اجازهٔ خواندن حافظهٔ کپی داده نشد. داخل کادر انگشت نگه دارید و «Paste» را بزنید. چند پیامک را هم می‌توانید یک‌جا بچسبانید.</div>
    <div class="form-group"><div class="form-row"><div class="v"><textarea class="inl" data-field="smsPaste.text" rows="5" style="height:120px;max-height:200px" placeholder="متن پیامک بانک را اینجا بچسبانید">${esc(s.text)}</textarea></div></div></div>
    <div class="submit-slot"><button class="big-btn" style="margin-top:14px;height:50px" data-action="smsPasteImport">ثبت</button></div>
  </div></div>`;
}

/* ============================== render: recovery code sheet ============================== */
function renderRecoveryOverlay() {
  const r = state.rcode;
  if (!r || !r.open || state.authScreen !== 'app') return '';
  return `<div class="overlay" data-ov="rcode"><div class="scrim" data-action="closeRecoveryCode"></div><div class="sheet compact">
    <div class="handle"></div>
    <div class="sheet-title"><div class="t">کد بازیابی شما</div><button class="icon-btn sm" data-action="closeRecoveryCode" title="بستن">${icon('close', 15)}</button></div>
    <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:4px 6px 0">
      <span style="width:52px;height:52px;border-radius:18px;background:rgba(74,225,131,.14);color:var(--pos);display:flex;align-items:center;justify-content:center">${icon('shield', 26)}</span>
      <div style="font-size:12.5px;color:var(--mut);line-height:21px">اگر رمز را فراموش کنید، فقط با این کد می‌توانید وارد شوید. آن را جای امنی یادداشت کنید — دوباره نمایش داده نمی‌شود.</div>
      <div class="rc-code" dir="ltr">${esc(r.code)}</div>
    </div>
    <div style="display:flex;gap:9px;margin-top:16px">
      <button class="ghost-btn" style="flex:0 0 120px;height:50px;display:flex;align-items:center;justify-content:center;gap:7px" data-action="copyRecoveryCode">${icon('copy', 15)} کپی</button>
      <button class="big-btn" style="flex:1 1 auto;height:50px" data-action="closeRecoveryCode">یادداشت کردم</button>
    </div>
  </div></div>`;
}

/* ============================== render: tx detail sheet ============================== */
function renderDetailOverlay() {
  const d = state.detail;
  if (!d.open) return '';
  const t = state.txs.find((x) => x.id === d.id);
  if (!t) return '';
  const v = txView(t);
  const acc = state.accounts.find((a) => a.id === t.accountId);
  const per = state.people.find((p) => p.id === t.personId);
  const isSale = t.type === 'فروش' && t.costPrice;
  const isLoan = t.type === 'وام';
  const isNesieh = t.type === 'فروش' && t.paid === false;

  let out = '<div class="overlay" data-ov="detail"><div class="scrim" data-action="closeDetail"></div><div class="sheet">';
  out += '<div class="handle"></div>';
  out += `<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <span style="width:52px;height:52px;border-radius:18px;background:var(--chip);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:${v.color}">${esc(v.glyph)}</span>
    <span class="subtle">${esc(t.type)}${t.autoFor ? ' · وصول فروش' : ''}</span>
    <span style="display:flex;align-items:baseline;gap:6px"><span style="font-size:28px;font-weight:700;color:${v.color}">${v.amountText.charAt(0) === '+' || v.amountText.charAt(0) === '−' ? v.amountText.charAt(0) : ''}<span data-count="det-${t.id}" data-val="${t.amount}" data-intro="1">${fmt(t.amount)}</span></span><span class="subtle">${esc(cur())}</span></span>
  </div>`;

  if (isSale) {
    out += `<div style="display:flex;gap:10px;margin-top:14px">
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);border:1px solid var(--line);padding:10px;text-align:center"><div class="subtle">قیمت خرید</div><div style="font-size:15px;font-weight:700;color:var(--neg);margin-top:4px">${fmt(t.costPrice)}</div></div>
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);border:1px solid var(--line);padding:10px;text-align:center"><div class="subtle">سود خالص</div><div style="font-size:15px;font-weight:700;color:var(--pos);margin-top:4px">${fmt(t.amount - t.costPrice)}</div></div>
    </div>`;
  }
  if (isLoan) {
    out += `<div style="display:flex;gap:10px;margin-top:14px">
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);border:1px solid var(--line);padding:10px;text-align:center"><div class="subtle">بازگشت مورد انتظار</div><div style="font-size:15px;font-weight:700;color:var(--pri);margin-top:4px">${fmt(t.expectedReturn || t.amount)}</div></div>
      <div style="flex:1 1 0;border-radius:16px;background:var(--chip);border:1px solid var(--line);padding:10px;text-align:center"><div class="subtle">سود یا کارمزد</div><div style="font-size:15px;font-weight:700;color:var(--neg);margin-top:4px">${fmt(Math.max(0, (t.expectedReturn || t.amount) - t.amount))}</div></div>
    </div>`;
  }
  if (isNesieh) {
    out += `<div style="display:flex;justify-content:center;margin-top:12px"><span class="pill" style="background:rgba(220,70,50,.15);color:var(--neg);border:1px solid rgba(220,70,50,.3)">نسیه — هنوز وصول نشده</span></div>
    <div style="text-align:center;font-size:11px;color:var(--mut);margin-top:7px;line-height:17px">قیمت خرید ${fmt(t.costPrice)} ${esc(cur())} از حساب کم شد · بدهی مشتری ${fmt(t.amount)} ${esc(cur())}</div>`;
  }

  out += `<div class="plain-card" style="overflow:hidden;margin-top:18px">
    <div style="display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid var(--line)"><span class="subtle" style="flex:0 0 78px">حساب</span><span style="flex:1 1 auto;font-size:13px;font-weight:500">${esc(acc ? acc.bank : '—')}${t.targetId ? ' ← ' + esc((state.accounts.find((a) => a.id === t.targetId) || {}).bank || '') : ''}</span></div>
    <div style="display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid var(--line)"><span class="subtle" style="flex:0 0 78px">طرف حساب</span><span style="flex:1 1 auto;font-size:13px;font-weight:500">${esc(per ? per.name : '—')}</span></div>
    <div style="display:flex;align-items:center;gap:10px;padding:13px 16px;${t.note ? 'border-bottom:1px solid var(--line)' : ''}"><span class="subtle" style="flex:0 0 78px">تاریخ</span><span style="flex:1 1 auto;font-size:13px;font-weight:500">${v.date}</span></div>
    ${t.note ? `<div style="display:flex;align-items:flex-start;gap:10px;padding:13px 16px"><span class="subtle" style="flex:0 0 78px">یادداشت</span><span style="flex:1 1 auto;min-width:0;font-size:13px;font-weight:500;line-height:21px;word-break:break-word">${esc(t.note)}</span></div>` : ''}
  </div>`;

  out += `<div style="display:flex;gap:10px;margin-top:16px">
    <button class="big-btn" style="flex:1 1 0" data-action="openEditSheet" data-id="${t.id}">ویرایش</button>
    <button class="ghost-btn" style="flex:0 0 118px;color:var(--neg)" data-action="deleteDetailTx">${d.confirmDelete ? 'مطمئنید؟' : 'حذف'}</button>
  </div>`;
  out += '</div></div>';
  return out;
}
