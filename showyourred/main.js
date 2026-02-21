// Initialize Lucide Icons
lucide.createIcons();

// Custom Cursor (GSAP)
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

gsap.set(cursorDot, { xPercent: -50, yPercent: -50 });
gsap.set(cursorRing, { xPercent: -50, yPercent: -50 });

let mouseX = 0, mouseY = 0;
window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Instant dot
    gsap.set(cursorDot, { x: mouseX, y: mouseY });

    // Lagging ring
    gsap.to(cursorRing, { x: mouseX, y: mouseY, duration: 0.15, ease: "power2.out" });
});

// Cursor changes on hoverable elements
const hoverables = document.querySelectorAll('a, button, .hover-rotate, .doc-card');
hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursorDot, { scale: 2, backgroundColor: '#D4AF37', duration: 0.2 });
        gsap.to(cursorRing, { scale: 1.5, borderColor: '#D4AF37', backgroundColor: 'rgba(212, 175, 55, 0.1)', duration: 0.2 });
    });
    el.addEventListener('mouseleave', () => {
        gsap.to(cursorDot, { scale: 1, backgroundColor: '#FF1A35', duration: 0.2 });
        gsap.to(cursorRing, { scale: 1, borderColor: 'rgba(255, 26, 53, 0.5)', backgroundColor: 'transparent', duration: 0.2 });
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Particles scatter on load
const particleContainer = document.getElementById('particle-container');
for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');

    // Random start position within center
    p.style.left = `50%`;
    p.style.top = `50%`;

    particleContainer.appendChild(p);

    // Explode outwards
    anime({
        targets: p,
        translateX: () => anime.random(-500, 500),
        translateY: () => anime.random(-300, 500),
        scale: [0, anime.random(1, 3)],
        opacity: [1, 0],
        duration: anime.random(1500, 3000),
        easing: 'easeOutExpo',
        delay: anime.random(0, 500)
    });
}

// Hero Title Char-by-Char fold in (GSAP)
const heroTitle = document.getElementById('show-your-red-title');
const chars = heroTitle.textContent.split('');
heroTitle.innerHTML = '';
chars.forEach(char => {
    const span = document.createElement('span');
    span.style.display = 'inline-block';
    span.textContent = char;
    heroTitle.appendChild(span);
});

gsap.from('#show-your-red-title span', {
    rotateX: 90,
    y: 50,
    opacity: 0,
    duration: 1.2,
    stagger: 0.05,
    ease: "back.out(1.7)",
    delay: 0.5
});

gsap.from('.hero-badge, .hero-subtitle', {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
    delay: 1.2
});

// Advanced Floating Cells Animation in Hero
const floatContainer = document.getElementById('floating-cells');
if (floatContainer) {
    for (let i = 0; i < 15; i++) {
        const cell = document.createElement('div');
        cell.className = 'floating-cell';

        // Randomize dimensions and initial positions
        const size = anime.random(20, 100);
        const startX = anime.random(0, 100);
        const startY = anime.random(0, 100);

        cell.style.width = `${size}px`;
        cell.style.height = `${size}px`;
        cell.style.left = `${startX}%`;
        cell.style.top = `${startY}%`;

        floatContainer.appendChild(cell);

        // Continuous floating animation
        anime({
            targets: cell,
            translateX: () => anime.random(-150, 150),
            translateY: () => anime.random(-150, 150),
            scale: () => anime.random(0.5, 1.5),
            opacity: [0, anime.random(0.3, 0.7)],
            duration: () => anime.random(5000, 15000),
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine'
        });
    }
}

// Ambient Parallax on Hero
window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    gsap.to('.hero-bg-parallax', {
        x: x,
        y: y,
        duration: 1,
        ease: "power2.out"
    });
});

// GSAP ScrollTrigger Setups
gsap.registerPlugin(ScrollTrigger);

// Section Titles Reveal
gsap.utils.toArray('.reveal-text').forEach(title => {
    gsap.to(title, {
        scrollTrigger: {
            trigger: title,
            start: "top 85%",
        },
        y: 0,
        duration: 1,
        ease: "power4.out"
    });
});

