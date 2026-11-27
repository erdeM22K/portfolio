// ==========================================================
// Erdem Kardas – Portfolio
// ==========================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ==========================================================
// 1. Projekt-Daten
// ==========================================================
const TECH = {
    html:     { label: 'HTML5',      icon: 'devicon-html5-plain' },
    css:      { label: 'CSS3',       icon: 'devicon-css3-plain' },
    js:       { label: 'JavaScript', icon: 'devicon-javascript-plain' },
    gsap:     { label: 'GSAP',       icon: null },
    three:    { label: 'Three.js',   icon: 'devicon-threejs-original' },
    react:    { label: 'React',      icon: 'devicon-react-original' },
    vue:      { label: 'Vue.js',     icon: 'devicon-vuejs-plain' },
    nest:     { label: 'Nest.js',    icon: 'devicon-nestjs-original' },
    firebase: { label: 'Firebase',   icon: 'devicon-firebase-plain' },
    sheets:   { label: 'Google Sheets CMS', icon: null }
};

const projectsData = [
    {
        title: 'THM-Universum',
        tagline: 'Interaktive Weltall-Reise durch die Fachbereiche der Medieninformatik.',
        desc: 'Das „Medieninformatik Universum“ ist eine interaktive Web-Anwendung, die entwickelt wurde, um Studieninteressierten die vielfältigen Fachbereiche der Medieninformatik spielerisch und immersiv näherzubringen. Anstatt klassischer Informationsbroschüren tauchen die Nutzer in ein Weltall-Setting ein, in dem jeder Planet für einen spezifischen Kernbereich des Studiengangs steht – von Webentwicklung über 3D-Grafik bis hin zum Game Development.',
        images: ['thm_universum_1', 'thm_universum_2', 'thm_universum_3'],
        tech: ['html', 'css', 'js', 'gsap']
    },
    {
        title: 'PizzaLab',
        tagline: 'Full-Stack Pizza-Konfigurator als Vergleich von Vue.js und React.',
        desc: 'Das „PizzaLab“ ist ein Full-Stack-Projekt, das als direkter technischer Vergleich zwischen Vue.js und React konzipiert wurde. Anstatt einer einfachen Webseite wurde ein funktionaler Pizza-Konfigurator entwickelt, bei dem beide Frameworks auf dasselbe, mit Nest.js realisierte Backend sowie eine Firebase-Datenbank zugreifen. Dieses Set-up ermöglichte eine präzise Gegenüberstellung von Syntax, Performance und Entwickler-Workflow. Das Projekt deckt den gesamten Bestellprozess ab – von der Benutzer-Authentifizierung (JWT, Bcrypt) über die Konfigurationslogik bis hin zur Bestellverwaltung. Zusätzlich wurde das System durch einen interaktiven Botpress-Chatbot ergänzt, der Nutzer bei der Pizzakreation unterstützt.',
        images: ['PizzaLab_1', 'PizzaLab_2', 'PizzaLab_3', 'PizzaLab_4'],
        tech: ['react', 'vue', 'nest', 'firebase']
    },
    {
        title: 'Bobrmon',
        tagline: 'Lernspiel, das JavaScript-Grundlagen mit rundenbasierten Kämpfen vermittelt.',
        desc: '„Bobermon“ ist ein browserbasiertes Lernspiel, das die Grundlagen der JavaScript-Programmierung auf unterhaltsame Weise vermittelt. Das Spielkonzept kombiniert das Einsammeln von Items auf einem Spielfeld mit einem rundenbasierten Kampfsystem nach dem Vorbild von Pokémon. Die gesammelten Items repräsentieren dabei JavaScript-Code-Schnipsel wie Funktionen, Schleifen oder Bedingungen, die der Spieler aktiv verknüpfen muss, um die Kämpfe gegen Gegner zu bestehen. Von einfachen Funktionsaufrufen in Level 1 bis hin zu komplexen for-Schleifen in höheren Stufen deckt das Projekt ein breites Spektrum an Programmierlogik ab. Die Entwicklung wurde durch eine iterative Feedback-Methode begleitet, bei der Nutzer-Feedback direkt in die Optimierung der Interaktionen und Hitboxen einfloss. Das Projekt demonstriert eindrucksvoll, wie Gamification genutzt werden kann, um abstrakte Informatik-Konzepte greifbar und motivierend zu gestalten.',
        images: ['bobrmon_1', 'bobrmon_2', 'bobrmon_3'],
        tech: ['html', 'css', 'js', 'gsap']
    },
    {
        title: 'Wetterauer Störche DV',
        tagline: 'Vereinsportal mit Lightweight-CMS auf Basis von Google Sheets.',
        desc: 'Das Vereinsportal für die „Wetterauer Störche“ ist eine moderne, interaktive Web-Plattform, die alle wesentlichen Aspekte des Dart-Vereinslebens digital bündelt. Die Webseite bietet den Mitgliedern und Fans eine zentrale Anlaufstelle für aktuelle News, detaillierte Team-Informationen, Spielerprofile und den aktuellen Spielplan. Ein besonderes Augenmerk lag auf der Nutzererfahrung und der einfachen Verwaltbarkeit: Um den Vereinsmitgliedern die Pflege der Inhalte ohne Programmierkenntnisse zu ermöglichen, wurde ein „Lightweight CMS“ auf Basis von Google Sheets integriert. Über dieses können Texte und Termine eigenständig aktualisiert werden, die sofort live auf der Webseite erscheinen.',
        images: ['wetterauer_stoerche_1', 'wetterauer_stoerche_2', 'wetterauer_stoerche_3'],
        tech: ['html', 'css', 'js', 'gsap', 'sheets']
    },
    {
        title: 'Portfolio',
        tagline: 'Meine digitale Visitenkarte – genau die Seite, die du gerade siehst.',
        desc: 'Dieses Portfolio-Projekt ist eine maßgeschneiderte Web-Präsentation, die als digitale Visitenkarte meine Leidenschaft für modernes Webdesign und interaktive User-Experiences widerspiegelt. Die Plattform kombiniert eine minimalistische Ästhetik mit technischer Komplexität, um sowohl meine Fähigkeiten als Entwickler zu demonstrieren als auch eine intuitive Navigation für Besucher zu gewährleisten.',
        images: ['portfolio_1'],
        tech: ['html', 'css', 'js']
    }
];

