
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();

  note.textContent = `Thank you, ${name}! Your message is ready. (Connect an email service to receive messages.)`;

  form.reset();
});

// Highlight the navigation link for the section currently being viewed.

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.navigation a');

window.addEventListener('scroll', () => {

  let current = 'projects';

  sections.forEach(section => {

    if (window.scrollY >= section.offsetTop - 150) {
      current = section.id;
    }

  });

  navLinks.forEach(link => {

    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );

  });

});
