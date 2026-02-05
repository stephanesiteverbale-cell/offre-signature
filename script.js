// ========================================
// VERBALE - Landing Page Animations
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all animations
  initScrollAnimations();
  initParallaxGlow();
  initPlayButton();
  initSmoothScroll();
  initButtonEffects();
  initCounterAnimation();
  initLaunchBanner();
});

// ========================================
// LAUNCH BANNER SCROLL BEHAVIOR
// ========================================
function initLaunchBanner() {
  const banner = document.querySelector('.launch-banner');
  if (!banner) return;
  
  let lastScrollY = window.scrollY;
  let ticking = false;
  
  // Show banner at page load (top of page)
  if (window.scrollY < 100) {
    banner.classList.add('visible');
  }
  
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        const currentScrollY = window.scrollY;
        
        // Always show at top of page OR when scrolling up
        if (currentScrollY < 100 || currentScrollY < lastScrollY) {
          banner.classList.add('visible');
        } else {
          banner.classList.remove('visible');
        }
        
        lastScrollY = currentScrollY;
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================
function initScrollAnimations() {
  // Add animation classes to elements
  const animatedElements = [
    { selector: '.hero-content', class: 'fade-in' },
    { selector: '.hero-video', class: 'scale-in' },
    { selector: '.badge', class: 'fade-in' },
    { selector: '.section-header', class: 'fade-in' },
    { selector: '.problem-card', class: 'fade-in' },
    { selector: '.result-box', class: 'scale-in' },
    { selector: '.solution-card', class: 'fade-in' },
    { selector: '.key-message', class: 'scale-in' },
    { selector: '.benefit-card.align-right', class: 'fade-in-left' },
    { selector: '.benefit-card.align-left', class: 'fade-in-right' },
    { selector: '.glowing-ring', class: 'scale-in' },
    { selector: '.sandra-image-wrapper', class: 'fade-in-left' },
    { selector: '.sandra-text', class: 'fade-in-right' },
  ];

  // Add classes to elements
  animatedElements.forEach(item => {
    document.querySelectorAll(item.selector).forEach((el, index) => {
      el.classList.add(item.class);
      el.style.transitionDelay = `${index * 0.1}s`;
    });
  });

  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observe all animated elements
  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in').forEach(el => {
    observer.observe(el);
  });
}

// ========================================
// PARALLAX GLOW EFFECT
// ========================================
function initParallaxGlow() {
  const glows = document.querySelectorAll('.hero-glow');
  
  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    glows.forEach((glow, index) => {
      const speed = (index + 1) * 20;
      const x = (mouseX - 0.5) * speed;
      const y = (mouseY - 0.5) * speed;
      
      glow.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}

// ========================================
// VIDEO PLAYER
// ========================================
function initPlayButton() {
  const videoWrapper = document.getElementById('video-wrapper');
  const video = document.getElementById('main-video');
  const thumbnail = document.getElementById('video-thumbnail');
  const playBtn = document.getElementById('play-btn');
  
  if (video && playBtn && videoWrapper && thumbnail) {
    // Click on thumbnail or play button starts video
    thumbnail.addEventListener('click', function(e) {
      e.preventDefault();
      startVideo();
    });
    
    // When video ends, show thumbnail again
    video.addEventListener('ended', function() {
      videoWrapper.classList.remove('playing');
      video.currentTime = 0;
    });
    
    function startVideo() {
      videoWrapper.classList.add('playing');
      video.play();
    }
  }
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ========================================
// BUTTON RIPPLE EFFECTS
// ========================================
function initButtonEffects() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Create ripple effect
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
      `;
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple keyframe animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// ========================================
// COUNTER ANIMATION
// ========================================
function initCounterAnimation() {
  const counters = document.querySelectorAll('.big-number, .ring-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.textContent);
  const duration = 1500;
  const start = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
    const current = Math.round(easeProgress * target);
    
    element.textContent = current;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  element.textContent = '0';
  requestAnimationFrame(update);
}

// ========================================
// SCROLL PROGRESS BAR
// ========================================
(function initScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
  document.body.appendChild(progressBar);

  const style = document.createElement('style');
  style.textContent = `
    .scroll-progress {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: rgba(168, 85, 247, 0.2);
      z-index: 9999;
    }
    .scroll-progress-bar {
      height: 100%;
      background: linear-gradient(to right, #a855f7, #c084fc);
      width: 0%;
      transition: width 0.1s ease;
    }
  `;
  document.head.appendChild(style);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.querySelector('.scroll-progress-bar').style.width = `${progress}%`;
  });
})();

// ========================================
// TILT EFFECT ON CARDS
// ========================================
document.querySelectorAll('.benefit-card, .solution-card, .problem-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    this.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    this.style.transition = 'transform 0.3s ease';
  });
});