const imgPath = (name) => `assets/web/${name}.jpg`;
const pad = (n) => String(n + 1).padStart(2, '0');

function tagHTML(key) {
    const t = TECH[key];
    if (!t) return '';
    const icon = t.icon ? `<i class="${t.icon}" aria-hidden="true"></i>` : '';
    return `<span class="tag">${icon}${t.label}</span>`;
}

// ==========================================================
// 2. Projektkarten rendern
// ==========================================================
const projectList = document.getElementById('project-list');

projectsData.forEach((p, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'project reveal';
    card.style.setProperty('--d', `${(i % 2) * 0.08}s`);
    card.setAttribute('aria-label', `Projekt ${p.title} ansehen`);
    card.innerHTML = `
        <div class="project-media">
            <img src="${imgPath(p.images[0])}" alt="Screenshot ${p.title}" loading="lazy" width="1600" height="900">
            <span class="project-view">
                Ansehen
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>
            </span>
        </div>
        <div class="project-body">
            <div>
                <span class="project-num">${pad(i)} / ${pad(projectsData.length - 1)}</span>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-tagline">${p.tagline}</p>
            </div>
            <div class="tags">${p.tech.map(tagHTML).join('')}</div>
        </div>`;
    card.addEventListener('click', () => openProject(i));

    if (canHover) {
        card.addEventListener('pointermove', (e) => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - r.left}px`);
            card.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
    }
    projectList.appendChild(card);
});

// ==========================================================
// 3. Modals (native <dialog>)
// ==========================================================
let lastFocus = null;

function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    lastFocus = document.activeElement;
    dialog.showModal();
    document.body.classList.add('no-scroll');
}

function closeDialog(dialog) {
    if (!dialog || !dialog.open || dialog.classList.contains('is-closing')) return;
    const finish = () => {
        dialog.classList.remove('is-closing');
        dialog.close();
    };
    if (prefersReducedMotion) return finish();
    dialog.classList.add('is-closing');
    setTimeout(finish, 240);
}

document.querySelectorAll('dialog.modal').forEach((dialog) => {
    // Schließen-Button
    dialog.querySelectorAll('[data-close]').forEach((btn) =>
        btn.addEventListener('click', () => closeDialog(dialog)));

    // Klick auf Backdrop
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) closeDialog(dialog);
    });

    // ESC: eigene Animation statt sofortigem Schließen
    dialog.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeDialog(dialog);
    });

    dialog.addEventListener('close', () => {
        if (!document.querySelector('dialog.modal[open]')) document.body.classList.remove('no-scroll');
        if (dialog.id === 'project-modal') stopAutoplay();
        if (lastFocus) lastFocus.focus({ preventScroll: true });
    });
});

document.querySelectorAll('[data-open]').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        openDialog(document.getElementById(link.dataset.open));
    });
});

// ==========================================================
// 4. Projekt-Modal mit Galerie
// ==========================================================
const projectModal = document.getElementById('project-modal');
const galleryImg = document.getElementById('gallery-img');
const galleryThumbs = document.getElementById('gallery-thumbs');
const galleryCount = document.getElementById('gallery-count');
const galleryPrev = document.getElementById('gallery-prev');
const galleryNext = document.getElementById('gallery-next');

let current = { project: null, index: 0 };
let autoplay = null;

function openProject(i) {
    const p = projectsData[i];
    current = { project: p, index: 0 };

    document.getElementById('modal-index').textContent = `Projekt ${pad(i)}`;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-desc').textContent = p.desc;
    document.getElementById('modal-tags').innerHTML = p.tech.map(tagHTML).join('');

    const multiple = p.images.length > 1;
    galleryPrev.hidden = galleryNext.hidden = galleryCount.hidden = !multiple;
    galleryThumbs.hidden = !multiple;

    galleryThumbs.innerHTML = '';
    p.images.forEach((name, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Bild ${idx + 1} anzeigen`);
        b.innerHTML = `<img src="${imgPath(name)}" alt="" loading="lazy">`;
        b.addEventListener('click', () => { showImage(idx); restartAutoplay(); });
        galleryThumbs.appendChild(b);
    });

    showImage(0, true);
    openDialog(projectModal);
    projectModal.querySelector('.modal-panel').scrollTop = 0;
    restartAutoplay();
}

