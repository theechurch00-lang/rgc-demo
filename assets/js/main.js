// Main interactive behaviors and integration hooks for New Hope Church demo
// - Add API integration by replacing the demo functions below with fetch() calls
// - This file handles mobile nav, demo form submits, and placeholders for dynamic injection

document.addEventListener('DOMContentLoaded', function () {
  // Dark mode initialization
  initDarkMode();

  // Mobile nav toggles: supports multiple header instances
  document.querySelectorAll('.nav-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Each toggle expects nav element directly next to it named with id pattern 'siteNav*'
      const nextNav = btn.nextElementSibling || document.querySelector('.nav');
      if (nextNav) {
        nextNav.classList.toggle('open');
      }
    });
  });

  // Simple demo: close nav on link click (mobile)
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
    document.querySelectorAll('.nav.open').forEach(n => n.classList.remove('open'));
  }));
});

// Demo form handler: replace with real API POST integration
function handleDemoSubmit(e) {
  e.preventDefault();
  const form = e.target;
  // Simple UX feedback
  alert('Demo form submitted. Replace this with an API call to the backend.');
  form.reset();
  return false;
}

// Demo give handler
function demoGive(method) {
  alert('Demo donation via ' + method + '. Integrate payment SDK/server-side flow.');
}

// Dark mode toggle
function initDarkMode() {
  const stored = localStorage.getItem('darkMode');
  const isDark = stored === 'true' || (!stored && window.matchMedia('(prefers-color-scheme:dark)').matches);
  if (isDark) document.body.classList.add('dark-mode');
}

function toggleDarkMode() {
  const hasDarkClass = document.body.classList.contains('dark-mode');
  if (hasDarkClass) {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('darkMode', 'false');
  } else {
    document.body.classList.add('dark-mode');
    localStorage.setItem('darkMode', 'true');
  }

  // Update button icon on all headers
  const isDarkNow = document.body.classList.contains('dark-mode');
  document.querySelectorAll('.dark-toggle').forEach(btn => {
    btn.textContent = isDarkNow ? '☀️' : '🌙';
  });
}

// Example stub: how to fetch sermons from an API and populate the sermons page
// function loadSermons(){
//   fetch('/api/sermons')
//     .then(r=>r.json())
//     .then(data=>{
//       // find container and inject sermon cards based on data
//     })
// }

// Export demo handlers to global for inline onsubmit/onclick uses
window.handleDemoSubmit = handleDemoSubmit;
window.demoGive = demoGive;
window.toggleDarkMode = toggleDarkMode;
