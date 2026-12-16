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

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const isArabic = document.documentElement.lang === 'ar';
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';

    const payload = {
      access_key: document.getElementById('web3formsKey')?.value || 'e18d76bb-de16-42fe-9697-39bc2dccbedb',
      name: document.getElementById('name')?.value.trim(),
      email: document.getElementById('email')?.value.trim(),
      message: document.getElementById('message')?.value.trim(),
      subject: 'New Portfolio Contact Message'
    };

    formStatus.style.display = 'block';
    formStatus.style.color = 'var(--text-secondary)';
    formStatus.textContent = isArabic ? 'جاري إرسال الرسالة...' : 'Sending your message...';
    if (submitBtn) submitBtn.disabled = true;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (result.success) {
        formStatus.style.color = 'var(--accent)';
        formStatus.textContent = isArabic
          ? `شكراً يا ${payload.name}! تم إرسال رسالتك بنجاح.`
          : `Thanks, ${payload.name}! Your message has been sent.`;
        document.getElementById('message').value = '';
      } else {
        formStatus.style.color = '#f87171';
        formStatus.textContent = isArabic
          ? 'تعذر إرسال الرسالة، حاول مرة أخرى.'
          : 'Could not send message. Please try again.';
      }
    } catch (err) {
      formStatus.style.color = '#f87171';
      formStatus.textContent = isArabic
        ? 'حدث خطأ في الاتصال بالشبكة.'
        : 'Network error while sending message.';
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  });
}

// 4. Private Page Access Check
const unlockForm = document.getElementById('unlock-form');
const passInput = document.getElementById('pass-input');
const passError = document.getElementById('pass-error');
const privateLock = document.getElementById('private-lock');
const privateContent = document.getElementById('private-content');

if (unlockForm) {
  const SECRET_CODE = '71209'; // غير الكود ده للي تحبه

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

// 6. Demo Video Modal Controls (Local MP4 + YouTube Support)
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

// 7. Google Sign-In Handler for Contact Form
function decodeJwtResponse(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split('')
      .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
      .join('')
  );
  return JSON.parse(jsonPayload);
}

window.handleGoogleSignIn = function (response) {
  const userData = decodeJwtResponse(response.credential);

  const authBox = document.getElementById('google-auth-box');
  const form = document.getElementById('contact-form');

  if (authBox && form) {
    document.getElementById('name').value = userData.name || '';
    document.getElementById('email').value = userData.email || '';
    document.getElementById('verified-name').textContent = userData.name || '';
    document.getElementById('verified-email').textContent = userData.email || '';

    const avatarEl = document.getElementById('user-avatar');
    if (avatarEl) {
      if (userData.picture) {
        avatarEl.src = userData.picture;
        avatarEl.style.display = 'block';
      } else {
        avatarEl.style.display = 'none';
      }
    }

    authBox.style.display = 'none';
    form.style.display = 'block';
  }
};

const googleSignOutBtn = document.getElementById('googleSignOutBtn');
if (googleSignOutBtn) {
  googleSignOutBtn.addEventListener('click', () => {
    const authBox = document.getElementById('google-auth-box');
    const form = document.getElementById('contact-form');
    if (window.google && google.accounts && google.accounts.id) {
      google.accounts.id.disableAutoSelect();
    }
    if (form) {
      form.reset();
      form.style.display = 'none';
    }
    if (authBox) {
      authBox.style.display = 'block';
    }
  });
}

