/* Новогодние поздравления показываются только в дату Нового года -
   31 декабря и 1 января. В остальные дни сайт остаётся просто зимним.
   Файл собирается билдером (sitegen.py), править вручную не нужно. */
(function () {
  "use strict";

  function isNewYearDate() {
    var now = new Date();
    var month = now.getMonth() + 1;   /* 1-12 */
    var day = now.getDate();
    return (month === 12 && day === 31) || (month === 1 && day === 1);
  }

  if (!isNewYearDate()) return;

  var nodes = document.querySelectorAll(".ny-badge, .ny-footer-greeting");
  for (var i = 0; i < nodes.length; i++) {
    nodes[i].classList.add("is-ny-on");
  }
})();
