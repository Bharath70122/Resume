/* ==========================================================================
   PORTFOLIO INTERACTION CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initTypewriter();
  initTabNavigation();
  initProjectFilters();
  initCredentialTabs();
  initContactForm();
  logDeveloperGreeting();
});

/* --- Real-Time HUD Clock (Coimbatore Time / IST) --- */
function initClock() {
  const clockElement = document.getElementById('hud-clock');
  if (!clockElement) return;

  function updateClock() {
    const now = new Date();
    // Force UTC+5:30 (India Standard Time)
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    
    try {
      const formatter = new Intl.DateTimeFormat('en-US', options);
      clockElement.textContent = formatter.format(now);
    } catch (e) {
      // Fallback
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      clockElement.textContent = `${hh}:${mm}:${ss}`;
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* --- Hero Section Typewriter Role Cycle --- */
function initTypewriter() {
  const target = document.getElementById('typewriter-role');
  if (!target) return;

  const roles = [
    "DATA ANALYST",
    "PYTHON & JAVASCRIPT PROGRAMMER",
    "AI & MACHINE LEARNING DEVELOPER",
    "GAME DEVELOPER",
    "SYSTEMS ARCHITECT"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let delay = 120; // Default typing speed

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      delay = 50; // Deleting is faster
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      delay = 120;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      delay = 2000; // Pause at the end of the word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 500; // Pause before typing next word
    }

    setTimeout(type, delay);
  }

  // Initial call
  setTimeout(type, 1000);
}

/* --- Single Page Section Navigator (Dashboard Frame Style) --- */
function initTabNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.workspace-section');
  const container = document.querySelector('.workspace-main');

  // Trigger skills animation when skills section is visible
  function animateSkills() {
    const fills = document.querySelectorAll('.progress-fill');
    fills.forEach(fill => {
      const level = fill.getAttribute('data-level');
      fill.style.width = level;
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (!targetSection) return;

      // Update Nav Class
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Update Section Visibility
      sections.forEach(sec => {
        sec.classList.remove('active-section');
        // Reset skills animations if leaving skills section
        if (sec.id === 'skills') {
          const fills = document.querySelectorAll('.progress-fill');
          fills.forEach(fill => fill.style.width = '0%');
        }
      });
      
      targetSection.classList.add('active-section');
      
      // Auto Scroll to Top of Workspace
      container.scrollTop = 0;

      // Trigger Animations
      if (targetId === 'skills') {
        setTimeout(animateSkills, 300);
      }
    });
  });

  // Handle direct links (e.g. Establish Link buttons)
  const connectBtn = document.getElementById('hero-connect-btn');
  if (connectBtn) {
    connectBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const contactLink = document.getElementById('nav-contact-link');
      if (contactLink) contactLink.click();
    });
  }
}

/* --- Project Filters Logic --- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button states
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Add subtle scale out animation
        card.style.transform = 'scale(0.95)';
        card.style.opacity = '0';

        setTimeout(() => {
          if (filterVal === 'all' || category === filterVal) {
            card.classList.remove('hidden');
            setTimeout(() => {
              card.style.transform = 'scale(1)';
              card.style.opacity = '1';
            }, 50);
          } else {
            card.classList.add('hidden');
          }
        }, 200);
      });
    });
  });
}

/* --- Credentials Segment Tabs --- */
function initCredentialTabs() {
  const tabs = document.querySelectorAll('.cred-tab-btn');
  const contents = document.querySelectorAll('.cred-tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active-tab-content'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const targetContent = document.getElementById(`tab-${targetId}`);
      if (targetContent) {
        targetContent.classList.add('active-tab-content');
      }
    });
  });
}

/* --- Contact Form Encrypted Transmission Simulator --- */
function initContactForm() {
  const form = document.getElementById('cyber-contact-form');
  const statusLog = document.getElementById('form-log-status');
  const submitBtn = document.getElementById('btn-submit-comms');

  if (!form || !statusLog) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('usr-name').value;
    const email = document.getElementById('usr-email').value;
    const message = document.getElementById('usr-msg').value;

    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.5';
    statusLog.textContent = "TRANSMITTING TO OUTBOUND RELAY...";
    statusLog.className = "term-status-log text-glow-cyan";

    // Direct FormSubmit.co AJAX Endpoint pointing to your email address!
    // No registration or API keys needed.
    fetch('https://formsubmit.co/ajax/bharathwaj7070@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        _subject: "New Portfolio Submission from " + name
      })
    })
    .then(async (response) => {
      if (response.ok) {
        statusLog.textContent = "TRANSMISSION INJECTED. CHECK INBOX TO ACTIVATE!";
        statusLog.className = "term-status-log text-glow-green";
        form.reset();
      } else {
        const errorData = await response.json();
        statusLog.textContent = "TRANSMISSION BLOCKED: " + (errorData.message || "REJECTION");
        statusLog.className = "term-status-log text-glow-purple";
      }
    })
    .catch((err) => {
      console.error(err);
      statusLog.textContent = "ERROR: PIPELINE COUPLING FAILED.";
      statusLog.className = "term-status-log text-glow-purple";
    })
    .finally(() => {
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        statusLog.textContent = "READY FOR OUTBOUND CONNECT...";
        statusLog.className = "term-status-log";
      }, 6000);
    });
  });
}

/* --- Console Easter Egg --- */
function logDeveloperGreeting() {
  console.clear();
  console.log(
    "%cBHARATHWAJ A %c// DATACORE ONLINE",
    "color: #00f2fe; font-family: sans-serif; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px rgba(0,242,254,0.5);",
    "color: #b000ff; font-family: monospace; font-size: 14px;"
  );
  console.log(
    "%cSystem Parameters:",
    "color: #888; font-weight: bold; font-family: monospace;"
  );
  console.log(
    "%c- Location: Coimbatore, TN\n- Class: B.Sc. Computer Science & Data Analytics\n- Status: Open for Collaborations",
    "color: #aaa; font-family: monospace;"
  );
  console.log(
    "%cType %chelp()%c inside console to trigger system routines.",
    "color: #888; font-family: monospace;",
    "color: #00f2fe; font-family: monospace; font-weight: bold;",
    "color: #888; font-family: monospace;"
  );

  window.help = function() {
    console.log("%c--- ROOT DIRECTIVES ---", "color: #b000ff; font-weight: bold;");
    console.log("%c- email(): returns bharathwaj7070@gmail.com", "color: #00f2fe;");
    console.log("%c- github(): opens GitHub profile in new tab", "color: #00f2fe;");
    console.log("%c- clear(): clears core console stack", "color: #00f2fe;");
    return "HANDSHAKE COMPLETED.";
  };

  window.email = function() {
    return "bharathwaj7070@gmail.com";
  };

  window.github = function() {
    window.open("https://github.com/Bharath70122", "_blank");
    return "GITHUB DATABASE CONNECTED.";
  };
}