// 8. Language Switcher (EN <-> AR) with localStorage persistence
const translations = {
  en: {
    lang_btn: 'العربية',
    title_index: 'Ammar | Software Developer',
    title_about: 'About Me | Ammar',
    title_projects: 'Projects | Ammar',
    title_contact: 'Contact | Ammar',
    title_private: 'Private | Ammar',

    nav_home: 'Home',
    nav_about: 'About',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    footer_text: 'Designed & Built by Ammar © 2026',

    // Index
    hero_badge: 'Hi, my name is',
    hero_name: 'Ammar.',
    hero_role_prefix: 'I build software, web apps, and',
    hero_desc: "I'm a 16-year-old software developer focused on Python development, responsive web design, and exploring Machine Learning to build practical, real-world solutions.",
    btn_explore: 'Explore My Projects',
    btn_more_about: 'More About Me',
    card1_title: '01. Python & Systems',
    card1_desc: 'Building structured backend logic, management systems, and automated tools using clean Python code.',
    card2_title: '02. Web Development',
    card2_desc: 'Creating fast, responsive interfaces with HTML, CSS, JavaScript, and Flask web applications.',
    card3_title: '03. Machine Learning',
    card3_desc: 'Analyzing data and training predictive models using pandas, numpy, seaborn, and scikit-learn.',

    // About
    about_badge: 'Who I Am',
    about_heading: 'About Me',
    about_subtitle: 'A closer look at my journey in software development, AI, and personal discipline.',
    about_p1: "Hi, I'm <strong>Ammar</strong> — a 16-year-old software developer and tech enthusiast from Egypt. My journey in programming started with a curiosity about how systems work under the hood, which quickly turned into building real-world applications from scratch.",
    about_p2: "I specialize in <strong>Python development</strong>, responsive web technologies (HTML, CSS, JavaScript, Flask), and exploring <strong>Machine Learning</strong> workflows. Whether it's architecting a multi-role management system or designing clean user interfaces, I love turning complex ideas into practical, working software.",
    about_p3: "Outside of coding, I'm deeply committed to physical discipline through <strong>boxing and strength training</strong>. Both in the ring and at the keyboard, I believe consistency and problem-solving are what drive real progress.",
    skills_lang_title: 'Languages & Core',
    skills_web_title: 'Web & Frameworks',
    skills_ml_title: 'Data Science & ML',
    tag_responsive: 'Responsive Design',
    private_link: 'Private',

    // Projects
    projects_badge: 'My Work',
    projects_heading: 'Featured Projects',
    projects_subtitle: "A collection of software systems, web applications, and machine learning models I've built.",
    filter_all: 'All',
    filter_python: 'Python',
    filter_web: 'Web / Flask',
    filter_ml: 'Machine Learning',
    proj1_title: 'Supermarket Management System',
    proj1_desc: 'A multi-role management system featuring inventory tracking, automated low-stock alerts, net profit calculations, and persistent file storage.',
    proj2_title: 'ATM Banking Web App',
    proj2_desc: 'An interactive banking simulation built with Python and Flask, featuring secure PIN authentication, balance tracking, and transaction history.',
    proj3_title: 'Predictive ML Pipeline',
    proj3_desc: 'End-to-end supervised machine learning workflow with data preprocessing, exploratory analysis, and Random Forest classification.',
    proj4_title: 'Personal Portfolio Website',
    proj4_desc: 'A responsive, dark-themed multi-page portfolio website built from scratch using pure HTML, CSS, and vanilla JavaScript.',
    btn_run_local: 'Run Local',
    btn_watch_demo: 'Watch Demo',
    btn_launch_local: 'Launch Local',
    btn_github: 'GitHub →',
    btn_view_github: 'View on GitHub →',
    modal_default_title: 'Project Demo',
    video_not_supported: 'Your browser does not support the video tag.',

    // Contact
    contact_badge: 'Get In Touch',
    contact_heading: 'Contact Me',
    contact_subtitle: 'Have a question, project idea, or just want to connect? Send me a message.',
    connect_title: 'Connect Directly',
    connect_desc: 'Feel free to reach out through any of my social profiles or send a quick message using the form.',
    link_github: 'GitHub Profile →',
    link_instagram: 'Instagram →',
    link_tiktok: 'TikTok →',
    link_email: 'Email Me →',
    label_name: 'Your Name',
    ph_name: 'Enter your name',
    label_email: 'Your Email',
    ph_email: 'Enter your email',
    label_message: 'Message',
    ph_message: 'Write your message here...',
    btn_send: 'Send Message',
    auth_title: 'Verify Your Identity',
    auth_desc: 'Please sign in with Google to send a message with your verified email.',
    btn_signout: 'Change',
  },

  ar: {
    lang_btn: 'English',
    title_index: 'عمار | مطور برمجيات',
    title_about: 'عني | عمار',
    title_projects: 'المشاريع | عمار',
    title_contact: 'تواصل معي | عمار',
    title_private: 'خاص | عمار',

    nav_home: 'الرئيسية',
    nav_about: 'عني',
    nav_projects: 'المشاريع',
    nav_contact: 'تواصل',
    footer_text: 'تصميم وتطوير عمار © 2026',

    // Index
    hero_badge: 'أهلاً، أنا',
    hero_name: 'عمار.',
    hero_role_prefix: 'أبني برمجيات، تطبيقات ويب، و',
    hero_desc: 'أنا مطور برمجيات عندي 16 سنة، أركز على تطوير بايثون وتصميم الويب المتجاوب واستكشاف تعلم الآلة لبناء حلول عملية واقعية.',
    btn_explore: 'استكشف مشاريعي',
    btn_more_about: 'اعرف المزيد عني',
    card1_title: '01. بايثون والأنظمة',
    card1_desc: 'بناء منطق خلفي منظم، أنظمة إدارة، وأدوات مؤتمتة باستخدام كود بايثون نظيف.',
    card2_title: '02. تطوير الويب',
    card2_desc: 'إنشاء واجهات سريعة ومتجاوبة باستخدام HTML و CSS و JavaScript وتطبيقات ويب بـ Flask.',
    card3_title: '03. تعلم الآلة',
    card3_desc: 'تحليل البيانات وتدريب نماذج التنبؤ باستخدام pandas و numpy و seaborn و scikit-learn.',

    // About
    about_badge: 'من أنا',
    about_heading: 'عني',
    about_subtitle: 'نظرة أقرب على رحلتي في تطوير البرمجيات، الذكاء الاصطناعي، والانضباط الشخصي.',
    about_p1: 'أهلاً، أنا <strong>عمار</strong> — مطور برمجيات ومهتم بالتكنولوجيا عندي 16 سنة من مصر. بدأت رحلتي في البرمجة بدافع الفضول لمعرفة طريقة عمل الأنظمة من الداخل، وسرعان ما تحول ذلك إلى بناء تطبيقات واقعية من الصفر.',
    about_p2: 'أتخصص في <strong>تطوير بايثون</strong>، وتقنيات الويب المتجاوبة (HTML, CSS, JavaScript, Flask)، واستكشاف مسارات <strong>تعلم الآلة</strong>. سواء في تصميم نظام إدارة متعدد الصلاحيات أو بناء واجهات مستخدم نظيفة، أحب تحويل الأفكار المعقدة إلى برمجيات عملية تعمل فعلياً.',
    about_p3: 'بعيداً عن البرمجة، أهتم بشدة بالانضباط البدني من خلال <strong>الملاكمة وتمارين القوة</strong>. سواء في الحلبة أو أمام لوحة المفاتيح، أؤمن أن الاستمرارية وحل المشكلات هما أساس التقدم الحقيقي.',
    skills_lang_title: 'اللغات والأساسيات',
    skills_web_title: 'الويب وأطر العمل',
    skills_ml_title: 'علوم البيانات وتعلم الآلة',
    tag_responsive: 'تصميم متجاوب',
    private_link: 'خاص',

    // Projects
    projects_badge: 'أعمالي',
    projects_heading: 'مشاريع مختارة',
    projects_subtitle: 'مجموعة من الأنظمة البرمجية، تطبيقات الويب، ونماذج تعلم الآلة التي قمت ببنائها.',
    filter_all: 'الكل',
    filter_python: 'بايثون',
    filter_web: 'ويب / فلاسك',
    filter_ml: 'تعلم الآلة',
    proj1_title: 'نظام إدارة السوبر ماركت',
    proj1_desc: 'نظام إدارة متعدد الصلاحيات يشمل تتبع المخزون، تنبيهات انخفاض الكمية التلقائية، حساب صافي الربح، وحفظ البيانات بشكل دائم.',
    proj2_title: 'تطبيق ويب للصراف الآلي (ATM)',
    proj2_desc: 'محاكاة تفاعلية للعمليات البنكية مبنية بـ Python و Flask تشمل التحقق الآمن بالـ PIN، متابعة الرصيد، وسجل العمليات.',
    proj3_title: 'مسار عمل تنبؤي بتعلم الآلة',
    proj3_desc: 'خطوات متكاملة للتعلم الآلي الموجه تشمل تجهيز البيانات، الاستكشاف التحليلي، والتصنيف باستخدام Random Forest.',
    proj4_title: 'موقع البورتفوليو الشخصي',
    proj4_desc: 'موقع بورتفوليو متعدد الصفحات بتصميم داكن متجاوب مبني من الصفر باستخدام HTML و CSS و JavaScript.',
    btn_run_local: 'تشغيل محلي',
    btn_watch_demo: 'مشاهدة العرض',
    btn_launch_local: 'تشغيل محلي',
    btn_github: '← GitHub',
    btn_view_github: '← عرض على GitHub',
    modal_default_title: 'عرض المشروع',
    video_not_supported: 'متصفحك لا يدعم تشغيل الفيديو.',

    // Contact
    contact_badge: 'تواصل معي',
    contact_heading: 'تواصل معي',
    contact_subtitle: 'لديك سؤال، فكرة مشروع، أو ترغب في التواصل؟ أرسل لي رسالة.',
    connect_title: 'تواصل مباشرة',
    connect_desc: 'لا تتردد في التواصل عبر أي من حساباتي الاجتماعية أو إرسال رسالة سريعة عبر النموذج.',
    link_github: '← حساب GitHub',
    link_instagram: '← إنستغرام',
    link_tiktok: '← تيك توك',
    link_email: '← راسلني بالبريد',
    label_name: 'اسمك',
    ph_name: 'أدخل اسمك',
    label_email: 'بريدك الإلكتروني',
    ph_email: 'أدخل بريدك الإلكتروني',
    label_message: 'الرسالة',
    ph_message: 'اكتب رسالتك هنا...',
    btn_send: 'إرسال الرسالة',
    auth_title: 'تأكيد الهوية',
    auth_desc: 'يرجى تسجيل الدخول بحساب جوجل لإرسال رسالة ببريدك الإلكتروني الموثّق.',
    btn_signout: 'تغيير الحساب',
  }
};

const langToggleBtn = document.getElementById('langToggleBtn');

function applyLanguage(lang) {
  const safeLang = lang === 'ar' ? 'ar' : 'en';

  document.documentElement.lang = safeLang;
  localStorage.setItem('site_lang', safeLang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[safeLang] && translations[safeLang][key] !== undefined) {
      el.innerHTML = translations[safeLang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[safeLang] && translations[safeLang][key] !== undefined) {
      el.setAttribute('placeholder', translations[safeLang][key]);
    }
  });

  if (langToggleBtn) {
    langToggleBtn.textContent = translations[safeLang].lang_btn;
  }
}

if (langToggleBtn) {
  langToggleBtn.addEventListener('click', () => {
    const currentLang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  });
}

applyLanguage(localStorage.getItem('site_lang') || 'en');