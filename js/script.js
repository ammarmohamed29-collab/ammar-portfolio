// 1. Typing Effect in Home Page
const typingElement = document.getElementById('typing-text');
if (typingElement) {
  const words = ['ML models.', 'Python tools.', 'clean interfaces.'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = 1800; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
}

// 2. Project Filtering in Projects Page
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length > 0) {
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// 3. Contact Form Submission Feedback
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    formStatus.style.display = 'block';
    formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
    contactForm.reset();
  });
}

// 4. Private Page Access Check
const unlockForm = document.getElementById('unlock-form');
const passInput = document.getElementById('pass-input');
const passError = document.getElementById('pass-error');
const privateLock = document.getElementById('private-lock');
const privateContent = document.getElementById('private-content');

if (unlockForm) {
  const SECRET_CODE = '1234'; // غير الكود ده للي تحبه

  unlockForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (passInput.value === SECRET_CODE) {
      privateLock.style.display = 'none';
      privateContent.style.display = 'block';
    } else {
      passError.style.display = 'block';
    }
  });
}

// 5. Local Custom Protocol Handling (Local vs GitHub Pages)
const localProtocolButtons = document.querySelectorAll('.local-protocol-btn');
if (localProtocolButtons.length > 0 && window.location.hostname.includes('github.io')) {
  localProtocolButtons.forEach(btn => {
    btn.style.display = 'none';
  });
}

// Demo Video Modal Controls (Local MP4 + YouTube Support)
const videoModal = document.getElementById('videoModal');
const videoPlayer = document.getElementById('demoVideoPlayer');
const videoSource = document.getElementById('demoVideoSource');
const ytPlayer = document.getElementById('youtubePlayer');
const videoTitle = document.getElementById('videoModalTitle');
const closeVideoBtn = document.getElementById('closeVideoModal');

if (videoModal && videoPlayer && videoSource) {
  document.querySelectorAll('.demo-video-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const ytId = btn.getAttribute('data-youtube');
      const src = btn.getAttribute('data-video');
      const title = btn.getAttribute('data-title') || 'Project Demo';
      videoTitle.textContent = title;

      if (ytId && ytPlayer) {
        videoPlayer.style.display = 'none';
        videoPlayer.pause();
        ytPlayer.style.display = 'block';
        ytPlayer.src = `https://www.youtube-nocookie.com/embed/${ytId}`;
      } else if (src) {
        if (ytPlayer) {
          ytPlayer.style.display = 'none';
          ytPlayer.src = '';
        }
        videoPlayer.style.display = 'block';
        videoSource.src = src;
        videoPlayer.load();
        videoPlayer.play().catch(() => {});
      }

      videoModal.style.display = 'flex';
    });
  });

  const closeModal = () => {
    videoPlayer.pause();
    videoSource.src = '';
    if (ytPlayer) {
      ytPlayer.src = '';
      ytPlayer.style.display = 'none';
    }
    videoModal.style.display = 'none';
  };

  if (closeVideoBtn) closeVideoBtn.addEventListener('click', closeModal);

  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeModal();
  });
}