// Smooth interactions: mobile menu, lightbox, video modal, simple scroll reveals

document.addEventListener('DOMContentLoaded', () => {
  const hamb = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');

  hamb.addEventListener('click', () => {
    nav.classList.toggle('open');
    hamb.classList.toggle('open');
    // simple mobile nav toggle
    if(nav.style.display === 'flex' || nav.classList.contains('open')) {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.right = '20px';
      nav.style.top = '70px';
      nav.style.background = 'rgba(0,0,0,0.75)';
      nav.style.padding = '12px';
      nav.style.borderRadius = '8px';
    }
  });

  // Scroll reveal (simple)
  const revealEls = document.querySelectorAll('.hero-right, .portrait-oval, .about .container, .grid-item, .contact-inner');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = 1;
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, {threshold: 0.12});

  revealEls.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'all .8s cubic-bezier(.16,.84,.32,1)';
    io.observe(el);
  });

  // gallery lightbox
  const gridItems = document.querySelectorAll('.grid-item img');
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox.querySelector('img');
  const lbClose = lightbox.querySelector('.lb-close');

  gridItems.forEach(img => {
    img.addEventListener('click', (e) => {
      lbImg.src = e.currentTarget.src;
      lightbox.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  function closeLightbox(){
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  // Video modal
  const playBtn = document.getElementById('playVideoBtn');
  const modal = document.getElementById('videoModal');
  const modalClose = modal.querySelector('.modal-close');
  const frame = document.getElementById('videoFrame');

  playBtn.addEventListener('click', () => {
    // Replace with your video embed link (YouTube/Vimeo)
    const yt = 'https://www.youtube.com/embed/VIDEO_ID?autoplay=1&rel=0';
    frame.src = yt;
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function closeModal(){
    frame.src = '';
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  // light hero animation tiny bounce on portrait when visible
  const portrait = document.querySelector('.portrait-oval');
  const pio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) portrait.animate([
        { transform: 'translateY(0)' },
        { transform: 'translateY(-8px)' },
        { transform: 'translateY(0)' }
      ], { duration: 1200, easing: 'cubic-bezier(.16,.84,.32,1)'});
    });
  }, {threshold: .55});
  if (portrait) pio.observe(portrait);
});


// Lazy load images
document.addEventListener("DOMContentLoaded", function () {
  const lazyImages = document.querySelectorAll("img[data-src]");

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        obs.unobserve(img);
      }
    });
  }, { rootMargin: "200px" });

  lazyImages.forEach(img => observer.observe(img));
});
