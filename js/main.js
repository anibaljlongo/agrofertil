// ============================================================
// BANNER ROTATIVO
// ============================================================

class BannerCarousel {
  constructor(containerId = 'banner-container') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.slides = this.container.querySelectorAll('.banner-slide');
    this.dots = this.container.querySelectorAll('.banner-dot');
    this.prevBtn = this.container.querySelector('.banner-nav-btn.prev');
    this.nextBtn = this.container.querySelector('.banner-nav-btn.next');

    this.currentIndex = 0;
    this.autoplayInterval = null;
    this.autoplayDelay = 5000; // 5 segundos

    this.init();
  }

  init() {
    // Event listeners para botões
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prevSlide());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextSlide());
    }

    // Event listeners para dots
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });

    // Pause ao passar mouse
    this.container.addEventListener('mouseenter', () => this.pauseAutoplay());
    this.container.addEventListener('mouseleave', () => this.startAutoplay());

    // Iniciar autoplay
    this.startAutoplay();
  }

  showSlide(index) {
    // Validar índice
    if (index >= this.slides.length) {
      this.currentIndex = 0;
    } else if (index < 0) {
      this.currentIndex = this.slides.length - 1;
    } else {
      this.currentIndex = index;
    }

    // Remover classe active de todos os slides e dots
    this.slides.forEach(slide => slide.classList.remove('active'));
    this.dots.forEach(dot => dot.classList.remove('active'));

    // Adicionar classe active ao slide e dot atual
    this.slides[this.currentIndex].classList.add('active');
    this.dots[this.currentIndex].classList.add('active');
  }

  nextSlide() {
    this.showSlide(this.currentIndex + 1);
  }

  prevSlide() {
    this.showSlide(this.currentIndex - 1);
  }

  goToSlide(index) {
    this.showSlide(index);
  }

  startAutoplay() {
    this.autoplayInterval = setInterval(() => {
      this.nextSlide();
    }, this.autoplayDelay);
  }

  pauseAutoplay() {
    clearInterval(this.autoplayInterval);
  }
}

// Inicializar banner ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
  new BannerCarousel('banner-container');
});

// ============================================================
// MOBILE NAVIGATION
// ============================================================

class MobileNav {
  constructor() {
    this.hamburger = document.querySelector('.hamburger');
    this.mobileNav = document.querySelector('.mobile-nav');
    this.mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    this.mobileNavClose = document.querySelector('.mobile-nav-close');
    this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (!this.hamburger) return;

    this.init();
  }

  init() {
    this.hamburger.addEventListener('click', () => this.openMenu());
    this.mobileNavOverlay.addEventListener('click', () => this.closeMenu());
    this.mobileNavClose.addEventListener('click', () => this.closeMenu());

    this.mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
  }

  openMenu() {
    this.mobileNav.classList.add('open');
  }

  closeMenu() {
    this.mobileNav.classList.remove('open');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new MobileNav();
});

// ============================================================
// PRODUCT FILTER
// ============================================================

class ProductFilter {
  constructor() {
    this.filterBtns = document.querySelectorAll('.filter-btn');
    this.productCards = document.querySelectorAll('.product-card');

    if (this.filterBtns.length === 0) return;

    this.init();
  }

  init() {
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => this.filterProducts(btn));
    });
  }

  filterProducts(btn) {
    const filter = btn.getAttribute('data-filter');

    // Remover classe active de todos os botões
    this.filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Filtrar produtos
    this.productCards.forEach(card => {
      if (filter === 'all') {
        card.style.display = 'block';
      } else {
        const category = card.getAttribute('data-category');
        card.style.display = category === filter ? 'block' : 'none';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ProductFilter();
});
