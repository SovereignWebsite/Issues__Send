// A design to click. Switches between the two phones on a narrow screen, flips the receipt switch, and says so when a button inside a phone is only drawn.
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var phones = document.querySelector('.phones');
  var toast = document.querySelector('.toast');
  var timer;
  function say(text) { if (!toast) return; toast.textContent = text; clearTimeout(timer); timer = setTimeout(function () { toast.textContent = ''; }, 4000); }
  document.querySelectorAll('.switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      phones.setAttribute('data-show', b.dataset.show);
      document.querySelectorAll('.switch button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
    });
  });
  document.querySelectorAll('.toggle').forEach(function (t) {
    t.addEventListener('click', function () {
      var on = t.getAttribute('aria-checked') !== 'true';
      t.setAttribute('aria-checked', on ? 'true' : 'false');
      t.textContent = on ? 'On' : 'Off';
      var note = document.getElementById(t.dataset.note);
      if (note) note.textContent = on ? note.dataset.on : note.dataset.off;
    });
  });
  document.querySelectorAll('button[data-pretend]').forEach(function (b) {
    b.addEventListener('click', function () { say(b.dataset.pretend || 'Only drawn: nothing happens here. Use Next below the phones.'); });
  });
});
