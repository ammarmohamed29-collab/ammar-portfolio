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

// Simple Code-Controlled To-Do List
const todoListEl = document.getElementById('todoList');

if (todoListEl) {
  // عدل هنا براحتك:
  // done: true  = معمول قدامها علامة صح خضرا
  // done: false = لسه ماتعملتش
  const todoItems = [
    { text: 'أتمشى معاكي على الكورنيش بالليل', done: true },
    { text: 'اتصور معاكي عشان نكون عملنا ذكرايات حلوه مع بعض', done: true },
    { text: 'نبقا قريبين من ربنا ونحافظ على صلاتنا ونبقا احسن', done: true },
    { text: 'ننجح بجموع عالي ونفضل ساندين بعض وبنشجع بعض', done: false },
    { text: 'نوصل لمرحله كويسه ورسميه ف علاقتنا', done: false },
    { text: 'نحافظ على بعض ومنبعدش مهما حصل بينا', done: true }
  ];

  todoItems.forEach(item => {
    const row = document.createElement('div');
    row.className = item.done ? 'todo-item done' : 'todo-item';

    row.innerHTML = `
      <span class="todo-text">${item.text}</span>
      <span class="todo-check">${item.done ? '✓' : ''}</span>
    `;

    todoListEl.appendChild(row);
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
    about_p1: "Hi, I'm <strong>Ammar</strong> — a 16-year-old <strong>Software Developer</strong> and Technology Enthusiast from Egypt. My journey in programming started with a curiosity about how systems work under the hood, which quickly evolved into a passion for building innovative solutions and <strong>real-world applications from scratch</strong>. I specialize in <strong>Python Development</strong>, <strong>Full-Stack Web Technologies (HTML, CSS, JavaScript, and Flask)</strong>, and exploring <strong>Machine Learning workflows</strong>.",
about_p2: "I enjoy tackling complex challenges, designing scalable systems, and creating <strong>clean, responsive user interfaces</strong>. One of my proudest achievements is securing <strong>3rd Place Nationwide in Egypt in a Codeavour Egypt 2024 competition</strong>, which strengthened my <strong>problem-solving skills</strong> and passion for competitive programming. I'm always eager to learn new technologies, improve my skills, and turn creative ideas into practical software solutions.",
about_p3: "Beyond coding, I'm committed to physical discipline through <strong>boxing and strength training</strong>. I believe that <strong>consistency, discipline, resilience, and continuous improvement</strong> are the foundations of success, both in the ring and at the keyboard. My goal is to keep pushing my limits, expanding my knowledge, and <strong>building technology that makes a meaningful impact</strong>.",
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
    about_p1: 'أهلاً، أنا <strong>عمار</strong>، <strong>مطور برمجيات</strong> ومهتم بالتكنولوجيا، عندي 16 سنة ومن مصر. بدأت رحلتي في البرمجة بدافع الفضول لمعرفة الأنظمة بتشتغل إزاي من الداخل، والفضول ده اتحول مع الوقت لشغف ببناء حلول مبتكرة وتطوير <strong>تطبيقات ومشاريع حقيقية من الصفر</strong>. متخصص في تطوير البرامج باستخدام <strong>Python</strong>، وتطوير مواقع الويب باستخدام <strong>HTML وCSS وJavaScript وFlask</strong>، وبستكشف كمان مجال <strong>Machine Learning</strong>.',
    about_p2: 'بحب أواجه التحديات البرمجية المعقدة، وأصمم أنظمة قابلة للتطوير، وأبني <strong>واجهات مستخدم بسيطة وعصرية ومتجاوبة</strong>. ومن أهم إنجازاتي إني حققت <strong>المركز الثالث على مستوى الجمهورية في مسابقة Codeavour Egypt 2024</strong>، وده كان إنجاز مهم بالنسبالي وساعدني أطور مهاراتي في <strong>حل المشكلات والتفكير الإبداعي</strong>. دايمًا بحاول أتعلم تقنيات جديدة، وأطور من مهاراتي، وأحوّل أفكاري لحلول برمجية عملية.',
    about_p3: 'بعيدًا عن البرمجة، أنا مهتم بالرياضة والانضباط البدني، وبمارس <strong>الملاكمة وتدريبات القوة</strong>. مؤمن إن <strong>الاستمرارية والانضباط والإصرار والتطوير المستمر</strong> هما أساس النجاح، سواء في حلبة الملاكمة أو قدام الكيبورد. هدفي إني أفضل أطور من نفسي، وأوسع معرفتي، وأبني <strong>مشاريع وتكنولوجيا يكون ليها تأثير حقيقي</strong>.',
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

// كود معرض الصور والفيديوهات
const galleryGrid = document.getElementById('galleryGrid');
const galleryTabs = document.querySelectorAll('.gallery-tab');
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const closeLightbox = document.getElementById('closeLightbox');

if (galleryGrid) {
  // 1. اكتب هنا مسار كل فيديو وعنوانه (تقدر تزود سطور براحتك)
  const videosList = [
    { src: '⁮/videos/one.mp4', title: 'اول فيديووو .. بوستكك حلووهه', caption: '' },
  ];

  // 2. اكتب هنا مسار كل صورة وعنوانها (تقدر تزود سطور براحتك)
  const photosList = [
    { src: '⁮/pics/one.jpeg', title: 'اول ديت', caption: '' },
    { src: '⁮/pics/two.jpeg', title: 'اول ديت برضو', caption: '' },
    { src: '⁮/pics/three.jpeg', title: 'اول صوره حلوه اتصورناها', caption: '' },
    { src: '⁮/pics/four.jpeg', title: 'دا كان يوم ما احتفلنا ب عيد ميلادك', caption: '' },
    { src: '⁮/pics/five.jpeg', title: 'كان يوم جاااامد', caption: '' },
    { src: '⁮/pics/six.jpeg', title: 'احلى سيلفي', caption: '' },
    { src: '⁮/pics/seven.jpeg', title: 'مواااه', caption: '' },
    { src: '⁮/pics/eight.jpeg', title: 'مياااو', caption: '' },
    { src: '⁮/pics/nine.jpeg', title: 'مياااو انتي كماان', caption: '' },
    { src: '⁮/pics/ten.jpeg', title: 'يوم عيد ميلادك', caption: '' },
    { src: '⁮/pics/eleven.jpeg', title: 'سيلفي حلووو', caption: '' },
    { src: '⁮/pics/twelve.jpeg', title: 'الصوره معفنهه بس كفايااا اني معاكي', caption: '' },
  ];

  // من هنا لتحت متغيرش حاجة - ده اللي بيعرضهم في الصفحة تلقائي
  const allMedia = [
    ...videosList.map(item => ({ ...item, type: 'video' })),
    ...photosList.map(item => ({ ...item, type: 'photo' }))
  ];

  function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    const itemsToShow = allMedia.filter(item => filter === 'all' || item.type === filter);

    itemsToShow.forEach(item => {
      const card = document.createElement('div');
      card.className = 'gallery-item';

      const mediaHtml = item.type === 'photo'
        ? `<img src="${item.src}" alt="${item.title}" class="gallery-media gallery-photo-img" loading="lazy">`
        : `<video class="gallery-media" src="${item.src}" controls preload="metadata"></video>`;

      card.innerHTML = `
        ${mediaHtml}
        <div class="gallery-meta">
          <span class="gallery-badge">${item.type === 'photo' ? 'PHOTO' : 'VIDEO'}</span>
          <h3>${item.title}</h3>
          <p>${item.caption || ''}</p>
        </div>
      `;

      if (item.type === 'photo' && photoLightbox && lightboxImg) {
        card.querySelector('.gallery-photo-img').addEventListener('click', () => {
          lightboxImg.src = item.src;
          if (lightboxCaption) lightboxCaption.textContent = item.caption || item.title;
          photoLightbox.style.display = 'flex';
        });
      }

      galleryGrid.appendChild(card);
    });
  }

  galleryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      galleryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderGallery(tab.getAttribute('data-tab'));
    });
  });

  if (closeLightbox && photoLightbox) {
    closeLightbox.addEventListener('click', () => {
      photoLightbox.style.display = 'none';
      lightboxImg.src = '';
    });
  }

  renderGallery('all');
}

