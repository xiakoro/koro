/* ============================================================
   KORO XIA REAL ESTATE — MAIN JAVASCRIPT
============================================================ */

(function () {
  'use strict';

  // ============================================================
  // LANGUAGE SYSTEM
  // ============================================================
  let currentLang = localStorage.getItem('koro-lang') || 'en';

  const translations = {
    en: {
      // Nav
      'nav-home': 'Home',
      'nav-about': 'About',
      'nav-services': 'Services',
      'nav-listings': 'Listings',
      'nav-contact': 'Contact',
      'nav-cta': 'Get in Touch',
      'logo-sub': 'Xia Real Estate',
      // Hero
      'hero-badge': 'eXp Realty · The Kumler Group',
      'hero-title': 'Licensed Real Estate Agent',
      'hero-tagline': 'Helping First-Time Homebuyers & Mandarin-Speaking Clients Find Confidence in Real Estate',
      'hero-cta-primary': 'Get in Touch',
      'hero-cta-secondary': 'Learn More',
      'hero-scroll': 'Scroll to explore',
      // Stats
      'stat-1-label': '& West Valley',
      'stat-2-label': 'Languages Spoken',
      'stat-3-label': 'Client Dedication',
      'stat-4-label': 'Realty – Kumler Group',
      // About
      'about-eyebrow': 'About Me',
      'about-title': 'Your Trusted Real Estate Partner',
      'about-location-main': 'Phoenix, AZ',
      'about-location-sub': '& West Valley',
      'about-languages': 'Languages',
      'about-cta-1': 'Work With Me',
      'about-cta-2': 'View Zillow Profile',
      'value-1-title': 'Trust & Transparency',
      'value-1-desc': 'Honest guidance every step of the way',
      'value-2-title': 'Clear Communication',
      'value-2-desc': 'In English and Mandarin, always',
      'value-3-title': 'Client-First Service',
      'value-3-desc': 'Your goals are my priority',
      // Services
      'services-eyebrow': 'What I Offer',
      'services-title': 'Real Estate Services',
      'services-subtitle': 'Comprehensive real estate solutions tailored to your unique needs in Phoenix and the West Valley.',
      'service-1-title': 'Buying a Home',
      'service-1-badge': '',
      'service-2-title': 'Selling a Home',
      'service-2-badge': 'Most Popular',
      'service-3-title': 'Market Expertise',
      'service-4-title': 'Bilingual Service',
      // Listings
      'listings-eyebrow': 'Properties',
      'listings-title': 'Featured Listings',
      'listings-subtitle': 'Explore current listings across Phoenix and the West Valley. Contact me for the latest available properties.',
      'listings-cta-title': 'Looking for Your Dream Home?',
      'listings-cta-desc': 'Browse all active listings on Zillow or reach out directly — I\'ll personally curate a list of properties that match your criteria, budget, and lifestyle.',
      'listings-btn-1': 'View on Zillow',
      'listings-btn-2': 'Request a Property Search',
      'area-1-title': 'Phoenix Metro',
      'area-2-title': 'West Valley',
      'area-3-title': 'Investment Properties',
      // Trust
      'trust-eyebrow': 'Why Choose Korō',
      'trust-title': 'Built on Trust & Results',
      // Contact
      'contact-eyebrow': 'Get in Touch',
      'contact-title': "Let's Start Your Journey",
      'contact-subtitle': "Ready to buy, sell, or simply explore your options? I'd love to hear from you. Reach out in English or Mandarin.",
      'contact-info-title': 'Contact Information',
      'contact-phone-label': 'Phone',
      'contact-email-label': 'Email',
      'contact-area-label': 'Service Area',
      'contact-area-value': 'Phoenix & West Valley, AZ',
      'contact-brokerage-label': 'Brokerage',
      'social-connect': 'Connect With Me',
      'lang-available': 'Available in English & Mandarin (普通话)',
      // Form
      'form-name-label': 'Full Name *',
      'form-phone-label': 'Phone Number',
      'form-email-label': 'Email Address *',
      'form-interest-label': "I'm interested in...",
      'form-interest-default': 'Select an option',
      'form-interest-buying': 'Buying a Home',
      'form-interest-selling': 'Selling a Home',
      'form-interest-investing': 'Investment Property',
      'form-interest-info': 'General Information',
      'form-message-label': 'Message *',
      'form-lang-label': 'Preferred Language',
      'form-submit': 'Send Message',
      'form-success': "Thank you! Your message has been sent. I'll be in touch shortly.",
      'form-name-placeholder': 'Your full name',
      'form-phone-placeholder': '(555) 000-0000',
      'form-email-placeholder': 'your@email.com',
      'form-message-placeholder': 'Tell me about your real estate goals...',
      // Footer
      'footer-tagline': 'Helping First-Time Homebuyers & Mandarin-Speaking Clients Find Confidence in Real Estate',
      'footer-quick-links': 'Quick Links',
      'footer-services': 'Services',
      'footer-contact': 'Contact',
      'footer-service-1': 'Buying a Home',
      'footer-service-2': 'Selling a Home',
      'footer-service-3': 'Market Expertise',
      'footer-service-4': 'Bilingual Service',
      'footer-zillow': 'Zillow Profile',
      'footer-area': 'Phoenix & West Valley, AZ',
      'footer-disclaimer': 'The information provided on this website is for general informational purposes only and does not constitute legal, financial, or real estate advice. All listings subject to change. Equal Housing Opportunity.',
    },
    zh: {
      // Nav
      'nav-home': '首页',
      'nav-about': '关于我',
      'nav-services': '服务',
      'nav-listings': '房源',
      'nav-contact': '联系我',
      'nav-cta': '联系我',
      'logo-sub': '夏地产',
      // Hero
      'hero-badge': 'eXp Realty · Kumler团队',
      'hero-title': '持牌房地产经纪人',
      'hero-tagline': '帮助首次购房者和普通话客户在房地产中找到自信',
      'hero-cta-primary': '立即联系',
      'hero-cta-secondary': '了解更多',
      'hero-scroll': '向下滚动',
      // Stats
      'stat-1-label': '及西谷地区',
      'stat-2-label': '语言服务',
      'stat-3-label': '客户专注度',
      'stat-4-label': 'Realty – Kumler团队',
      // About
      'about-eyebrow': '关于我',
      'about-title': '您值得信赖的房产合作伙伴',
      'about-location-main': '菲尼克斯，亚利桑那',
      'about-location-sub': '及西谷地区',
      'about-languages': '语言',
      'about-cta-1': '与我合作',
      'about-cta-2': '查看Zillow主页',
      'value-1-title': '信任与透明',
      'value-1-desc': '每一步都提供诚实的指导',
      'value-2-title': '清晰沟通',
      'value-2-desc': '始终以英语和普通话沟通',
      'value-3-title': '客户优先服务',
      'value-3-desc': '您的目标是我的首要任务',
      // Services
      'services-eyebrow': '我的服务',
      'services-title': '房地产服务',
      'services-subtitle': '为您在菲尼克斯和西谷地区量身定制的全面房产解决方案。',
      'service-1-title': '购买房屋',
      'service-2-title': '出售房屋',
      'service-2-badge': '最受欢迎',
      'service-3-title': '市场专业知识',
      'service-4-title': '双语服务',
      // Listings
      'listings-eyebrow': '房源',
      'listings-title': '精选房源',
      'listings-subtitle': '探索菲尼克斯和西谷地区的当前房源。联系我了解最新可用房产。',
      'listings-cta-title': '正在寻找您的梦想家园？',
      'listings-cta-desc': '在Zillow上浏览所有活跃房源，或直接联系我——我将亲自为您筛选符合您标准、预算和生活方式的房产列表。',
      'listings-btn-1': '在Zillow上查看',
      'listings-btn-2': '申请房产搜索',
      'area-1-title': '菲尼克斯都会区',
      'area-2-title': '西谷地区',
      'area-3-title': '投资房产',
      // Trust
      'trust-eyebrow': '为什么选择Korō',
      'trust-title': '建立在信任与成果之上',
      // Contact
      'contact-eyebrow': '联系我',
      'contact-title': '让我们开始您的旅程',
      'contact-subtitle': '准备好购买、出售或只是探索您的选择？我很乐意听取您的意见。用英语或普通话联系我。',
      'contact-info-title': '联系信息',
      'contact-phone-label': '电话',
      'contact-email-label': '电子邮件',
      'contact-area-label': '服务区域',
      'contact-area-value': '菲尼克斯及西谷，亚利桑那州',
      'contact-brokerage-label': '经纪公司',
      'social-connect': '与我连接',
      'lang-available': '提供英语和普通话服务',
      // Form
      'form-name-label': '姓名 *',
      'form-phone-label': '电话号码',
      'form-email-label': '电子邮件 *',
      'form-interest-label': '我对...感兴趣',
      'form-interest-default': '选择一个选项',
      'form-interest-buying': '购买房屋',
      'form-interest-selling': '出售房屋',
      'form-interest-investing': '投资房产',
      'form-interest-info': '一般信息',
      'form-message-label': '留言 *',
      'form-lang-label': '首选语言',
      'form-submit': '发送消息',
      'form-success': '谢谢！您的消息已发送。我将很快与您联系。',
      'form-name-placeholder': '您的姓名',
      'form-phone-placeholder': '您的电话号码',
      'form-email-placeholder': '您的电子邮件',
      'form-message-placeholder': '告诉我您的房产目标...',
      // Footer
      'footer-tagline': '帮助首次购房者和普通话客户在房地产中找到自信',
      'footer-quick-links': '快速链接',
      'footer-services': '服务',
      'footer-contact': '联系方式',
      'footer-service-1': '购买房屋',
      'footer-service-2': '出售房屋',
      'footer-service-3': '市场专业知识',
      'footer-service-4': '双语服务',
      'footer-zillow': 'Zillow主页',
      'footer-area': '菲尼克斯及西谷，亚利桑那州',
      'footer-disclaimer': '本网站提供的信息仅供一般参考，不构成法律、财务或房产建议。所有房源信息可能随时更改。平等住房机会。',
    }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('koro-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    // Update body class
    document.body.classList.toggle('lang-zh', lang === 'zh');

    // Update all [data-en] / [data-zh] elements
    document.querySelectorAll('[data-en]').forEach(el => {
      const text = el.getAttribute('data-' + lang);
      if (text) el.textContent = text;
    });

    // Update placeholders
    document.querySelectorAll('[data-en-placeholder]').forEach(el => {
      const ph = el.getAttribute('data-' + lang + '-placeholder');
      if (ph) el.placeholder = ph;
    });

    // Toggle bio paragraphs
    document.querySelectorAll('[data-lang]').forEach(el => {
      const elLang = el.getAttribute('data-lang');
      el.style.display = elLang === lang ? 'block' : 'none';
    });

    // Update hero name zh visibility
    const heroNameZh = document.querySelector('.hero-name-zh');
    if (heroNameZh) {
      heroNameZh.style.display = lang === 'zh' ? 'block' : 'none';
    }

    // Update lang toggle buttons
    const langEnBtn = document.querySelector('.lang-en');
    const langZhBtn = document.querySelector('.lang-zh');
    if (langEnBtn && langZhBtn) {
      langEnBtn.classList.toggle('active', lang === 'en');
      langZhBtn.classList.toggle('active', lang === 'zh');
    }

    // Update select options
    const interestSelect = document.getElementById('interest');
    if (interestSelect) {
      const t = translations[lang];
      interestSelect.options[0].text = t['form-interest-default'];
      interestSelect.options[1].text = t['form-interest-buying'];
      interestSelect.options[2].text = t['form-interest-selling'];
      interestSelect.options[3].text = t['form-interest-investing'];
      interestSelect.options[4].text = t['form-interest-info'];
    }

    // Update form success message
    const formSuccess = document.getElementById('formSuccess');
    if (formSuccess) {
      const p = formSuccess.querySelector('p');
      if (p) p.textContent = translations[lang]['form-success'];
    }
  }

  // Language toggle button
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(currentLang === 'en' ? 'zh' : 'en');
    });
  }

  // Initialize language
  applyLanguage(currentLang);

  // ============================================================
  // NAVIGATION
  // ============================================================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scroll handler
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Mobile toggle
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
  }

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function () {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  function updateActiveNav() {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = navLinks.querySelector(`a[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ============================================================
  // BACK TO TOP
  // ============================================================
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================================
  function addRevealClasses() {
    const revealTargets = [
      { selector: '.section-header', cls: 'reveal' },
      { selector: '.service-card', cls: 'reveal' },
      { selector: '.about-photo-col', cls: 'reveal-left' },
      { selector: '.about-content-col', cls: 'reveal-right' },
      { selector: '.trust-card', cls: 'reveal' },
      { selector: '.area-card', cls: 'reveal' },
      { selector: '.listings-cta-block', cls: 'reveal' },
      { selector: '.contact-info', cls: 'reveal-left' },
      { selector: '.contact-form-wrap', cls: 'reveal-right' },
      { selector: '.stat-item', cls: 'reveal' },
    ];

    revealTargets.forEach(({ selector, cls }) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.classList.add(cls);
        el.style.transitionDelay = (i * 0.08) + 's';
      });
    });
  }

  addRevealClasses();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });

  // ============================================================
  // HERO PARTICLES
  // ============================================================
  const particlesContainer = document.getElementById('heroParticles');
  if (particlesContainer) {
    for (let i = 0; i < 18; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      const size = Math.random() * 4 + 2;
      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        bottom: ${Math.random() * 20}%;
        animation-duration: ${Math.random() * 12 + 8}s;
        animation-delay: ${Math.random() * 8}s;
        opacity: ${Math.random() * 0.5 + 0.1};
      `;
      particlesContainer.appendChild(particle);
    }
  }

  // ============================================================
  // CONTACT FORM — FORMSPREE AJAX SUBMISSION
  // ============================================================
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const btnText = submitBtn.querySelector('.btn-text');
      const originalText = btnText.textContent;

      // Loading state
      submitBtn.disabled = true;
      btnText.textContent = currentLang === 'zh' ? '发送中...' : 'Sending...';
      submitBtn.style.opacity = '0.7';

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          contactForm.reset();
          formSuccess.style.display = 'flex';
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          setTimeout(() => {
            formSuccess.style.display = 'none';
          }, 8000);
        } else {
          const data = await response.json();
          const errorMsg = currentLang === 'zh'
            ? '发送失败，请重试或直接发送电子邮件。'
            : 'Submission failed. Please try again or email directly.';
          alert(errorMsg);
        }
      } catch (err) {
        const errorMsg = currentLang === 'zh'
          ? '网络错误，请重试。'
          : 'Network error. Please try again.';
        alert(errorMsg);
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = originalText;
        submitBtn.style.opacity = '1';
      }
    });
  }

  // ============================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 80;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // NAVBAR MOBILE LANG TOGGLE (inject into mobile menu)
  // ============================================================
  if (navLinks && langToggle) {
    const mobileLangItem = document.createElement('li');
    mobileLangItem.style.cssText = 'margin-top: 20px;';
    const mobileLangBtn = langToggle.cloneNode(true);
    mobileLangBtn.id = 'mobileLangToggle';
    mobileLangBtn.style.cssText = 'margin: 0 auto;';
    mobileLangItem.appendChild(mobileLangBtn);
    navLinks.appendChild(mobileLangItem);

    mobileLangBtn.addEventListener('click', function () {
      applyLanguage(currentLang === 'en' ? 'zh' : 'en');
      // Sync main toggle
      const mainLangEn = langToggle.querySelector('.lang-en');
      const mainLangZh = langToggle.querySelector('.lang-zh');
      if (mainLangEn) mainLangEn.classList.toggle('active', currentLang === 'en');
      if (mainLangZh) mainLangZh.classList.toggle('active', currentLang === 'zh');
    });
  }

  // ============================================================
  // HERO NAME ZH INITIAL STATE
  // ============================================================
  const heroNameZh = document.querySelector('.hero-name-zh');
  if (heroNameZh) {
    heroNameZh.style.display = currentLang === 'zh' ? 'block' : 'none';
  }

  // ============================================================
  // YEAR IN FOOTER COPYRIGHT
  // ============================================================
  const copyrightEl = document.querySelector('.footer-copyright');
  if (copyrightEl) {
    const year = new Date().getFullYear();
    copyrightEl.innerHTML = copyrightEl.innerHTML.replace('2025', year);
  }

  console.log('Korō Xia Real Estate — Page loaded successfully.');
})();
