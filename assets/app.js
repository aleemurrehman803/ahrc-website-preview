// AHRC small progressive enhancements (site works without JS).
// Confirm before submitting a case form so reference-ID screen is expected.
document.addEventListener('submit', function (ev) {
  var f = ev.target;
  if (f && f.action && f.action.indexOf('r=submit') !== -1) {
    var btn = f.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = '…'; }
  }
});
// Draft autosave for case forms: keep typed text if page reloads.
document.querySelectorAll('form').forEach(function (f) {
  if (!f.action || f.action.indexOf('r=submit') === -1) return;
  var key = 'ahrc-draft-' + (f.querySelector('[name="type"]') || {}).value;
  try {
    var saved = JSON.parse(localStorage.getItem(key) || '{}');
    ['name','mobile','subject','description'].forEach(function (n) {
      var el = f.querySelector('[name="' + n + '"]');
      if (el && saved[n] && !el.value) el.value = saved[n];
    });
    f.addEventListener('input', function () {
      var data = {};
      ['name','mobile','subject','description'].forEach(function (n) {
        var el = f.querySelector('[name="' + n + '"]');
        if (el) data[n] = el.value;
      });
      localStorage.setItem(key, JSON.stringify(data));
    });
    f.addEventListener('submit', function () { localStorage.removeItem(key); });
  } catch (e) { /* storage unavailable: form still works */ }
});
// Multi-step complaint form: show one group at a time with Next/Back.
(function () {
  var form = document.querySelector('form[action*="r=submit"]');
  if (!form || !form.querySelector('[name="type"][value="complaint"]')) return;
  var labels = Array.prototype.slice.call(form.querySelectorAll('label'));
  var groups = [[], [], []];
  labels.forEach(function (l, i) { groups[Math.min(2, Math.floor(i / 3))].push(l); });
  var step = 0;
  var nav = document.createElement('div');
  nav.innerHTML = '<button type="button" class="btn btn-ghost" id="ahrc-back">←</button> ' +
    '<button type="button" class="btn btn-teal" id="ahrc-next">→</button>';
  form.appendChild(nav);
  function show() {
    groups.forEach(function (g, gi) {
      g.forEach(function (l) {
        var el = l.nextElementSibling;
        var hide = gi !== step;
        l.style.display = hide ? 'none' : '';
        if (el && /INPUT|SELECT|TEXTAREA/.test(el.tagName)) el.style.display = hide ? 'none' : '';
      });
    });
    document.getElementById('ahrc-back').style.display = step === 0 ? 'none' : '';
    document.getElementById('ahrc-next').style.display = step === 2 ? 'none' : '';
  }
  document.getElementById('ahrc-next').onclick = function () { if (step < 2) { step++; show(); } };
  document.getElementById('ahrc-back').onclick = function () { if (step > 0) { step--; show(); } };
  show();
})();
// Professional navbar: dropdowns (click + hover), mobile menu, scroll shadow.
(function(){var drops=document.querySelectorAll('.drop');
drops.forEach(function(d){var b=d.querySelector('.dropbtn');
b.addEventListener('click',function(e){e.stopPropagation();var was=d.classList.contains('open');
drops.forEach(function(x){x.classList.remove('open')});if(!was)d.classList.add('open')});
d.addEventListener('mouseenter',function(){if(window.innerWidth>1080)d.classList.add('open')});
d.addEventListener('mouseleave',function(){if(window.innerWidth>1080)d.classList.remove('open')})});
document.addEventListener('click',function(){drops.forEach(function(x){x.classList.remove('open')})});
var burger=document.getElementById('burger'),nav=document.getElementById('mainnav');
if(burger&&nav){burger.addEventListener('click',function(){var open=nav.classList.toggle('open');
burger.textContent=open?'✕':'☰';burger.setAttribute('aria-expanded',open)})}
var header=document.getElementById('site-header');
window.addEventListener('scroll',function(){if(header)header.classList.toggle('scrolled',window.scrollY>10)},{passive:true});})();
