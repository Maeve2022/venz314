/* ========================================================================
   Rufo dela Cruz Integrated School — script.js
========================================================================= */

// Render footer template into every <footerBlock> element
document.querySelectorAll('footerBlock').forEach(el => {
    const tmpl = document.getElementById('footerTemplate');
    if (tmpl) el.replaceWith(tmpl.content.cloneNode(true));
});

// ── Section Navigation ────────────────────────────────────────────────
function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // FIX: was 'navlinks' — must match id="navLinks" in HTML
    document.getElementById('navLinks').classList.remove('open');
    triggerReveal();
}

// ── Mobile Navigation Toggle ─────────────────────────────────────────
function toggleNav() {
    document.getElementById('navLinks').classList.toggle('open');
}

// ── Scroll Reveal ─────────────────────────────────────────────────────
function triggerReveal() {
    // Small delay lets the section render before we apply "visible"
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('visible');
        });
    }, 100);
}

window.addEventListener('scroll', () => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            el.classList.add('visible');
        }
    });
});

// Run reveal on initial page load
triggerReveal();

// ── Faculty Filter ────────────────────────────────────────────────────
function filterFaculty(dept, btn) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Show / hide faculty cards by data-dept attribute
    document.querySelectorAll('#facultyGrid .faculty-card').forEach(card => {
        const match = (dept === 'all' || card.dataset.dept === dept);
        card.style.display = match ? '' : 'none';
    });
}