// Menu hamburger
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('header nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('nav-ouvert');
    });
}

// Formulaire contact
const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');

if (form && feedback) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const nom = document.querySelector('#nom').value.trim();
        const email = document.querySelector('#email').value.trim();
        const message = document.querySelector('#message').value.trim();

        if (nom === '' || email === '' || message === '') {
            feedback.textContent = 'Merci de remplir tous les champs.';
            feedback.style.color = 'red';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            feedback.textContent = "Merci d'entrer une adresse email valide.";
            feedback.style.color = 'red';
            return;
        }

        feedback.textContent = 'Merci ! Votre message a bien été envoyé.';
        feedback.style.color = 'green';
        form.reset();
    });
}