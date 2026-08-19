// =============================================
//      SAMDU FAKULTET - JavaScript
// =============================================

(function() {
    'use strict';

    // ---------- DOM REFERENCES ----------
    const preloader = document.getElementById('preloader');
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('nav ul li a');
    const backToTop = document.getElementById('backToTop');
    const progressBar = document.getElementById('progress-bar');
    const contactForm = document.getElementById('contactForm');
    const searchInput = document.getElementById('searchFaculty');
    const facultyCards = document.querySelectorAll('.faculty-card');
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const darkToggle = document.getElementById('darkModeToggle');
    const langToggle = document.getElementById('langToggle');
    const langLabel = document.getElementById('langLabel');
    const particlesContainer = document.getElementById('particles');

    // ---------- PRELOADER ----------
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hide');
        }, 3000);
        initParticles();
        animateStats();
    });

    // ---------- PARTICLES ----------
    function initParticles() {
        if (!particlesContainer) return;
        const count = 50;
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';
            particle.style.opacity = Math.random() * 0.3 + 0.1;
            particlesContainer.appendChild(particle);
        }
    }

    // ---------- DARK MODE ----------
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateDarkIcon(currentTheme);

    darkToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        updateDarkIcon(theme);
    });

    function updateDarkIcon(theme) {
        darkToggle.innerHTML = theme === 'dark' 
            ? '<i class="fas fa-moon"></i>' 
            : '<i class="fas fa-sun"></i>';
    }

    // ---------- LANGUAGE ----------
    const languages = ['uz', 'ru', 'en'];
    let currentLang = localStorage.getItem('lang') || 'uz';
    setLanguage(currentLang);

    langToggle.addEventListener('click', () => {
        const currentIndex = languages.indexOf(currentLang);
        const nextIndex = (currentIndex + 1) % languages.length;
        currentLang = languages[nextIndex];
        localStorage.setItem('lang', currentLang);
        setLanguage(currentLang);
    });

    function setLanguage(lang) {
        // Update label
        langLabel.textContent = lang.toUpperCase();
        
        // Hide all language elements
        document.querySelectorAll('[data-lang]').forEach(el => {
            el.style.display = 'none';
        });
        
        // Show selected language elements
        document.querySelectorAll(`[data-lang="${lang}"]`).forEach(el => {
            el.style.display = '';
        });
        
        // Update placeholders
        document.querySelectorAll('[data-lang-placeholder-uz], [data-lang-placeholder-ru], [data-lang-placeholder-en]').forEach(el => {
            const placeholder = el.getAttribute(`data-lang-placeholder-${lang}`);
            if (placeholder) {
                el.placeholder = placeholder;
            }
        });
        
        // Update select options
        document.querySelectorAll('select option').forEach(option => {
            const text = option.getAttribute(`data-lang-${lang}`);
            if (text) {
                option.textContent = text;
            }
        });
    }

    // ---------- SCROLL PROGRESS ----------
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = progress + '%';
    });

    // ---------- HEADER ----------
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (currentScroll > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // ---------- HAMBURGER ----------
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navbar.querySelector('ul').classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navbar.querySelector('ul').classList.remove('open');
        });
    });

    document.addEventListener('click', (e) => {
        if (!header.contains(e.target) && navbar.querySelector('ul').classList.contains('open')) {
            hamburger.classList.remove('active');
            navbar.querySelector('ul').classList.remove('open');
        }
    });

    // ---------- ACTIVE NAV ----------
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ---------- BACK TO TOP ----------
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---------- BUTTON RIPPLE ----------
    document.querySelectorAll('.btn, .btn-submit').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            btn.style.setProperty('--x', x + '%');
            btn.style.setProperty('--y', y + '%');
        });
    });

    // ---------- FACULTY SEARCH ----------
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        
        facultyCards.forEach(card => {
            const name = card.dataset.name || '';
            const title = card.querySelector('h3')?.textContent?.toLowerCase() || '';
            const desc = card.querySelector('p')?.textContent?.toLowerCase() || '';
            
            const match = name.includes(query) || title.includes(query) || desc.includes(query);
            card.classList.toggle('hidden', !match);
        });
    });

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
        if (e.key === 'Escape') {
            searchInput.blur();
        }
    });

    // ---------- FACULTY MODAL ----------
    const facultyDetails = {
        'suniy intellekt': {
            title: '🧠 Sun\'iy intellekt',
            desc: 'Bu yo\'nalishda sun\'iy intellekt, machine learning, deep learning, neyron tarmoqlar va tabiiy tilni qayta ishlash texnologiyalari o\'rgatiladi. Bitiruvchilar AI muhandislari, ma\'lumotlar olimlari va tadqiqotchilar sifatida faoliyat yuritadilar.'
        },
        'dasturiy injiniring': {
            title: '💻 Dasturiy injiniring',
            desc: 'Dasturiy injiniring yo\'nalishida web va mobil dasturlar yaratish, tizim arxitekturasi, DevOps, Agile metodologiyalar va dasturiy mahsulotlarni boshqarish o\'rgatiladi.'
        },
        'axborot tizimlari': {
            title: '📊 Axborot tizimlari',
            desc: 'Axborot tizimlari yo\'nalishida ma\'lumotlar bazalari, biznes-intellekt, ERP tizimlar, ma\'lumotlar xavfsizligi va tashkiliy boshqaruv tizimlari o\'rgatiladi.'
        },
        'kiberxavfsizlik': {
            title: '🛡️ Kiberxavfsizlik',
            desc: 'Kiberxavfsizlik yo\'nalishida tarmoq xavfsizligi, kriptografiya, penetratsion testlar, axborot himoyasi va kibertahdidlarga qarshi kurashish texnologiyalari o\'rgatiladi.'
        },
        "ma'lumotlar fani": {
            title: '📈 Ma\'lumotlar fani',
            desc: 'Ma\'lumotlar fani yo\'nalishida Big Data, analitika, vizualizatsiya, statistik modellashtirish, Python va R dasturlash tillari o\'rgatiladi.'
        },
        'bulut texnologiyalari': {
            title: '☁️ Bulut texnologiyalari',
            desc: 'Bulut texnologiyalari yo\'nalishida AWS, Azure, Google Cloud, serverless arxitektura, DevOps amaliyotlari va bulutli infratuzilmani boshqarish o\'rgatiladi.'
        }
    };

    facultyCards.forEach(card => {
        card.addEventListener('click', function() {
            const name = this.dataset.name || '';
            const details = facultyDetails[name] || facultyDetails['suniy intellekt'];
            
            modalTitle.textContent = details.title;
            modalDesc.textContent = details.desc;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    window.closeModal = closeModal;

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ---------- ANIMATED STATS ----------
    function animateStats() {
        const stats = document.querySelectorAll('.hero-stat .number');
        if (!stats.length) return;
        
        const triggerPoint = window.scrollY + window.innerHeight;
        const statsSection = document.querySelector('.hero-stats');
        if (!statsSection) return;
        
        const sectionTop = statsSection.getBoundingClientRect().top + window.scrollY;
        
        if (triggerPoint > sectionTop + 100) {
            stats.forEach(stat => {
                if (stat.dataset.animated) return;
                stat.dataset.animated = 'true';
                
                const target = parseInt(stat.dataset.count) || 0;
                let current = 0;
                const increment = Math.ceil(target / 50);
                const stepTime = 1500 / 50;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target;
                        clearInterval(timer);
                    } else {
                        stat.textContent = current;
                    }
                }, stepTime);
            });
        }
    }

    window.addEventListener('scroll', animateStats);

    // ---------- CONTACT FORM ----------
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !message) {
            showToast('Iltimos, barcha majburiy maydonlarni to\'ldiring.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showToast('Iltimos, to\'g\'ri email manzil kiriting.', 'error');
            return;
        }
        
        const btn = this.querySelector('.btn-submit');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            this.reset();
            showToast('✅ Xabaringiz muvaffaqiyatli yuborildi!', 'success');
        }, 2000);
    });

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // ---------- TOAST ----------
    function showToast(message, type = 'success') {
        const existing = document.querySelector('.toast-notification');
        if (existing) existing.remove();
        
        const toast = document.createElement('div');
        toast.className = `toast-notification toast-${type}`;
        toast.textContent = message;
        
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '100px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '14px 30px',
            borderRadius: '12px',
            background: type === 'success' ? '#4caf50' : '#f44336',
            color: '#fff',
            fontWeight: '600',
            fontSize: '0.95rem',
            zIndex: '999999',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            opacity: '0',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
            transform: 'translateX(-50%) translateY(20px)',
            maxWidth: '90%',
            textAlign: 'center'
        });
        
        document.body.appendChild(toast);
        
        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        });
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    // ---------- GALLERY SWIPER ----------
    if (document.querySelector('.gallery-swiper')) {
        new Swiper('.gallery-swiper', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 0,
            autoplay: {
                delay: 4000,
                disableOnInteraction: true,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 24,
                }
            }
        });
    }

    // ---------- AOS ----------
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 50,
            easing: 'ease-out-quad'
        });
    }

    // ---------- CONSOLE ----------
    console.log('%c🎓 SamDU Fakultet v5.0 Pro', 'font-size:28px; font-weight:bold; color:#00d4ff;');
    console.log('%c🏛️ Sun\'iy intellekt va raqamli texnologiyalar fakulteti', 'font-size:16px; color:#888;');
    console.log('%c💻 Samarqand Davlat Universiteti', 'font-size:14px; color:#666;');
    console.log('%c🚀 Kelajak kasblari markazi', 'font-size:14px; color:#00d4ff;');

    // ---------- PREVENT EMPTY LINKS ----------
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', e => e.preventDefault());
    });

})();