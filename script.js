(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919876543210';

  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const courseButtons = document.querySelectorAll('.course-inquire-btn');
  const faqTriggers = document.querySelectorAll('.faq-trigger');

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
     Course Card -> Inquiry Form Pre-Selection
     -------------------------------------------------------------------------- */
  function showFormView() {
    if (inquiryForm) inquiryForm.hidden = false;
    if (confirmationCard) confirmationCard.hidden = true;
  }

  courseButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const chosenCourse = button.getAttribute('data-course');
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
     Inquiry Form Validation & Demo Confirmation Summary
     -------------------------------------------------------------------------- */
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

    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      studentPhoneError.textContent = 'Please enter a valid 10-digit phone or WhatsApp number.';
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

      summaryList.innerHTML = '';
      appendSummaryRow('Student Name', nameVal);
      appendSummaryRow('Phone / WhatsApp', phoneVal);
      appendSummaryRow('Course', courseVal);
      appendSummaryRow('Message', messageVal || 'No additional message');

      const waText = [
        'Hello Abdul Bashar Sir, I would like to inquire about admission at Expert Computer Institute, Lanka.',
        'Name: ' + nameVal,
        'Phone: ' + phoneVal,
        'Course: ' + courseVal,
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
      if (inquiryForm) {
        inquiryForm.reset();
      }
      studentNameError.textContent = '';
      studentPhoneError.textContent = '';
      courseSelectError.textContent = '';
      showFormView();
      if (studentNameInput) {
        studentNameInput.focus();
      }
    });
  }

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
})();
