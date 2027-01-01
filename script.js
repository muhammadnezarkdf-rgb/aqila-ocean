const revealButton = document.querySelector('#reveal-button');
const hiddenMessage = document.querySelector('#hidden-message');

revealButton.addEventListener('click', () => {
  const isExpanded = revealButton.getAttribute('aria-expanded') === 'true';
  revealButton.setAttribute('aria-expanded', String(!isExpanded));
  revealButton.setAttribute('aria-label', isExpanded ? 'Buka pesan rahasia' : 'Tutup pesan rahasia');
  hiddenMessage.hidden = isExpanded;
  revealButton.textContent = isExpanded ? '♡' : '✦';
});
