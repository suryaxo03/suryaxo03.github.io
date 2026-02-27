/* ================================================================
   PORTFOLIO — script.js
   Author: Your Name
   Description: All interactive behaviour for the portfolio site.

   TABLE OF CONTENTS
   -----------------
   1.  Dynamic Year in Footer
   2.  Scroll Animation (IntersectionObserver)
   3.  Active Nav Link Highlight on Scroll
   4.  Contact Form Submission Handler
================================================================ */


/* ================================================================
   1. DYNAMIC YEAR IN FOOTER
   — Automatically keeps the copyright year current.
      No need to manually update it every January.
================================================================ */
document.getElementById('year').textContent = new Date().getFullYear();


/* ================================================================
   2. SCROLL ANIMATION (IntersectionObserver)
   — Watches every element with the class "fade-up".
     When the element enters the viewport (is 12% visible),
     the "visible" class is added, triggering the CSS transition
     defined in style.css.
     Once triggered, the element is unobserved to save resources.
================================================================ */
const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target); // Stop watching after reveal
      }
    });
  },
  { threshold: 0.12 } // Trigger when 12% of the element is visible
);

// Attach the observer to every fade-up element on the page
document.querySelectorAll('.fade-up').forEach((el) => {
  scrollObserver.observe(el);
});


/* ================================================================
   3. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
   — Tracks which section is currently in view and highlights
     the matching nav link by adding the "active-link" class.
     The .active-link style is defined in style.css.
================================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

function updateActiveLink() {
  let currentSectionId = '';

  // Find the section that the user has scrolled into
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120; // 120px offset for sticky navbar
    if (window.scrollY >= sectionTop) {
      currentSectionId = section.getAttribute('id');
    }
  });

  // Update nav link classes
  navLinks.forEach((link) => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${currentSectionId}`) {
      link.classList.add('active-link');
    }
  });
}

// Run on scroll and on initial page load
window.addEventListener('scroll', updateActiveLink);
updateActiveLink();


/* ================================================================
   4. CONTACT FORM SUBMISSION HANDLER
   — Intercepts the native form submit, shows a success state
     on the button, then resets everything after 3 seconds.

   NOTE: This currently gives visual feedback only.
   To actually send emails, integrate a service like:
     - Formspree (https://formspree.io)   — easiest, free tier
     - EmailJS  (https://www.emailjs.com) — no backend needed
     - Netlify Forms                      — works with GitHub Pages alternative
   Replace the contents of this function with your chosen service's code.
================================================================ */
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent default browser form submission

  // --- Visual: show sending state ---
  submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
  submitBtn.style.opacity = '0.8';
  submitBtn.disabled = true;

  // Simulate a short network delay (replace with real API call)
  setTimeout(() => {

    // --- Visual: show success state ---
    submitBtn.innerHTML = '<i class="bi bi-check-circle-fill"></i> Message Sent!';
    submitBtn.style.background = '#4ade80'; // Green
    submitBtn.style.opacity    = '1';

    // --- Reset everything after 3 seconds ---
    setTimeout(() => {
      submitBtn.innerHTML    = 'Send Message <i class="bi bi-send-fill"></i>';
      submitBtn.style.background = '';
      submitBtn.style.opacity    = '';
      submitBtn.disabled         = false;
      contactForm.reset();
    }, 3000);

  }, 1200);
});