function showImage(idx, instant = false) {
    const imgs = current.project.images;
    current.index = (idx + imgs.length) % imgs.length;
    const src = imgPath(imgs[current.index]);

    galleryCount.textContent = `${current.index + 1} / ${imgs.length}`;
    galleryImg.alt = `${current.project.title} – Screenshot ${current.index + 1}`;
    [...galleryThumbs.children].forEach((t, k) => t.classList.toggle('is-active', k === current.index));
    galleryThumbs.children[current.index]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });

    if (instant || prefersReducedMotion) {
        galleryImg.src = src;
        return;
    }
    galleryImg.classList.add('is-switching');
    setTimeout(() => {
        galleryImg.src = src;
        const done = () => galleryImg.classList.remove('is-switching');
        if (galleryImg.complete) done(); else galleryImg.onload = done;
    }, 200);
}

function restartAutoplay() {
    stopAutoplay();
    if (prefersReducedMotion || current.project.images.length < 2) return;
    autoplay = setInterval(() => showImage(current.index + 1), 5000);
}
function stopAutoplay() { clearInterval(autoplay); }

galleryNext.addEventListener('click', () => { showImage(current.index + 1); restartAutoplay(); });
galleryPrev.addEventListener('click', () => { showImage(current.index - 1); restartAutoplay(); });

projectModal.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') { showImage(current.index + 1); restartAutoplay(); }
    if (e.key === 'ArrowLeft')  { showImage(current.index - 1); restartAutoplay(); }
});

// Swipe auf Mobilgeräten
(() => {
    const stage = document.getElementById('gallery-stage');
    let startX = 0, startY = 0;
    stage.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            showImage(current.index + (dx < 0 ? 1 : -1));
            restartAutoplay();
        }
    }, { passive: true });
})();