// Stats Counter (Anime.js triggered by GSAP ScrollTrigger)
ScrollTrigger.create({
    trigger: '.stats-section',
    start: "top 80%",
    once: true,
    onEnter: () => {
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            anime({
                targets: stat,
                innerHTML: [0, target],
                round: 1,
                duration: 2500,
                easing: 'easeOutExpo'
            });
        });
    }
});

// About BAW
gsap.from('.about-col-left > div', {
    scrollTrigger: { trigger: '.about-section', start: "top 70%" },
    x: -50,
    opacity: 0,
    duration: 1.2,
    ease: "expo.out"
});

gsap.from('.about-col-right .clip-card', {
    scrollTrigger: { trigger: '.about-section', start: "top 70%" },
    scale: 0.8,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "back.out(1.7)"
});

// --- Compatibility Checker Logic ---
const bloodTypesInfo = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
const compatibilityMap = {
    'O-': { donatesTo: bloodTypesInfo, receivesFrom: ['O-'] },
    'O+': { donatesTo: ['O+', 'A+', 'B+', 'AB+'], receivesFrom: ['O+', 'O-'] },
    'A-': { donatesTo: ['A-', 'A+', 'AB-', 'AB+'], receivesFrom: ['A-', 'O-'] },
    'A+': { donatesTo: ['A+', 'AB+'], receivesFrom: ['A+', 'A-', 'O+', 'O-'] },
    'B-': { donatesTo: ['B-', 'B+', 'AB-', 'AB+'], receivesFrom: ['B-', 'O-'] },
    'B+': { donatesTo: ['B+', 'AB+'], receivesFrom: ['B+', 'B-', 'O+', 'O-'] },
    'AB-': { donatesTo: ['AB-', 'AB+'], receivesFrom: ['AB-', 'A-', 'B-', 'O-'] },
    'AB+': { donatesTo: ['AB+'], receivesFrom: bloodTypesInfo },
};

const bloodGridContainer = document.getElementById('blood-grid');
const checkerResults = document.getElementById('checker-results');

function renderCheckerResults(type) {
    if (!type) return;
    const data = compatibilityMap[type];

    const donatesHTML = data.donatesTo.map(t => {
        const span = document.createElement('span');
        span.className = 'blood-tag donate-tag';
        span.textContent = t;
        span.style.marginRight = '8px';
        return span.outerHTML;
    }).join('');

    const receivesHTML = data.receivesFrom.map(t => {
        const span = document.createElement('span');
        span.className = 'blood-tag receive-tag';
        span.textContent = t;
        span.style.marginRight = '8px';
        return span.outerHTML;
    }).join('');

    checkerResults.innerHTML = `
        <div class="results-wrapper">
            <div class="clip-card result-card" id="res-donate" style="opacity:0; transform: translateY(20px);">
                <h3 style="font-family: var(--font-display); font-size: 1.5rem; letter-spacing: 0.05em;">YOU CAN <span style="color: var(--electric);">DONATE</span> TO:</h3>
                <div class="result-tags" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 1rem;">${donatesHTML}</div>
            </div>
            <div class="clip-card result-card" id="res-receive" style="opacity:0; transform: translateY(20px);">
                <h3 style="font-family: var(--font-display); font-size: 1.5rem; letter-spacing: 0.05em;">YOU CAN <span style="color: var(--gold);">RECEIVE</span> FROM:</h3>
                <div class="result-tags" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 1rem;">${receivesHTML}</div>
            </div>
        </div>
    `;

    // Make sure we apply styles to injected HTML
    document.querySelectorAll('.donate-tag').forEach(tag => {
        Object.assign(tag.style, {
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '3rem', height: '3rem', fontWeight: '700', fontFamily: 'var(--font-body)',
            borderRadius: '50%', background: 'rgba(255, 31, 56, 0.1)', border: '1px solid var(--electric)', color: 'var(--electric)'
        });
    });

    document.querySelectorAll('.receive-tag').forEach(tag => {
        Object.assign(tag.style, {
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '3rem', height: '3rem', fontWeight: '700', fontFamily: 'var(--font-body)',
            borderRadius: '50%', background: 'rgba(212, 175, 55, 0.1)', border: '1px solid var(--gold)', color: 'var(--gold)'
        });
    });

    gsap.to('#res-donate, #res-receive', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.5)"
    });
}

