document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.filtro button');
  if (!b) return;
  var sec = b.closest('section'), grid = sec && sec.querySelector('.cards');
  if (!grid) return;
  var asc = b.dataset.ordem === 'asc';
  Array.prototype.slice.call(grid.children)
    .sort(function (x, y) { return asc ? x.dataset.preco - y.dataset.preco : y.dataset.preco - x.dataset.preco; })
    .forEach(function (el) { grid.appendChild(el); });
  b.parentNode.querySelectorAll('button').forEach(function (o) {
    var on = o === b;
    o.style.background = on ? '#3A2A22' : 'transparent';
    o.style.color = on ? '#FBF5EE' : '#3A2A22';
  });
});
