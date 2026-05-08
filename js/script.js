const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.navbar a');
const progressBars = document.querySelectorAll('.progress div');

window.addEventListener('scroll', () => {

    /* Scroll Progress */
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    document.querySelector('.progress-bar').style.width = scrollPercent + "%";

    /* Section Scroll */
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight * 0.85) {
            section.classList.add('visible');
        }
    });

    /* Active Nav */
    sections.forEach(section => {
        const top = window.scrollY;
        const offset = section.offsetTop - 150;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });

    /* Animate Skills */
    progressBars.forEach(bar => {
        const top = bar.getBoundingClientRect().top;
        if (top < window.innerHeight * 0.9) {
            bar.style.width = bar.parentElement.querySelector('div').style.width || bar.style.width;
        }
    });

});