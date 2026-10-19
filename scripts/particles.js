function initializeParticles() {
    if (localStorage.getItem('particlesEnabled') === 'false') return;

    const container = document.getElementById('particles-js');
    if (!container) return;

    const particleColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--particles')
        .trim();

    const existingInstance = window.pJSDom && window.pJSDom[0];
    if (existingInstance) {
        existingInstance.pJS.fn.vendors.destroypJS();
    }

    container.innerHTML = '';
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 100, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": particleColor },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5 },
            "size": { "value": 1 },
            "line_linked": { "enable": false, "distance": 200, "color": particleColor, "opacity": 1, "width": 1.6 },
            "move": { "enable": true, "speed": 1, "direction": "bottom" }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": true, "mode": "repulse" } }
        }
    });
}

window.addEventListener('load', function() {
    setTimeout(initializeParticles, 1000);
});

window.addEventListener('themechange', initializeParticles);

function enableParticles() {
    localStorage.setItem("particlesEnabled", "true");
    location.reload();
}

function disableParticles() {
    localStorage.setItem("particlesEnabled", "false");
    location.reload();
}