const darkModeBtn = document.getElementById('darkModeBtn');

darkModeBtn.addEventListener('click', () => {

  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {

    darkModeBtn.innerHTML = '☀️';

  } else {

    darkModeBtn.innerHTML = '🌙';

  }

});


// SCROLL REVEAL ANIMATION

ScrollReveal().reveal('.hero-content', {

  delay: 200,
  origin: 'left',
  distance: '80px',
  duration: 1200

});

ScrollReveal().reveal('.hero-image', {

  delay: 300,
  origin: 'right',
  distance: '80px',
  duration: 1200

});

ScrollReveal().reveal(
  '.about-image, .about-content, .card, .stat-box, .inspiration, .volunteer',
{

  delay: 200,
  origin: 'bottom',
  distance: '60px',
  duration: 1200,
  interval: 200

});


// TYPING EFFECT

const text = "Together We Rise, Together We Empower";

let index = 0;

function typeEffect() {

  if(index < text.length) {

    document.querySelector('.typing').innerHTML += text.charAt(index);

    index++;

    setTimeout(typeEffect, 70);

  }

}

typeEffect();


// CURSOR GLOW EFFECT

const glow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {

  glow.style.left = e.clientX + 'px';

  glow.style.top = e.clientY + 'px';

});


// BUTTON CLICK EFFECT

const buttons = document.querySelectorAll('.primary-btn');

buttons.forEach(button => {

  button.addEventListener('click', () => {

    button.style.transform = 'scale(0.95)';

    setTimeout(() => {

      button.style.transform = 'scale(1)';

    }, 150);

  });

});


// NAVBAR SHADOW ON SCROLL

window.addEventListener('scroll', () => {

  const navbar = document.querySelector('.navbar');

  if(window.scrollY > 50) {

    navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';

  } else {

    navbar.style.boxShadow = 'none';

  }

});


// ACTIVE NAVBAR LINKS

const sections = document.querySelectorAll('section');

const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

  let current = '';

  sections.forEach(section => {

    const sectionTop = section.offsetTop;

    if(scrollY >= sectionTop - 200) {

      current = section.getAttribute('id');

    }

  });

  navLinks.forEach(link => {

    link.classList.remove('active');

    if(link.getAttribute('href') === '#' + current) {

      link.classList.add('active');

    }

  });

});


// CARD TILT EFFECT

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

  card.addEventListener('mousemove', (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / 18);
    const rotateY = ((centerX - x) / 18);

    card.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;

  });

  card.addEventListener('mouseleave', () => {

    card.style.transform =
      'rotateX(0deg) rotateY(0deg) translateY(0px)';

  });

});