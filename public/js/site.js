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

    // Umami opt-out button (Datenschutz page): Umami skips tracking while this flag is set
    var optout = document.getElementById('umami-optout');
    if (optout) {
        var showDisabled = function () {
            optout.textContent = 'Reichweitenmessung ist deaktiviert';
            optout.disabled = true;
        };
        try {
            if (localStorage.getItem('umami.disabled')) showDisabled();
            optout.addEventListener('click', function () {
                localStorage.setItem('umami.disabled', '1');
                showDisabled();
            });
        } catch (e) {
            optout.textContent = 'Widerspruch in diesem Browser nicht möglich';
            optout.disabled = true;
        }
    }
});
