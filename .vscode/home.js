// Simple Fade-in effect on load
document.addEventListener('DOMContentLoaded', () => {
    const heroContent = document.querySelector('.hero-content');
    const infoCard = document.querySelector('.info-card');
    
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        heroContent.style.transition = 'all 1s ease-out';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 300);

    // Button click console log
    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            console.log("Action triggered: " + btn.innerText);
        });
    });
});