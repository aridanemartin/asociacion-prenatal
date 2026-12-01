// Visor de fotos: al pulsar una miniatura de la galería se abre a tamaño grande
// en un <dialog> modal (que ya bloquea el fondo, atrapa el foco y se cierra con Esc).
// Se navega con los botones, las flechas del teclado o deslizando el dedo.
export function bindGallery(root: HTMLElement): void {
  const links = [...root.querySelectorAll<HTMLAnchorElement>('.gallery a[data-index]')];
  const dialog = root.querySelector<HTMLDialogElement>('dialog.lightbox');
  const img = dialog?.querySelector<HTMLImageElement>('img');
  if (!dialog || !img || links.length === 0) return;

  const caption = dialog.querySelector<HTMLElement>('[data-caption]');
  const count = dialog.querySelector<HTMLElement>('[data-count]');
  let current = 0;

  const show = (index: number) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    const thumb = link.querySelector('img');
    img.src = link.href;
    img.alt = thumb?.alt ?? '';
    if (caption) caption.textContent = thumb?.alt ?? '';
    if (count) count.textContent = links.length > 1 ? `${current + 1} / ${links.length}` : '';
  };

  links.forEach((link, i) =>
    link.addEventListener('click', (event) => {
      event.preventDefault();
      show(i);
      dialog.showModal();
    }),
  );

  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-prev]')?.addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-next]')?.addEventListener('click', () => show(current + 1));

  // Pulsar fuera de la foto (en el fondo oscuro) también cierra.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target === dialog.querySelector('figure')) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (links.length < 2) return;
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  // Deslizar a izquierda/derecha cambia de foto.
  let startX = 0;
  let startY = 0;
  dialog.addEventListener('touchstart', (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });
  dialog.addEventListener('touchend', (event) => {
    if (links.length < 2) return;
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
  });

  // Al cerrar, el foco vuelve a la miniatura de la foto que se estaba viendo.
  dialog.addEventListener('close', () => links[current].focus());
}
