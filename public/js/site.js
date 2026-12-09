// Loaded synchronously in <head> as an external file, so the
// Content-Security-Policy (vercel.json) needs no inline-script hashes.

// Mark JS as available before first paint (CSS hides images until loaded)
document.documentElement.classList.add('js');

// Image skeletons: fade images in once loaded
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.service-image img, .gallery-slide, .hero-image img').forEach(function (img) {
        function done() { img.classList.add('is-loaded'); }
        if (img.complete && img.naturalWidth) return done();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
    });
});