if (bloodGridContainer) {
    bloodTypesInfo.forEach((type, i) => {
        const btn = document.createElement('button');
        btn.className = 'blood-btn';
        btn.textContent = type;
        btn.onclick = () => {
            document.querySelectorAll('.blood-btn').forEach(b => b.classList.remove('active', 'pulse-active'));
            btn.classList.add('active', 'pulse-active');
            renderCheckerResults(type);
        };
        bloodGridContainer.appendChild(btn);

        // Intro animation hook
        gsap.from(btn, {
            scrollTrigger: { trigger: '#compatibility', start: "top 70%" },
            scale: 0.5,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.05,
            ease: "back.out(1.5)"
        });
    });
}

// --- Compatibility Chart (Grid) Logic ---
const gridMap = {
    'O-': { 'O-': true, 'O+': true, 'A-': true, 'A+': true, 'B-': true, 'B+': true, 'AB-': true, 'AB+': true },
    'O+': { 'O-': false, 'O+': true, 'A-': false, 'A+': true, 'B-': false, 'B+': true, 'AB-': false, 'AB+': true },
    'A-': { 'O-': false, 'O+': false, 'A-': true, 'A+': true, 'B-': false, 'B+': false, 'AB-': true, 'AB+': true },
    'A+': { 'O-': false, 'O+': false, 'A-': false, 'A+': true, 'B-': false, 'B+': false, 'AB-': false, 'AB+': true },
    'B-': { 'O-': false, 'O+': false, 'A-': false, 'A+': false, 'B-': true, 'B+': true, 'AB-': true, 'AB+': true },
    'B+': { 'O-': false, 'O+': false, 'A-': false, 'A+': false, 'B-': false, 'B+': true, 'AB-': false, 'AB+': true },
    'AB-': { 'O-': false, 'O+': false, 'A-': false, 'A+': false, 'B-': false, 'B+': false, 'AB-': true, 'AB+': true },
    'AB+': { 'O-': false, 'O+': false, 'A-': false, 'A+': false, 'B-': false, 'B+': false, 'AB-': false, 'AB+': true },
};

const chartContainer = document.getElementById('chart-grid');
if (chartContainer) {
    // Top Left Empty
    const tl = document.createElement('div');
    tl.className = 'chart-cell header empty';
    chartContainer.appendChild(tl);

    // Headers Row (Recipients)
    bloodTypesInfo.forEach(type => {
        const cell = document.createElement('div');
        cell.className = 'chart-cell header';
        cell.textContent = type;
        chartContainer.appendChild(cell);
    });

    // Grid Rows
    bloodTypesInfo.forEach((donorRow, rowIndex) => {
        const rowHeader = document.createElement('div');
        rowHeader.className = 'chart-cell header';
        rowHeader.textContent = donorRow;
        chartContainer.appendChild(rowHeader);

        bloodTypesInfo.forEach((recipientCol, colIndex) => {
            const isCompatible = gridMap[donorRow][recipientCol];
            const cell = document.createElement('div');
            cell.className = `chart-cell data ${isCompatible ? 'compatible' : 'incompatible'}`;
            if (isCompatible) {
                cell.innerHTML = '<div class="blood-drop-icon"></div>';
            }
            chartContainer.appendChild(cell);
        });
    });

    // Stagger animation on scroll
    ScrollTrigger.create({
        trigger: '#chart',
        start: "top 60%",
        once: true,
        onEnter: () => {
            const cells = document.querySelectorAll('.chart-cell.data');
            cells.forEach((cell, i) => {
                setTimeout(() => {
                    cell.classList.add('animate-in');
                }, i * 15);
            });
        }
    });
}

// Core Idea
gsap.from('.core-visual', {
    scrollTrigger: { trigger: '.core-section', start: "top 70%" },
    scale: 0.5,
    opacity: 0,
    duration: 1.5,
    ease: "back.out(1.5)"
});

gsap.from('.pillar', {
    scrollTrigger: { trigger: '.core-section', start: "top 70%" },
    x: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "back.out(1.2)"
});

