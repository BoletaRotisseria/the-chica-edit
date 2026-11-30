// Faz a faixa amarela correr sem parar.
document.querySelectorAll('.mq').forEach(function (el) {
  var x = 0;
  var last = performance.now();
  function step(t) {
    var half = el.scrollWidth / 2;
    x -= (t - last) * 0.05;
    if (half > 0 && -x >= half) x += half;
    el.style.transform = 'translateX(' + x + 'px)';
    last = t;
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});
