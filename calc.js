/* =====================================================================
   حاسبة السعر — حاجة واحدة مشتركة بين الرئيسية وصفحة الأسعار.
   المواد بتتقرا من materials-data.json، والأسعار من prices.js.
   ===================================================================== */
(function () {
  var selects = document.querySelectorAll('[data-calc-subject]');
  if (!selects.length) return;
  function fill(list) {
    var opts = (list || []).map(function (s) {
      return '<option value="' + String(s.label) + '">' + String(s.label) + '</option>';
    }).join('');
    [].slice.call(selects).forEach(function (sel) {
      var keep = sel.value;
      sel.innerHTML = '<option value="">كل المواد</option>' + opts;
      if (keep) sel.value = keep;
      sel.dispatchEvent(new Event('change'));
    });
  }
  fetch('materials-data.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { if (d && d.subjects) fill(d.subjects); })
    .catch(function () {});
})();
