// Mobile menu toggle
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (!menu) return;
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

// Scroll to top button
const scrollTop = document.getElementById('scrollTop');
if (scrollTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      scrollTop.classList.add('show');
    } else {
      scrollTop.classList.remove('show');
    }
  });
}

// Update year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// ROI Calculator
function calcROI() {
  const timeInput = document.getElementById('time');
  const peopleInput = document.getElementById('people');
  const rateInput = document.getElementById('rate');
  const weeksInput = document.getElementById('weeks');
  const hoursOutput = document.getElementById('hours');
  const savingsOutput = document.getElementById('savings');

  if (!timeInput || !peopleInput || !rateInput || !weeksInput || !hoursOutput || !savingsOutput) return;

  const time = parseFloat(timeInput.value || 0);
  const people = parseInt(peopleInput.value || 0, 10);
  const rate = parseFloat(rateInput.value || 0);
  const weeks = parseInt(weeksInput.value || 0, 10);
  const hours = time * people * weeks;
  const euros = hours * rate;
  hoursOutput.textContent = new Intl.NumberFormat('fr-FR').format(hours) + ' h';
  savingsOutput.textContent = new Intl.NumberFormat('fr-FR', {style:'currency', currency:'EUR'}).format(euros);
}
calcROI();

// Contact form avec envoi vers Power Automate
async function sendForm(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  if (!submitBtn) return;
  const originalText = submitBtn.textContent;

  // Récupération des valeurs
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validation
  if (!name || name.length < 2) {
    alert('Veuillez entrer un nom valide (minimum 2 caractères).');
    return;
  }

  if (!email || !isValidEmail(email)) {
    alert('Veuillez entrer une adresse email valide.');
    return;
  }

  if (!message || message.length < 10) {
    alert('Veuillez entrer un message plus détaillé (minimum 10 caractères).');
    return;
  }

  // Désactiver le bouton
  submitBtn.disabled = true;
  submitBtn.textContent = 'Envoi en cours...';

  // Préparer les données
  const data = {
    name: name,
    email: email,
    message: message,
    timestamp: new Date().toISOString(),
    source: 'site_web_infotecline'
  };

  try {
    const powerAutomateUrl = form.dataset.endpoint;
    if (!powerAutomateUrl) {
      throw new Error('Endpoint de formulaire non configuré');
    }

    const response = await fetch(powerAutomateUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      const result = await response.json();
      alert('✅ ' + (result.message || 'Merci ! Votre demande a été envoyée avec succès.'));
      form.reset();
    } else {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

  } catch (error) {
    console.error('Erreur:', error);
    // Fallback sécurisé
    const mailto = `mailto:contact@infotecline.com?subject=Demande site web&body=${encodeURIComponent('Nom: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message)}`;
    window.location.href = mailto;
    alert('⚠️ Envoi automatique impossible. Votre email s\'ouvre pour finaliser l\'envoi.');
  } finally {
    // Réactiver le bouton
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
}

// Fonction de validation email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Testimonials slider
const slider = document.querySelector('.testimonials-slider');
const dotsContainer = document.getElementById('dots');
const testimonials = document.querySelectorAll('.testimonial');
let currentIndex = 0;

function createDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  testimonials.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function updateDots() {
  if (!dotsContainer) return;
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
}

function goToSlide(index) {
  if (!slider) return;
  currentIndex = index;
  const slideWidth = testimonials[0].offsetWidth + 24; // 24px gap
  slider.scrollTo({
    left: slideWidth * index,
    behavior: 'smooth'
  });
  updateDots();
}

function updateCurrentIndex() {
  if (!slider || !testimonials.length) return;
  const slideWidth = testimonials[0].offsetWidth + 24;
  currentIndex = Math.round(slider.scrollLeft / slideWidth);
  updateDots();
}

if (slider) slider.addEventListener('scroll', updateCurrentIndex);
if (slider && dotsContainer && testimonials.length) createDots();

// ===== ANIMATIONS DU ROBOT =====

// Animation au clic sur le robot
const robotContainer = document.querySelector('.robot-container');
const robotImg = document.querySelector('.robot');

if (robotContainer && robotImg) {
  robotContainer.addEventListener('click', () => {
    // Réinitialiser l'animation
    robotImg.style.animation = 'none';
    setTimeout(() => {
      robotImg.style.animation = '';
    }, 10);
    
    // Effet de rebond
    robotImg.style.transform = 'scale(1.15) rotate(5deg)';
    setTimeout(() => {
      robotImg.style.transform = '';
    }, 300);
  });

  // Particules supplémentaires au survol
  robotContainer.addEventListener('mouseenter', () => {
    const particles = document.querySelector('.particles');
    if (particles) {
      for (let i = 0; i < 3; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particles.appendChild(particle);
        
        setTimeout(() => particle.remove(), 3000);
      }
    }
  });
}