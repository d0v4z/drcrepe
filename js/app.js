/* Dr. Crêpe: language, sauces, menu, the order box and WhatsApp. The menu lives in data.js and /admin. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var H = document.documentElement, R = H.dataset.r || '', RM = matchMedia('(prefers-reduced-motion: reduce)').matches, D = window.DRC;
  var ar = function () { return H.lang === 'ar'; }, tr = function (e, a) { return ar() ? a : e; }, tx = function (o) { return (o && (ar() ? o.ar || o.en : o.en)) || ''; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var track = function (n, p) { if (window.va) window.va('event', { name: n, data: p }); };
  var has = function (n) { return n != null && n !== '' && !isNaN(n); };
  var rate = function () { return +D.info.rate || 90000; };
  var usd = function (l) { var n = Math.round(l / rate() * 100) / 100; return '\u2066$' + (n % 1 ? n.toFixed(2) : n) + '\u2069'; };
  var lbp = function (l) { return '\u2066' + (+l).toLocaleString('en-US') + '\u2069 ' + tr('LBP', 'ل.ل'); };
  var plain = function (v) { return String(v).replace(/[\u2066\u2069]/g, ''); };
  if (window.LIVE) window.LIVE.money = usd;

  var item = function (id) { return D.menu.find(function (m) { return m.id === id && !m.hidden; }); };
  var byCat = function (c) { return D.menu.filter(function (m) { return m.cat === c && !m.hidden; }); };
  var opts = function (m) { return m.opts && m.opts.length ? m.opts : null; };
  var low = function (m) { var P = opts(m) ? m.opts.map(function (o) { return o.price; }).filter(has) : [m.price].filter(has); return P.length ? Math.min.apply(0, P) : null; };
  var url = function (i) { return /^(https?:|data:)/.test(i) ? i : R + i; };
  var SA = [['pistachio', /pistach/i], ['lotus', /lotus/i], ['dubai', /dubai/i], ['belgian', /belgi/i], ['kinder', /kinder/i], ['white', /white/i], ['mix', /mix/i], ['nutella', /nutella|choc/i]];
  var sc = function (n) { var s = SA.find(function (x) { return x[1].test(n); }); return s ? s[0] : 'dr'; };
  var sauce = function (m) { return 's-' + (/^[a-z]+$/.test(m.sauce || '') ? m.sauce : sc(m.name.en)); };
  var price = function (n, from) { return '<span class="p">' + (has(n) ? (from ? tr('From ', 'من ') : '') + usd(n) + '<small>' + lbp(n) + '</small>' : tr('Price on WhatsApp', 'السعر عالواتساب')) + '</span>'; };

  /* the box: "id" or "id|2" (option) = quantity */
  var cart = get('drc-box', {}), sel = {};
  function line(k) { var a = k.split('|'), m = item(a[0]); if (!m || m.soldout) return null; var o = opts(m) ? m.opts[+a[1] || 0] : null; if (opts(m) && !o) return null; var p = o ? o.price : m.price; return { k: k, m: m, o: o, q: cart[k] || 0, price: has(p) ? +p : null }; }
  var lines = function () { return Object.keys(cart).map(line).filter(Boolean); };
  var sum = function () { var t = 0, n = 0, ask = 0; lines().forEach(function (l) { n += l.q; if (l.price == null) ask += l.q; else t += l.price * l.q; }); return { t: t, n: n, ask: ask }; };
  function set(k, q) { if (q > 0) cart[k] = Math.min(q, 50); else delete cart[k]; put('drc-box', cart); $$('[data-ac]').forEach(function (e) { if (e.dataset.ac === k) e.innerHTML = ctl(k, e.dataset.w); }); box(); }
  function ctl(k, w) {
    var l = line(k); if (!l) return '<span class="sold">' + tr('Sold out', 'خلصت') + '</span>'; var n = esc(tx(l.m.name));
    return l.q ? '<span class="stp"><button type="button" data-d="-1" aria-label="' + tr('One less ', 'نقّص ') + n + '">−</button><b>' + l.q + '</b><button type="button" data-d="1" aria-label="' + tr('One more ', 'زيد ') + n + '">+</button></span>'
      : '<button type="button" class="add" data-d="1">' + (w ? esc(w) : tr('Add', 'زيد')) + '<span class="vh"> ' + n + '</span></button>';
  }
  var ac = function (k, w) { return '<span class="ac" style="display:contents" data-ac="' + esc(k) + '"' + (w ? ' data-w="' + esc(w) + '"' : '') + '>' + ctl(k, w) + '</span>'; };
  var key = function (m) { return opts(m) ? m.id + '|' + (sel[m.id] || 0) : m.id; };
  function plus(k) { var l = line(k); if (!l) return; set(k, l.q + 1); $('#say').textContent = tx(l.m.name) + tr(' added', ' انزادت'); track('add_to_cart', { item: l.m.name.en }); var B = $('#bx'); if (B) { B.classList.remove('hop'); B.offsetWidth; B.classList.add('hop'); } }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ac] [data-d]'); if (!b) return; var h = b.closest('[data-ac]'), k = h.dataset.ac, L = b.closest('.ln');
    if (+b.dataset.d > 0) plus(k); else { set(k, (cart[k] || 0) - 1); if (L && !cart[k] && !RM) { L.classList.add('go'); return setTimeout(order, 230); } }
    if (L) { order(); h = $$('[data-ac]').find(function (x) { return x.dataset.ac === k; }); } var f = h && ($('[data-d="' + b.dataset.d + '"]', h) || $('button', h)); if (f) f.focus({ preventScroll: true });
  });
  function box() {
    var s = sum(), B = $('#bx'), K = $('#bar'); if (!B) return;
    $('#bxn').textContent = s.n || ''; B.classList.toggle('n', s.n > 0); K.classList.toggle('on', s.n > 0); K.inert = !s.n; document.body.classList.toggle('cartup', s.n > 0);
    if (s.n) { $('#bari').textContent = tr('Finish your order', 'كمّل طلبك') + ' (' + s.n + ')'; $('#bart').textContent = s.t ? usd(s.t) + (s.ask ? ' +' : '') : ''; }
  }

  /* home */
  var LN = [['nutella', 'Nutella', 'نوتيلا'], ['white', 'White', 'بيضا'], ['lotus', 'Lotus', 'لوتس'], ['kinder', 'Kinder', 'كيندر'], ['pistachio', 'Pistachio', 'فستق']], cur = 'lotus';
  var KIND = { crepe: ['Crêpe', 'كريب'], mini: ['Minis', 'ميني'], waffle: ['Waffle', 'وافل'] };
  function stage() {
    var S = $('#sauce'); if (!S) return; S.className = 'sauce s-' + cur;
    $$('#lanes button').forEach(function (b) { var on = b.dataset.s === cur; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    var P = ['crepe', 'mini', 'waffle'].map(function (c) { return byCat(c).find(function (m) { return sauce(m) === 's-' + cur && m.img; }); }).filter(Boolean), el = $('#stage');
    el.className = 'stage' + (P.length === 2 ? ' n2' : '');
    el.innerHTML = P.map(function (m, i) { return '<article class="tile" style="--i:' + i + '"><img src="' + esc(url(m.img)) + '" alt="' + esc(tx(m.name)) + '" loading="lazy"><div><span><h3>' + tr(KIND[m.cat][0], KIND[m.cat][1]) + '</h3>' + price(low(m), opts(m)) + '</span>' + ac(key(m), opts(m) ? tr('Add 8', 'زيد 8') : '') + '</div></article>'; }).join('');
  }
  function deal() {
    var m = item('ny'), ok = m && !m.soldout; $$('[data-deal]').forEach(function (e) { e.hidden = !ok; });
    var d = $('#deal'); if (d) { d.hidden = !ok; if (ok) d.innerHTML = '<span>' + tr('New Year’s: crêpe and 24 minis, ', 'راس السنة: كريب و24 ميني، ') + usd(low(m)) + '</span><span>' + tr('Get it', 'خدو') + '</span>'; }
    if (!$('#oc') || !ok) return; var i = sel.ny || 0;
    $('#oc div').innerHTML = opts(m).map(function (o, n) { return '<label class="s-' + sc(o.en) + '"><input type="radio" name="oc" value="' + n + '"' + (n === i ? ' checked' : '') + '><span><i></i>' + esc(tx(o)) + '</span></label>'; }).join('');
    $('#oh').textContent = tr('Two boxes for New Year’s, ', 'علبتين لراس السنة، بـ ') + usd(low(m)) + '.'; $('#od').textContent = tx(m.desc); $('#ol').textContent = lbp(low(m));
    var A = $('#oa'); A.innerHTML = ac('ny|' + i, tr('Add both boxes', 'زيد العلبتين'));
  }
  function home() {
    if (!$('#hero')) return;
    $('#lanes').innerHTML = LN.map(function (l) { return '<button type="button" role="tab" class="s-' + l[0] + '" data-s="' + l[0] + '" aria-label="' + tr(l[1], l[2]) + '"><span>' + tr(l[1], l[2]) + '</span></button>'; }).join(''); stage();
    var W = { crepe: 'm/c-nutella', mini: 't-mix8', waffle: 't-mixwaffle', special: 't-drpancake' };
    $('#wall').innerHTML = D.cats.filter(function (c) { return W[c.id] && byCat(c.id).length; }).map(function (c) { var L = byCat(c.id).map(low).filter(has); return '<a class="wl" href="' + R + 'menu/#' + c.id + '"><img src="' + R + 'img/' + W[c.id] + '.webp" alt="" loading="lazy"><div><h3>' + esc(tx(c)) + '</h3><span>' + tr('From ', 'من ') + usd(Math.min.apply(0, L)) + '</span></div></a>'; }).join('');
  }
  if ($('#hero')) {
    $('#lanes').onclick = function (e) { var b = e.target.closest('[data-s]'); if (b && b.dataset.s !== cur) { cur = b.dataset.s; stage(); track('pick_sauce', { sauce: cur }); } };
    $('#lanes').onkeydown = function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; if (ar()) d = -d; var i = LN.findIndex(function (l) { return l[0] === cur; }); cur = LN[(i + d + LN.length) % LN.length][0]; stage(); $('#lanes [aria-selected=true]').focus(); };
    $('#oc').onchange = function (e) { sel.ny = +e.target.value; deal(); $('#oc input:checked').focus({ preventScroll: true }); };
  }

  /* menu: one category at a time, each card in the colour of its sauce */
  var LS = $('#list'), at = location.hash.slice(1);
  var cats = function () { return D.cats.filter(function (c) { return c.id !== 'deal' && byCat(c.id).length; }); };
  function card(m, i) {
    var O = opts(m), k = key(m), l = line(k), p = O ? O[sel[m.id] || 0].price : m.price;
    return '<article class="cd ' + sauce(m) + (m.img ? '' : ' np') + (m.soldout ? ' so' : '') + '" style="--i:' + i + '" data-id="' + esc(m.id) + '">' + (m.img ? '<div class="ph"><img src="' + esc(url(m.img)) + '" alt="' + esc(tx(m.name)) + '"' + (i > 3 ? ' loading="lazy"' : '') + '></div>' : '') +
      '<div class="bd"><h3>' + esc(tx(m.name)) + '</h3>' + (tx(m.desc) ? '<p>' + esc(tx(m.desc)) + '</p>' : '') +
      (O ? '<span class="szq">' + tr('How many pieces?', 'كم حبة؟') + '</span><div class="szs">' + O.map(function (o, n) { return '<button type="button" data-sz="' + n + '" aria-label="' + esc(tx(o)) + '" aria-pressed="' + (n === (sel[m.id] || 0)) + '">' + esc((tx(o).match(/^\d+/) || [tx(o)])[0]) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="bt">' + price(p) + ac(k) + '</div></div></article>';
  }
  function menu() {
    if (!LS) return; var C = cats(), i = Math.max(0, C.findIndex(function (c) { return c.id === at; })); if (!C.length) return; at = C[i].id;
    var T = $('#tabs'); if (T.dataset.l !== H.lang + C.length) { T.dataset.l = H.lang + C.length; T.innerHTML = C.map(function (c) { return '<button type="button" role="tab" data-c="' + esc(c.id) + '">' + esc(tx(c)) + '</button>'; }).join('') + '<i></i>'; }
    T.style.setProperty('--n', C.length); T.style.setProperty('--at', ar() ? C.length - 1 - i : i);
    $$('button', T).forEach(function (b) { var on = b.dataset.c === at; b.setAttribute('aria-selected', on); });
    LS.innerHTML = byCat(at).map(card).join('');
    var n = C[(i + 1) % C.length]; $('#nx').innerHTML = '<button type="button" class="btn line big" data-c="' + esc(n.id) + '"><span>' + tr('Next: ', 'يلي بعدو: ') + esc(tx(n)) + '</span></button>';
  }
  function go(id) { if (id === at) return; at = id; try { history.replaceState(null, '', '#' + id); } catch (e) {} menu(); var T = $('#tabs'), y = LS.getBoundingClientRect().top + scrollY - T.offsetHeight - $('#hd').offsetHeight; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }); track('menu_tab', { cat: id }); }
  if (LS) {
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (b) go(b.dataset.c); });
    addEventListener('hashchange', function () { var h = location.hash.slice(1); if (cats().some(function (c) { return c.id === h; })) go(h); });
    LS.addEventListener('click', function (e) { var b = e.target.closest('[data-sz]'); if (!b) return; var c = b.closest('.cd'), m = item(c.dataset.id); sel[m.id] = +b.dataset.sz; $$('[data-sz]', c).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $('.bt', c).innerHTML = price(opts(m)[sel[m.id]].price) + ac(key(m)); });
    var sx, sy; LS.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    LS.addEventListener('touchend', function (e) { var x = e.changedTouches[0].clientX - sx, y = e.changedTouches[0].clientY - sy; if (Math.abs(x) < 80 || Math.abs(y) > 45) return; var C = cats(), i = C.findIndex(function (c) { return c.id === at; }) + ((x < 0) !== ar() ? 1 : -1); if (C[i]) go(C[i].id); }, { passive: true });
  }

  /* contact */
  var num = function () { var w = String(D.info.wa || D.info.phone || '').replace(/\D/g, '').replace(/^00/, ''); return /^961/.test(w) ? w : '961' + w.replace(/^0/, ''); };
  var waLink = function (t) { return 'https://wa.me/' + num() + '?text=' + encodeURIComponent(t); };
  function links() {
    $$('[data-hi]').forEach(function (a) { a.href = waLink(tr('Hi Dr. Crêpe! I want to order: ', 'مرحبا دكتور كريب! بدّي أطلب: ')); });
    $$('[data-tel]').forEach(function (a) { a.href = 'tel:+' + num(); $('bdi', a).textContent = D.info.phone; });
    $$('[data-ig]').forEach(function (a) { a.href = 'https://www.instagram.com/' + D.info.insta + '/'; });
  }
  document.addEventListener('click', function (e) { [['[data-wa]', 'whatsapp_click'], ['[data-tel]', 'call_click'], ['[data-map]', 'map_click'], ['[data-ig]', 'instagram_click']].forEach(function (x) { if (e.target.closest(x[0])) track(x[1]); }); });

  /* order page */
  var F = $('#ord'), pin = '';
  function order() {
    if (!F) return; var s = sum(); F.hidden = !s.n; $('#emp').hidden = !!s.n; if (!s.n) { $('#lines').innerHTML = ''; return; }
    $('#lines').innerHTML = lines().map(function (l) { return '<div class="ln ' + sauce(l.m) + '">' + (l.m.img ? '<img class="im" src="' + esc(url(l.m.img)) + '" alt="">' : '<span class="im"></span>') + '<div><h3>' + esc(name(l.m)) + '</h3>' + (l.o ? '<p class="s">' + esc(tx(l.o)) + '</p>' : '') + '<span class="p">' + (l.price == null ? tr('Price on WhatsApp', 'السعر عالواتساب') : usd(l.price * l.q)) + '</span></div>' + ac(l.k) + '</div>'; }).join('');
    var U = D.menu.filter(function (m) { return m.best && !m.soldout && !m.hidden && !lines().some(function (l) { return l.m.id === m.id; }); }).slice(0, 2);
    $('#up').innerHTML = U.map(function (m) { return '<button type="button" data-up="' + esc(m.id) + '"><img src="' + esc(url(m.img)) + '" alt=""><span>' + tr('Add ', 'زيد ') + esc(name(m)) + (opts(m) ? ' (' + esc(tx(opts(m)[0])) + ')' : '') + '<br>' + usd(low(m)) + '</span></button>'; }).join('');
    $('#tot').textContent = s.t ? usd(s.t) : ''; $('#lbp').textContent = s.t ? lbp(s.t) : '';
    $('#ask').hidden = !s.ask; $('#ask').textContent = tr('Items without a price are not in this total. We confirm them on WhatsApp.', 'الأصناف يلي بلا سعر مش محسوبة بالمجموع. منأكّدها عالواتساب.'); mode();
  }
  function name(m) { var n = tx(m.name); return m.cat === 'crepe' && !/cr[eê]pe|كريب/i.test(n) ? tr(n + ' crêpe', 'كريب ' + n) : m.cat === 'mini' && !/mini|ميني/i.test(n) ? tr(n + ' minis', 'ميني ' + n) : n; }
  function mode() {
    var t = F.t.value; $('#dl').hidden = t !== 'delivery'; var fee = D.info.deliveryFee;
    $('#fee').textContent = t === 'delivery' ? (has(fee) ? tr('Delivery is ' + plain(usd(fee)) + '. You pay cash when it arrives.', 'التوصيل ' + plain(usd(fee)) + '. بتدفع كاش وقت توصل.') : tr('We confirm the delivery fee and time on WhatsApp. You pay cash when it arrives.', 'منأكّدلك سعر التوصيل والوقت عالواتساب. بتدفع كاش وقت توصل.')) : tr('You pay cash at the counter.', 'بتدفع كاش عالكونتوار.');
    $('#loc span').textContent = pin ? tr('Location added to your order', 'انزاد موقعك عالطلب') : tr('Add my location on the map', 'زيد موقعي عالخريطة'); $('#loc').classList.toggle('ok', !!pin);
  }
  if (F) {
    var me = get('drc-me', {}); ['n', 'p', 'a'].forEach(function (k) { if (me[k]) F[k].value = me[k]; });
    F.addEventListener('input', function () { $('#err').textContent = ''; mode(); });
    $('#up').onclick = function (e) { var b = e.target.closest('[data-up]'); if (b) { var m = item(b.dataset.up); plus(opts(m) ? m.id + '|0' : m.id); order(); } };
    $('#loc').onclick = function () {
      if (pin) { pin = ''; return mode(); } var s = $('#loc span'); if (!navigator.geolocation) return; s.textContent = tr('Finding you...', 'عم نلاقي موقعك...');
      navigator.geolocation.getCurrentPosition(function (p) { pin = 'https://maps.google.com/?q=' + p.coords.latitude.toFixed(6) + ',' + p.coords.longitude.toFixed(6); mode(); }, function () { s.textContent = tr('We could not get it. Write the address instead.', 'ما قدرنا نجيبو. اكتب العنوان.'); }, { enableHighAccuracy: true, timeout: 12000 });
    };
    F.onsubmit = function (e) {
      e.preventDefault(); var t = F.t.value, n = F.n.value.trim(), p = F.p.value.trim(), a = F.a.value.trim(), er = function (m, f) { f.focus(); $('#err').textContent = m; };
      if (!n) return er(tr('Write your name so they know whose box it is.', 'اكتب اسمك ليعرفوا العلبة لمين.'), F.n);
      if (p.replace(/\D/g, '').length < 7) return er(tr('Write a phone number they can call.', 'اكتب رقم فيهن يدقّولك عليه.'), F.p);
      if (t === 'delivery' && !a) return er(tr('Write your area and address so the driver finds you.', 'اكتب منطقتك وعنوانك ليلاقيك الدليفري.'), F.a);
      put('drc-me', { n: n, p: p, a: a || me.a }); var s = sum(), o = F.o.value.trim();
      var m = [tr('Hi Dr. Crêpe! My order:', 'مرحبا دكتور كريب! طلبي:'), ''].concat(lines().map(function (l) { return l.q + ' x ' + name(l.m) + (l.o ? ' (' + tx(l.o) + ')' : '') + ', ' + (l.price == null ? tr('price to confirm', 'السعر للتأكيد') : usd(l.price * l.q)); }),
        s.t ? ['', tr('Total: ', 'المجموع: ') + usd(s.t) + ' (' + lbp(s.t) + ')' + (s.ask ? tr(' + the items to confirm', ' + الأصناف للتأكيد') : '') + (t === 'delivery' ? tr(' + delivery', ' + التوصيل') : '')] : [],
        ['', { delivery: tr('Delivery', 'توصيل'), takeaway: tr('Takeaway, I will pick it up', 'بمرّ آخدها'), dinein: tr('Dine in', 'بقعد عندكن') }[t], tr('Name: ', 'الاسم: ') + n, tr('Phone: ', 'الرقم: ') + p],
        t === 'delivery' ? [tr('Address: ', 'العنوان: ') + a].concat(pin ? [tr('Map: ', 'الخريطة: ') + pin] : []) : [], o ? [tr('Note: ', 'ملاحظة: ') + o] : []).join('\n');
      track('send_order', { total: s.t, items: s.n, type: t }); var U = waLink(plain(m)), sp = $('.send span', F); sp.textContent = tr('Opening WhatsApp...', 'عم يفتح الواتساب...');
      window.open(U, '_blank') || (location.href = U); setTimeout(words, 3000);
    };
  }

  /* table menu: both languages, nothing to press */
  function table() {
    var t = $('#tbl'); if (!t) return; var P = function (n, w) { return has(n) ? (w || '') + usd(n) + '<small>' + (+n).toLocaleString('en-US') + ' LBP</small>' : ''; };
    t.innerHTML = D.cats.map(function (c) { var L = byCat(c.id).filter(function (m) { return !m.soldout; }); return L.length ? '<section><h2><span>' + esc(c.en) + '</span><span lang="ar" dir="rtl">' + esc(c.ar) + '</span></h2><div>' + L.map(function (m) { return '<div class="ti' + (m.img ? '' : ' np') + '">' + (m.img ? '<img src="' + esc(url(m.img)) + '" alt="" loading="lazy">' : '') + '<div><h3>' + esc(m.name.en) + '</h3><p lang="ar" dir="auto">' + esc(m.name.ar) + '</p>' + (m.desc.en ? '<small>' + esc(m.desc.en) + '</small>' : '') + '</div><div class="p">' + P(low(m), m.cat === 'mini' ? 'From ' : '') + '</div></div>'; }).join('') + '</div></section>' : ''; }).join('');
  }

  /* reveals, language, pages */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (E) { E.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('.rv').forEach(function (x) { io ? io.observe(x) : x.classList.add('in'); });
  function words() { $$('[data-en]').forEach(function (e) { e.textContent = ar() ? e.dataset.ar : e.dataset.en; }); }
  function paint() { words(); home(); deal(); menu(); order(); table(); links(); box(); var l = $('#lang'); if (l) { l.textContent = ar() ? 'EN' : 'عربي'; l.setAttribute('aria-label', ar() ? 'English' : 'العربية'); } }
  if ($('#lang')) $('#lang').onclick = function () { var a = !ar(), f = function () { H.lang = a ? 'ar' : 'en'; H.dir = a ? 'rtl' : 'ltr'; try { localStorage.setItem('drc-lang', H.lang); } catch (e) {} paint(); }; if (document.startViewTransition && !RM) document.startViewTransition(f); else f(); track('language', { to: a ? 'ar' : 'en' }); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || RM || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || a.pathname === location.pathname) return;
    e.preventDefault(); H.classList.remove('poured'); var P = $('#pour'); P.offsetWidth; P.classList.add('go'); try { sessionStorage.setItem('drc-pour', '1'); } catch (x) {} setTimeout(function () { location.href = a.href; }, 440);
  });
  addEventListener('pageshow', function (e) { if (e.persisted) { $('#pour').classList.remove('go'); try { sessionStorage.removeItem('drc-pour'); } catch (x) {} cart = get('drc-box', {}); paint(); } });
  /* on phones the WhatsApp button waits until the first screen, with its own buttons, is behind you */
  var hr = $('#hero'), wa = $('#wa'); if (hr && wa) { var fl = function () { wa.classList.toggle('wait', innerWidth < 861 && scrollY < hr.offsetHeight - innerHeight * .55); }; fl(); addEventListener('scroll', fl, { passive: true }); addEventListener('resize', fl); }
  addEventListener('lv:data', paint);
  paint();
})();
