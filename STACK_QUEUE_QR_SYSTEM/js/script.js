/**
 * STACK QUEUE – MAIN INTERACTIVE SCRIPT
 * =======================================
 * Features:
 * 1. URLSearchParams parsing for dynamic course selection (45 courses)
 * 2. Dedicated Single-Course Syllabus experience (No duplicate display)
 * 3. Five common contact & social access options
 * 4. Syllabus Modal with native PDF preview and direct download
 * 5. Lightweight particle network canvas
 */

(function () {
  'use strict';

  // State Management
  let currentCourse = null;
  let allCourses = [];

  // DOM Elements
  const elements = {
    // Nav & Hero
    navLogo: document.getElementById('navLogo'),
    heroLogo: document.getElementById('heroLogo'),
    headerStatusText: document.getElementById('headerStatusText'),
    coursePill: document.getElementById('coursePill'),
    pillLabel: document.getElementById('pillLabel'),
    btnExploreMore: document.getElementById('btnExploreMore'),

    // Card 1: Syllabus
    cardSyllabus: document.getElementById('cardSyllabus'),
    cardSyllabusTitle: document.getElementById('cardSyllabusTitle'),
    cardSyllabusDesc: document.getElementById('cardSyllabusDesc'),
    cardSyllabusBadge: document.getElementById('cardSyllabusBadge'),
    btnOpenSyllabusModal: document.getElementById('btnOpenSyllabusModal'),
    btnSyllabusText: document.getElementById('btnSyllabusText'),

    // Cards 2-6: Common Links
    linkWhatsapp: document.getElementById('linkWhatsapp'),
    linkInstagram: document.getElementById('linkInstagram'),
    linkLinkedin: document.getElementById('linkLinkedin'),
    linkContact: document.getElementById('linkContact'),
    contactDisplay: document.getElementById('contactDisplay'),
    linkLocation: document.getElementById('linkLocation'),

    // Syllabus Modal
    syllabusModal: document.getElementById('syllabusModal'),
    btnCloseSyllabusModal: document.getElementById('btnCloseSyllabusModal'),
    modalTitle: document.getElementById('modalTitle'),
    modalCategory: document.getElementById('modalCategory'),
    pdfPreviewFrame: document.getElementById('pdfPreviewFrame'),
    btnDownloadPdf: document.getElementById('btnDownloadPdf'),
    btnDirectViewPdf: document.getElementById('btnDirectViewPdf'),

    // Particle Canvas
    particleCanvas: document.getElementById('particleCanvas')
  };

  /**
   * Initialize Application
   */
  function init() {
    if (typeof siteConfig === 'undefined') {
      console.error('siteConfig is not defined! Ensure config.js is loaded.');
      return;
    }

    allCourses = siteConfig.courses || [];

    // Apply verified common links
    applyCommonLinks();

    // Parse course from URL query parameter (?course=...)
    resolveCourseFromUrl();

    // Setup Event Listeners
    setupEventListeners();

    // Start Particle Canvas (if reduced motion is not preferred)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && elements.particleCanvas) {
      initParticleCanvas();
    }
  }

  /**
   * Apply Common Links to DOM from Centralized Config
   */
  function applyCommonLinks() {
    const links = siteConfig.commonLinks;
    if (!links) return;

    if (elements.linkWhatsapp) elements.linkWhatsapp.href = links.whatsapp;
    if (elements.linkInstagram) elements.linkInstagram.href = links.instagram;
    if (elements.linkLinkedin) elements.linkLinkedin.href = links.linkedin;

    if (elements.linkContact) {
      elements.linkContact.href = `tel:${links.contact}`;
      if (elements.contactDisplay) {
        elements.contactDisplay.textContent = `Call ${links.contactDisplay || links.contact}`;
      }
    }

    if (elements.linkLocation) elements.linkLocation.href = links.location;
  }

  /**
   * Resolve Course from URL Parameters
   * Supports: ?course=python, ?course=java, ?course=ai-ml, ?course=04, ?course=4, etc.
   */
  function resolveCourseFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseParam = (urlParams.get('course') || urlParams.get('c') || urlParams.get('id') || '').trim().toLowerCase();

    if (!courseParam) {
      setCourseState(null, 'missing');
      return;
    }

    // Find course by exact ID first, then course number, then aliases
    const foundCourse =
      allCourses.find(c => c.id.toLowerCase() === courseParam) ||
      allCourses.find(c => String(c.no) === courseParam) ||
      allCourses.find(c => c.aliases && c.aliases.some(alias => alias.toLowerCase() === courseParam));

    if (foundCourse) {
      currentCourse = foundCourse;
      setCourseState(foundCourse, 'found');
    } else {
      setCourseState(null, 'invalid', courseParam);
    }
  }

  /**
   * Update UI Based on Course Resolution State
   */
  function setCourseState(course, state, invalidParam = '') {
    if (state === 'found' && course) {
      // 1. Course Found State
      if (elements.headerStatusText) {
        elements.headerStatusText.textContent = `Course: ${course.name}`;
      }

      if (elements.pillLabel) {
        elements.pillLabel.innerHTML = `Active Course: <strong>${course.name}</strong>`;
      }

      // Card 1: Display ONLY the matching course syllabus
      if (elements.cardSyllabusTitle) {
        elements.cardSyllabusTitle.textContent = /syllabus$/i.test(course.name.trim()) ? course.name : `${course.name} Syllabus`;
      }
      if (elements.cardSyllabusDesc) {
        elements.cardSyllabusDesc.textContent = `Explore the detailed syllabus for ${course.name}.`;
      }
      if (elements.cardSyllabusBadge) {
        elements.cardSyllabusBadge.textContent = 'PDF Ready';
        elements.cardSyllabusBadge.style.color = '#00D4FF';
        elements.cardSyllabusBadge.style.borderColor = 'rgba(0, 212, 255, 0.4)';
      }
      if (elements.btnSyllabusText) {
        elements.btnSyllabusText.textContent = 'View Syllabus PDF';
      }

    } else if (state === 'invalid') {
      // 2. Invalid Course ID State
      if (elements.headerStatusText) {
        elements.headerStatusText.textContent = 'Course Not Found';
      }
      if (elements.pillLabel) {
        elements.pillLabel.innerHTML = `Code "<strong>${escapeHtml(invalidParam)}</strong>" not recognized`;
      }

      // Card 1
      if (elements.cardSyllabusTitle) elements.cardSyllabusTitle.textContent = 'Course Not Found';
      if (elements.cardSyllabusDesc) elements.cardSyllabusDesc.textContent = 'The course code from your link was not recognized. Please scan the QR code on your official course brochure.';
      if (elements.cardSyllabusBadge) elements.cardSyllabusBadge.textContent = 'Scan Brochure';
      if (elements.btnSyllabusText) elements.btnSyllabusText.textContent = 'Scan Brochure QR';

    } else {
      // 3. Missing State (Default Common Gateway)
      if (elements.headerStatusText) {
        elements.headerStatusText.textContent = 'Official QR Gateway';
      }
      if (elements.pillLabel) {
        elements.pillLabel.innerHTML = 'Scan a Course QR code to unlock its syllabus';
      }

      // Card 1
      if (elements.cardSyllabusTitle) elements.cardSyllabusTitle.textContent = 'Course Syllabus';
      if (elements.cardSyllabusDesc) elements.cardSyllabusDesc.textContent = 'Explore the detailed syllabus for your selected course by scanning the QR code on your course brochure.';
      if (elements.cardSyllabusBadge) elements.cardSyllabusBadge.textContent = 'Scan Brochure';
      if (elements.btnSyllabusText) elements.btnSyllabusText.textContent = 'Scan Brochure QR';
    }
  }

  /**
   * Handle Click on Card 1 (Syllabus)
   */
  function handleSyllabusCardAction() {
    if (currentCourse) {
      openSyllabusModal(currentCourse);
    } else {
      alert('Please scan the QR code on your specific course brochure to access its syllabus.');
    }
  }

  /**
   * Open Syllabus Modal for a Given Course
   */
  function openSyllabusModal(course) {
    if (!course) return;

    if (elements.modalTitle) {
      elements.modalTitle.textContent = /syllabus$/i.test(course.name.trim()) ? course.name : `${course.name} – Syllabus`;
    }
    if (elements.modalCategory) {
      elements.modalCategory.textContent = `${course.category} • Course #${String(course.no).padStart(2, '0')}`;
    }

    const syllabusPath = encodeAssetPath(course.syllabus);
    if (elements.pdfPreviewFrame) {
      elements.pdfPreviewFrame.src = syllabusPath;
    }
    if (elements.btnDownloadPdf) {
      elements.btnDownloadPdf.href = syllabusPath;
      elements.btnDownloadPdf.setAttribute('download', `StackQueue_${course.id}_Syllabus.pdf`);
    }
    if (elements.btnDirectViewPdf) {
      elements.btnDirectViewPdf.href = syllabusPath;
    }

    // Show modal
    elements.syllabusModal.removeAttribute('hidden');
    void elements.syllabusModal.offsetWidth;
    elements.syllabusModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  /**
   * Close Syllabus Modal
   */
  function closeSyllabusModal() {
    if (!elements.syllabusModal) return;
    elements.syllabusModal.classList.remove('is-open');
    setTimeout(() => {
      elements.syllabusModal.setAttribute('hidden', '');
      if (elements.pdfPreviewFrame) elements.pdfPreviewFrame.src = '';
      document.body.style.overflow = '';
    }, 250);
  }

  /**
   * Setup Event Listeners
   */
  function setupEventListeners() {
    // Card 1 click
    if (elements.btnOpenSyllabusModal) {
      elements.btnOpenSyllabusModal.addEventListener('click', handleSyllabusCardAction);
    }
    if (elements.cardSyllabus) {
      elements.cardSyllabus.addEventListener('click', (e) => {
        if (e.target.closest('#btnOpenSyllabusModal')) return;
        handleSyllabusCardAction();
      });
      elements.cardSyllabus.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSyllabusCardAction();
        }
      });
    }

    // Close Syllabus Modal
    if (elements.btnCloseSyllabusModal) {
      elements.btnCloseSyllabusModal.addEventListener('click', closeSyllabusModal);
    }
    if (elements.syllabusModal) {
      elements.syllabusModal.addEventListener('click', (e) => {
        if (e.target === elements.syllabusModal) closeSyllabusModal();
      });
    }

    // ESC key closes modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSyllabusModal();
      }
    });

    // Listen to browser Back / Forward buttons
    window.addEventListener('popstate', () => {
      resolveCourseFromUrl();
    });
  }

  /**
   * Helper: Encode relative asset path segments safely (handles spaces, &, +, commas)
   */
  function encodeAssetPath(path) {
    if (!path) return '';
    return path.split('/').map(seg => encodeURIComponent(seg)).join('/');
  }

  /**
   * Helper: Escape HTML
   */
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * Futuristic Particle Network Canvas
   */
  function initParticleCanvas() {
    const canvas = elements.particleCanvas;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width, height;
    let particles = [];

    const PARTICLE_COUNT = window.innerWidth < 768 ? 20 : 40;
    const MAX_DISTANCE = 110;

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createParticles() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 1.5 + 0.8,
          alpha: Math.random() * 0.45 + 0.2
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MAX_DISTANCE) {
            const lineAlpha = (1 - dist / MAX_DISTANCE) * 0.12;
            ctx.strokeStyle = `rgba(0, 212, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particle nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        draw();
      }
    });

    resizeCanvas();
    createParticles();
    draw();
  }

  // Run on DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
