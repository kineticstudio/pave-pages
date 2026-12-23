// AMI video (Pave Agent + pricing): the poster plays the YouTube video in place (nocookie, loads only on play).
document.addEventListener('click', function (e) {
  var b = e.target.closest('.ami-play'); if (!b) return;
  var box = b.closest('.ami-player'), f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + box.dataset.video + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
  f.title = box.dataset.title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
  box.appendChild(f); box.classList.add('is-playing');
});
// Pricing: "See the plan" goes to the Agentic Market Intelligence plan card.
document.addEventListener('click', function (e) {
  var a = e.target.closest('[data-ami-plan]'); if (!a) return;
  var c = document.querySelector('[data-plan="Agentic Market Intelligence"]'); if (!c) return;
  e.preventDefault(); c.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
