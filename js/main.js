/* AIO — סקריפט משותף לכל הדפים
   כולל: אייקונים, תפריט נייד, חלונית צור קשר, חלונית ניסיון לשבוע,
   רכיב נגישות, ולידציה נגישה לטפסים, החלפת מחזור חיוב ורכישה. */
(function () {
  'use strict';

  /* ---------- אייקונים (SVG sprite) ---------- */
  var ICONS = {
    ticket: '<path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z"/><path d="M13 5v14" stroke-dasharray="2 2"/>',
    sms: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
    tech: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4"/><path d="M17.5 13.5l4 4-2 2-4-4"/><circle cx="16" cy="12" r="2.5"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
    mobile: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/>',
    contract: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    bill: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v4"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    a11y: '<circle cx="12" cy="4" r="2"/><path d="M4 8l8 1.5L20 8M12 9.5V14m0 0l-3.5 7M12 14l3.5 7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h2M14 14h2M8 18h2"/>',
    map: '<path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4z"/><path d="M8 2v16M16 6v16"/>',
    shift: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><path d="M3 12h2M19 12h2"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>',
    pie: '<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    avatar: '<circle cx="12" cy="9" r="4"/><path d="M8 9c0-2.5 1.6-4 4-4s4 1.5 4 4"/><path d="M4.5 21c.8-4 3.8-6.5 7.5-6.5s6.7 2.5 7.5 6.5"/><path d="M10.5 17.5l1.5 1.5 1.5-1.5"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">';
  Object.keys(ICONS).forEach(function (k) {
    sprite += '<symbol id="i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</symbol>';
  });
  sprite += '</svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);

  function icon(name) { return '<svg aria-hidden="true" focusable="false"><use href="#i-' + name + '"/></svg>'; }

  /* ---------- רכיבים משותפים: חלוניות, כפתור צף, נגישות ---------- */
  var shared = '' +
    // חלונית צור קשר
    '<div class="modal" id="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" aria-describedby="contact-desc" hidden>' +
    '  <div class="modal-backdrop" data-close></div>' +
    '  <div class="modal-dialog">' +
    '    <div class="modal-head"><h2 id="contact-title">צרו קשר</h2><p id="contact-desc">נשמח לענות על כל שאלה ולתאם הדגמה. נחזור אליכם תוך יום עסקים.</p>' +
    '      <button type="button" class="modal-close" data-close aria-label="סגירת חלונית צור קשר">×</button></div>' +
    '    <div class="modal-body">' +
    '      <form id="contact-form" novalidate data-store="aio-contacts">' +
    '        <div class="form-row">' +
    '          <div class="field"><label for="c-name">שם מלא <span aria-hidden="true">*</span></label><input id="c-name" name="name" autocomplete="name" required aria-required="true" aria-describedby="c-name-err"><div class="err" id="c-name-err">נא למלא שם מלא</div></div>' +
    '          <div class="field"><label for="c-company">שם החברה</label><input id="c-company" name="company" autocomplete="organization"></div>' +
    '        </div>' +
    '        <div class="form-row">' +
    '          <div class="field"><label for="c-phone">טלפון <span aria-hidden="true">*</span></label><input id="c-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-required="true" pattern="0[0-9\\-]{8,11}" aria-describedby="c-phone-err"><div class="err" id="c-phone-err">נא להזין מספר טלפון תקין, לדוגמה 050-1234567</div></div>' +
    '          <div class="field"><label for="c-email">דוא"ל <span aria-hidden="true">*</span></label><input id="c-email" name="email" type="email" autocomplete="email" required aria-required="true" aria-describedby="c-email-err"><div class="err" id="c-email-err">נא להזין כתובת דוא"ל תקינה</div></div>' +
    '        </div>' +
    '        <div class="field"><label for="c-topic">נושא הפנייה</label><select id="c-topic" name="topic"><option>הדגמה של המערכת</option><option>שאלה על חבילות ומחירים</option><option>תמיכה טכנית</option><option>שיתוף פעולה</option><option>ביטול עסקה או מנוי</option><option>פנייה בנושא נגישות</option><option>בקשה לעיון, תיקון או מחיקה של מידע אישי</option><option>אחר</option></select></div>' +
    '        <div class="field"><label for="c-msg">הודעה</label><textarea id="c-msg" name="message"></textarea></div>' +
    '        <p class="form-privacy">הפרטים ישמשו רק כדי לחזור אליך בנושא הפנייה. אינך חייב/ת למסור אותם לפי חוק, אבל בלעדיהם לא נוכל לחזור אליך. פרטים ב<a href="privacy.html">מדיניות הפרטיות</a>.</p>' +
    '        <div class="check"><input type="checkbox" id="c-consent" name="marketing"><label for="c-consent">אני מסכים/ה לקבל עדכונים ודיוור שיווקי מ-AIO בדוא"ל וב-SMS (לא חובה, אפשר להסיר בכל עת)</label></div>' +
    '        <button type="submit" class="btn btn-primary btn-block">שליחה</button>' +
    '      </form>' +
    '      <div class="form-success" role="status" tabindex="-1"><div class="big" aria-hidden="true">✓</div><h3>תודה, הפנייה התקבלה!</h3><p>נציג AIO יחזור אליכם בהקדם.</p><button type="button" class="btn btn-ghost" data-close>סגירה</button></div>' +
    '    </div>' +
    '  </div>' +
    '</div>' +
    // חלונית ניסיון לשבוע
    '<div class="modal" id="trial-modal" role="dialog" aria-modal="true" aria-labelledby="trial-title" aria-describedby="trial-desc" hidden>' +
    '  <div class="modal-backdrop" data-close></div>' +
    '  <div class="modal-dialog">' +
    '    <div class="modal-head"><h2 id="trial-title">התנסות חינם לשבוע</h2><p id="trial-desc">7 ימים עם כל הכלים של AIO. בלי כרטיס אשראי ובלי התחייבות.</p>' +
    '      <button type="button" class="modal-close" data-close aria-label="סגירת חלונית ההתנסות">×</button></div>' +
    '    <div class="modal-body">' +
    '      <ul class="trial-perks" aria-label="מה כלול בהתנסות"><li class="chip">כל המודולים פתוחים</li><li class="chip">עד 5 משתמשים</li><li class="chip">ליווי בהקמה</li><li class="chip">ללא כרטיס אשראי</li></ul>' +
    '      <form id="trial-form" novalidate data-store="aio-trials">' +
    '        <div class="form-row">' +
    '          <div class="field"><label for="t-name">שם מלא <span aria-hidden="true">*</span></label><input id="t-name" name="name" autocomplete="name" required aria-required="true" aria-describedby="t-name-err"><div class="err" id="t-name-err">נא למלא שם מלא</div></div>' +
    '          <div class="field"><label for="t-company">שם החברה <span aria-hidden="true">*</span></label><input id="t-company" name="company" autocomplete="organization" required aria-required="true" aria-describedby="t-company-err"><div class="err" id="t-company-err">נא למלא את שם החברה</div></div>' +
    '        </div>' +
    '        <div class="form-row">' +
    '          <div class="field"><label for="t-phone">טלפון נייד <span aria-hidden="true">*</span></label><input id="t-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-required="true" pattern="05[0-9\\-]{8,9}" aria-describedby="t-phone-err"><div class="err" id="t-phone-err">נא להזין מספר נייד תקין, לדוגמה 050-1234567</div></div>' +
    '          <div class="field"><label for="t-email">דוא"ל <span aria-hidden="true">*</span></label><input id="t-email" name="email" type="email" autocomplete="email" required aria-required="true" aria-describedby="t-email-err"><div class="err" id="t-email-err">נא להזין כתובת דוא"ל תקינה</div></div>' +
    '        </div>' +
    '        <div class="field"><label for="t-techs">כמה טכנאים יש בצוות?</label><select id="t-techs" name="techs"><option>1–3</option><option>4–10</option><option>11–25</option><option>יותר מ-25</option></select></div>' +
    '        <p class="form-privacy">הפרטים ישמשו לפתיחת חשבון הניסיון ולליווי שלך בתקופת הניסיון. אינך חייב/ת למסור אותם לפי חוק, אבל בלעדיהם לא נוכל לפתוח חשבון. פרטים ב<a href="privacy.html">מדיניות הפרטיות</a>.</p>' +
    '        <div class="check"><input type="checkbox" id="t-terms" name="terms" required aria-required="true" aria-describedby="t-terms-err"><label for="t-terms">קראתי ואני מסכים/ה ל<a href="terms.html">תנאי השימוש</a> ול<a href="privacy.html">מדיניות הפרטיות</a></label></div>' +
    '        <div class="field" style="margin-top:-10px"><div class="err" id="t-terms-err">יש לאשר את תנאי השימוש</div></div>' +
    '        <button type="submit" class="btn btn-primary btn-block">פתיחת חשבון ניסיון</button>' +
    '      </form>' +
    '      <div class="form-success" role="status" tabindex="-1"><div class="big" aria-hidden="true">✓</div><h3>חשבון הניסיון שלך בהקמה!</h3><p>שלחנו לדוא"ל שלך קישור כניסה. תקופת הניסיון מסתיימת ב-<b data-trial-end></b>.</p><button type="button" class="btn btn-ghost" data-close>סגירה</button></div>' +
    '    </div>' +
    '  </div>' +
    '</div>' +
    // כפתור צור קשר צף
    '<button type="button" class="fab" data-open="contact-modal" aria-haspopup="dialog">' + icon('chat') + '<span>צור קשר</span></button>' +
    // רכיב נגישות
    '<button type="button" class="a11y-btn" id="a11y-toggle" aria-expanded="false" aria-controls="a11y-panel" aria-label="תפריט נגישות">' + icon('a11y') + '</button>' +
    '<div class="a11y-panel" id="a11y-panel" role="region" aria-labelledby="a11y-heading">' +
    '  <h2 id="a11y-heading">התאמות נגישות</h2>' +
    '  <div class="row" role="group" aria-label="גודל טקסט"><button type="button" data-text="-1" aria-label="הקטנת טקסט">א-</button><button type="button" data-text="0" aria-label="גודל טקסט רגיל">א</button><button type="button" data-text="1" aria-label="הגדלת טקסט">א+</button></div>' +
    '  <button type="button" data-a11y="contrast" aria-pressed="false">ניגודיות גבוהה</button>' +
    '  <button type="button" data-a11y="gray" aria-pressed="false">גווני אפור</button>' +
    '  <button type="button" data-a11y="links" aria-pressed="false">הדגשת קישורים</button>' +
    '  <button type="button" data-a11y="readable" aria-pressed="false">גופן קריא</button>' +
    '  <button type="button" data-a11y="motion" aria-pressed="false">עצירת אנימציות</button>' +
    '  <button type="button" data-a11y-reset>איפוס הגדרות</button>' +
    '  <a href="accessibility.html">הצהרת נגישות</a>' +
    '</div>';
  document.body.insertAdjacentHTML('beforeend', shared);

  /* ---------- תפריט ניווט נייד ---------- */
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.menu-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'סגירת תפריט' : 'פתיחת תפריט');
    });
  }

  /* ---------- חלוניות נגישות: מלכודת פוקוס, Esc, החזרת פוקוס ---------- */
  var lastFocus = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    lastFocus = document.activeElement;
    m.hidden = false;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
    var first = m.querySelector('form:not(.sent) input, .form-success') || m.querySelector(FOCUSABLE);
    setTimeout(function () { first && first.focus(); }, 30);
  }
  function closeModal(m) {
    m.classList.remove('open');
    m.hidden = true;
    document.body.style.overflow = '';
    var f = m.querySelector('form.sent');
    if (f) { f.reset(); f.classList.remove('sent'); }
    if (lastFocus && lastFocus !== document.body) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open]');
    if (opener) { e.preventDefault(); openModal(opener.getAttribute('data-open')); return; }
    var closer = e.target.closest('[data-close]');
    if (closer) { closeModal(closer.closest('.modal')); }
  });
  document.addEventListener('keydown', function (e) {
    var m = document.querySelector('.modal.open');
    if (e.key === 'Escape') {
      if (m) closeModal(m);
      else if (panel.classList.contains('open')) { setPanel(false); a11yToggle.focus(); }
      return;
    }
    if (e.key === 'Tab' && m) {
      var items = Array.prototype.filter.call(m.querySelectorAll(FOCUSABLE), function (el) { return el.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  /* ---------- הגדלת צילומי מסך בלחיצה ---------- */
  var shots = document.querySelectorAll('img.tool-shot[data-large]');
  if (shots.length) {
    document.body.insertAdjacentHTML('beforeend',
      '<div class="modal lightbox" id="shot-modal" role="dialog" aria-modal="true" aria-label="צילום מסך מוגדל" hidden>' +
      '  <div class="modal-backdrop" data-close></div>' +
      '  <figure class="lightbox-fig"><img alt="" data-close><figcaption></figcaption></figure>' +
      '  <button type="button" class="modal-close" data-close aria-label="סגירת התמונה המוגדלת">×</button>' +
      '</div>');
    var lb = document.getElementById('shot-modal');
    var lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
    Array.prototype.forEach.call(shots, function (img) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shot-zoom';
      btn.setAttribute('data-open', 'shot-modal');
      btn.setAttribute('aria-label', 'הגדלת התמונה: ' + img.alt);
      img.parentNode.insertBefore(btn, img);
      btn.appendChild(img);
      btn.insertAdjacentHTML('beforeend', '<span class="zoom-hint" aria-hidden="true">🔍 לחצו להגדלה</span>');
      btn.addEventListener('click', function () {
        lbImg.src = img.getAttribute('data-large');
        lbCap.textContent = img.alt;
      });
    });
  }

  // פתיחה ישירה מקישור, לדוגמה index.html#trial
  if (location.hash === '#trial') openModal('trial-modal');
  if (location.hash === '#contact') openModal('contact-modal');

  /* ---------- ולידציה נגישה לטפסים ---------- */
  function validate(form) {
    var ok = true, firstBad = null;
    Array.prototype.forEach.call(form.querySelectorAll('[required], [pattern], [type=email]'), function (el) {
      var valid = el.type === 'checkbox' ? el.checked : el.checkValidity() && (!el.required || el.value.trim() !== '');
      var wrap = el.closest('.field') || el.closest('.check');
      el.setAttribute('aria-invalid', String(!valid));
      if (wrap && wrap.classList.contains('field')) wrap.classList.toggle('invalid', !valid);
      if (el.type === 'checkbox') {
        var err = document.getElementById(el.getAttribute('aria-describedby'));
        if (err) err.parentElement.classList.toggle('invalid', !valid);
      }
      if (!valid) { ok = false; firstBad = firstBad || el; }
    });
    if (firstBad) firstBad.focus();
    return ok;
  }
  Array.prototype.forEach.call(document.querySelectorAll('form[data-store]'), function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      // הדגמה: שמירה מקומית בדפדפן. בגרסה החיה — שליחה לשרת / ל-API של מערכת AIO.
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data.createdAt = new Date().toISOString();
      try {
        var key = form.getAttribute('data-store');
        var list = JSON.parse(localStorage.getItem(key) || '[]');
        list.push(data);
        localStorage.setItem(key, JSON.stringify(list));
      } catch (err) { /* localStorage חסום — מתעלמים */ }
      var end = form.parentElement.querySelector('[data-trial-end]');
      if (end) {
        var d = new Date(); d.setDate(d.getDate() + 7);
        end.textContent = d.toLocaleDateString('he-IL');
      }
      form.classList.add('sent');
      var done = form.nextElementSibling;
      if (done) done.focus();
    });
  });

  /* ---------- רכיב נגישות ---------- */
  var html = document.documentElement;
  var a11yToggle = document.getElementById('a11y-toggle');
  var panel = document.getElementById('a11y-panel');
  var prefs = {};
  try { prefs = JSON.parse(localStorage.getItem('aio-a11y') || '{}'); } catch (e) { prefs = {}; }

  function setPanel(open) {
    panel.classList.toggle('open', open);
    a11yToggle.setAttribute('aria-expanded', String(open));
  }
  function apply() {
    ['contrast', 'gray', 'links', 'readable', 'motion'].forEach(function (k) {
      html.classList.toggle('a11y-' + k, !!prefs[k]);
      var b = panel.querySelector('[data-a11y="' + k + '"]');
      if (b) b.setAttribute('aria-pressed', String(!!prefs[k]));
    });
    html.classList.remove('a11y-text-1', 'a11y-text-2');
    if (prefs.text > 0) html.classList.add('a11y-text-' + prefs.text);
    try { localStorage.setItem('aio-a11y', JSON.stringify(prefs)); } catch (e) { /* ignore */ }
  }
  a11yToggle.addEventListener('click', function () {
    var open = !panel.classList.contains('open');
    setPanel(open);
    if (open) panel.querySelector('button').focus();
  });
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-a11y')) { var k = b.getAttribute('data-a11y'); prefs[k] = !prefs[k]; }
    else if (b.hasAttribute('data-text')) {
      var step = +b.getAttribute('data-text');
      prefs.text = step === 0 ? 0 : Math.max(0, Math.min(2, (prefs.text || 0) + step));
    } else if (b.hasAttribute('data-a11y-reset')) { prefs = {}; }
    apply();
  });
  apply();

  /* ---------- מחזור חיוב בדף החבילות ---------- */
  var sw = document.getElementById('billing-switch');
  if (sw) {
    var setBilling = function (yearly) {
      sw.setAttribute('aria-checked', String(yearly));
      Array.prototype.forEach.call(document.querySelectorAll('[data-month]'), function (el) {
        el.textContent = yearly ? el.getAttribute('data-year') : el.getAttribute('data-month');
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-billing-note]'), function (el) {
        var p = el.closest('.plan').querySelector('[data-month]');
        var base = +(yearly ? p.getAttribute('data-year') : p.getAttribute('data-month'));
        var withVat = (Math.round(base * 1.18 * 100) / 100).toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        el.textContent = (yearly ? 'לחודש, בחיוב שנתי מראש. ' : 'לחודש, בחיוב חודשי. ') + 'לפני מע"מ. כולל מע"מ (18%): ₪' + withVat + ' לחודש';
      });
      Array.prototype.forEach.call(document.querySelectorAll('a[data-plan]'), function (a) {
        a.href = 'checkout.html?plan=' + a.getAttribute('data-plan') + '&billing=' + (yearly ? 'year' : 'month');
      });
    };
    sw.addEventListener('click', function () { setBilling(sw.getAttribute('aria-checked') !== 'true'); });
    setBilling(false);
  }

  /* ---------- דף רכישה ---------- */
  var co = document.getElementById('checkout-form');
  if (co) {
    var PLANS = {
      basic: { name: 'בסיסי', month: 249, year: 199 },
      pro: { name: 'מקצועי', month: 449, year: 359 },
      business: { name: 'עסקי', month: 799, year: 639 }
    };
    var params = new URLSearchParams(location.search);
    var planIn = co.querySelector('input[name="plan"][value="' + (params.get('plan') || 'pro') + '"]');
    if (planIn) planIn.checked = true;
    var billSel = document.getElementById('co-billing');
    if (params.get('billing') === 'year') billSel.value = 'year';
    var fmt = function (n) { return '₪' + n.toLocaleString('he-IL', { minimumFractionDigits: 0, maximumFractionDigits: 2 }); };
    var update = function () {
      var p = PLANS[co.querySelector('input[name="plan"]:checked').value];
      var yearly = billSel.value === 'year';
      var months = yearly ? 12 : 1;
      var sub = p[billSel.value] * months;
      var vat = Math.round(sub * 0.18 * 100) / 100;
      document.getElementById('s-plan').textContent = 'חבילת ' + p.name + (yearly ? ' — שנתי (12 חודשים)' : ' — חודשי');
      document.getElementById('s-sub').textContent = fmt(sub);
      document.getElementById('s-vat').textContent = fmt(vat);
      document.getElementById('s-total').textContent = fmt(sub + vat);
      document.getElementById('s-save').hidden = !yearly;
      if (yearly) document.getElementById('s-save-amt').textContent = fmt((p.month - p.year) * 12);
    };
    co.addEventListener('change', update);
    update();
  }
})();
