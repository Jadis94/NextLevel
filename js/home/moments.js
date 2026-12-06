/* Fascia "Momenti": duplica le foto una volta, così l'animazione CSS scorre senza interruzioni.
   Le copie sono nascoste agli screen reader. */
window.NextLevel.ready(function () {
  const track = document.getElementById('moments-track');
  if (!track) return;
  Array.from(track.children).forEach(li => {
    const copy = li.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.appendChild(copy);
  });
});
