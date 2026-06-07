// 1. Header Scroll Effect
const header = document.querySelector('#main-header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 2. Before/After Slider Logic
const baSlider = document.getElementById('ba-slider');
const foregroundImg = document.querySelector('.foreground-img');

if(baSlider) {
    baSlider.addEventListener('input', (e) => {
        const sliderValue = e.target.value;
        foregroundImg.style.width = `${sliderValue}%`;
    });
}

// 3. Accordion Logic
const accHeaders = document.querySelectorAll('.acc-header');

accHeaders.forEach(btn => {
    btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        
        // Close others
        document.querySelectorAll('.acc-body').forEach(el => {
            if (el !== body) el.classList.remove('active');
        });

        body.classList.toggle('active');
        
        // Toggle the plus/minus icon
        btn.querySelector('span').innerText = body.classList.contains('active') ? '−' : '+';
    });
});

// 4. Smooth Scroll for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log("KWGDesign high-visual system active.");