(function () {
  'use strict';

  const WHATSAPP_NUMBER = '917002533819';

  const TRACK_DATA = {
    accounting: {
      title: 'Tally Prime + GST Lab',
      metric: '100% Practical',
      desc: 'Live vouchers, GST billing, stock inventory & payroll sheets.',
      pct: 85,
      svg: `
        <svg viewBox="0 0 280 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="8" width="268" height="84" rx="8" fill="#FFFFFF" stroke="#BAE6FD"/>
          <rect x="16" y="18" width="84" height="10" rx="4" fill="#0F172A"/>
          <rect x="212" y="18" width="52" height="14" rx="7" fill="#DCFCE7"/>
          <text x="238" y="28" fill="#166534" font-size="8" font-weight="700" text-anchor="middle" font-family="Inter, sans-serif">GST READY</text>
          <rect x="16" y="40" width="76" height="40" rx="6" fill="#F0F9FF" stroke="#BAE6FD"/>
          <text x="24" y="55" fill="#64748B" font-size="7.5" font-weight="600" font-family="Inter, sans-serif">CGST + SGST</text>
          <text x="24" y="70" fill="#0284C7" font-size="11" font-weight="800" font-family="Inter, sans-serif">18% Auto</text>
          <rect x="102" y="40" width="76" height="40" rx="6" fill="#F8FAFC" stroke="#E2E8F0"/>
          <text x="110" y="55" fill="#64748B" font-size="7.5" font-weight="600" font-family="Inter, sans-serif">Vouchers</text>
          <text x="110" y="70" fill="#0F172A" font-size="11" font-weight="800" font-family="Inter, sans-serif">Sales / TDS</text>
          <rect x="188" y="40" width="76" height="40" rx="6" fill="#F8FAFC" stroke="#E2E8F0"/>
          <text x="196" y="55" fill="#64748B" font-size="7.5" font-weight="600" font-family="Inter, sans-serif">Reports</text>
          <text x="196" y="70" fill="#0F172A" font-size="11" font-weight="800" font-family="Inter, sans-serif">P&amp;L / Stock</text>
        </svg>
      `
    },
    diploma: {
      title: 'DCA / PGDCA Track',
      metric: 'ISO Certified',
      desc: 'Office automation, database basics, internet & exam prep.',
      pct: 75,
      svg: `
        <svg viewBox="0 0 280 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="8" width="268" height="84" rx="8" fill="#FFFFFF" stroke="#BAE6FD"/>
          <rect x="18" y="18" width="115" height="64" rx="6" fill="#0F172A"/>
          <rect x="28" y="28" width="60" height="6" rx="3" fill="#38BDF8"/>
          <rect x="28" y="40" width="94" height="5" rx="2.5" fill="#475569"/>
          <rect x="28" y="50" width="78" height="5" rx="2.5" fill="#475569"/>
          <rect x="28" y="64" width="42" height="10" rx="5" fill="#0284C7"/>
          <rect x="146" y="20" width="114" height="26" rx="6" fill="#F0F9FF" stroke="#BAE6FD"/>
          <text x="156" y="37" fill="#0369A1" font-size="9" font-weight="700" font-family="Inter, sans-serif">1:1 Daily Computer Lab</text>
          <rect x="146" y="54" width="114" height="26" rx="6" fill="#F8FAFC" stroke="#E2E8F0"/>
          <text x="156" y="71" fill="#334155" font-size="9" font-weight="700" font-family="Inter, sans-serif">Smartboard Classes</text>
        </svg>
      `
    },
    design: {
      title: 'DTP & 2D Multimedia',
      metric: 'Studio Skills',
      desc: 'Photoshop retouching, CorelDRAW print & 2D animation.',
      pct: 90,
      svg: `
        <svg viewBox="0 0 280 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="8" width="268" height="84" rx="8" fill="#FFFFFF" stroke="#BAE6FD"/>
          <rect x="18" y="18" width="62" height="64" rx="6" fill="#E0F2FE"/>
          <circle cx="49" cy="44" r="14" fill="#0284C7"/>
          <path d="M35 70C38 61 60 61 63 70" fill="#0F172A"/>
          <rect x="92" y="18" width="168" height="36" rx="6" fill="#F8FAFC" stroke="#E2E8F0"/>
          <circle cx="110" cy="36" r="8" fill="#0284C7"/>
          <circle cx="132" cy="36" r="8" fill="#0D9488"/>
          <circle cx="154" cy="36" r="8" fill="#0F172A"/>
          <text x="174" y="39" fill="#475569" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">CMYK Print Ready</text>
          <rect x="92" y="62" width="168" height="20" rx="5" fill="#0F172A"/>
          <rect x="100" y="69" width="95" height="6" rx="3" fill="#38BDF8"/>
          <circle cx="195" cy="72" r="5" fill="#FFFFFF"/>
        </svg>
      `
    }
  };

  const SYLLABUS_DATA = {
    tally: {
      tag: 'Accounting & Tax',
      title: 'Tally Prime & Computerized Accounting',
      selectValue: 'Tally Prime & Computerized Accounting',
      desc: 'Complete business accounting workflow with GST billing, inventory control, and payroll processing.',
      topics: [
        'Company creation, vouchers & ledger management',
        'GST (CGST, SGST, IGST) & e-Invoice preparation',
        'Stock inventory, godowns, TDS & Payroll sheets'
      ],
      lab: 'Practical Lab Focus: Live GST return practice, balance sheet generation & real business voucher datasets.'
    },
    dca: {
      tag: '6 Mo / 1 Yr Diploma',
      title: 'DCA / PGDCA (Diploma & PG Diploma)',
      selectValue: 'DCA / PGDCA (Diploma & Post Graduate Diploma)',
      desc: 'Job-oriented 6-month and 1-year diploma programs ideal for government jobs, offices, and higher studies.',
      topics: [
        'Computer fundamentals, Windows & MS Office Suite',
        'Database management (MS Access / SQL basics) & Tally',
        'Internet, email, IT security & introductory programming'
      ],
      lab: 'Practical Lab Focus: Guided project files, typing speed drills, office documentation & internal mock tests.'
    },
    dtp: {
      tag: 'Design & Print',
      title: 'DTP & Graphic Design',
      selectValue: 'DTP & Graphic Design (Photoshop, PageMaker & CorelDRAW)',
      desc: 'Master commercial publishing and visual branding using Adobe Photoshop, PageMaker & CorelDRAW.',
      topics: [
        'Photo retouching, banners & social creatives in Photoshop',
        'Vector logos, flex & packaging design in CorelDRAW',
        'Book, newspaper & multi-language layout in PageMaker'
      ],
      lab: 'Practical Lab Focus: Print-ready color separation, wedding cards, flex banners & portfolio design tasks.'
    },
    hardware: {
      tag: 'IT Technician',
      title: 'A+ Hardware & Networking Certification',
      selectValue: 'A+ Hardware & Networking Certification',
      desc: 'Build technician-level skills in PC assembly, OS troubleshooting, and office network setup.',
      topics: [
        'Motherboard, CPU, RAM, SSD & SMPS diagnostics',
        'BIOS/UEFI setup, OS installation & driver configuration',
        'LAN cabling, IP addressing, router & printer sharing'
      ],
      lab: 'Practical Lab Focus: Hands-on PC dismantling/assembly, RJ45 crimping & live fault-finding workshops.'
    },
    msoffice: {
      tag: 'Foundation',
      title: 'MS Office & Basic IT Fundamentals',
      selectValue: 'MS Office & Basic IT Fundamentals',
      desc: 'Essential digital literacy and workplace productivity skills for school students, job seekers, and beginners.',
      topics: [
        'MS Word formatting, resumes, mail merge & tables',
        'MS Excel formulas, VLOOKUP, charts & data entry',
        'MS PowerPoint presentations, internet & online forms'
      ],
      lab: 'Practical Lab Focus: Step-by-step daily assignments, spreadsheet automation & digital document creation.'
    },
    animation: {
      tag: 'Creative Media',
      title: '2D Animation & Multimedia Basics',
      selectValue: '2D Animation & Multimedia Basics',
      desc: 'Creative storytelling with frame-by-frame motion, vector characters, audio syncing, and short video editing.',
      topics: [
        'Storyboarding, vector drawing & character rigging basics',
        'Keyframe timelines, tweening & motion graphics',
        'Sound effects syncing & MP4 video export workflows'
      ],
      lab: 'Practical Lab Focus: Creating animated explainer clips, title intros & mini multimedia projects.'
    }
  };

  /* --------------------------------------------------------------------------
     Elements
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const showcaseGraphic = document.getElementById('showcaseGraphic');
  const showcaseTitle = document.getElementById('showcaseTitle');
  const showcaseMetric = document.getElementById('showcaseMetric');
  const showcaseDesc = document.getElementById('showcaseDesc');
  const showcaseLabPct = document.getElementById('showcaseLabPct');
  const showcaseLabBar = document.getElementById('showcaseLabBar');

  const filterPills = document.querySelectorAll('.filter-pill');
  const courseCards = document.querySelectorAll('.course-card');

  const noticeTabs = document.querySelectorAll('.notice-tab');
  const noticeCards = document.querySelectorAll('.notice-card');

  const faqTriggers = document.querySelectorAll('.faq-trigger');
  const courseButtons = document.querySelectorAll('.course-inquire-btn');
  const syllabusButtons = document.querySelectorAll('.syllabus-btn');

  const syllabusModal = document.getElementById('syllabusModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTopics = document.getElementById('modalTopics');
  const modalLab = document.getElementById('modalLab');
  const modalInquireBtn = document.getElementById('modalInquireBtn');

  const heroLiveChip = document.getElementById('heroLiveChip');
  const openStatusBadge = document.getElementById('openStatusBadge');

  const batchChips = document.querySelectorAll('.batch-chip');
  const inquiryForm = document.getElementById('inquiryForm');
  const studentNameInput = document.getElementById('studentName');
  const studentPhoneInput = document.getElementById('studentPhone');
  const courseSelect = document.getElementById('courseSelect');
  const studentMessageInput = document.getElementById('studentMessage');

  const studentNameError = document.getElementById('studentNameError');
  const studentPhoneError = document.getElementById('studentPhoneError');
  const courseSelectError = document.getElementById('courseSelectError');

  const confirmationCard = document.getElementById('inquiryConfirmation');
  const summaryList = document.getElementById('summaryList');
  const sendSummaryWhatsApp = document.getElementById('sendSummaryWhatsApp');
  const resetInquiryBtn = document.getElementById('resetInquiryBtn');
  const currentYearEl = document.getElementById('currentYear');

  let selectedBatch = '';
  let activeModalCourseSelect = '';
  let lastModalTrigger = null;

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isExpanded);
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900 && !mobileMenu.hidden) {
        setMenuOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Hero Interactive Lab Preview Tabs
     -------------------------------------------------------------------------- */
  function renderTrack(trackKey) {
    const data = TRACK_DATA[trackKey];
    if (!data || !showcaseGraphic) return;

    showcaseGraphic.innerHTML = data.svg;
    showcaseTitle.textContent = data.title;
    showcaseMetric.textContent = data.metric;
    showcaseDesc.textContent = data.desc;
    showcaseLabPct.textContent = data.pct + '%';
    showcaseLabBar.setAttribute('data-pct', String(data.pct));
  }

  renderTrack('accounting');

  showcaseTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const trackKey = tab.getAttribute('data-track');
      showcaseTabs.forEach(function (t) {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderTrack(trackKey);
    });
  });

  /* --------------------------------------------------------------------------
     Live Campus Open / Closed Status (IST)
     -------------------------------------------------------------------------- */
  function updateLiveStatus() {
    try {
      const now = new Date();
      const istParts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        hour: 'numeric',
        hour12: false
      }).formatToParts(now);

      const weekday = istParts.find(function (p) { return p.type === 'weekday'; }).value;
      const hour = Number(istParts.find(function (p) { return p.type === 'hour'; }).value);

      const isSunday = weekday === 'Sun';
      const isOpen = !isSunday && hour >= 9 && hour < 19;

      if (heroLiveChip) {
        heroLiveChip.textContent = isOpen ? 'Open Now' : isSunday ? 'Closed Sun' : 'Mon–Sat 9–7';
      }

      if (openStatusBadge) {
        if (isOpen) {
          openStatusBadge.textContent = 'Open Now • Till 7:00 PM';
          openStatusBadge.classList.remove('open-badge--closed');
        } else if (isSunday) {
          openStatusBadge.textContent = 'Closed Today (Sunday)';
          openStatusBadge.classList.add('open-badge--closed');
        } else {
          openStatusBadge.textContent = 'Closed Now • Opens 9:00 AM';
          openStatusBadge.classList.add('open-badge--closed');
        }
      }
    } catch (e) {
      if (openStatusBadge) {
        openStatusBadge.textContent = 'Mon–Sat • 9 AM – 7 PM';
      }
    }
  }

  updateLiveStatus();

  /* --------------------------------------------------------------------------
     Course Category Filter Pills
     -------------------------------------------------------------------------- */
  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      const filter = pill.getAttribute('data-filter');

      filterPills.forEach(function (p) {
        p.classList.toggle('is-active', p === pill);
      });

      courseCards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        card.hidden = filter !== 'all' && category !== filter;
      });
    });
  });

  /* --------------------------------------------------------------------------
     Syllabus Preview Modal
     -------------------------------------------------------------------------- */
  function openSyllabusModal(courseId, triggerEl) {
    const data = SYLLABUS_DATA[courseId];
    if (!data || !syllabusModal) return;

    lastModalTrigger = triggerEl || document.activeElement;
    activeModalCourseSelect = data.selectValue;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalLab.textContent = data.lab;

    modalTopics.replaceChildren();
    data.topics.forEach(function (topic) {
      const li = document.createElement('li');
      li.textContent = topic;
      modalTopics.appendChild(li);
    });

    syllabusModal.hidden = false;
    document.body.classList.add('modal-open');
    if (closeModalBtn) closeModalBtn.focus();
  }

  function closeSyllabusModal(restoreFocus) {
    if (!syllabusModal) return;
    syllabusModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (restoreFocus && lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
    lastModalTrigger = null;
  }

  syllabusButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openSyllabusModal(btn.getAttribute('data-course-id'), btn);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', function () {
      closeSyllabusModal(true);
    });
  }

  if (syllabusModal) {
    syllabusModal.addEventListener('click', function (event) {
      if (event.target === syllabusModal) {
        closeSyllabusModal(true);
      }
    });
  }

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', function () {
      closeSyllabusModal(false);
      selectCourseAndScroll(activeModalCourseSelect);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (syllabusModal && !syllabusModal.hidden) {
        closeSyllabusModal(true);
      }
      if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    }
  });

  /* --------------------------------------------------------------------------
     Notice Board Filter Tabs
     -------------------------------------------------------------------------- */
  noticeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const filter = tab.getAttribute('data-notice-filter');

      noticeTabs.forEach(function (t) {
        t.classList.toggle('is-active', t === tab);
      });

      noticeCards.forEach(function (card) {
        const type = card.getAttribute('data-notice-type');
        card.hidden = filter !== 'all' && type !== filter;
      });
    });
  });

  /* --------------------------------------------------------------------------
     Course Card -> Inquiry Form Pre-Selection
     -------------------------------------------------------------------------- */
  function showFormView() {
    if (inquiryForm) inquiryForm.hidden = false;
    if (confirmationCard) confirmationCard.hidden = true;
  }

  function selectCourseAndScroll(chosenCourse) {
    showFormView();

    if (courseSelect && chosenCourse) {
      courseSelect.value = chosenCourse;
      courseSelectError.textContent = '';
      courseSelect.classList.remove('is-highlighted');
      void courseSelect.offsetWidth;
      courseSelect.classList.add('is-highlighted');
      window.setTimeout(function () {
        courseSelect.classList.remove('is-highlighted');
      }, 1400);
    }

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (studentNameInput) {
      window.setTimeout(function () {
        studentNameInput.focus({ preventScroll: true });
      }, 350);
    }
  }

  courseButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      selectCourseAndScroll(button.getAttribute('data-course'));
    });
  });

  /* --------------------------------------------------------------------------
     Quick Student FAQs Accordion
     -------------------------------------------------------------------------- */
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const targetContent = trigger.nextElementSibling;

      faqTriggers.forEach(function (otherTrigger) {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherTrigger.nextElementSibling) {
            otherTrigger.nextElementSibling.hidden = true;
          }
        }
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (targetContent) {
        targetContent.hidden = isExpanded;
      }
    });
  });

  /* --------------------------------------------------------------------------
     Batch Preference Chips & Form Submission
     -------------------------------------------------------------------------- */
  batchChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      const alreadySelected = chip.classList.contains('is-selected');
      batchChips.forEach(function (c) { c.classList.remove('is-selected'); });
      if (alreadySelected) {
        selectedBatch = '';
      } else {
        chip.classList.add('is-selected');
        selectedBatch = chip.getAttribute('data-batch') || '';
      }
    });
  });

  function appendSummaryRow(label, value) {
    const row = document.createElement('div');
    row.className = 'summary-row';

    const dt = document.createElement('dt');
    dt.textContent = label;

    const dd = document.createElement('dd');
    dd.textContent = value;

    row.appendChild(dt);
    row.appendChild(dd);
    summaryList.appendChild(row);
  }

  function validateInquiryForm() {
    let isValid = true;

    const nameVal = studentNameInput.value.trim();
    const phoneDigits = studentPhoneInput.value.replace(/\D/g, '');
    const courseVal = courseSelect.value.trim();

    studentNameError.textContent = '';
    studentPhoneError.textContent = '';
    courseSelectError.textContent = '';

    if (nameVal.length < 2) {
      studentNameError.textContent = 'Please enter the student name (at least 2 characters).';
      isValid = false;
    }

    if (!/^(?:91|0)?[6-9]\d{9}$/.test(phoneDigits)) {
      studentPhoneError.textContent = 'Please enter a valid 10-digit Indian mobile number.';
      isValid = false;
    }

    if (!courseVal) {
      courseSelectError.textContent = 'Please select a course from the list.';
      isValid = false;
    }

    return isValid;
  }

  if (inquiryForm) {
    studentNameInput.addEventListener('input', function () {
      studentNameError.textContent = '';
    });

    studentPhoneInput.addEventListener('input', function () {
      studentPhoneError.textContent = '';
    });

    courseSelect.addEventListener('change', function () {
      courseSelectError.textContent = '';
    });

    inquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!validateInquiryForm()) {
        if (studentNameError.textContent) {
          studentNameInput.focus();
        } else if (studentPhoneError.textContent) {
          studentPhoneInput.focus();
        } else if (courseSelectError.textContent) {
          courseSelect.focus();
        }
        return;
      }

      const nameVal = studentNameInput.value.trim();
      const phoneVal = studentPhoneInput.value.trim();
      const courseVal = courseSelect.value;
      const messageVal = studentMessageInput.value.trim();

      summaryList.replaceChildren();
      appendSummaryRow('Student Name', nameVal);
      appendSummaryRow('Phone / WhatsApp', phoneVal);
      appendSummaryRow('Course', courseVal);
      if (selectedBatch) {
        appendSummaryRow('Preferred Batch', selectedBatch);
      }
      appendSummaryRow('Message', messageVal || 'No additional message');

      const waText = [
        'Hello! I came across your website and would like to know more about the courses offered at Expert Computer Institute, Lanka.',
        'Name: ' + nameVal,
        'Phone: ' + phoneVal,
        'Course: ' + courseVal,
        selectedBatch ? 'Preferred Batch: ' + selectedBatch : '',
        messageVal ? 'Message: ' + messageVal : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (sendSummaryWhatsApp) {
        sendSummaryWhatsApp.href =
          'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waText);
      }

      inquiryForm.hidden = true;
      confirmationCard.hidden = false;
      confirmationCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (resetInquiryBtn) {
    resetInquiryBtn.addEventListener('click', function () {
      if (inquiryForm) inquiryForm.reset();
      selectedBatch = '';
      batchChips.forEach(function (c) { c.classList.remove('is-selected'); });
      studentNameError.textContent = '';
      studentPhoneError.textContent = '';
      courseSelectError.textContent = '';
      showFormView();
      if (studentNameInput) studentNameInput.focus();
    });
  }

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Animation (CSP-safe class toggle)
     -------------------------------------------------------------------------- */
  const revealCards = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealCards.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealCards.forEach(function (card) {
      observer.observe(card);
    });
  } else {
    revealCards.forEach(function (card) {
      card.classList.add('is-visible');
    });
  }
})();
