const shopNowButton = document.querySelector('.primary-btn');
shopNowButton.addEventListener('click', () => {
    const productsSection = document.querySelector('main');
    productsSection.scrollIntoView({ behavior: 'smooth' });
});

window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.landing-page-navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});