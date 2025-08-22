// Animation des éléments au scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observer tous les cards
        document.querySelectorAll('.section-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });

        // Smooth scroll pour la navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Animation des checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    this.parentElement.style.background = 'rgba(57, 255, 20, 0.3)';
                    this.parentElement.style.borderLeftColor = '#39ff14';
                } else {
                    this.parentElement.style.background = 'rgba(57, 255, 20, 0.1)';
                    this.parentElement.style.borderLeftColor = '#39ff14';
                }
            });
        });

        // Effet de typing sur le titre
        function typeWriter(element, text, speed = 100) {
            let i = 0;
            element.innerHTML = '';
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }

        // Animations des tech badges
        document.querySelectorAll('.tech-badge').forEach((badge, index) => {
            badge.style.animationDelay = `${index * 0.1}s`;
        });

        // Mise à jour de la progression
        function updateProgress() {
            const checkboxes = document.querySelectorAll('input[type="checkbox"]');
            const checked = document.querySelectorAll('input[type="checkbox"]:checked');
            const progress = (checked.length / checkboxes.length) * 100;
            
            // Créer une barre de progression si elle n'existe pas
            let progressBar = document.getElementById('main-progress');
            if (!progressBar) {
                const progressContainer = document.createElement('div');
                progressContainer.innerHTML = `
                    <div class="fixed-bottom bg-dark p-3 text-center" style="border-top: 2px solid var(--neon-blue);">
                        <div class="container">
                            <small style="color: var(--energy-yellow);">Progression du projet :</small>
                            <div class="progress mt-2" style="height: 8px;">
                                <div id="main-progress" class="progress-bar-cyber" style="width: ${progress}%"></div>
                            </div>
                            <small style="color: var(--neon-green);">${Math.round(progress)}% complété</small>
                        </div>
                    </div>
                `;
                document.body.appendChild(progressContainer);
                progressBar = document.getElementById('main-progress');
            } else {
                progressBar.style.width = `${progress}%`;
                progressBar.parentElement.nextElementSibling.textContent = `${Math.round(progress)}% complété`;
            }
        }

        // Écouter les changements de checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', updateProgress);
        });

        // Initialiser la progression
        updateProgress();

        // Effet de particules sur le héro
        function createParticle() {
            const hero = document.querySelector('.hero-section');
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: var(--neon-blue);
                border-radius: 50%;
                pointer-events: none;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: particle-float 3s linear infinite;
                opacity: 0.7;
            `;
            
            hero.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 3000);
        }

        // Ajouter les keyframes pour l'animation des particules
        const particleStyle = document.createElement('style');
        particleStyle.textContent = `
            @keyframes particle-float {
                0% {
                    transform: translateY(0) scale(1);
                    opacity: 0.7;
                }
                100% {
                    transform: translateY(-100px) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(particleStyle);

        // Créer des particules périodiquement
        setInterval(createParticle, 500);

        console.log("🔥 Guerriers Plasma - Cahier des charges chargé avec succès ! 🔥");

        // Bouton de retour en haut
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (!scrollToTopBtn) return;
    
    // Fonction pour afficher/masquer le bouton
    function toggleScrollButton() {
        const scrolled = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrolled > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }
    
    // Fonction de scroll très doux vers le haut
    function smoothScrollToTop() {
        const startPosition = window.pageYOffset;
        const startTime = performance.now();
        const duration = 1500; // 1.5 secondes pour un scroll très doux
        
        // Fonction d'easing pour un mouvement plus naturel
        function easeInOutCubic(t) {
            return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        }
        
        function animateScroll(currentTime) {
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            
            const ease = easeInOutCubic(progress);
            const currentPosition = startPosition * (1 - ease);
            
            window.scrollTo(0, currentPosition);
            
            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            }
        }
        
        requestAnimationFrame(animateScroll);
    }
    
    // Event listeners
    window.addEventListener('scroll', toggleScrollButton);
    scrollToTopBtn.addEventListener('click', smoothScrollToTop);
    
    // Initialisation
    toggleScrollButton();
}

// Initialiser quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    initScrollToTop();
    
    // Effet de parallaxe léger sur le bouton
    window.addEventListener('scroll', () => {
        const scrollToTopBtn = document.getElementById('scrollToTop');
        if (scrollToTopBtn && scrollToTopBtn.classList.contains('visible')) {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.02; // Effet de parallaxe très subtil
            scrollToTopBtn.style.transform = `translateY(${rate}px)`;
        }
    });
});

