(function () {
  'use strict';

  const WHATSAPP_NUMBER = '917002533819';
  const GENERAL_WA_MESSAGE =
    'Hello Expert Computer Institute, I would like to inquire about courses at your Lanka center.';

  function buildCourseWaMessage(courseName) {
    if (!courseName) return GENERAL_WA_MESSAGE;
    return (
      'Hello Expert Computer Institute, I\u2019m interested in the ' +
      courseName +
      ' course at your Lanka center. Please share duration and batch details.'
    );
  }

  function buildWaUrl(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const filterPills = document.querySelectorAll('.filter-pill');
  const courseCards = document.querySelectorAll('.course-card');
  const courseButtons = document.querySelectorAll('.course-inquire-btn');

  const noticeTabs = document.querySelectorAll('.notice-tab');
  const noticeCards = document.querySelectorAll('.notice-card');
  const faqTriggers = document.querySelectorAll('.faq-trigger');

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

  const directWhatsAppBtn = document.getElementById('directWhatsAppBtn');
  const directWhatsAppLabel = document.getElementById('directWhatsAppLabel');
  const waContextHint = document.getElementById('waContextHint');
  const mobileBarWhatsAppBtn = document.getElementById('mobileBarWhatsAppBtn');

  const confirmationCard = document.getElementById('inquiryConfirmation');
  const summaryList = document.getElementById('summaryList');
  const sendSummaryWhatsApp = document.getElementById('sendSummaryWhatsApp');
  const resetInquiryBtn = document.getElementById('resetInquiryBtn');
  const currentYearEl = document.getElementById('currentYear');

  let selectedBatch = '';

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

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900 && !mobileMenu.hidden) {
        setMenuOpen(false);
      }
    });
  }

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
     Dynamic WhatsApp Links + Course Pre-Selection
     -------------------------------------------------------------------------- */
  function syncDirectWhatsAppLinks(courseName) {
    const isSpecific = Boolean(courseName && courseName !== 'General Career Counseling');
    const url = buildWaUrl(isSpecific ? buildCourseWaMessage(courseName) : GENERAL_WA_MESSAGE);

    if (directWhatsAppBtn) {
      directWhatsAppBtn.href = url;
    }
    if (mobileBarWhatsAppBtn) {
      mobileBarWhatsAppBtn.href = url;
    }
    if (directWhatsAppLabel) {
      directWhatsAppLabel.textContent = isSpecific
        ? 'Inquire on WhatsApp (' + courseName.split(' ')[0] + ')'
        : 'Start WhatsApp Chat';
    }
    if (waContextHint) {
      waContextHint.replaceChildren();
      waContextHint.appendChild(
        document.createTextNode(
          isSpecific
            ? 'Pre-filled for ' + courseName + ' • '
            : 'Instant batch, duration & fee details • '
        )
      );
      const strong = document.createElement('strong');
      strong.textContent = '+91 70025 33819';
      waContextHint.appendChild(strong);
    }
  }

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

    syncDirectWhatsAppLinks(chosenCourse);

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

  if (courseSelect) {
    courseSelect.addEventListener('change', function () {
      courseSelectError.textContent = '';
      syncDirectWhatsAppLinks(courseSelect.value.trim());
    });
  }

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

      const introLine =
        courseVal && courseVal !== 'General Career Counseling'
          ? buildCourseWaMessage(courseVal)
          : GENERAL_WA_MESSAGE;

      const waText = [
        introLine,
        'Name: ' + nameVal,
        'Phone: ' + phoneVal,
        selectedBatch ? 'Preferred Batch: ' + selectedBatch : '',
        messageVal ? 'Message: ' + messageVal : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (sendSummaryWhatsApp) {
        sendSummaryWhatsApp.href = buildWaUrl(waText);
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
      syncDirectWhatsAppLinks('');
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
