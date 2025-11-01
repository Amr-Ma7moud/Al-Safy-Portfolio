// Initialize Three.js Particle System
function initParticleSystem() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    document.getElementById('three-bg').appendChild(renderer.domElement);

    // Create particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 3000;

    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        // Position
        posArray[i] = (Math.random() - 0.5) * 20;

        // Color (purple/pink gradient)
        const colorValue = Math.random();
        colorArray[i] = colorValue > 0.5 ? 0.486 + Math.random() * 0.1 : 0.761 + Math.random() * 0.1; // Purple/Pink
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    // Material
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        vertexColors: true,
        transparent: true,
        opacity: 0.6
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 5;

    // Animation
    function animate() {
        requestAnimationFrame(animate);

        particlesMesh.rotation.x += 0.0005;
        particlesMesh.rotation.y += 0.001;

        // Animate particles
        const positions = particlesMesh.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 1] += Math.sin(Date.now() * 0.001 + i) * 0.0005;
        }
        particlesMesh.geometry.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Typewriter Effect
const typewriterText = document.getElementById('typewriter');
const texts = ['Software Developer', 'Problem Solver', 'CS Student', 'Tech Enthusiast'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeWriter() {
    const currentText = texts[textIndex];

    if (isDeleting) {
        charIndex--;
        typingSpeed = 50;
    } else {
        charIndex++;
        typingSpeed = 100;
    }

    typewriterText.textContent = currentText.substring(0, charIndex);

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingSpeed = 1000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500;
    }

    setTimeout(typeWriter, typingSpeed);
}

// Navigation Scroll Effect
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === currentSection) {
            link.classList.add('active');
        }
    });
});

// Mobile Menu Toggle
document.querySelector('.menu-btn').addEventListener('click', function () {
    document.querySelector('.nav-links').classList.toggle('active');
    this.querySelector('i').classList.toggle('fa-bars');
    this.querySelector('i').classList.toggle('fa-times');
});

// Scroll Animation with Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements
    const elementsToAnimate = document.querySelectorAll('.skill-item, .project-card');
    elementsToAnimate.forEach(el => observer.observe(el));
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            document.querySelector('.nav-links').classList.remove('active');
            document.querySelector('.menu-btn i').classList.replace('fa-times', 'fa-bars');
        }
    });
});

// Modal functionality for unavailable links
const modal = document.getElementById('linkModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const closeModalBtn = document.querySelector('.modal-close');
const modalCloseBtn = document.getElementById('modalCloseBtn');

// Show modal with custom message based on link type
function showModal(linkType) {
    let title, message;

    switch (linkType) {
        case 'github':
            title = 'GitHub Repository Not Available';
            message = 'The GitHub repository for this project is not currently available. This could be because the project is still in development or the repository is set to private. Please check back later or contact me for more information.';
            break;
        case 'demo':
            title = 'Live Demo Not Available';
            message = 'A live demo of this project is not currently available. This could be because the project is still in development or the demo is temporarily down. Please check back later or contact me for more information.';
            break;
        case 'results':
            title = 'Results Not Available';
            message = 'Detailed results for this project are not currently available. This could be because the project is still in development or the data is being processed. Please check back later or contact me for more information.';
            break;
        case 'case-study':
            title = 'Case Study Not Available';
            message = 'The case study for this project is not currently available. This could be because the project is still in development or the documentation is being prepared. Please check back later or contact me for more information.';
            break;
        default:
            title = 'Link Not Available';
            message = 'This link is not currently available. Please check back later or contact me for more information.';
    }

    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.style.display = 'flex';
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
}

// Event listeners for modal
closeModalBtn.addEventListener('click', closeModal);
modalCloseBtn.addEventListener('click', closeModal);

// Close modal when clicking outside of it
window.addEventListener('click', function (event) {
    if (event.target === modal) {
        closeModal();
    }
});

// Add event listeners to project links
document.querySelectorAll('.project-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        // Check if the link is just a placeholder (#)
        if (this.getAttribute('href') === '#') {
            e.preventDefault();
            const linkType = this.getAttribute('data-link-type');
            showModal(linkType);
        }
    });
});

// Initialize everything when page loads
window.addEventListener('load', function () {
    initParticleSystem();
    setTimeout(typeWriter, 1000);
    initScrollAnimations();
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
        document.querySelector('.menu-btn i').classList.replace('fa-times', 'fa-bars');
    });
});