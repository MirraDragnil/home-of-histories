document.querySelectorAll('.story-gallery').forEach(gallery => {
    const slides = [...gallery.querySelectorAll('figure')];
    if (!slides.length) return;
    const count = gallery.querySelector('.gallery-count');
    const controls = gallery.querySelector('.gallery-controls');
    let index = 0;
    function show(n) {
        index = (n + slides.length) % slides.length;
        slides.forEach((slide, i) => { slide.hidden = i !== index; });
        count.textContent = (index + 1) + ' / ' + slides.length;
    }
    gallery.querySelector('.gallery-prev').addEventListener('click', () => show(index - 1));
    gallery.querySelector('.gallery-next').addEventListener('click', () => show(index + 1));
    gallery.addEventListener('keydown', e => {
        if (document.getElementById('lightbox')?.classList.contains('active')) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault(); show(index + (e.key === 'ArrowRight' ? 1 : -1));
        }
    });
    let start = null;
    gallery.addEventListener('touchstart', e => { start = e.changedTouches[0]; }, {passive:true});
    gallery.addEventListener('touchend', e => {
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.clientX;
        const dy = e.changedTouches[0].clientY - start.clientY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
        start = null;
    }, {passive:true});
    controls.hidden = false;
    show(0);
});
