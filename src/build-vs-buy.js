/* Build vs Buy, round 1: the Forbes AI 50 dots and the "who handles it"
   switch in the cost chapter. Reveals and counting numbers are
   hire-agent.js's ([data-count] inside .ha-vis). */
(function () {
  var dots = document.querySelector('[data-dots]');
  if (dots) {
    var total = +dots.getAttribute('data-total') || 50, on = +dots.getAttribute('data-on') || 40, html = '';
    for (var i = 0; i < total; i++) html += '<i' + (i < on ? ' class="on"' : '') + ' style="transition-delay:' + (i * 0.018).toFixed(3) + 's"></i>';
    dots.innerHTML = html;
  }

  var EVENTS = [
    ['A model is updated or retired', 'Pave tests the change against its compensation question sets before it reaches you.', 'Your team re-tests prompts, tools and outputs against the new model.'],
    ['Model pricing changes', 'Pave manages the models behind the product, so there is no rework on your side.', 'Your cost per answer moves. Someone has to notice and rework it.'],
    ['Your job architecture changes', 'Pave Agent works from the job architecture in Pave, so it follows the change.', 'Someone re-maps jobs and updates every piece of logic that depends on them.'],
    ['The person who built it leaves', 'A Pave product team owns it and keeps it current as models change. There is no single person to lose.', 'The knowledge leaves with them, and the build falls behind as models move on.'],
    ['Security review comes around again', 'Pave maintains its audits and testing. Reports are available at trust.pave.com.', 'You re-assess the build, its connections and its access controls.'],
    ['Someone asks a new kind of question', 'Skills and checks written by comp experts are already in place.', 'You write and test a new prompt, tool or skill.']
  ];
  var list = document.querySelector('[data-events]');
  var seg = document.querySelectorAll('[data-mode-btn]');
  if (!list) return;
  list.innerHTML = EVENTS.map(function (e) { return '<li><b>' + e[0] + '</b><span>' + e[1] + '</span></li>'; }).join('');
  var spans = list.querySelectorAll('span');
  function show(mode) {
    list.setAttribute('data-mode', mode);
    seg.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode-btn') === mode)); });
    spans.forEach(function (s, i) { s.textContent = EVENTS[i][mode === 'build' ? 2 : 1]; });
  }
  seg.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-mode-btn')); }); });
})();