// Populate Doctors Grid
const doctors = [
    { name: "Dr. Ananya Sharma", practice: "Hematology Specs", city: "Mumbai, MH", blurb: "Leading expert in blood compatibility and transfusion protocols across western India." },
    { name: "Dr. Rahul Verma", practice: "City General Hospital", city: "Delhi, DL", blurb: "Advocate for zero-deficit blood banks and emergency transfusion awareness." },
    { name: "Dr. Priya Desai", practice: "Desai Care Clinic", city: "Pune, MH", blurb: "Focuses on rare blood group registries and rural awareness camps." },
    { name: "Dr. Arun Kumar", practice: "Apollo Life", city: "Bangalore, KA", blurb: "Specializes in pediatric hematology and Rh mismatch complexities." },
    { name: "Dr. Nivedita Rao", practice: "Southern Medical", city: "Chennai, TN", blurb: "Pioneer in modern blood preservation techniques and community drives." },
    { name: "Dr. Vikram Singh", practice: "Singh Multi-specialty", city: "Jaipur, RJ", blurb: "Campaigns passionately for mandatory blood typing during routine checkups." }
];

const docGrid = document.querySelector('.doctor-grid');
doctors.forEach((doc, i) => {
    const card = document.createElement('div');
    card.className = 'doc-card';
    card.innerHTML = `
        <i data-lucide="play" class="play-icon"></i>
        <h3>${doc.name}</h3>
        <p class="practice-tag">${doc.practice}</p>
        <div class="clinic-address">
            <i data-lucide="map-pin" style="width: 14px; height: 14px;"></i>
            <span>${doc.city}</span>
        </div>
    `;

    // Store data for modal
    card.dataset.doc = JSON.stringify(doc);

    // Append
    docGrid.appendChild(card);

    // Initial hidden state for anime
    card.style.transform = 'rotateY(90deg)';
    card.style.opacity = '0';
});
lucide.createIcons();

// Anime.js 3D Flips on ScrollTrigger
ScrollTrigger.create({
    trigger: '.doctors-section',
    start: "top 70%",
    once: true,
    onEnter: () => {
        anime({
            targets: '.doc-card',
            rotateY: [90, 0],
            opacity: [0, 1],
            duration: 1200,
            delay: anime.stagger(150),
            easing: 'easeOutElastic(1, .6)'
        });
    }
});

// Modal Logic
const modal = document.getElementById('doctor-modal');
const modalContent = modal.querySelector('.modal-content');
const closeModal = document.getElementById('close-modal');

document.querySelectorAll('.doc-card').forEach(card => {
    card.addEventListener('click', () => {
        const doc = JSON.parse(card.dataset.doc);
        document.getElementById('modal-doc-name').textContent = doc.name;
        document.getElementById('modal-doc-practice').textContent = doc.practice;
        document.getElementById('modal-doc-address').textContent = doc.city;
        document.getElementById('modal-doc-blurb').textContent = doc.blurb;

        // Show modal
        gsap.to(modal, { opacity: 1, pointerEvents: "auto", duration: 0.3 });
        gsap.fromTo(modalContent,
            { scale: 0.8, y: 50 },
            { scale: 1, y: 0, duration: 0.6, ease: "back.out(1.6)" }
        );
    });
});

closeModal.addEventListener('click', () => {
    gsap.to(modal, { opacity: 0, pointerEvents: "none", duration: 0.3 });
});

// Populate UGC Wall
const ugcGrid = document.querySelector('.ugc-grid');
for (let i = 1; i <= 8; i++) {
    const post = document.createElement('div');
    post.className = 'ugc-post hover-rotate';
    post.style.backgroundImage = `url('https://images.unsplash.com/photo-${1500000000000 + i * 100000}?w=400&auto=format&fit=crop&q=60')`;
    post.style.backgroundSize = 'cover';
    ugcGrid.appendChild(post);
}

gsap.from('.ugc-post', {
    scrollTrigger: { trigger: '.social-section', start: "top 60%" },
    scale: 0,
    rotation: i => i % 2 === 0 ? 15 : -15,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "back.out(1.5)"
});