// Amélioration pour les utilisateurs qui préfèrent les animations réduites
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Utiliser un scroll instantané pour l'accessibilité
    const style = document.createElement('style');
    style.textContent = `
        html { scroll-behavior: auto; }
        .scroll-to-top { transition: opacity 0.2s ease; }
    `;
    document.head.appendChild(style);
}

// Barre de navigation

// Smooth scroll précis vers le TITRE de la section (compense la navbar)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;

    const section = document.querySelector(href);
    if (!section) return;

    e.preventDefault();

    // Si la section a un H2.section-title, on cible le titre ; sinon la section elle-même
    const title = section.querySelector('h2.section-title, h1[id], h2[id]') || section;

    const nav = document.getElementById('gp-navbar');
    const navH = nav ? nav.offsetHeight : 0;

    // Position exacte du titre - hauteur de la navbar - légère marge
    const top = window.scrollY + title.getBoundingClientRect().top - navH - 6;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// === NAVBAR MOBILE: fermer le burger puis scroller précisément sur le TITRE ===
(() => {
  const collapseEl = document.getElementById('gpNavbarContent');   // <div class="collapse navbar-collapse" id="gpNavbarContent">
  const navEl = document.getElementById('gp-navbar');               // <nav id="gp-navbar" ...>

  // Renvoie la hauteur de la navbar (utile si elle change entre mobile/desktop)
  const navHeight = () => (navEl ? navEl.offsetHeight : 0);

  // Scroll précis vers le titre (h2.section-title ou h2[id]/h1[id]) avec offset de la navbar
  const smoothScrollToTitle = (hash) => {
    if (!hash || hash === '#') return;

    // Cible primaire: l'élément pointé par l'ancre
    const section = document.querySelector(hash);
    if (!section) return;

    // Si la section contient un titre, on vise le titre ; sinon la section elle-même
    const title = section.querySelector('h2.section-title, h1[id], h2[id]') || section;

    // Calcul de la position finale = position absolue du titre - hauteur navbar - petite marge visuelle
    const targetTop = window.scrollY + title.getBoundingClientRect().top - navHeight() - 6;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });

    // Accessibilité : focus sur le titre (permet aux lecteurs d'écran d'annoncer correctement)
    if (!title.hasAttribute('tabindex')) title.setAttribute('tabindex', '-1');
    title.focus({ preventScroll: true });

    // Met à jour l’URL (sans recharger) pour conserver l’ancre
    history.pushState(null, '', hash);
  };

  // Délégation de clic sur tous les liens de nav
  document.querySelectorAll('#gpNavbarContent a.nav-link[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      // Toujours empêcher le saut d'ancre natif: on gère le scroll nous-mêmes
      e.preventDefault();

      // Si le menu burger est ouvert, on le ferme puis on scrolle APRES l'animation
      const isOpen = collapseEl && collapseEl.classList.contains('show');
      if (isOpen) {
        const bsCollapse = window.bootstrap?.Collapse.getOrCreateInstance(collapseEl, { toggle: false });
        const onHidden = () => {
          collapseEl.removeEventListener('hidden.bs.collapse', onHidden);
          // Petit setTimeout pour laisser finir le reflow après l'animation Bootstrap
          setTimeout(() => smoothScrollToTitle(hash), 10);
        };
        collapseEl.addEventListener('hidden.bs.collapse', onHidden, { once: true });
        bsCollapse.hide(); // ferme le burger
      } else {
        // Desktop ou burger déjà fermé : scroll immédiat
        smoothScrollToTitle(hash);
      }
    });
  });
})();
