const shopNowButton = document.querySelector('.primary-btn');
shopNowButton.addEventListener('click', () => {
    const productsSection = document.querySelector('main');
    productsSection.scrollIntoView({ behavior: 'smooth' });
});