// Extra Photos Section (Code-Controlled)
const extraPhotosGrid = document.getElementById('extraPhotosGrid');

if (extraPhotosGrid) {
  const extraPhotosList = [
    { src: '⁮/more/one.jpeg', title: 'كان نفسي فيها اوييي .. وعلفكره يعني م بمشي منغيرها', caption: '' },
    { src: '⁮/more/two.jpeg', title: 'كلامك دا بيرفع معنوياتي', caption: '' },
    { src: '⁮/more/three.jpeg', title: 'التوحفهه دي عمري ما بقلعها من ايدي', caption: '' },
    { src: '⁮/more/four.jpeg', title: 'باكدج توحفهه', caption: '' },
    { src: '⁮/more/five.jpeg', title: 'دبدووبب', caption: '' },
    { src: '⁮/more/six.jpeg', title: 'احلى حاجه في عيد ميلادي عموماا', caption: '' }
  ];

  extraPhotosList.forEach(item => {
    const card = document.createElement('div');
    card.className = 'gallery-item extra-photo-card';

    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}" class="gallery-media" loading="lazy">
      <div class="gallery-meta">
        <span class="gallery-badge">PHOTO</span>
        <h3>${item.title}</h3>
        <p>${item.caption || ''}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      if (photoLightbox && lightboxImg) {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title;
        if (lightboxCaption) lightboxCaption.textContent = item.caption || item.title;
        photoLightbox.style.display = 'flex';
      }
    });

    extraPhotosGrid.appendChild(card);
  });
}