// ==========================================================
// 5. Navigation
// ==========================================================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
}

navToggle.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) setMenu(false);
});
window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && mobileMenu.classList.contains('is-open')) setMenu(false);
});

const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Aktiven Menüpunkt markieren
const navLinks = [...document.querySelectorAll('[data-nav]')];
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${entry.target.id}`));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));
document.querySelector('.hero') && new IntersectionObserver(([e]) => {
    if (e.isIntersecting) navLinks.forEach((l) => l.classList.remove('is-active'));
}, { rootMargin: '-45% 0px -50% 0px' }).observe(document.querySelector('.hero'));

document.getElementById('to-top').addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));

// ==========================================================
// 6. Scroll-Reveal & Effekte
// ==========================================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

requestAnimationFrame(() => document.body.classList.add('is-loaded'));

// 3D-Tilt fürs Portrait (nur Desktop)
const tiltEl = document.querySelector('[data-tilt]');
if (tiltEl && canHover && !prefersReducedMotion) {
    tiltEl.addEventListener('pointermove', (e) => {
        const r = tiltEl.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tiltEl.style.setProperty('--ry', `${x * 10}deg`);
        tiltEl.style.setProperty('--rx', `${-y * 10}deg`);
    });
    tiltEl.addEventListener('pointerleave', () => {
        tiltEl.style.setProperty('--ry', '0deg');
        tiltEl.style.setProperty('--rx', '0deg');
    });
}

// E-Mail kopieren
const copyBtn = document.getElementById('copy-mail');
copyBtn?.addEventListener('click', async () => {
    const label = copyBtn.querySelector('span');
    try {
        await navigator.clipboard.writeText(copyBtn.dataset.copy);
        label.textContent = 'Kopiert!';
        copyBtn.classList.add('is-copied');
    } catch {
        label.textContent = 'Fehler';
    }
    setTimeout(() => {
        label.textContent = 'Kopieren';
        copyBtn.classList.remove('is-copied');
    }, 2000);
});

document.getElementById('year').textContent = new Date().getFullYear();

// ==========================================================
// 7. Kontaktformular (EmailJS)
// ==========================================================
const contactForm = document.getElementById('contact-form');
const submitBtn = contactForm.querySelector('.submit-btn');
const submitLabel = submitBtn.querySelector('.submit-label');
const formStatus = document.getElementById('form-status');

if (window.emailjs) emailjs.init('cm8isK5lhVnIGFEUZ');

function setStatus(msg, type = '') {
    formStatus.textContent = msg;
    formStatus.className = `form-status ${type ? 'is-' + type : ''}`;
}

contactForm.querySelectorAll('input, textarea').forEach((el) => {
    el.addEventListener('input', () => {
        (el.closest('.field') || el.closest('.checkbox'))?.classList.remove('is-invalid');
    });
});

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let valid = true;
    contactForm.querySelectorAll('input, textarea').forEach((el) => {
        const ok = el.checkValidity();
        (el.closest('.field') || el.closest('.checkbox'))?.classList.toggle('is-invalid', !ok);
        if (!ok) valid = false;
    });

    if (!valid) {
        setStatus('Bitte fülle alle Felder korrekt aus und bestätige die Datenschutzerklärung.', 'error');
        contactForm.querySelector('.is-invalid input, .is-invalid textarea')?.focus();
        return;
    }

    if (!window.emailjs) {
        setStatus('Der Versand ist gerade nicht verfügbar. Schreib mir gern direkt per E-Mail.', 'error');
        return;
    }

    submitBtn.disabled = true;
    submitLabel.textContent = 'Wird gesendet …';
    setStatus('');

    emailjs.sendForm('service_cdofwv5', 'template_ldom9dp', contactForm)
        .then(() => {
            setStatus('Vielen Dank! Deine Nachricht wurde erfolgreich gesendet.', 'success');
            contactForm.reset();
        })
        .catch(() => {
            setStatus('Hoppla, da ist etwas schiefgelaufen. Bitte versuche es erneut oder schreib mir direkt per E-Mail.', 'error');
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitLabel.textContent = 'Nachricht senden';
        });
});
