/*
 * MediSupply Medical Equipment — Website #15 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, products, categories,
 * quote, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: quote requests show an on-page confirmation
 * only, built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }
  function fmtRs(n) { return 'Rs. ' + Number(n).toLocaleString('en-PK'); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Product filter by category (products page) ---------------------- */
  var prodGrid = $('prodGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (prodGrid && filterBtns.length) {
    var total = prodGrid.querySelectorAll('.prod').length;
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        prodGrid.querySelectorAll('.prod').forEach(function (card) {
          var cats = (card.getAttribute('data-cats') || '').split(' ');
          var show = f === 'all' || cats.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all ' + total + ' products — prices include warranty; delivery in Lahore is free.'
            : 'Showing ' + shown + ' product' + (shown === 1 ? '' : 's') +
              ' in this category — prices include warranty; delivery in Lahore is free.';
        }
      });
    });
  }

  /* --- Delivery-time checker (categories page) ------------------------- */
  var delivForm = $('delivForm'), delivResult = $('delivResult');
  if (delivForm && delivResult) {
    delivForm.addEventListener('submit', function (e) {
      e.preventDefault();
      delivResult.textContent = '';
      var city = $('delivCity').value;
      var size = $('delivType').value;
      var cityName = $('delivCity').options[$('delivCity').selectedIndex].text;
      var days;
      if (city === 'lahore') days = size === 'small' ? 'same day' : 'within 1–2 working days';
      else if (city === 'islamabad') days = size === 'small' ? 'within 1–2 working days' : 'within 2–3 working days';
      else if (city === 'faisalabad' || city === 'multan') days = size === 'small' ? 'within 2 working days' : 'within 2–3 working days';
      else if (city === 'karachi') days = size === 'small' ? 'within 2–3 working days' : 'within 3–4 working days';
      else days = 'within 3–5 working days';
      delivResult.className = 'success show';
      delivResult.style.borderColor = '#22a06b';
      var b = document.createElement('b');
      b.textContent = 'Estimated delivery to ' + cityName + ': ' + days + '. ';
      delivResult.appendChild(b);
      delivResult.appendChild(document.createTextNode(
        'In-stock equipment ships from our Johar Town, Lahore warehouse. ' +
        'Delivery in Lahore is free; other cities are charged as shown on the quote form. ' +
        'Call ' + '0300 765 4321' + ' to confirm stock before you order.'));
    });
  }

  /* --- Quote form + live summary + reference + WhatsApp (quote page) --- */
  var product = $('product'), qty = $('qty'), cityEl = $('city');
  var custName = $('custName'), orgName = $('orgName'), phone = $('phone');
  var sumProduct = $('sumProduct'), sumQty = $('sumQty'), sumCity = $('sumCity');
  var sumExtras = $('sumExtras'), sumTotal = $('sumTotal');
  var extraPick = $('extraPick');
  if (product && extraPick) {
    var extras = { install: true, warranty: false };
    var EXTRA_LABELS = { install: 'Installation & Training', warranty: 'Extra 1-Year Warranty' };
    var EXTRA_PRICES = { install: 15000, warranty: 20000 };

    function extrasTotal() {
      var t = 0;
      if (extras.install) t += EXTRA_PRICES.install;
      if (extras.warranty) t += EXTRA_PRICES.warranty;
      return t;
    }
    function extrasLabel() {
      var labels = [];
      if (extras.install) labels.push(EXTRA_LABELS.install);
      if (extras.warranty) labels.push(EXTRA_LABELS.warranty);
      return labels.length ? labels.join(' + ') : 'None';
    }
    function total() {
      var unit = Number(product.value);
      var q = Number(qty.value);
      var deliv = Number(cityEl.value);
      return unit * q + deliv + extrasTotal();
    }
    function update() {
      var opt = product.options[product.selectedIndex];
      if (sumProduct) sumProduct.textContent = opt.getAttribute('data-label');
      if (sumQty) sumQty.textContent = qty.value + ' unit' + (qty.value === '1' ? '' : 's');
      var cityOpt = cityEl.options[cityEl.selectedIndex];
      if (sumCity) sumCity.textContent = cityOpt.getAttribute('data-label') +
        (Number(cityEl.value) === 0 ? '' : ' — ' + fmtRs(cityEl.value));
      if (sumExtras) sumExtras.textContent = extrasLabel();
      if (sumTotal) sumTotal.textContent = fmtRs(total());
    }
    extraPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      var key = e.target.getAttribute('data-extra');
      extras[key] = !extras[key];
      e.target.classList.toggle('active', extras[key]);
      update();
    });
    [product, qty, cityEl].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    update();

    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var quoteForm = $('quoteForm');
    if (quoteForm) quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!custName.value.trim() || !orgName.value.trim() || !phone.value.trim()) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in your name, hospital / clinic name and mobile number, then send again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Quote reference, e.g. MS-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'MS-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Quotation request received!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + custName.value.trim() + '! Your request for '));
      box.appendChild(msgEl('b', sumQty.textContent + ' × ' + sumProduct.textContent));
      box.appendChild(msgText(' for '));
      box.appendChild(msgEl('b', orgName.value.trim()));
      box.appendChild(msgText(' is with our sales team. Estimated total: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText('. Your quote reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('We will send the written quotation to '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' within 24 hours. For urgent orders, call '));
      var salesLink = msgEl('a'); salesLink.href = 'tel:+923007654321';
      salesLink.appendChild(msgEl('b', '0300 765 4321'));
      box.appendChild(salesLink);
      box.appendChild(msgText('.'));
      if (waWrap && waLink) {
        var msg = 'Hello MediSupply! I would like a quotation ' + ref + ': ' +
          sumQty.textContent + ' × ' + sumProduct.textContent +
          ' for ' + orgName.value.trim() + '. Delivery: ' + sumCity.textContent +
          '. Extras: ' + extrasLabel() + '. Estimated total: ' + sumTotal.textContent +
          '. My name is ' + custName.value.trim() + '.';
        waLink.href = 'https://wa.me/923007654321?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during showroom hours. For urgent orders, call 0300 765 4321.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Showroom Open Now" only during the showroom's own - */
  /* opening hours (see the hours table); otherwise closed. Times are     */
  /* minutes after midnight: 9:00=540, 20:00=1200, Fri break 13:00=780    */
  /* to 15:00=900, Sunday closed.                                         */
  function showroomOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return false;                              // Sunday closed
    if (dow === 5) return within(540, 780) || within(900, 1200); // Friday 9–1 and 3–8
    return within(540, 1200);                                 // Mon–Thu & Sat 9:00 AM – 8:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = showroomOpenAt(new Date());
      statusTitle.textContent = open ? 'Showroom Open Now' : 'Showroom Closed — Call Us Tomorrow';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
