/* Display sheet behind the Aa button: text size and light/dark in one place (Dec 2026, same idea as the Kaplan and Stahl apps).
   DisplaySheet.init({ button, prefix, modes: [[value, label]], getTheme, setTheme, sizes: false | true, extra: function () { return html; } }) */
(function () {
  'use strict';
  var SIZES = [['90', 'Smaller'], ['100', 'Default'], ['112.5', 'Larger'], ['125', 'Largest']];
  var CSS = '.ds{position:fixed;z-index:120;top:64px;right:12px;width:min(360px,calc(100vw - 20px));padding:14px 18px 18px;border-radius:16px;background:var(--ds-bg);color:var(--ds-ink);border:1px solid var(--ds-line);box-shadow:0 18px 48px rgba(0,0,0,.3);font-family:inherit}' +
    '.ds[hidden]{display:none}.ds__grip{display:none}.ds__head{display:flex;align-items:center;justify-content:space-between;gap:12px}.ds__head h2{margin:0;font-size:1.1rem;color:inherit}' +
    '.ds__done{min-height:38px;padding:0 16px;border-radius:19px;border:1px solid var(--ds-line);background:none;color:inherit;font:600 .95rem/1 inherit;font-family:inherit;cursor:pointer}' +
    '.ds__t{margin:14px 0 8px;font-size:.76rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;opacity:.75}.ds__seg{display:flex;gap:6px}.ds__seg label{position:relative;flex:1 1 0;min-width:0}' +
    '.ds__seg input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}.ds__seg span{display:flex;align-items:center;justify-content:center;min-height:42px;padding:0 4px;text-align:center;border:1px solid var(--ds-line);border-radius:21px;font-weight:600;font-size:.9rem}' +
    '.ds__seg input:checked+span{background:var(--ds-on);color:var(--ds-onink);border-color:var(--ds-on)}.ds__seg input:focus-visible+span{outline:3px solid var(--ds-on);outline-offset:2px}.aa-ico{font-weight:800;font-size:1.05rem;letter-spacing:-.02em;line-height:1}.aa-ico small{font-size:.7em}' +
    '@media (max-width:720px){.ds{top:auto;right:0;left:0;bottom:0;width:auto;border-radius:20px 20px 0 0;border-bottom:0;padding:8px 18px calc(20px + env(safe-area-inset-bottom,0px));box-shadow:0 0 0 100vmax rgba(0,0,0,.45)}.ds__grip{display:block;width:40px;height:5px;border-radius:3px;background:var(--ds-line);margin:0 auto 10px}}@media print{.ds{display:none}}';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* this visit only */ } }
  window.DisplaySheet = { init: function (o) {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var key = o.prefix + 'textSize', btn = o.button, el = document.createElement('div');
    function size() { var v = get(key); return SIZES.some(function (z) { return z[0] === v; }) ? v : '100'; }
    function applySize() { if (o.sizes !== false) document.documentElement.style.fontSize = size() === '100' ? '' : size() + '%'; }
    applySize();
    btn.innerHTML = '<span class="aa-ico" aria-hidden="true">A<small>A</small></span>';
    btn.setAttribute('aria-label', 'Display: text size and theme'); btn.title = 'Display: text size and theme';
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'displaySheet');
    el.className = 'ds'; el.id = 'displaySheet'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Display');
    document.body.appendChild(el);
    function seg(name, list, cur) { return '<div class="ds__seg">' + list.map(function (z) { return '<label><input type="radio" name="' + name + '" value="' + z[0] + '"' + (z[0] === cur ? ' checked' : '') + '><span>' + z[1] + '</span></label>'; }).join('') + '</div>'; }
    function close(back) { if (el.hidden) return; el.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); }
    function open() {
      el.innerHTML = '<div class="ds__grip" aria-hidden="true"></div><div class="ds__head"><h2>Display</h2><button type="button" class="ds__done">Done</button></div>' +
        (o.sizes !== false ? '<p class="ds__t">Text size</p>' + seg('dsSize', SIZES, size()) : '') + (o.extra ? '<p class="ds__t">Text size</p>' + o.extra() : '') +
        '<p class="ds__t">Theme</p>' + seg('dsTheme', o.modes, o.getTheme());
      el.hidden = false; btn.setAttribute('aria-expanded', 'true');
      var r = btn.getBoundingClientRect(); el.style.top = matchMedia('(max-width:720px)').matches ? '' : Math.round(r.bottom + 10) + 'px';
      el.querySelector('.ds__done').focus();
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); if (el.hidden) open(); else close(true); });
    el.addEventListener('click', function (e) { if (e.target.closest('.ds__done')) close(true); });
    el.addEventListener('change', function (e) {
      if (e.target.name === 'dsSize') { set(key, e.target.value === '100' ? null : e.target.value); applySize(); }
      if (e.target.name === 'dsTheme') o.setTheme(e.target.value);
    });
    document.addEventListener('click', function (e) { if (!el.hidden && !el.contains(e.target) && !btn.contains(e.target)) close(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !el.hidden) { e.preventDefault(); close(true); } });
    window.addEventListener('hashchange', function () { close(false); });
  } };
})();
